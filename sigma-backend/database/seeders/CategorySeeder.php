<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Category;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            [
                'name' => 'Fasilitas',
                'requires_photo' => true,
                'handled_by' => 'sarpras',
            ],
            [
                'name' => 'Bullying',
                'requires_photo' => false,
                'handled_by' => 'bk',
            ],
            [
                'name' => 'Ketertiban',
                'requires_photo' => false,
                'handled_by' => 'tatib',
            ],
            [
                'name' => 'Kebersihan',
                'requires_photo' => true,
                'handled_by' => 'sarpras',
            ],
            [
                'name' => 'Organisasi',
                'requires_photo' => false,
                'handled_by' => 'osis',
            ],
            [
                'name' => 'Lainnya',
                'requires_photo' => false,
                'handled_by' => 'admin',
            ],
        ];

        foreach ($categories as $category) {
            Category::updateOrCreate(
                ['name' => $category['name']],
                $category
            );
        }
    }
}
