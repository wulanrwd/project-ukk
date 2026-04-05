<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class VerifyUserStatus
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        if ($user && in_array($user->role, ['student', 'teacher']) && $user->status !== 'verified') {
            return response()->json([
                'message' => 'Profil Anda belum diverifikasi atau tidak lengkap. Anda tidak dapat melakukan aksi ini.'
            ], 403);
        }

        return $next($request);
    }
}
