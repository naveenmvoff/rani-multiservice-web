/**
 * Run work after the HTTP response is sent so the client is not blocked.
 * On local Node this completes reliably; on serverless, keep routes on nodejs runtime.
 */
export function scheduleBackgroundWork(work: () => Promise<unknown>): void {
  void work().catch((error) => {
    console.error("[background-work] failed:", error);
  });
}
