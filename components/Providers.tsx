"use client";

import { JobsProvider } from "@/components/JobsProvider";

export function Providers({ children }: { children: React.ReactNode }) {
  return <JobsProvider>{children}</JobsProvider>;
}
