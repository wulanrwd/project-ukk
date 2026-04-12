<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\KopsisMenu;
use Illuminate\Support\Facades\Storage;

class KopsisMenuController extends Controller
{
    /**
     * GET /api/admin/kopsis-menus
     * List all kopsis menus (including inactive) for admin management.
     */
    public function index()
    {
        $user = auth()->user();
        if ($user->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized. Super Admin only.'], 403);
        }

        $menus = KopsisMenu::latest()->get();
        return response()->json($menus);
    }

    /**
     * POST /api/admin/kopsis-menus
     * Create a new kopsis menu item.
     */
    public function store(Request $request)
    {
        $user = auth()->user();
        if ($user->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized. Super Admin only.'], 403);
        }

        $request->validate([
            'name'            => 'required|string|max:255',
            'description'     => 'nullable|string',
            'image'           => 'nullable|image|mimes:jpeg,png,jpg|max:2048',
            'points_required' => 'required|integer|min:1',
            'stock'           => 'required|integer|min:-1',
            'is_active'       => 'boolean',
        ]);

        $imagePath = null;
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('kopsis', 'public');
        }

        $menu = KopsisMenu::create([
            'name'            => $request->name,
            'description'     => $request->description,
            'image_path'      => $imagePath,
            'points_required' => $request->points_required,
            'stock'           => $request->stock ?? -1,
            'is_active'       => $request->is_active ?? true,
        ]);

        return response()->json([
            'message' => 'Menu kopsis berhasil ditambahkan',
            'menu'    => $menu,
        ], 201);
    }

    /**
     * PUT /api/admin/kopsis-menus/{id}
     * Update an existing kopsis menu item.
     */
    public function update(Request $request, $id)
    {
        $user = auth()->user();
        if ($user->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized. Super Admin only.'], 403);
        }

        $menu = KopsisMenu::findOrFail($id);

        $request->validate([
            'name'            => 'sometimes|string|max:255',
            'description'     => 'nullable|string',
            'image'           => 'nullable|image|mimes:jpeg,png,jpg|max:2048',
            'points_required' => 'sometimes|integer|min:1',
            'stock'           => 'sometimes|integer|min:-1',
            'is_active'       => 'sometimes|boolean',
        ]);

        $data = $request->only(['name', 'description', 'points_required', 'stock', 'is_active']);

        if ($request->hasFile('image')) {
            // Delete old image if exists
            if ($menu->image_path) {
                Storage::disk('public')->delete($menu->image_path);
            }
            $data['image_path'] = $request->file('image')->store('kopsis', 'public');
        }

        $menu->update($data);

        return response()->json([
            'message' => 'Menu kopsis berhasil diperbarui',
            'menu'    => $menu->fresh(),
        ]);
    }

    /**
     * DELETE /api/admin/kopsis-menus/{id}
     * Delete a kopsis menu item.
     */
    public function destroy($id)
    {
        $user = auth()->user();
        if ($user->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized. Super Admin only.'], 403);
        }

        $menu = KopsisMenu::findOrFail($id);

        if ($menu->image_path) {
            Storage::disk('public')->delete($menu->image_path);
        }

        $menu->delete();

        return response()->json(['message' => 'Menu kopsis berhasil dihapus']);
    }
}
