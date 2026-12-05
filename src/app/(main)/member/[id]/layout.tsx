import { AppHeader } from "@/app/(main)/member/[id]/components/AppHeader";
import { getMemberLoyalty } from "@/lib/api/member";
import { MemberLoyaltyContextProvider } from "./MemberContext";
import { notFound } from "next/navigation";
import { isAxiosError } from "axios";
import ForbiddenMemberLoyaltyContent from "@/app/(main)/member/[id]/components/ForbiddenMemberLoyaltyContent";
import "@/app/globals.css";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default async function MemberLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{
    id: string;
  }>;
}>) {
  const { id: memberId } = await params;
  let memberLoyalty = null;
  try {
    memberLoyalty = await getMemberLoyalty(memberId);
  } catch (error) {
    if (isAxiosError(error) && error.response?.status === 403) {
      return <ForbiddenMemberLoyaltyContent />;
    }
  }

  if (!memberLoyalty) {
    return notFound();
  }

  return (
    <MemberLoyaltyContextProvider value={memberLoyalty}>
      <AppHeader />
      {children}
    </MemberLoyaltyContextProvider>
  );
}
