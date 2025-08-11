<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('orders', function (Blueprint $table) {
            $table->unsignedBigInteger('id')->primary(); // Đổi thành unsignedBigInteger
            $table->unsignedInteger('user_id')->index();
            $table->unsignedInteger('stock_id')->index();
            $table->integer('quantity');
            $table->string('note')->nullable();
            $table->string('status');
            $table->timestamps();

            // Thêm ràng buộc khóa ngoại
            $table->foreign('user_id')->references('id')->on('users')->onDelete('cascade');
            $table->foreign('stock_id')->references('id')->on('stocks')->onDelete('cascade');
        });

        // Chèn dữ liệu mẫu khi ở chế độ debug
        if (config('app.debug') == true) {
            DB::table('orders')->insert([
                [
                    'id' => 1, // Đặt id cho order
                    'user_id' => 3,
                    'stock_id' => 1,
                    'quantity' => 1,
                    'note' => null,
                    'status' => 'completed',
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
            ]);
        }
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('orders');
    }
};
