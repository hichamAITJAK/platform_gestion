<?php

namespace App\Mail;

use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;

/** "Choose a new password" e-mail (Forgot your password? on the sign-in page). */
class PasswordResetLink extends Mailable
{
    public function __construct(public string $name, public string $url) {}

    public function envelope(): Envelope
    {
        return new Envelope(subject: "Karim's Workspace: choose a new password");
    }

    public function content(): Content
    {
        return new Content(view: 'emails.reset', text: 'emails.reset-text');
    }
}
