import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

export function SiteLogo({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Link href="/" className={cn("inline-block", className)}>
      <Image
        src="/kareer-studio-logo.png"
        alt="KAREER Studio — Powered by ADMITra"
        width={220}
        height={72}
        priority={priority}
        className="h-10 w-auto sm:h-12"
      />
    </Link>
  );
}