<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class TeacherRole extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'role_type',
        'kelas_diampu',
        'mata_pelajaran',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
