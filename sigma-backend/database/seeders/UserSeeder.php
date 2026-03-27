<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        // Reporter user
        User::updateOrCreate(
            ['identifier' => 'asep123'],
            [
                'name' => 'Asep Jembatan Ancol',
                'identifier' => 'asep123',
                'email' => 'asep@sekolah.sch.id',
                'password' => Hash::make('asep123'),
                'role' => 'student',
            ]
        );

        // Main Admin
        User::updateOrCreate(
            ['identifier' => 'admin'],
            [
                'name' => 'Administrator',
                'identifier' => 'admin',
                'email' => 'admin@sekolah.sch.id',
                'password' => Hash::make('admin123'),
                'role' => 'admin',
            ]
        );

        // Tatib (Tata Tertib / Ketertiban)
        User::updateOrCreate(
            ['identifier' => 'tatib'],
            [
                'name' => 'Pak Tatib',
                'identifier' => 'tatib',
                'email' => 'tatib@sekolah.sch.id',
                'password' => Hash::make('tatib123'),
                'role' => 'tatib',
            ]
        );

        // BK (Bimbingan Konseling)
        User::updateOrCreate(
            ['identifier' => 'bk'],
            [
                'name' => 'Bu BK',
                'identifier' => 'bk',
                'email' => 'bk@sekolah.sch.id',
                'password' => Hash::make('bk123'),
                'role' => 'bk',
            ]
        );

        // Sarpras (Sarana Prasarana)
        User::updateOrCreate(
            ['identifier' => 'sarpras'],
            [
                'name' => 'Pak Sarpras',
                'identifier' => 'sarpras',
                'email' => 'sarpras@sekolah.sch.id',
                'password' => Hash::make('sarpras123'),
                'role' => 'sarpras',
            ]
        );

        // OSIS
        User::updateOrCreate(
            ['identifier' => 'osis'],
            [
                'name' => 'Ketua OSIS',
                'identifier' => 'osis',
                'email' => 'osis@sekolah.sch.id',
                'password' => Hash::make('osis123'),
                'role' => 'osis',
            ]
        );
    }
}
