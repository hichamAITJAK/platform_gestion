<?php

namespace App\Services;

/**
 * What Karim sees in the app, counted from the documents (docs/07 step 3, docs/09 test 2).
 * Never reads inside the logins vault (wsl/main): only says whether it is there.
 */
class WorkspaceCounts
{
    /**
     * @param  array<string,?string>  $docs  path => JSON text (ws/meta included)
     * @return list<array{0:string,1:string}>  [label, value]
     */
    public static function rows(array $docs): array
    {
        $get = function (string $path) use ($docs): array {
            $j = $docs[$path] ?? null;
            $v = $j === null ? null : json_decode($j, true, 4096);

            return is_array($v) ? $v : [];
        };
        $n = fn ($v) => is_array($v) ? count($v) : 0;

        $meta = $get('ws/meta');
        $projects = $meta['projects'] ?? [];
        $archived = count(array_filter($projects, fn ($p) => ! empty($p['archived'])));
        $todos = $get('wst/main')['items'] ?? [];
        $done = count(array_filter($todos, fn ($t) => ! empty($t['done'])));
        $pages = array_sum(array_map(fn ($p) => $n($p['pages'] ?? []), $projects));
        $nbPages = array_sum(array_map(fn ($b) => $n($b['pages'] ?? []), $get('wsn/main')['books'] ?? []));
        $fin = $get('wsg/main');

        $rows = [
            ['Businesses', (string) $n($meta['biz'] ?? [])],
            ['Categories', (string) $n($meta['cats'] ?? [])],
            ['Projects', $n($projects).($archived ? " ({$archived} archived)" : '')],
            ['Project pages', (string) $pages],
            ['To-dos', $n($todos)." ({$done} done)"],
            ['Calendar events', (string) $n($get('wsc/main')['events'] ?? [])],
            ['Notebook pages', (string) $nbPages],
            ['Vision boards', (string) $n($get('wsv/main')['boards'] ?? [])],
            ['Library items', (string) $n($get('wsy/main')['items'] ?? [])],
            ['Blueprints', (string) $n($get('wsy/main')['bps'] ?? [])],
            ['Drawing sheets', (string) $n($get('wsd/main')['sheets'] ?? [])],
            ['Staff', (string) $n($get('wsf/main')['people'] ?? [])],
            ['Subscriptions', (string) $n($get('wsu/main')['subs'] ?? [])],
            ['Team members', (string) $n($meta['team']['members'] ?? [])],
            ['Portal links', (string) $n($meta['portals'] ?? [])],
            ['Finances businesses', (string) $n($fin['spaces'] ?? [])],
            ['Debts', (string) $n($fin['debts'] ?? [])],
        ];

        $years = [];
        foreach ($docs as $path => $json) {
            if ($json !== null && preg_match('/^wsg\/y(\d{4})$/', $path, $m)) {
                $years[$m[1]] = $n($get($path)['entries'] ?? []);
            }
        }
        ksort($years);
        foreach ($years as $y => $c) {
            $rows[] = ["Finances entries {$y}", (string) $c];
        }

        $rows[] = ['Trash items', (string) ($n($meta['trash'] ?? []) + $n($get('wsx/main')['items'] ?? []))];
        $rows[] = ['Logins vault', isset($docs['wsl/main']) && $docs['wsl/main'] !== null ? 'yes (encrypted, not opened)' : 'none'];
        $rows[] = ['Uploaded files used', (string) count(AssetRefs::inMany($docs))];

        return $rows;
    }
}
