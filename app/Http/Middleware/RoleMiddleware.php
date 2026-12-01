<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class RoleMiddleware
{
    public function handle(Request $request, Closure $next, string $group)
    {
        $user = $request->user();

        $allowed = $group === 'pegawai' ? $user->isPegawai() : ! $user->isPegawai();

        if (! $allowed) {
            return redirect($user->dashboardUrl());
        }

        return $next($request);
    }
}