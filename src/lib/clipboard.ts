export type ClipboardResult = "copied" | "manual";
export async function copyEmail(email: string, clipboard?: { writeText(text: string): Promise<void> }): Promise<ClipboardResult> {
  if (!clipboard) return "manual";
  try { await clipboard.writeText(email); return "copied"; } catch { return "manual"; }
}
