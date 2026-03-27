<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Category extends Model
{
    use HasFactory;

    protected $fillable = ['name', 'requires_photo', 'handled_by'];

    public function reports()
    {
        return $this->hasMany(Report::class);
    }
}
