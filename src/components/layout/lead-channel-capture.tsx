"use client";

/**
 * Keeps the channel a visit came from (Instagram, Google…) for the rest of the visit, so the
 * WhatsApp messages can name it (decision #35, D221.7, D249). It lives in sessionStorage only:
 * never a cookie, never sent anywhere, except as a name inside a message the visitor sends.
 */
import { useTranslations } from "next-intl";
import { useEffect, useSyncExternalStore } from "react";
import { whenIdle } from "@/hooks/use-when-idle";
import { isLeadChannel, leadChannel, type LeadChannel } from "@/lib/lead-channel";

const STORAGE_KEY = "nt-channel";

/**
 * The channel of this visit, or null. The first read of a visit works it out from the address the
 * visit `landed` on and stores it, so whoever asks first (the layout or the brief) gets the same answer.
 */
function readLeadChannel(landed = location.search): LeadChannel | null {
  try {
    let stored = sessionStorage.getItem(STORAGE_KEY);
    if (stored === null) {
      stored = leadChannel(landed, document.referrer) ?? "";
      sessionStorage.setItem(STORAGE_KEY, stored);
    }
    return isLeadChannel(stored) ? stored : null;
  } catch {
    return null; // Storage is blocked (private mode, strict settings): the messages name no channel.
  }
}

/** The visit's channel in this locale's words ("Instagram", «إنستغرام»), or null; null on the server. */
export function useLeadChannelName(): string | null {
  const t = useTranslations("leadChannels");
  const key = useSyncExternalStore(
    subscribeNever,
    () => readLeadChannel(),
    () => null,
  );
  return key ? t(key) : null;
}

/** The stored channel never changes during a visit, so there is nothing to subscribe to. */
const subscribeNever = () => () => {};

/**
 * Records the channel on the first page of a visit, whatever that page is. It waits until the page is
 * idle, as the first use of the storage holds the page up; the address is kept from the landing. Renders nothing.
 */
export function LeadChannelCapture() {
  useEffect(() => {
    const landed = location.search;
    return whenIdle(() => readLeadChannel(landed));
  }, []);
  return null;
}
