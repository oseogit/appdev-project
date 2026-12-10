<?php

namespace App\Http\Controllers;

use App\Models\CustomerServicePreference;
use App\Models\Service;
use Illuminate\Http\Request;

class CustomerServicePreferenceController extends Controller
{
    public function index(Request $request)
    {
        return CustomerServicePreference::with('service')
            ->where('user_id', $request->user()->id)
            ->get();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'service_ids' => ['required', 'array', 'min:1'],
            'service_ids.*' => ['required', 'integer', 'distinct', 'exists:services,id'],
        ]);

        $user = $request->user();

        $activeServiceIds = Service::whereIn('id', $validated['service_ids'])
            ->where('is_active', true)
            ->pluck('id')
            ->all();

        if (count($activeServiceIds) !== count($validated['service_ids'])) {
            return response()->json([
                'message' => 'One or more selected services are unavailable.',
            ], 422);
        }

        CustomerServicePreference::where('user_id', $user->id)->delete();

        foreach ($activeServiceIds as $serviceId) {
            CustomerServicePreference::create([
                'user_id' => $user->id,
                'service_id' => $serviceId,
            ]);
        }

        return response()->json([
            'message' => 'Preferred services saved successfully.',
            'preferences' => CustomerServicePreference::with('service')
                ->where('user_id', $user->id)
                ->get(),
        ], 201);
    }
}
