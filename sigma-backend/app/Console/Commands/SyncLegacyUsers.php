<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Exception;

class SyncLegacyUsers extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'sync:legacy-users';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Migrate data from legacy user and petugas tables into the new users table';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info("Starting migration of legacy users...");

        try {
            // Check if user table exists
            if (DB::getSchemaBuilder()->hasTable('user')) {
                $siswas = DB::table('user')->get();
                $countUser = 0;
                foreach ($siswas as $siswa) {
                    $existing = User::where('identifier', $siswa->username)->first();
                    if (!$existing) {
                        User::create([
                            'name' => $siswa->nama,
                            'identifier' => $siswa->username,
                            'password' => Hash::make($siswa->password),
                            'role' => 'student',
                        ]);
                        $countUser++;
                    }
                }
                $this->info("Migrated {$countUser} students from 'user' table.");
            } else {
                $this->warn("Table 'user' does not exist.");
            }

            // Check if petugas table exists
            if (DB::getSchemaBuilder()->hasTable('petugas')) {
                $petugasList = DB::table('petugas')->get();
                $countPetugas = 0;
                foreach ($petugasList as $p) {
                    $existing = User::where('identifier', $p->username)->first();
                    if (!$existing) {
                        User::create([
                            'name' => $p->nama_petugas,
                            'identifier' => $p->username,
                            'password' => Hash::make($p->password),
                            'role' => $p->level === 'admin' ? 'tatib' : 'teacher', 
                        ]);
                        $countPetugas++;
                    }
                }
                $this->info("Migrated {$countPetugas} staff from 'petugas' table.");
            } else {
                $this->warn("Table 'petugas' does not exist.");
            }

            $this->info("Legacy user migration completed successfully.");

        } catch (Exception $e) {
            $this->error("An error occurred: " . $e->getMessage());
        }
    }
}
