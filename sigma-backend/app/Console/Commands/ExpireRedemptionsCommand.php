<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\Redemption;
use App\Services\PointService;
use Carbon\Carbon;

class ExpireRedemptionsCommand extends Command
{
    protected $signature = 'redemptions:expire';
    protected $description = 'Expire pending redemptions past their expiry time and refund points';

    public function handle(PointService $pointService)
    {
        $expired = Redemption::where('status', 'pending')
            ->where('expires_at', '<', Carbon::now())
            ->get();

        $count = 0;
        foreach ($expired as $redemption) {
            $pointService->refundRedemption($redemption);
            $count++;
        }

        $this->info("Expired and refunded {$count} redemption(s).");
        return Command::SUCCESS;
    }
}
