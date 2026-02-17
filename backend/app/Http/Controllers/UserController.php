<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreUserRequest;
use App\Http\Requests\UpdateUserRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use Exception;
use Illuminate\Http\Request;

class UserController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        // $currentPage = $request->query('current_page')?? 1 ;
        // $regPerPag =3;
        // $skip = ($currentPage - 1) * $regPerPag;
        // $users = User::skip($skip)->take($regPerPag)->orderByDesc('id')->get();
        // return response()->json($users->toResourceCollection(), 200);
        $users = User::orderByDesc('id')->paginate(3);

        return UserResource::collection($users);
    }

    /**
     * Store a newly created resource in storage.
     */
 public function store(StoreUserRequest $request)
{
    $data = $request->validated();

    try {
        $user = User::create($data);

        return response()->json([
            'message' => 'Usuário criado com sucesso!',
            // O resolve() garante que APENAS o que está no Resource seja enviado
            'data'    => (new UserResource($user))->resolve(),
        ], 201);

    } catch (\Exception $ex) {
        return response()->json([
            'message' => 'Erro interno no servidor',
            'error'   => $ex->getMessage(),
        ], 500);
    }
}
    /**
     * Display the specified resource.
     */
public function show(string $id)
{
    try {
        $user = User::findOrFail($id);

        // Retornamos o Resource em vez do Model puro
        return new UserResource($user);

    } catch (\Exception $ex) {
        return response()->json(['message' => 'Usuário não encontrado'], 404);
    }
}

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateUserRequest $request, string $id)
    {
        $data = $request->validated();
        try {
            $user = new User;
            $user->fill($data);
            $user->save();

            return response()->json($user, 201);
        } catch (\Exception $ex) {
            return response()->json([
                'message' => 'Falha ao atualizar o usuário',
                'error' => $ex->getMessage(),
            ], 400);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        try {
            $removed = User::destroy($id);
            if (! $removed) {
                throw new Exception;
            }

            return response()->json(['message' => 'Usuário deletado com sucesso'], 204);
        } catch (\Exception $ex) {
            return response()->json([
                'message' => 'Falha ao deletar o usuário',
                'error' => $ex->getMessage(),
            ], 400);
        }
    }
}
