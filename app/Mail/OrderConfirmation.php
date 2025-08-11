<?php

namespace App\Mail;

use App\Models\Order;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class OrderConfirmation extends Mailable
{
    use Queueable, SerializesModels;

    public $order;

    public function __construct(Order $order)
    {
        $this->order = $order;
    }

    public function build()
    {
        return $this->markdown('emails.order-confirmation')
                    ->subject('Cảm ơn bạn đã đặt - Đơn hàng #' . $this->order->id)
                    ->with([
                        'order' => $this->order,
                    ]);
    }
}
