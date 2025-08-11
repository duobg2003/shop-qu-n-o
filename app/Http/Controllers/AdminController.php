<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AdminController extends Controller
{
    public function getCategories()
    {
        return response()->json(Category::all());
    }

    public function getOrders()
    {
        return response()->json(Order::with('user')->get());
    }

    public function getProducts()
    {
        return response()->json(Product::all());
    }

    public function getUsers()
    {
        return response()->json(User::all());
    }

    public function getOrderTrends()
    {
        $trends = Order::select(DB::raw('DATE(created_at) as date'), DB::raw('count(*) as count'))
            ->groupBy('date')
            ->orderBy('date', 'asc')
            ->get();
        return response()->json($trends);
    }
}
