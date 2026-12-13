<?php

namespace Tests\Feature;

use App\Models\User;
use App\Services\AssetRefs;
use App\Services\DocumentStore;
use App\Services\WorkspaceCounts;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

/** Step 3 — workspace:import and workspace:import-assets (docs/07, docs/09 test 2). */
class Step3ImportTest extends TestCase
{
    use RefreshDatabase;

    private User $owner;

    private string $dir;

    protected function setUp(): void
    {
        parent::setUp();
        Storage::fake('assets');
        $this->owner = User::factory()->create(['name' => 'Karim']);
        $this->dir = sys_get_temp_dir().'/ws-import-test-'.bin2hex(random_bytes(4));
        mkdir($this->dir);
    }

    protected function tearDown(): void
    {
        $it = new \RecursiveIteratorIterator(new \RecursiveDirectoryIterator($this->dir, \FilesystemIterator::SKIP_DOTS), \RecursiveIteratorIterator::CHILD_FIRST);
        foreach ($it as $f) {
            $f->isDir() ? rmdir($f->getPathname()) : unlink($f->getPathname());
        }
        rmdir($this->dir);
        parent::tearDown();
    }

    /** The JSON text of each document, as the browser's JSON.stringify writes it. */
    private const META = '{"v":3,"created":1700000000000,"cats":[{"id":"c1","name":"E-commerce","icon":"bag","created":0}],"biz":[{"id":"b1","name":"Faizat «Café»","color":"violet","cat":"c1","fin":"fs1","sp":{},"created":0},{"id":"s_b2","name":"Demo","sample":true,"cat":null,"created":0}],"projects":[{"id":"p1","name":"Ramadan","biz":"b1","status":"active","flags":[],"archived":false,"share":{},"pages":[{"id":"pg1","kind":"images","title":"Pics","created":0},{"id":"pg2","kind":"note","title":"Brief","created":0}]},{"id":"p2","name":"Old","biz":null,"archived":true,"pages":[]}],"trash":[{"type":"page","at":0}],"team":{"members":[{"id":"u1","name":"Omar","email":"omar@example.test","fin":{"all":false,"spaces":["fs1"]}}]},"portals":[{"id":"x1","token":"AbCdEfGhIjKlMnOpQrStUvWx","kind":"project","ref":"p1","on":true}],"pins":[]}';

    private const DOCS = [
        'wst/main' => '{"items":[{"id":"t1","text":"Call the supplier","done":false},{"id":"t2","text":"Pay rent","done":true,"doneAt":1}]}',
        'wsp/pg1' => '{"items":[{"id":"i1","name":"a.png","aid":"AID_image_1"},{"id":"i2","name":"v","parts":["AID-part-1","AID-part-2"],"pa":"AIDposter"}],"size":2}',
        'wsp/pg2' => '{"blocks":[{"t":"p","x":"He said \"aid\":\"NOTANID\" — url https://x.ma/a/b 😀"}]}',
        'wsg/main' => '{"rate":10.5,"years":[2025,2026],"spaces":[{"id":"fs1","name":"Faizat","projects":[]}],"debts":[{"id":"d1","l":"Loan","a":20000,"pays":[]}],"cats":[]}',
        'wsg/y2025' => '{"entries":[{"id":"e0","k":"in","a":5,"s":"fs1"}]}',
        'wsg/y2026' => '{"entries":[{"id":"e1","k":"in","a":1200,"c":"USD","r":9.87,"s":"fs1"},{"id":"e2","k":"out","a":300,"s":"personal"}]}',
        'wsl/main' => '{"v":1,"salt":"q83vEjRWeJA=","iter":310000,"iv":"AAECAwQFBgcICQoL","ct":"SECRET-CIPHERTEXT+/==","created":1,"updated":2}',
        'wsw/main' => '{"weeks":{}}',
        'wsf/main' => '{"people":[{"id":"s1","name":"Mehdi","photo":{"aid":"AIDphoto"},"docs":[{"aid":"AIDcontract","name":"c.pdf"}],"paid":{}}]}',
        'wsx/main' => '{"items":[{"id":"x","type":"todo"},{"id":"y","type":"lib"}]}',
    ];

    private function backup(array $override = [], ?string $meta = null): string
    {
        $docs = [];
        foreach (array_merge(self::DOCS, $override) as $p => $j) {
            $docs[] = json_encode($p).':'.$j;
        }
        $file = $this->dir.'/backup-'.bin2hex(random_bytes(3)).'.json';
        file_put_contents($file, '{"app":"karim-workspace","v":3,"at":"2026-12-10T10:00:00.000Z","meta":'.($meta ?? self::META).',"docs":{'.implode(',', $docs).'}}');

        return $file;
    }

    // ---------- workspace:import ----------

    public function test_import_writes_every_document_exactly(): void
    {
        $this->artisan('workspace:import', ['file' => $this->backup()])->assertExitCode(0);

        $store = app(DocumentStore::class);
        $this->assertSame(['data' => self::META, 'version' => 1], $store->get('ws/meta'));
        foreach (self::DOCS as $p => $json) {
            $this->assertSame(['data' => $json, 'version' => 1], $store->get($p), $p);
        }
        $this->assertSame(count(self::DOCS) + 1, DB::table('documents')->count());
        $this->assertSame([$this->owner->id], DB::table('documents')->distinct()->pluck('updated_by')->map(fn ($v) => (int) $v)->all());
        $this->assertSame(['import'], DB::table('document_audit')->distinct()->pluck('action')->all());

        // The owner's app reads them back unchanged.
        $res = $this->actingAs($this->owner)->getJson('/api/docs/wsp/pg2');
        $this->assertSame('{"path":"wsp/pg2","data":'.self::DOCS['wsp/pg2'].',"version":1}', $res->getContent());
    }

    public function test_counts_are_what_karim_sees(): void
    {
        $rows = collect(WorkspaceCounts::rows(['ws/meta' => self::META] + self::DOCS))->pluck(1, 0);
        $this->assertSame('2', $rows['Businesses']);
        $this->assertSame('2 (1 archived)', $rows['Projects']);
        $this->assertSame('2', $rows['Project pages']);
        $this->assertSame('2 (1 done)', $rows['To-dos']);
        $this->assertSame('1', $rows['Staff']);
        $this->assertSame('1', $rows['Team members']);
        $this->assertSame('1', $rows['Portal links']);
        $this->assertSame('1', $rows['Debts']);
        $this->assertSame('1', $rows['Finances entries 2025']);
        $this->assertSame('2', $rows['Finances entries 2026']);
        $this->assertSame('3', $rows['Trash items']);
        $this->assertSame('yes (encrypted, not opened)', $rows['Logins vault']);
        $this->assertSame('6', $rows['Uploaded files used']);   // AID_image_1, 2 parts, poster, photo, contract

        $this->artisan('workspace:import', ['file' => $this->backup()])
            ->expectsOutputToContain('Finances entries 2026')
            ->doesntExpectOutputToContain('SECRET-CIPHERTEXT')
            ->assertExitCode(0);
    }

    public function test_asset_ids_are_found_but_not_text_that_looks_like_one(): void
    {
        $ids = array_keys(AssetRefs::inMany(self::DOCS));
        sort($ids);
        $this->assertSame(['AID-part-1', 'AID-part-2', 'AID_image_1', 'AIDcontract', 'AIDphoto', 'AIDposter'], $ids);
        $this->assertSame(['V1', 'V2'], array_keys(AssetRefs::inJson('{"items":[{"b64":["V1","V2"],"mt":"audio/webm"}]}')));
    }

    public function test_bad_files_import_nothing(): void
    {
        $cases = [
            'not json' => '{"app":"karim-workspace",',
            'wrong app' => '{"app":"other","meta":{}}',
            'no meta' => '{"app":"karim-workspace","docs":{}}',
            'bad path' => '{"app":"karim-workspace","meta":{"v":3},"docs":{"wst/main":{"items":[]},"../etc/passwd":{}}}',
            'docs not object' => '{"app":"karim-workspace","meta":{"v":3},"docs":[1,2]}',
        ];
        foreach ($cases as $label => $content) {
            $f = $this->dir.'/bad.json';
            file_put_contents($f, $content);
            $this->artisan('workspace:import', ['file' => $f])->assertExitCode(1);
            $this->assertSame(0, DB::table('documents')->count(), $label);
        }
        $this->artisan('workspace:import', ['file' => $this->dir.'/nope.json'])->assertExitCode(1);
    }

    public function test_empty_and_non_object_documents_are_skipped_like_the_app_restore(): void
    {
        $this->artisan('workspace:import', ['file' => $this->backup(['wsc/main' => 'null', 'wsa/main' => '[1,2]'])])
            ->expectsOutputToContain('Skipped: wsc/main (empty)')
            ->expectsOutputToContain('Skipped: wsa/main (not an object)')
            ->assertExitCode(0);
        $this->assertNull(DB::table('documents')->where('path', 'wsc/main')->first());
        $this->assertNull(DB::table('documents')->where('path', 'wsa/main')->first());
    }

    public function test_re_import_changes_only_what_changed(): void
    {
        $this->artisan('workspace:import', ['file' => $this->backup()])->assertExitCode(0);
        $this->artisan('workspace:import', ['file' => $this->backup()])->expectsOutputToContain('Unchanged: '.(count(self::DOCS) + 1))->assertExitCode(0);
        $this->assertSame(count(self::DOCS) + 1, DB::table('document_audit')->count(), 'no extra writes');

        $newTodos = '{"items":[{"id":"t3","text":"New one","done":false}]}';
        $this->artisan('workspace:import', ['file' => $this->backup(['wst/main' => $newTodos])])->expectsOutputToContain('Changed: 1')->assertExitCode(0);
        $this->assertSame(['data' => $newTodos, 'version' => 2], app(DocumentStore::class)->get('wst/main'));
        $this->assertSame(self::DOCS['wst/main'], DB::table('document_audit')->where('path', 'wst/main')->orderByDesc('id')->value('previous'));
    }

    public function test_documents_not_in_the_backup_are_kept_unless_delete_others(): void
    {
        app(DocumentStore::class)->write('wsp/server-only', '{"blocks":[]}', 'put', $this->owner->id, null);

        $this->artisan('workspace:import', ['file' => $this->backup()])->expectsOutputToContain('not in this backup: wsp/server-only')->assertExitCode(0);
        $this->assertSame('{"blocks":[]}', app(DocumentStore::class)->get('wsp/server-only')['data']);

        $this->artisan('workspace:import', ['file' => $this->backup(), '--delete-others' => true])->assertExitCode(0);
        $this->assertSame(['data' => null, 'version' => 2], app(DocumentStore::class)->get('wsp/server-only'));
    }

    public function test_dry_run_writes_nothing(): void
    {
        User::query()->delete();   // works even before the owner account exists
        $this->artisan('workspace:import', ['file' => $this->backup(), '--dry-run' => true])
            ->expectsOutputToContain('Dry run: nothing was written.')->assertExitCode(0);
        $this->assertSame(0, DB::table('documents')->count());
    }

    public function test_needs_an_owner_account(): void
    {
        User::query()->delete();
        $this->artisan('workspace:import', ['file' => $this->backup()])
            ->expectsOutputToContain('php artisan workspace:owner')->assertExitCode(1);
        $this->assertSame(0, DB::table('documents')->count());
    }

    // ---------- workspace:import-assets ----------

    private function filesFolder(): string
    {
        $d = $this->dir.'/files';
        mkdir($d.'/sub', 0777, true);
        file_put_contents($d.'/AID_image_1.png', 'PNG-BYTES');
        file_put_contents($d.'/AID-part-1.bin', 'KWC1part1');
        file_put_contents($d.'/AID-part-2.bin', 'KWC1part2');
        file_put_contents($d.'/sub/AIDposter.jpg', 'JPEG');
        file_put_contents($d.'/AIDphoto.jpg', 'PHOTO');
        file_put_contents($d.'/AIDcontract.pdf', '%PDF');
        file_put_contents($d.'/AIDunused.html', '<script>alert(1)</script>');
        file_put_contents($d.'/bad name!.png', 'x');
        file_put_contents($d.'/assets.json', json_encode([
            ['aid' => 'AID_image_1', 'name' => 'Shop front.png', 'type' => 'image/png', 'bytes' => 9],
            ['aid' => 'AID-part-1', 'name' => 'blob', 'type' => 'video/mp4', 'bytes' => 9],
            ['aid' => 'AID-part-2', 'name' => 'blob', 'type' => 'video/mp4', 'bytes' => 9],
            ['aid' => 'AIDposter', 'name' => 'poster.jpg', 'type' => 'image/jpeg', 'bytes' => 4],
            ['aid' => 'AIDphoto', 'name' => 'mehdi.jpg', 'type' => 'image/x-ms-bmp', 'bytes' => 5],
            ['aid' => 'AIDcontract', 'name' => 'contract.pdf', 'type' => 'application/pdf', 'bytes' => 4],
            ['aid' => 'AIDunused', 'name' => 'page.html', 'type' => 'text/html', 'bytes' => 25],
            ['aid' => 'AIDlisted-but-absent', 'name' => 'x.png', 'type' => 'image/png', 'bytes' => 1],
        ]));

        return $d;
    }

    public function test_files_keep_their_ids_types_and_names(): void
    {
        $this->artisan('workspace:import', ['file' => $this->backup()]);
        $this->artisan('workspace:import-assets', ['source' => $this->filesFolder()])
            ->expectsOutputToContain('Every file your pages use is on the server.')
            ->assertExitCode(0);

        $rows = DB::table('assets')->get()->keyBy('id');
        $this->assertSame(['AID-part-1', 'AID-part-2', 'AID_image_1', 'AIDcontract', 'AIDphoto', 'AIDposter', 'AIDunused'], $rows->keys()->sort()->values()->all());
        $this->assertSame(['image/png', 'Shop front.png'], [$rows['AID_image_1']->mime, $rows['AID_image_1']->name]);
        $this->assertSame('video/mp4', $rows['AID-part-1']->mime);
        $this->assertSame('image/x-ms-bmp', $rows['AIDphoto']->mime, 'any image type from Claude is kept');
        $this->assertSame('application/octet-stream', $rows['AIDunused']->mime, 'html is never served as html');
        $this->assertSame($this->owner->id, (int) $rows['AIDcontract']->uploaded_by);

        $this->actingAs($this->owner)->get('/_blob/AID_image_1')->assertOk()->assertHeader('Content-Type', 'image/png');
        $this->get('/_blob/AIDposter')->assertOk();
    }

    public function test_files_re_import_skips_what_is_already_there_and_reports_missing(): void
    {
        $this->artisan('workspace:import', ['file' => $this->backup()]);
        $dir = $this->filesFolder();
        unlink($dir.'/AIDcontract.pdf');     // a file a page uses is not in the export

        $this->artisan('workspace:import-assets', ['source' => $dir])
            ->expectsOutputToContain('Missing files (pages show them as broken): AIDcontract')
            ->assertExitCode(1);

        $before = DB::table('assets')->pluck('created_at', 'id')->all();
        $this->artisan('workspace:import-assets', ['source' => $dir])
            ->expectsTable(['Files', 'Count'], [
                ['Imported now', '0 (0 MB)'],
                ['Already there (same content)', 6],
                ['Skipped: name is not a file id', 1],
                ['In assets.json but not in the zip', 2],
                ['Used by your pages', 6],
                ['Used by your pages but MISSING on the server', 1],
                ['In the zip but not used by any page', 1],
            ])->assertExitCode(1);
        $this->assertSame($before, DB::table('assets')->pluck('created_at', 'id')->all());
    }

    public function test_files_from_a_zip(): void
    {
        if (! class_exists(\ZipArchive::class)) {
            $this->markTestSkipped('PHP zip extension is off (run with: php -d extension=zip vendor/bin/phpunit)');
        }
        $this->artisan('workspace:import', ['file' => $this->backup()]);
        $dir = $this->filesFolder();
        $zipPath = $this->dir.'/files.zip';
        $zip = new \ZipArchive;
        $zip->open($zipPath, \ZipArchive::CREATE);
        foreach (new \RecursiveIteratorIterator(new \RecursiveDirectoryIterator($dir, \FilesystemIterator::SKIP_DOTS)) as $f) {
            $zip->addFile($f->getPathname(), 'export/'.substr(str_replace('\\', '/', $f->getPathname()), strlen(str_replace('\\', '/', $dir)) + 1));
        }
        $zip->addFromString('../../evil.png', 'EVIL');    // a hostile name only gives an id, never a path
        $zip->close();

        $this->artisan('workspace:import-assets', ['source' => $zipPath])
            ->expectsOutputToContain('Every file your pages use is on the server.')->assertExitCode(0);
        $this->assertSame('PNG-BYTES', Storage::disk('assets')->get('AI/AID_image_1'));
        $this->assertSame('EVIL', Storage::disk('assets')->get('ev/evil'));
        $this->assertFileDoesNotExist(dirname(storage_path()).'/evil.png');
    }
}
