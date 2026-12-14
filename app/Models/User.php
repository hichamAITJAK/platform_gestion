<?php

namespace App\Models;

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

    /** A team user: Manager or Partner (app v128). */
    public function isTeam(): bool
    {
        return in_array($this->role, ['manager', 'partner'], true);
    }

    /**
     * What the page gets in <meta name="ws-user"> and GET /api/me. For a team user: id and mid are their
     * Team page member id (ws/meta.team.members[].id, also the "by" on the Finances entries they add),
     * role = "manager" or "partner".
     */
    public function wsUser(): array
    {
        if ($this->isOwner()) {
            return ['id' => $this->id, 'name' => $this->name, 'role' => $this->role];
        }
        $mid = (string) $this->member_id;

        $me = ['id' => $mid, 'mid' => $mid, 'name' => $this->name, 'role' => $this->role === 'partner' ? 'partner' : 'manager'];
        if (\App\Services\ManagerFilter::hasPersonal($this)) {
            $me['per'] = true;   // Karim shared his Personal expenses with this manager (14 Dec 2026)
        }

        return $me;
    }
}
