<?php

namespace App\Services;

/**
 * A guest's save of a Notebook page through an editable note portal (Karim, 14 Dec 2026).
 *
 * The visitor has no account, so nothing he sends is trusted: the note the server keeps is rebuilt
 * from what it had, block by block.
 *  - A block he did not change stays exactly as it was.
 *  - In a block he changed or added, he may only set: the text (text, html), done (to-do), fold, ind,
 *    align, tone (callout), the line of a divider (w, line, color) and the cells of a table (rows, head).
 *    Every value is checked; html keeps only <b> <i> <u> <s> <br> and <span style> with colours, font
 *    and size (the same as the app's cleanHTML), so no script can ever be saved into Karim's note.
 *  - Anything else on a block (pictures, files, Inbox marks…) keeps Karim's value; a new picture is dropped.
 *  - He may delete or move blocks. The other keys of the document stay as Karim had them.
 */
class GuestNote
{
    /** A guest's save is at most this big (a note, not files). */
    public const MAX_BYTES = 2 * 1024 * 1024;

    private const MAX_BLOCKS = 3000;

    private const ID_RE = '/^[A-Za-z0-9_-]{1,64}$/';

    private const TEXTY = ['text', 'h1', 'h2', 'h3', 'todo', 'bullet', 'num', 'quote', 'callout', 'toggle', 'code'];

    /** The keys a guest may set; any other key keeps Karim's value. */
    private const GUEST_KEYS = ['id', 'type', 'text', 'html', 'done', 'fold', 'ind', 'align', 'tone', 'w', 'line', 'color', 'rows', 'head'];

    private const COLOR_RE = '/^(#[0-9a-f]{3,8}|rgba?\([\d.,\s%]+\))$/i';

    /** The note Karim had ($current, JSON text or null) with the guest's changes ($new) applied. */
    public static function merge(?string $current, object $new): string
    {
        $old = ManagerFilter::decode($current);
        $had = [];
        foreach (self::objects($old->blocks ?? null) as $b) {
            if (is_string($b->id ?? null)) {
                $had[$b->id] = $b;
            }
        }

        $blocks = [];
        $seen = [];
        foreach (array_slice(self::objects($new->blocks ?? null), 0, self::MAX_BLOCKS) as $b) {
            $id = $b->id ?? null;
            if (! is_string($id) || ! preg_match(self::ID_RE, $id) || isset($seen[$id])) {
                continue;
            }
            $seen[$id] = true;
            $o = $had[$id] ?? null;
            if ($o && self::same($o, $b)) {
                $blocks[] = $o;                 // not changed by the guest
                continue;
            }
            $type = $b->type ?? null;
            if (! in_array($type, [...self::TEXTY, 'divider', 'table'], true)) {
                if ($o) {
                    $blocks[] = $o;             // a picture or other block: the guest cannot change it
                }
                continue;
            }
            $blocks[] = self::block($b, $type, $o && ($o->type ?? null) === $type ? $o : null);
        }
        if (! $blocks) {
            $blocks[] = (object) ['id' => self::newId(), 'type' => 'text', 'text' => '', 'html' => ''];
        }

        $out = clone $old;
        $out->blocks = $blocks;

        return json_encode($out, DocumentStore::JSON_FLAGS);
    }

    /** One block the guest changed or added, rebuilt from checked values. */
    private static function block(object $b, string $type, ?object $o): object
    {
        $c = (object) ['id' => $b->id, 'type' => $type];
        if ($o) {
            foreach (get_object_vars($o) as $k => $v) {
                if (! in_array($k, self::GUEST_KEYS, true)) {
                    $c->$k = $v;                // Karim's other settings on this block stay
                }
            }
        }
        if (is_int($b->ind ?? null) && $b->ind >= 0 && $b->ind <= 12) {
            $c->ind = $b->ind;
        }
        if (is_bool($b->fold ?? null)) {
            $c->fold = $b->fold;
        }

        if (in_array($type, self::TEXTY, true)) {
            $c->text = is_string($b->text ?? null) ? mb_substr($b->text, 0, 100000) : '';
            if (is_string($b->html ?? null)) {
                $c->html = self::html(mb_substr($b->html, 0, 200000));
            }
            if ($type === 'todo') {
                $c->done = ($b->done ?? false) === true;
            }
            if (in_array($b->align ?? null, ['center', 'right', 'justify'], true)) {
                $c->align = $b->align;
            }
            if ($type === 'callout' && is_string($b->tone ?? null) && preg_match('/^[a-z]{1,16}$/', $b->tone)) {
                $c->tone = $b->tone;
            }
        } elseif ($type === 'divider') {
            if (is_int($b->w ?? null) && $b->w >= 1 && $b->w <= 16) {
                $c->w = $b->w;
            }
            if (in_array($b->line ?? null, ['solid', 'dashed', 'dotted', 'double'], true)) {
                $c->line = $b->line;
            }
            if (is_string($b->color ?? null) && preg_match(self::COLOR_RE, trim($b->color))) {
                $c->color = trim($b->color);
            }
            foreach (['w', 'line', 'color'] as $k) {
                if (! isset($c->$k) && isset($b->$k) && isset($o->$k)) {
                    $c->$k = $o->$k;            // a value that is not allowed: Karim's stays
                }
            }
        } else {    // table: a grid of plain text (the app escapes every cell)
            $rows = [];
            foreach (array_slice(is_array($b->rows ?? null) ? $b->rows : [], 0, 200) as $r) {
                $rows[] = array_map(fn ($x) => is_scalar($x) ? mb_substr((string) $x, 0, 5000) : '', array_slice(is_array($r) ? $r : [], 0, 8));
            }
            $c->rows = $rows ?: [['', ''], ['', '']];
            if (is_bool($b->head ?? null)) {
                $c->head = $b->head;
            }
            if (is_string($b->text ?? null)) {
                $c->text = mb_substr($b->text, 0, 100000);
            }
        }

        return $c;
    }

    /**
     * Rich text of a block, cleaned like the app's cleanHTML(): text, <br>, <b>, <i>, <u>, <s> and
     * <span style="…"> with only color, background-color, font-family and font-size. Everything else
     * (scripts, links, attributes, other tags) is removed; the text inside ordinary tags is kept.
     */
    public static function html(string $h): string
    {
        if ($h === '') {
            return '';
        }
        $doc = new \DOMDocument;
        $prev = libxml_use_internal_errors(true);
        $doc->loadHTML('<?xml encoding="utf-8"?><!DOCTYPE html><html><body>'.$h.'</body></html>', LIBXML_NONET | LIBXML_NOBLANKS);
        libxml_clear_errors();
        libxml_use_internal_errors($prev);
        $body = $doc->getElementsByTagName('body')->item(0);
        if (! $body) {
            return '';
        }
        $out = '';
        $i = 0;
        foreach ($body->childNodes as $n) {
            $out .= self::walk($n, $i++ === 0);
        }

        return $out === '<br>' ? '' : $out;
    }

    private static function walk(\DOMNode $n, bool $first): string
    {
        if ($n instanceof \DOMText) {
            return htmlspecialchars($n->data, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
        }
        if (! $n instanceof \DOMElement) {
            return '';
        }
        $t = strtolower($n->tagName);
        if ($t === 'br') {
            return '<br>';
        }
        if (in_array($t, ['script', 'style', 'template', 'iframe', 'object', 'embed', 'svg', 'math', 'noscript', 'textarea', 'select', 'title', 'head'], true)) {
            return '';
        }
        $inner = '';
        $i = 0;
        foreach ($n->childNodes as $c) {
            $inner .= self::walk($c, $i++ === 0);
        }
        if ($t === 'div' || $t === 'p') {
            return ($first ? '' : '<br>').$inner;
        }
        if ($inner === '') {
            return '';
        }
        $out = $inner;
        if ($t === 'span') {
            $css = self::style($n->getAttribute('style'));
            if ($css !== '') {
                $out = '<span style="'.htmlspecialchars($css, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8').'">'.$inner.'</span>';
            }
        }
        $wrap = ['b' => 'b', 'strong' => 'b', 'i' => 'i', 'em' => 'i', 'u' => 'u', 's' => 's', 'strike' => 's', 'del' => 's'][$t] ?? null;

        return $wrap ? "<$wrap>$out</$wrap>" : $out;
    }

    private static function style(string $style): string
    {
        $css = [];
        foreach (explode(';', $style) as $decl) {
            $p = explode(':', $decl, 2);
            if (count($p) !== 2) {
                continue;
            }
            $k = strtolower(trim($p[0]));
            $v = trim($p[1]);
            $ok = match ($k) {
                'color', 'background-color' => (bool) preg_match(self::COLOR_RE, $v),
                'font-family' => (bool) preg_match('/^[A-Za-z0-9 ,\'"-]{1,100}$/', $v),
                'font-size' => (bool) preg_match('/^\d{1,2}(\.\d+)?px$/', $v),
                default => false,
            };
            if ($ok && ! isset($css[$k])) {
                $css[$k] = "$k:$v";
            }
        }

        return implode(';', $css);
    }

    private static function same(object $a, object $b): bool
    {
        return json_encode($a, DocumentStore::JSON_FLAGS) === json_encode($b, DocumentStore::JSON_FLAGS);
    }

    private static function newId(): string
    {
        return substr(bin2hex(random_bytes(8)), 0, 12);
    }

    private static function objects(mixed $list): array
    {
        return is_array($list) ? array_values(array_filter($list, 'is_object')) : [];
    }
}
