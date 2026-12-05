import type { Metadata } from "next";
import "@/app/globals.css";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export const metadata: Metadata = {
  title: "SperX",
  description: "SperX App",
};

export default function FullLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex-1 relative overflow-hidden">
      <main className="h-full overflow-y-auto">{children}</main>
    </div>
  );
}
