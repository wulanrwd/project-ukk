<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class SetAdminPassword extends Command
{
    protected $signature = 'admin:set-pw';
    protected $description = 'Set specific admin password and role';

    public function handle()
    {
        $user = User::where('identifier', 'admin')->first();
        if ($user) {
            $user->password = Hash::make('admin123');
            $user->role = 'tatib';
            $user->save();
            $this->info('Admin password updated to admin123 and role set to tatib.');
        } else {
            $this->error('User with identifier "admin" not found.');
        }
    }
}
