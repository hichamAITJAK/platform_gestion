<?php

namespace App\Mail;

use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;

/** Sunday 18:00 — this week's review has no notes yet (docs/05 §2). */
class WeeklyReviewNudge extends Mailable
{
    public function envelope(): Envelope
    {
        return new Envelope(subject: 'Your weekly review is waiting');
    }

    public function content(): Content
    {
        return new Content(view: 'emails.weekly', text: 'emails.weekly-text', with: ['url' => rtrim(config('app.url'), '/').'/#review']);
    }
}
