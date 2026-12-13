<?php

namespace App\Models;

use App\Services\ManagerFilter;
use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Fortify\TwoFactorAuthenticatable;

class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasFactory, Notifiable, TwoFactorAuthenticatable;

    protected $fillable = ['name', 'email', 'password', 'role', 'member_id', 'active', 'last_login_at'];

    protected $hidden = ['password', 'remember_token', 'two_factor_secret', 'two_factor_recovery_codes'];

    protected function casts(): array
    {
        return [
            'password' => 'hashed',
            'active' => 'boolean',
            'last_login_at' => 'datetime',
            'two_factor_confirmed_at' => 'datetime',
        ];
    }

    public function isOwner(): bool
    {
        return $this->role === 'owner';
    }

    /**
     * What the page gets in <meta name="ws-user"> and GET /api/me. For a manager: id and mid are their
     * Team page member id (ws/meta.team.members[].id, also the "by" on the Finances entries they add),
     * ro = the Finances businesses shared with them as "Partner · view only".
     */
    public function wsUser(): array
    {
        if ($this->isOwner()) {
            return ['id' => $this->id, 'name' => $this->name, 'role' => $this->role];
        }
        $mid = (string) $this->member_id;

        return ['id' => $mid, 'mid' => $mid, 'name' => $this->name, 'role' => $this->role,
            'ro' => app(ManagerFilter::class)->access($this)['ro']];
    }
}
