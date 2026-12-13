<?php

namespace Tests;

use Illuminate\Foundation\Testing\TestCase as BaseTestCase;

abstract class TestCase extends BaseTestCase
{
    protected function setUp(): void
    {
        parent::setUp();
        // Tests never write into the real backup folder (workspace:housekeeping runs a backup).
        config(['workspace.backup.dir' => storage_path('framework/testing/backups')]);
    }
}
