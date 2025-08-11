<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Order Confirmation</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            background-color: #f9f9f9;
            margin: 0;
            padding: 0;
        }

        .container {
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
        }

        .header,
        .order-info,
        .product-details {
            text-align: center;
            padding: 20px;
            background-color: #ffffff;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            margin-top: 20px;
        }

        .header {
            margin-top: 0;
        }

        h2 {
            font-size: 18px;
            color: #2c3e50;
            margin-bottom: 15px;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            font-size: 14px;
        }

        th,
        td {
            padding: 8px;
        }

        th {
            text-align: left;
            color: #2c3e50;
            background-color: #f1f1f1;
            padding: 10px;
        }

        td {
            border-bottom: 1px solid #eee;
        }

        .price {
            color: #e74c3c;
            font-weight: bold;
            text-align: right;
        }

        .bold {
            font-weight: bold;
            color: #555;
        }

        .quantity {
            text-align: center;
        }

        .footer {
            text-align: center;
            margin-top: 20px;
            font-size: 14px;
            color: #555;
        }

        .button {
            display: inline-block;
            padding: 10px 20px;
            background-color: #3490dc;
            color: #ffffff;
            text-decoration: none;
            border-radius: 5px;
            margin-top: 20px;
        }

        .button:hover {
            background-color: #2779bd;
        }
    </style>
</head>

<body>
    <div class="container">
        <div class="header">
            <p style="font-size: 16px; color: #555;">Cảm ơn bạn đã đặt hàng tại
                <strong>Trung Thức Shop</strong>! Dưới đây là chi tiết đơn hàng của bạn:
            </p>
        </div>

        <div class="order-info">
            <h2>Thông tin đơn hàng</h2>
            <table>
                <tr>
                    <td class="bold">Mã đơn hàng:</td>
                    <td>{{ $order->id }}</td>
                </tr>
                <tr>
                    <td class="bold">Tổng tiền:</td>
                    <td class="price">{{ number_format($order->amount, 0, ',', '.') }} VNĐ</td>
                </tr>
                <tr>
                    <td class="bold">Trạng thái:</td>
                    <td>{{ ucfirst($order->status == 'pending' ? 'Đang chờ xử lý' : $order->status) }}</td>
                </tr>
                <tr>
                    <td class="bold">Ngày đặt:</td>
                    <td>{{ $order->created_at->format('d/m/Y H:i') }}</td>
                </tr>
            </table>
        </div>

        <div class="product-details">
            <h2>Chi tiết sản phẩm</h2>
            <table>
                <thead>
                    <tr>
                        <th>Sản phẩm</th>
                        <th class="quantity">Số lượng</th>
                        <th>Giá</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach ($order->orderItems as $item)
                        <tr>
                            <td>{{ $item->product->name ?? 'N/A' }}</td>
                            <td class="quantity">{{ $item->quantity }}</td>
                            <td class="price">{{ number_format($item->price, 0, ',', '.') }} VNĐ</td>
                        </tr>
                    @endforeach
                </tbody>
            </table>
        </div>

        <a href="{{ url('/orders/' . $order->id) }}" class="button">Xem đơn hàng</a>

        <div class="footer">
            <p>Cảm ơn bạn đã mua sắm tại cửa hàng của chúng tôi!</p>
            <p>Trân trọng,<br><strong>{{ config('app.name') }}</strong></p>
        </div>
    </div>
</body>

</html>
