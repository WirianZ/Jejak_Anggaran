<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class Faq extends Model
{
    protected $table = 'faq';

    protected $primaryKey = 'id_faq';

    public $timestamps = false; // tabel faq tidak punya created_at / updated_at

    protected $fillable = ['pertanyaan', 'jawaban', 'urutan', 'tampil'];

    protected function casts(): array
    {
        return [
            'tampil' => 'boolean',
            'urutan' => 'integer',
        ];
    }

    /** Urutan tampil; bila urutan sama, yang lebih dulu dibuat di atas. */
    public function scopeUrut(Builder $query): Builder
    {
        return $query->orderBy('urutan')->orderBy('id_faq');
    }

    /** Data untuk bagian FAQ di landing page: hanya yang berstatus tampil. */
    public static function untukLanding(): array
    {
        return static::where('tampil', true)->urut()->get()
            ->map(fn (Faq $f) => ['id' => $f->id_faq, 'pertanyaan' => $f->pertanyaan, 'jawaban' => $f->jawaban])
            ->values()
            ->all();
    }
}
