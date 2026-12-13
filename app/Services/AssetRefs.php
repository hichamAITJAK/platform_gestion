<?php

namespace App\Services;

/**
 * Finds the uploaded-file ids a document uses (docs/04: values of "aid", "pa", "parts" and "b64").
 * Works on the stored JSON text: ids are [A-Za-z0-9_-], so no decoding is needed, and text that only
 * looks like "aid" inside a note is escaped (\"aid\") and does not match.
 * Used by workspace:import-assets (step 3) and the portal file check (step 5).
 */
class AssetRefs
{
    /** @return array<string,true> asset id => true */
    public static function inJson(?string $json): array
    {
        $ids = [];
        if ($json === null || $json === '') {
            return $ids;
        }
        if (preg_match_all('/"(?:aid|pa)":"([A-Za-z0-9_-]{1,64})"/', $json, $m)) {
            foreach ($m[1] as $id) {
                $ids[$id] = true;
            }
        }
        if (preg_match_all('/"(?:parts|b64)":\[([^\[\]]*)\]/', $json, $m)) {
            foreach ($m[1] as $list) {
                if (preg_match_all('/"([A-Za-z0-9_-]{1,64})"/', $list, $mm)) {
                    foreach ($mm[1] as $id) {
                        $ids[$id] = true;
                    }
                }
            }
        }

        return $ids;
    }

    /** @param  iterable<?string>  $jsons  @return array<string,true> */
    public static function inMany(iterable $jsons): array
    {
        $ids = [];
        foreach ($jsons as $json) {
            $ids += self::inJson($json);
        }

        return $ids;
    }
}
