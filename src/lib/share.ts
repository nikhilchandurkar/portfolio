/**
 * Shares or copies the exact live portfolio URL (preserving active ?theme= and ?weather= state).
 */
export async function sharePortfolioUrl(
  title = "Nikhil Chandurkar — Backend & AI Systems Portfolio",
  text = "Check out Nikhil Chandurkar's interactive backend & AI systems portfolio."
): Promise<"shared" | "copied" | "failed"> {
  if (typeof window === "undefined") return "failed";
  const url = window.location.href;
  try {
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      await navigator.share({ title, text, url });
      return "shared";
    }
  } catch {
    // Fall through cleanly to clipboard copy if Web Share cancels or is unsupported
  }
  try {
    await navigator.clipboard?.writeText(url);
    return "copied";
  } catch {
    return "failed";
  }
}
