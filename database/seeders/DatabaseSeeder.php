<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Nothing to seed. The owner account is made with `php artisan workspace:owner`
        // (Karim types his own password), and the data comes from `workspace:import` (step 3).
    }
}
