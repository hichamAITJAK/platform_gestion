<?php

namespace Tests\Feature;

use App\Models\User;
use App\Services\AssetStore;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

/** Step 2 — files: /api/assets and /_blob/{id} (docs/03, docs/09 test 5). */
class Step2FilesTest extends TestCase
{
    use RefreshDatabase;

    private User $owner;

    protected function setUp(): void
    {
        parent::setUp();
        Storage::fake('assets');
        $this->owner = User::factory()->create(['name' => 'Karim']);
    }

    private function upload(UploadedFile $file, ?string $type = null)
    {
        $data = ['file' => $file];
        if ($type !== null) {
            $data['type'] = $type;
        }

        return $this->actingAs($this->owner)->post('/api/assets', $data, ['Accept' => 'application/json']);
    }

    /** Body of a file response (BinaryFileResponse writes it out when sent). */
    private function body($res): string
    {
        ob_start();
        $res->baseResponse->sendContent();

        return ob_get_clean();
    }

    public function test_upload_stores_the_file_privately_and_returns_a_32_char_id(): void
    {
        $res = $this->upload(UploadedFile::fake()->createWithContent('photo.png', 'PNGDATA-123'), 'image/png')->assertStatus(201);
        $id = $res->json('id');
        $this->assertMatchesRegularExpression('/^[A-Za-z0-9_-]{32}$/', $id);
        $this->assertSame(['id'], array_keys($res->json()));

        Storage::disk('assets')->assertExists(substr($id, 0, 2).'/'.$id);
        $this->assertSame('PNGDATA-123', Storage::disk('assets')->get(substr($id, 0, 2).'/'.$id));
        $row = DB::table('assets')->where('id', $id)->first();
        $this->assertSame('image/png', $row->mime);
        $this->assertSame(11, (int) $row->bytes);
        $this->assertSame('photo.png', $row->name);
        $this->assertSame(hash('sha256', 'PNGDATA-123'), $row->sha256);
        $this->assertSame($this->owner->id, (int) $row->uploaded_by);
    }

    public function test_the_assets_disk_is_not_in_the_public_folder(): void
    {
        $root = realpath(config('filesystems.disks.assets.root')) ?: config('filesystems.disks.assets.root');
        $this->assertStringStartsWith(storage_path('app'), $root);
        $this->assertStringNotContainsString(public_path(), $root);
    }

    public function test_the_type_field_wins_and_app_parts_are_accepted(): void
    {
        // Video part: "KWC1" header + raw slice, sent as a Blob named "blob" with type video/mp4.
        $id = $this->upload(UploadedFile::fake()->createWithContent('blob', "KWC1\x00\x01binary"), 'video/mp4')->assertStatus(201)->json('id');
        $this->assertSame('video/mp4', DB::table('assets')->where('id', $id)->value('mime'));

        // Base64 text part (voice notes, fallback for refused types).
        $id = $this->upload(UploadedFile::fake()->createWithContent('blob', base64_encode('voice')), 'text/plain')->assertStatus(201)->json('id');
        $this->assertSame('text/plain', DB::table('assets')->where('id', $id)->value('mime'));

        // Recorded audio keeps its codecs parameter.
        $id = $this->upload(UploadedFile::fake()->createWithContent('rec', 'OggS'), 'audio/webm;codecs=opus')->assertStatus(201)->json('id');
        $this->assertSame('audio/webm;codecs=opus', DB::table('assets')->where('id', $id)->value('mime'));
    }

    public function test_allowed_and_refused_types(): void
    {
        foreach (['image/jpeg', 'image/svg+xml', 'application/pdf', 'video/quicktime', 'audio/mpeg', 'audio/wav', 'audio/mp4',
                  'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/csv'] as $t) {
            $this->upload(UploadedFile::fake()->createWithContent('f', 'x'), $t)->assertStatus(201);
        }
        // No type from the browser: the extension decides.
        $id = $this->upload(UploadedFile::fake()->createWithContent('Contract.DOCX', 'x'), 'application/octet-stream')->assertStatus(201)->json('id');
        $this->assertSame('application/vnd.openxmlformats-officedocument.wordprocessingml.document', DB::table('assets')->where('id', $id)->value('mime'));

        // Zip files (Karim's choice): Windows browsers send application/x-zip-compressed, others application/zip or nothing.
        foreach ([['a.zip', 'application/zip'], ['b.zip', 'application/x-zip-compressed'], ['c.zip', 'application/octet-stream'], ['d.zip', '']] as [$name, $t]) {
            $id = $this->upload(UploadedFile::fake()->createWithContent($name, 'PK'), $t)->assertStatus(201)->json('id');
            $this->assertStringContainsString('zip', DB::table('assets')->where('id', $id)->value('mime'));
        }

        foreach ([['page.html', 'text/html'], ['x.js', 'application/javascript'], ['a.rar', 'application/octet-stream'],
                  ['a.exe', 'application/x-msdownload'], ['a', 'image/png<script>'], ['b.php', 'application/x-php']] as [$name, $t]) {
            $this->upload(UploadedFile::fake()->createWithContent($name, 'x'), $t)->assertStatus(415)->assertJson(['code' => 'unsupported_type']);
        }
    }

    public function test_20_mb_limit(): void
    {
        $this->upload(UploadedFile::fake()->create('big.mp4', 20 * 1024 + 1, 'video/mp4'), 'video/mp4')
            ->assertStatus(413)->assertJson(['code' => 'too_large']);
        $this->upload(UploadedFile::fake()->create('ok.mp4', 20 * 1024, 'video/mp4'), 'video/mp4')->assertStatus(201);
    }

    public function test_quota_full(): void
    {
        config(['workspace.assets.max_bytes' => 15]);
        $this->upload(UploadedFile::fake()->createWithContent('a.txt', '1234567890'), 'text/plain')->assertStatus(201);
        $this->upload(UploadedFile::fake()->createWithContent('b.txt', '1234567890'), 'text/plain')
            ->assertStatus(507)->assertJson(['code' => 'quota_or_state']);
    }

    public function test_no_file_is_422(): void
    {
        $this->actingAs($this->owner)->postJson('/api/assets', ['type' => 'image/png'])->assertStatus(422)->assertJson(['code' => 'no_file']);
    }

    public function test_list_and_delete(): void
    {
        $a = $this->upload(UploadedFile::fake()->createWithContent('a.png', '12345'), 'image/png')->json('id');
        $b = $this->upload(UploadedFile::fake()->createWithContent('b.pdf', '1234567'), 'application/pdf')->json('id');

        $list = $this->getJson('/api/assets')->assertOk()->json();
        $this->assertSame(['assets', 'usage'], array_keys($list));
        $this->assertSame(['bytes' => 12, 'maxBytes' => 20 * 1024 * 1024 * 1024], $list['usage']);
        $this->assertCount(2, $list['assets']);
        $first = collect($list['assets'])->firstWhere('id', $a);
        $this->assertSame(['id', 'bytes', 'sizeBytes', 'type', 'created'], array_keys($first));
        $this->assertSame([5, 5, 'image/png'], [$first['bytes'], $first['sizeBytes'], $first['type']]);
        $this->assertEqualsWithDelta(time(), $first['created'], 120);

        $this->delete('/api/assets/'.$a)->assertNoContent();
        $list = $this->getJson('/api/assets')->json();
        $this->assertSame([$b], array_column($list['assets'], 'id'));
        $this->assertSame(7, $list['usage']['bytes']);
        $this->get('/_blob/'.$a)->assertNotFound();
        $this->assertNotNull(DB::table('assets')->where('id', $a)->value('deleted_at'));   // soft delete, purged later

        $this->delete('/api/assets/'.$a)->assertNoContent();               // twice: still fine
        $this->deleteJson('/api/assets/bad.id')->assertStatus(404);
    }

    public function test_blob_serves_the_file_with_type_and_long_private_cache(): void
    {
        $id = $this->upload(UploadedFile::fake()->createWithContent('photo.png', 'PNGDATA'), 'image/png')->json('id');
        $res = $this->get('/_blob/'.$id)->assertOk();
        $this->assertSame('PNGDATA', $this->body($res));
        $this->assertSame('image/png', $res->headers->get('Content-Type'));
        $cc = $res->headers->get('Cache-Control');
        foreach (['private', 'max-age=31536000', 'immutable'] as $part) {
            $this->assertStringContainsString($part, $cc);
        }
        $this->assertSame('nosniff', $res->headers->get('X-Content-Type-Options'));
        $this->assertSame('bytes', $res->headers->get('Accept-Ranges'));
    }

    public function test_svg_cannot_run_scripts_but_pdf_still_opens(): void
    {
        $svg = $this->upload(UploadedFile::fake()->createWithContent('x.svg', '<svg><script>alert(1)</script></svg>'), 'image/svg+xml')->json('id');
        $this->assertStringContainsString('sandbox', $this->get('/_blob/'.$svg)->headers->get('Content-Security-Policy'));

        $pdf = $this->upload(UploadedFile::fake()->createWithContent('x.pdf', '%PDF-1.4'), 'application/pdf')->json('id');
        $this->assertNull($this->get('/_blob/'.$pdf)->headers->get('Content-Security-Policy'));
    }

    public function test_range_requests_for_video_seek(): void
    {
        $data = implode('', array_map(fn ($i) => chr(65 + $i % 26), range(0, 999)));
        $id = $this->upload(UploadedFile::fake()->createWithContent('v.mp4', $data), 'video/mp4')->json('id');

        $res = $this->get('/_blob/'.$id, ['Range' => 'bytes=100-199']);
        $res->assertStatus(206);
        $this->assertSame('bytes 100-199/1000', $res->headers->get('Content-Range'));
        $this->assertSame(substr($data, 100, 100), $this->body($res));

        $res = $this->get('/_blob/'.$id, ['Range' => 'bytes=990-']);
        $res->assertStatus(206);
        $this->assertSame(substr($data, 990), $this->body($res));
    }

    public function test_only_the_owner_gets_files_in_step_2(): void
    {
        $id = $this->upload(UploadedFile::fake()->createWithContent('p.png', 'x'), 'image/png')->json('id');
        auth()->logout();

        $this->get('/_blob/'.$id)->assertNotFound();                                       // not signed in
        $this->getJson('/api/assets')->assertStatus(401);
        $this->postJson('/api/assets', [])->assertStatus(401);

        $m = User::factory()->manager()->create();
        $this->actingAs($m)->get('/_blob/'.$id)->assertNotFound();                       // managers: step 4
        $this->getJson('/api/assets')->assertStatus(403);
        $this->post('/api/assets', ['file' => UploadedFile::fake()->createWithContent('a.png', 'x')], ['Accept' => 'application/json'])->assertStatus(403);
        $this->deleteJson('/api/assets/'.$id)->assertStatus(403);
        $this->assertNull(DB::table('assets')->where('id', $id)->value('deleted_at'));

        $this->actingAs($this->owner)->get('/_blob/'.$id)->assertOk();
        $this->get('/_blob/'.$id.'x')->assertNotFound();
        $this->get('/_blob/'.strtolower($id) === '/_blob/'.$id ? '/_blob/zz' : '/_blob/'.strtolower($id))->assertNotFound();  // ids are case-sensitive
    }

    public function test_ids_are_random(): void
    {
        $ids = array_map(fn () => AssetStore::newId(), range(1, 200));
        $this->assertCount(200, array_unique($ids));
    }
}
