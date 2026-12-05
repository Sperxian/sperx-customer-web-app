import { LoaderCircleIcon } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex flex-col items-center py-8 m-auto w-[75%] gap-8 mt-[64px]">
      <div className="flex flex-col items-center gap-0 w-[75%]">
        <h1 className="text-3xl">Welcome</h1>
      </div>

      <div className="w-full flex items-center justify-start gap-4 rounded-xl bg-primary p-4 mt-8">
        <LoaderCircleIcon
          size={32}
          className="animate-spin aspect-square text-secondary/80 rounded-xl"
        />
        <p className="text-md text-bold text-white">Loading your membership...</p>
      </div>
    </div>
  );
}
