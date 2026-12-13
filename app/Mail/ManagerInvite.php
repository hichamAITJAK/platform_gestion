<?php

namespace App\Mail;

use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;

/** The "set your password" e-mail a new team leader gets (TeamSync). */
class ManagerInvite extends Mailable
{
    public function __construct(public string $name, public string $url) {}

    public function envelope(): Envelope
    {
        return new Envelope(subject: "Karim's Workspace: set your password");
    }

    public function content(): Content
    {
        return new Content(view: 'emails.invite', text: 'emails.invite-text');
    }
}
