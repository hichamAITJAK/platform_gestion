<?php

namespace App\Services;

use DateTimeImmutable;
use DateTimeZone;

/**
 * The reminders of docs/05, with the same rules as the app (frontend/index.html):
 *   allAlerts()  pay a person (payAlerts / payDue / payLead), subscriptions (suDue), tool renewals,
 *                vision board dates — the Home "Alerts" card;
 *   sfDue()      staff test periods (ending within 7 days or over);
 *   late to-dos  (not done, due before today).
 * "Today" is the local date in Africa/Casablanca. Nothing is changed here: the jobs only read.
 */
class Reminders
{
    public function __construct(private DocumentStore $store) {}

    /** Today's local date (YYYY-MM-DD) in the workspace time zone. */
    public static function today(): string
    {
        return now(config('workspace.timezone'))->format('Y-m-d');
    }

    /**
     * Morning list, late first (docs/05 §1).
     *
     * @return list<array{kind: string, n: int, text: string, href: string}>
     */
    public function morning(string $today): array
    {
        $meta = $this->doc('ws/meta');
        $staff = $this->doc('wsf/main');
        $L = [];

        // Pay a person — payAlerts(): sorted by pay day, then name.
        $pay = [];
        foreach (self::objects($staff->people ?? null) as $p) {
            $d = self::payDue($p);
            if ($d === null) {
                continue;
            }
            $n = self::diff($d, $today);
            if ($n <= self::payLead($p->paySch)) {
                $pay[] = ['p' => $p, 'd' => $d, 'n' => $n];
            }
        }
        usort($pay, fn ($a, $b) => strcmp($a['d'], $b['d']) ?: strcasecmp((string) ($a['p']->name ?? ''), (string) ($b['p']->name ?? '')));
        foreach ($pay as $a) {
            $p = $a['p'];
            $L[] = ['kind' => 'pay', 'n' => $a['n'], 'href' => '#staff/'.self::str($p->id ?? ''),
                'text' => self::join(['Pay '.self::str($p->name ?? ''), self::lc(self::payLabel($p->paySch)), self::str($p->pay ?? ''), self::day($a['d'])]).' — '.self::countdown($a['n'])];
        }

        // Subscriptions — suDue(): on, with a next date, next − today ≤ remind (default 3).
        $subsDoc = $this->store->get('wsu/main')['data'];
        if ($subsDoc !== null) {
            foreach (self::objects(ManagerFilter::decode($subsDoc)->subs ?? null) as $x) {
                if (($x->on ?? null) === false || ! self::truthy($x->next ?? null) || ($n = self::diff($x->next, $today)) === null || $n > self::subRemind($x)) {
                    continue;
                }
                $biz = null;
                foreach (self::objects($meta->biz ?? null) as $b) {
                    if (self::truthy($x->biz ?? null) && ($b->id ?? null) === $x->biz) {
                        $biz = self::str($b->name ?? '');
                        break;
                    }
                }
                $L[] = ['kind' => 'sub', 'n' => $n, 'href' => '#subs',
                    'text' => self::join(['Renew '.self::str($x->name ?? ''), self::subPrice($x), self::lc(self::subPer($x)), $biz, self::day($x->next)]).' — '.self::countdown($n)];
            }
        }

        // Tool renewals in the library — renew − today ≤ 7.
        $libDoc = $this->store->get('wsy/main')['data'];
        if ($libDoc !== null) {
            foreach (self::objects(ManagerFilter::decode($libDoc)->items ?? null) as $i) {
                if (($i->kind ?? null) !== 'tool' || ! self::truthy($i->renew ?? null) || ($n = self::diff($i->renew, $today)) === null || $n > 7) {
                    continue;
                }
                $L[] = ['kind' => 'tool', 'n' => $n, 'href' => '#library/'.self::str($i->id ?? ''),
                    'text' => self::join([self::str($i->title ?? '').' renews', self::toolPrice($i), self::day($i->renew)]).' — '.self::countdown($n)];
            }
        }

        // Vision board target dates — due − today ≤ 3, not done; a business board only if the business still exists.
        $vbDoc = $this->store->get('wsv/main')['data'];
        if ($vbDoc !== null) {
            $bizIds = array_map(fn ($b) => $b->id ?? null, self::objects($meta->biz ?? null));
            foreach (self::objects(ManagerFilter::decode($vbDoc)->boards ?? null) as $b) {
                $hasBiz = self::truthy($b->biz ?? null);
                if (! self::truthy($b->due ?? null) || ($b->stage ?? null) === 'done' || ($hasBiz && ! in_array($b->biz, $bizIds, true))
                    || ($n = self::diff($b->due, $today)) === null || $n > 3) {
                    continue;
                }
                $L[] = ['kind' => 'board', 'n' => $n, 'href' => $hasBiz ? '#b/'.self::str($b->biz).'/vision/'.self::str($b->id ?? '') : '#vision/'.self::str($b->id ?? ''),
                    'text' => self::join(['Target date: '.self::str($b->title ?? ''), self::day($b->due)]).' — '.self::countdown($n)];
            }
        }

        // Staff test periods — sfDue(): status "test", testEnd − today ≤ 7.
        foreach (self::objects($staff->people ?? null) as $p) {
            if (($p->status ?? null) !== 'test' || ! self::truthy($p->testEnd ?? null) || ($n = self::diff($p->testEnd, $today)) === null || $n > 7) {
                continue;
            }
            $when = $n < 0 ? 'test ended '.($n === -1 ? 'yesterday' : (-$n).' days ago')
                : 'test ends '.($n === 0 ? 'today' : ($n === 1 ? 'tomorrow' : "in $n days"));
            $L[] = ['kind' => 'test', 'n' => $n, 'href' => '#staff/'.self::str($p->id ?? ''), 'text' => 'Decide for '.self::str($p->name ?? '')." ($when)"];
        }

        // Late to-dos — not done, due before today: one line.
        $late = [];
        foreach (self::objects($this->doc('wst/main')->items ?? null) as $t) {
            if (empty($t->done) && is_string($t->due ?? null) && $t->due !== '' && $t->due < $today) {
                $late[] = $t;
            }
        }
        if ($late) {
            usort($late, fn ($a, $b) => strcmp($a->due, $b->due));
            $names = array_map(fn ($t) => self::str($t->text ?? ''), array_slice($late, 0, 3));
            $more = count($late) > 3 ? ' and '.(count($late) - 3).' more' : '';
            $L[] = ['kind' => 'todos', 'n' => self::diff($late[0]->due, $today) ?? -1, 'href' => '#todos',
                'text' => count($late).' late to-do'.(count($late) === 1 ? '' : 's').': '.implode(', ', $names).$more];
        }

        usort($L, fn ($a, $b) => $a['n'] <=> $b['n']);   // late first (a stable sort, as in the app)

        return $L;
    }

    /** Weekly nudge (docs/05 §2): the Monday of this week if its review has no notes yet, else null. */
    public function reviewMissing(string $today): ?string
    {
        $t = self::date($today);
        $monday = $t->modify('-'.((int) $t->format('N') - 1).' days')->format('Y-m-d');   // the app's rvMon()
        $weeks = $this->doc('wsw/main')->weeks ?? null;
        $week = is_object($weeks) ? ($weeks->{$monday} ?? null) : null;
        foreach (is_object($week) ? get_object_vars($week) : [] as $k => $v) {
            if ($k !== 'at' && is_string($v) && trim($v) !== '') {
                return null;   // he wrote something ("good", "fix")
            }
        }

        return $monday;
    }

    // ---------- the app's own rules, line by line ----------

    /** payOk + payDue: the earliest pay day not marked paid (null = no pay schedule). */
    public static function payDue(object $p): ?string
    {
        $s = $p->paySch ?? null;
        if (($p->status ?? null) === 'left' || ! is_object($s) || ! self::truthy($s->from ?? null)
            || ! (($s->ev ?? null) === 'month' || self::payDays($s) > 0) || ! self::validDate($s->from)) {
            return null;
        }
        $paid = is_object($p->paid ?? null) ? $p->paid : new \stdClass;
        for ($i = 0; $i < 1200; $i++) {
            $d = self::payNth($s, $i);
            if (! self::truthy($paid->{$d} ?? null)) {
                return $d;
            }
        }

        return null;
    }

    public static function payDays(object $s): int
    {
        return match ($s->ev ?? null) {
            '15' => 15, '10' => 10, 'week' => 7,
            'n' => (int) max(1, min(365, (self::num($s->n ?? null) ?: 1))),
            default => 0,
        };
    }

    public static function payLead(object $s): int
    {
        return match ($s->ev ?? null) {
            'month' => 10, '15' => 5, '10' => 3, 'week' => 2,
            default => (int) max(1, min(10, round(self::payDays($s) / 3))),
        };
    }

    /** The i-th pay day: same day each month (capped to the month's last day), or every N days. */
    public static function payNth(object $s, int $i): string
    {
        $from = self::date($s->from);
        if (($s->ev ?? null) === 'month') {
            $first = $from->modify('first day of this month')->modify("+$i month");

            return $first->setDate((int) $first->format('Y'), (int) $first->format('n'), min((int) $from->format('j'), (int) $first->format('t')))->format('Y-m-d');
        }

        return $from->modify('+'.($i * self::payDays($s)).' days')->format('Y-m-d');
    }

    private static function payLabel(object $s): string
    {
        return ($s->ev ?? null) === 'n' ? 'Every '.self::payDays($s).' days'
            : (['month' => 'Every month', '15' => 'Every 15 days', '10' => 'Every 10 days', 'week' => 'Every week'][$s->ev ?? ''] ?? '');
    }

    /** suRem: x.remind >= 0 ? x.remind : 3 (with JavaScript's way of reading numbers). */
    private static function subRemind(object $x): float
    {
        if (! property_exists($x, 'remind')) {
            return 3;
        }
        $r = self::num($x->remind);

        return $r !== null && $r >= 0 ? $r : 3;
    }

    private static function subPrice(object $x): string
    {
        $price = $x->price ?? null;
        if (! self::truthy($price)) {
            return '';
        }

        return ($x->cur ?? null) === 'USD' ? '$'.self::str($price) : self::str($price).' DH';
    }

    private static function subPer(object $x): string
    {
        if (($x->per ?? null) === 'days') {
            return 'Every '.(self::truthy($x->n ?? null) ? self::str($x->n) : '30').' days';
        }

        return ['month' => 'Every month', 'year' => 'Every year', 'week' => 'Every week'][$x->per ?? ''] ?? 'Every month';
    }

    private static function toolPrice(object $i): string
    {
        $p = trim(self::str($i->price ?? ''));
        if ($p === '') {
            return '';
        }
        $c = self::truthy($i->cur ?? null) ? $i->cur : 'MAD';
        $per = self::truthy($i->per ?? null) ? $i->per : 'month';
        $money = $c === 'MAD' ? "$p DH" : (['USD' => '$', 'EUR' => '€'][$c] ?? '').$p;

        return $money.($per === 'month' ? ' a month' : ($per === 'year' ? ' a year' : ' one time'));
    }

    // ---------- small helpers ----------

    /** Days from today to $date (as the app's dDiff), or null when the date is not a real YYYY-MM-DD. */
    public static function diff(mixed $date, string $today): ?int
    {
        if (! is_string($date) || ! self::validDate($date)) {
            return null;
        }

        return (int) self::date($today)->diff(self::date($date))->format('%r%a');
    }

    /** A calendar date (no clock, no daylight-saving jumps). */
    private static function date(string $d): DateTimeImmutable
    {
        return new DateTimeImmutable($d, new DateTimeZone('UTC'));
    }

    private static function validDate(mixed $d): bool
    {
        return is_string($d) && preg_match('/^(\d{4})-(\d{2})-(\d{2})$/', $d, $m) && checkdate((int) $m[2], (int) $m[3], (int) $m[1]);
    }

    /** "Wed 31 Dec" */
    private static function day(string $d): string
    {
        return self::date($d)->format('D j M');
    }

    /** "3 days left", "Today", "1 day late" (the app's hmCd). */
    public static function countdown(int $n): string
    {
        if ($n === 0) {
            return 'Today';
        }
        $a = abs($n);

        return $a.' '.($a === 1 ? 'day' : 'days').' '.($n < 0 ? 'late' : 'left');
    }

    private function doc(string $path): object
    {
        return ManagerFilter::decode($this->store->get($path)['data']);
    }

    private static function objects(mixed $list): array
    {
        return is_array($list) ? array_values(array_filter($list, 'is_object')) : [];
    }

    /** JavaScript truthiness. */
    private static function truthy(mixed $v): bool
    {
        return ! ($v === null || $v === false || $v === 0 || $v === 0.0 || $v === '' || (is_float($v) && is_nan($v)));
    }

    /** JavaScript Number(v): null → 0, "" → 0, "12" → 12, anything else not a number → null (NaN). */
    private static function num(mixed $v): ?float
    {
        if ($v === null || $v === false || $v === '') {
            return 0.0;
        }
        if ($v === true) {
            return 1.0;
        }
        if (is_int($v) || is_float($v)) {
            return (float) $v;
        }
        if (is_string($v)) {
            $t = trim($v);

            return $t === '' ? 0.0 : (is_numeric($t) ? (float) $t : null);
        }

        return null;
    }

    private static function str(mixed $v): string
    {
        return is_scalar($v) ? (string) $v : '';
    }

    private static function lc(string $s): string
    {
        return $s === '' ? '' : mb_strtolower(mb_substr($s, 0, 1)).mb_substr($s, 1);
    }

    private static function join(array $parts): string
    {
        return implode(' · ', array_filter($parts, fn ($x) => $x !== null && $x !== ''));
    }
}
