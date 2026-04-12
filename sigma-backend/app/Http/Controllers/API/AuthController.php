<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

use App\Models\User;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $request->validate([
            'identifier' => 'required|string',
            'password'   => 'required|string',
        ]);

        $user = User::where('identifier', $request->identifier)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json(['message' => 'Username atau password salah.'], 401);
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'access_token' => $token,
            'token_type'   => 'Bearer',
            'user'         => $user
        ]);
    }

    public function register(Request $request)
    {
        $request->validate([
            'name'       => 'required|string|max:255',
            'identifier' => 'required|string|max:255|unique:users,identifier',
            'email'      => 'nullable|email|max:255|unique:users,email',
            'password'   => 'required|string|min:6|confirmed',
            'role'       => ['nullable', Rule::in(['student', 'teacher'])],
        ]);

        $user = User::create([
            'name'       => $request->name,
            'identifier' => $request->identifier,
            'email'      => $request->email,
            'password'   => Hash::make($request->password),
            'role'       => $request->role ?? 'student',
            'status'     => 'pending',
        ]);

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message'      => 'Registrasi berhasil!',
            'access_token' => $token,
            'token_type'   => 'Bearer',
            'user'         => $user,
        ], 201);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();
        return response()->json(['message' => 'Logged out successfully']);
    }

    public function updateProfile(Request $request)
    {
        $user = $request->user();

        // Base validation rules
        $rules = [
            'email'      => ['sometimes', 'nullable', 'email', 'max:255', Rule::unique('users')->ignore($user->id)],
            'identifier' => ['sometimes', 'string', 'max:255', Rule::unique('users')->ignore($user->id)],
            'password'   => 'sometimes|nullable|string|min:6',
        ];

        // Conditional validation
        if ($user->status !== 'verified') {
            $rules['name'] = 'sometimes|string|max:255|regex:/^[a-zA-Z\s]+$/|min:3';
            if ($user->role === 'student') {
                $rules['kelas'] = 'required|string|max:255';
                $rules['jurusan'] = 'required|string|max:255';
            } elseif ($user->role === 'teacher') {
                $rules['roles'] = 'required|array';
                $rules['roles.*'] = Rule::in(['wali_kelas', 'guru_mapel']);
                
                $rules['kelas_diampu'] = [
                    'nullable',
                    'string',
                    'max:255',
                    function ($attribute, $value, $fail) use ($request) {
                        $roles = $request->input('roles', []);
                        if (in_array('wali_kelas', $roles) && empty($value)) {
                            $fail('Kelas diampu wajib diisi jika peran mencakup Wali Kelas.');
                        }
                    }
                ];

                $rules['mata_pelajaran'] = [
                    'nullable',
                    'string',
                    'max:255',
                    function ($attribute, $value, $fail) use ($request) {
                        $roles = $request->input('roles', []);
                        if (in_array('guru_mapel', $roles) && empty($value)) {
                            $fail('Mata pelajaran wajib diisi jika peran mencakup Guru Mapel.');
                        }
                    }
                ];
            }
        }

        $request->validate($rules);

        $data = $request->only(['email', 'identifier']);

        if ($user->status !== 'verified') {
            if ($request->has('name')) $data['name'] = $request->name;
            if ($user->role === 'student') {
                if ($request->has('kelas')) $data['kelas'] = $request->kelas;
                if ($request->has('jurusan')) $data['jurusan'] = $request->jurusan;
            }
            
            // Re-eval pending status when updating profile (optional since default is pending)
            $data['status'] = 'pending'; 
        }

        if ($request->filled('password')) {
            $data['password'] = Hash::make($request->password);
        }

        $user->update($data);

        // Handle Teacher Roles 
        if ($user->status !== 'verified' && $user->role === 'teacher' && $request->has('roles')) {
            // Delete existing roles
            $user->teacherRoles()->delete();
            
            foreach ($request->roles as $role) {
                $user->teacherRoles()->create([
                    'role_type' => $role,
                    'kelas_diampu' => $role === 'wali_kelas' ? $request->kelas_diampu : null,
                    'mata_pelajaran' => $role === 'guru_mapel' ? $request->mata_pelajaran : null,
                ]);
            }
        }

        \App\Models\ActivityLog::create([
            'user_id' => $user->id,
            'action' => 'update_profile',
            'description' => 'Memperbarui profil data.'
        ]);

        return response()->json([
            'message' => 'Profil berhasil diperbarui',
            'user'    => clone $user->fresh()->load('teacherRoles')
        ]);
    }

    public function uploadProfilePhoto(Request $request)
    {
        $request->validate([
            'photo' => 'required|image|mimes:jpeg,png,jpg|max:2048',
        ]);

        $user = $request->user();

        if ($user->profile_photo) {
            \Illuminate\Support\Facades\Storage::disk('public')->delete($user->profile_photo);
        }

        $path = $request->file('photo')->store('profile_photos', 'public');
        $user->update(['profile_photo' => $path]);

        return response()->json([
            'message' => 'Foto profil berhasil diperbarui',
            'user'    => $user->fresh()
        ]);
    }
}
