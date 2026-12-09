"use client";

import { usePathname } from "next/navigation";
import { CustomCursor } from "./custom-cursor";
import { GlassNav } from "./glass-nav";
import { MobileNav } from "./mobile-nav";
import { CliWindow } from "../terminal/cli-window";

export function SiteChrome() {
  const pathname = usePathname();

  if (pathname === "/resume") {
    return null;
  }

  return (
    <>
      <GlassNav />
      <MobileNav />
      <CustomCursor />
      <CliWindow />
    </>
  );
}
