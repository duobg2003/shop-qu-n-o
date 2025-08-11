<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class OrderController extends Controller
{
    // Phương thức để tạo đơn hàng
    public function create(Request $request)
    {
        // Xác thực người dùng
        $user = Auth::user();
        if (!$user) {
            return response()->json(['message' => 'User not authenticated'], 401);
        }

        // Validate dữ liệu từ yêu cầu
        $validatedData = $request->validate([
            'cartItems' => 'required|array', // Dữ liệu giỏ hàng phải là một mảng
            'note' => 'nullable|string', // Ghi chú không bắt buộc
        ]);

        // Lưu từng sản phẩm trong giỏ hàng vào bảng orders
        $totalAmount = 0; // Khởi tạo tổng số tiền
        foreach ($validatedData['cartItems'] as $item) {
            $order = Order::create([
                'user_id' => $user->id,
                'stock_id' => $item['stock_id'],
                'quantity' => $item['quantity'],
                'note' => $validatedData['note'],
                'status' => 'pending', // Trạng thái ban đầu
                'total_amount' => $item['quantity'] * $item['price'], // Tính tổng số tiền cho từng sản phẩm
            ]);
            $totalAmount += $order->total_amount; // Cập nhật tổng số tiền
        }

        return response()->json(['message' => 'Order created successfully', 'total_amount' => $totalAmount], 201);
    }

    // Phương thức để xem tất cả đơn hàng của người dùng



    public function savePaymentInfo(Request $request)
    {
        // Xác thực người dùng
        if (!Auth::check()) {
            return response()->json(['error' => 'Unauthenticated.'], 401);
        }

        // Xác thực dữ liệu đầu vào
        $request->validate([
            'amount' => 'required|numeric',
            'payment_method' => 'required|string',
            // Các trường cần thiết khác
        ]);

        try {
// Logic để lưu thông tin thanh toán
            // Ví dụ: Lưu vào bảng payments
            $payment = new Payment();
            $payment->user_id = Auth::id();
            $payment->amount = $request->amount;
            $payment->payment_method = $request->payment_method;
            // Thêm các thông tin cần thiết khác
            $payment->save();

            return response()->json(['message' => 'Payment information saved successfully'], 200);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error saving payment information: ' . $e->getMessage()], 500);
        }
    }


    // Phương thức để admin cập nhật trạng thái đơn hàng

}
