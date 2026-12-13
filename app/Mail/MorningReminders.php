<?php

namespace App\Mail;

use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;

/** 08:00 — the morning list (docs/05 §1): one e-mail, only when something is due. */
class MorningReminders extends Mailable
{
    /** @param  list<array{kind: string, n: int, text: string, href: string}>  $items */
    public function __construct(public array $items) {}

    public function envelope(): Envelope
    {
        $n = count($this->items);

        return new Envelope(subject: 'Today in your workspace — '.$n.' '.($n === 1 ? 'thing' : 'things'));
    }

    public function content(): Content
    {
        return new Content(view: 'emails.morning', text: 'emails.morning-text', with: ['base' => rtrim(config('app.url'), '/').'/']);
    }
}
