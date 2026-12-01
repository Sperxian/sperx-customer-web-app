"use client";

import { BadgeCheckIcon } from "lucide-react";
import { DynamicIcon, iconNames } from "lucide-react/dynamic";
import { useMemberLoyalty } from "../../(main)/member/[id]/MemberContext";
import { StampBasedConfig } from "@/types/loyalty-program.types";

export type IconName = (typeof iconNames)[number];

export function normalizeStampIcon(icon?: string): IconName {
  if (!icon) return "badge-check";
  return iconNames.includes(icon as IconName) ? (icon as IconName) : "badge-check";
}

interface Props {
  filled?: boolean;
  icon?: string;
  size?: number;
}

/**
 * @deprecated Use `LoyaltyStamp` instead. This component is kept for backward compatibility.
 */
export function MemberLoyaltyStamp({ filled = false, size = 20 }: Props) {
  const { memberLoyalty } = useMemberLoyalty();
  const { stampIcon } = memberLoyalty.loyaltyProgram.config as StampBasedConfig;

  return (
    <LoyaltyStamp filled={filled} size={size} icon={stampIcon as IconName} />
  );
}

export function LoyaltyStamp({ filled = false, size = 20, icon }: Props) {
  const normalizedIcon = normalizeStampIcon(icon);
  const color = filled ? "var(--secondary)" : "var(--primary-lighter)";

  return (
    <DynamicIcon
      name={normalizedIcon}
      fallback={() => <BadgeCheckIcon />}
      color={color}
      size={size}
    />
  );
}
