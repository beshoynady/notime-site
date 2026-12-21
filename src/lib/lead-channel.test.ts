import { describe, expect, it } from "vitest";
import { isLeadChannel, LEAD_CHANNELS, leadChannel } from "./lead-channel";

describe("leadChannel (decision #35, D221.7)", () => {
  it("names the channel from utm_source first", () => {
    expect(leadChannel("?utm_source=instagram&utm_medium=bio", "")).toBe("instagram");
    expect(leadChannel("?utm_source=IG", "")).toBe("instagram");
    expect(leadChannel("?utm_source=fb", "")).toBe("facebook");
    expect(leadChannel("?utm_source=twitter", "")).toBe("x");
    expect(leadChannel("?utm_source=qr", "")).toBe("print");
    expect(leadChannel("?utm_source=google&utm_medium=business-profile", "")).toBe("google");
  });

  it("falls back to the referring site, on the host or a parent domain", () => {
    expect(leadChannel("", "https://l.instagram.com/?u=x")).toBe("instagram");
    expect(leadChannel("", "https://www.linkedin.com/feed/")).toBe("linkedin");
    expect(leadChannel("", "https://lnkd.in/abc")).toBe("linkedin");
    expect(leadChannel("", "https://lm.facebook.com/")).toBe("facebook");
    expect(leadChannel("", "https://www.google.ae/")).toBe("google");
    expect(leadChannel("", "https://t.co/xyz")).toBe("x");
    expect(leadChannel("", "https://www.tiktok.com/")).toBe("tiktok");
    expect(leadChannel("", "https://youtu.be/abc")).toBe("youtube");
  });

  it("lets the referrer decide when the tag is unknown (a 'meta' ad runs on two apps)", () => {
    expect(leadChannel("?utm_source=meta&utm_medium=paid", "https://l.instagram.com/")).toBe("instagram");
    expect(leadChannel("?utm_source=meta&utm_medium=paid", "https://lm.facebook.com/")).toBe("facebook");
  });

  it("prefers a known tag over the referrer", () => {
    expect(leadChannel("?utm_source=linkedin", "https://www.google.com/")).toBe("linkedin");
  });

  it("says nothing for an unknown, missing or own source", () => {
    expect(leadChannel("", "")).toBeNull();
    expect(leadChannel("?utm_source=newsletter-x", "")).toBeNull();
    expect(leadChannel("?utm_source=whatsapp", "")).toBeNull();
    expect(leadChannel("", "https://notimehub.com/en")).toBeNull();
    expect(leadChannel("", "https://example.ae/")).toBeNull();
    expect(leadChannel("", "not a url")).toBeNull();
    expect(leadChannel("", "https://evil-instagram.com/")).toBeNull();
  });

  it("checks the site's own keys only, never inherited ones", () => {
    for (const key of ["constructor", "__proto__", "toString", "hasOwnProperty", "valueOf"]) {
      expect(leadChannel(`?utm_source=${key}`, "")).toBeNull();
    }
  });
});

describe("isLeadChannel", () => {
  it("accepts the known channels only, for a stored value read back", () => {
    for (const channel of LEAD_CHANNELS) expect(isLeadChannel(channel)).toBe(true);
    for (const bad of [null, "", "constructor", "Instagram", "<b>"]) expect(isLeadChannel(bad)).toBe(false);
  });
});
