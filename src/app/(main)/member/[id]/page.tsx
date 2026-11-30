"use client";

import { ActivityHistorySection } from "@/app/(main)/member/[id]/components/ActivityHistorySection";
import { HowItWorksSection } from "@/app/(main)/member/[id]/components/HowItWorksSection";
import { LoyaltyCardSection } from "@/app/(main)/member/[id]/components/LoyaltyCardSection";
import { getMemberPointsHistory } from "@/lib/api/member";
import { useMemberLoyalty } from "./MemberContext";
import { useEffect, useState } from "react";
import type { Paginated } from "@/types/domain";
import { themeCssVars } from "@/lib/theme";
import ClaimReminder from "./components/ClaimReminder";
import { Alert } from "@/app/components/shared/Alert";

const LOW_BALANCE_PESOS = 100;

export default function MemberPage() {
  const { memberLoyalty } = useMemberLoyalty();
  const [history, setHistory] = useState<Paginated | null>(null);
  const [isLoadingHistory, setIsLoadingHistory] = useState(true);

  const { theme } = memberLoyalty.shop.config;
  const themeVars = theme ? themeCssVars(theme) : undefined;

  useEffect(() => {
    async function fetchHistory() {
      const data = await getMemberPointsHistory(memberLoyalty.id);
      setHistory(data);
      setIsLoadingHistory(false);
    }

    if (memberLoyalty) {
      fetchHistory();
    }
  }, [memberLoyalty]);

  const minimumGoalPoints = memberLoyalty.loyaltyProgram.config.availableRewards
    .map((reward) => reward.goalPoints)
    .reduce((min, curr) => Math.min(min, curr), Infinity);
    
  const canClaimReward = memberLoyalty.points >= minimumGoalPoints;
  const walletBalance = memberLoyalty.walletBalance ?? 0;
  const isWalletBased = memberLoyalty.loyaltyProgram.type === "WALLET_BASED";
  const shouldPromptZeroWalletBalance =
    isWalletBased && walletBalance === 0;
  const shouldPromptLowWalletBalance =
    isWalletBased &&
    walletBalance > 0 &&
    walletBalance <= LOW_BALANCE_PESOS * 100;

  return (
    <div className="flex-1 relative overflow-hidden" style={themeVars}>
      <main className="h-full overflow-y-auto">
        <div className="grid gap-4 p-4">
          <ClaimReminder memberLoyalty={memberLoyalty} />
          {canClaimReward && <Alert
            variant="info"
            title="🎉 Your reward awaits."
            message="You've earned a reward. Claim it now! 🎁"
            dismissible
          />}
          {shouldPromptZeroWalletBalance && (
            <Alert
              variant="warning"
              title="Your wallet balance is zero"
              message="Top up your wallet now to keep earning points with every purchase."
              dismissible
            />
          )}
          {!shouldPromptZeroWalletBalance && shouldPromptLowWalletBalance && (
            <Alert
              variant="warning"
              title="Your wallet balance is low"
              message="Your balance is ₱100 or less. Top up soon to keep earning points with every purchase."
              dismissible
            />
          )}

          <LoyaltyCardSection />
          {!isLoadingHistory && history?.items.length === 0 && (
            <HowItWorksSection />
          )}
          <ActivityHistorySection history={history} isLoading={isLoadingHistory} />
        </div>
      </main>

      {/* bottom fade indicator */}
      <div
        className={[
          "pointer-events-none absolute bottom-0 left-0 right-0 h-15",
          "bg-gradient-to-t from-background via-background/75 via-background/30 to-transparent",
        ].join(" ")}
      />
    </div>
  );
}
