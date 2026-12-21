"use client";

/**
 * Keeps the channel a visit came from (Instagram, Google…) for the rest of the visit, so the
 * WhatsApp messages can name it (decision #35, D221.7). It lives in sessionStorage only: never a
 * cookie, never sent anywhere, except as a name inside a message the visitor sends.
 */
import { useEffect } from "react";
import { isLeadChannel, leadChannel, type LeadChannel } from "@/lib/lead-channel";

const STORAGE_KEY = "nt-channel";

/** The channel stored for this visit, or null (none, unknown, or storage blocked). */
export function readLeadChannel(): LeadChannel | null {
  try {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    return isLeadChannel(stored) ? stored : null;
  } catch {
    return null;
  }
}

/** Records the channel once per visit, on the first page that loads. Renders nothing. */
export function LeadChannelCapture() {
  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) !== null) return;
      sessionStorage.setItem(STORAGE_KEY, leadChannel(location.search, document.referrer) ?? "");
    } catch {
      // Storage is blocked (private mode, strict settings): the messages simply name no channel.
    }
  }, []);
  return null;
}
