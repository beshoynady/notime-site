import { describe, expect, it } from "vitest";
import { emptyBrief, quoteRows, validateBrief, type Brief, type QuoteLabels } from "./quote-brief";
import { MAX_MAILTO, quoteEmail, type EmailLabels } from "./quote-email";

const labels = {
  locale: "ar",
  hi: "مرحبًا NO TIME، أودّ طلب عرض سعر.",
  separator: "، ",
  source: "عرفتكم عبر {channel}.",
  rows: { needs: "الخدمات", deadline: "الموعد", start: "البدء", place: "المكان", details: "التفاصيل", name: "الاسم", company: "الشركة", email: "البريد" },
  needs: { "events-hospitality": "الفعاليات والضيافة" },
  deadlines: { flexible: "الموعد مرن" },
  starts: {},
} as unknown as QuoteLabels;

const words: EmailLabels = { subject: "طلب عرض سعر", whatsapp: "رقم واتساب", paste: "الصقوا نص الطلب هنا." };

const brief: Brief = { ...emptyBrief(), needs: ["events-hospitality"], details: "حفل & عشاء\nلـ 50 ضيفًا؟", name: "سارة" };

const build = (b: Brief) => quoteEmail("info@notimehub.com", b, quoteRows(b, labels), labels, words);
/** Reads a mailto link back, as an email app does. */
const read = (href: string) => {
  const [, subject, body] = /^mailto:info@notimehub\.com\?subject=([^&]*)&body=([^&]*)$/.exec(href)!;
  return { subject: decodeURIComponent(subject), body: decodeURIComponent(body) };
};

describe("quoteEmail (D341)", () => {
  it("writes the services in a one-line subject, and the whole request in the body", () => {
    const email = build(brief);
    const { subject, body } = read(email.href);
    expect(subject).toBe("طلب عرض سعر: الفعاليات والضيافة");
    expect(subject).not.toMatch(/[\r\n]/);
    expect(body).toBe(email.text.replace(/\n/g, "\r\n"));
    expect(email.text).toContain("التفاصيل: حفل & عشاء\nلـ 50 ضيفًا؟");
    expect(email.paste).toBe(false);
  });

  it("encodes spaces as %20 and every line break as %0D%0A", () => {
    const { href } = build({ ...brief, details: "one\r\ntwo\nthree" });
    expect(href).not.toMatch(/[+\s]/);
    expect(href).toContain("one%0D%0Atwo%0D%0Athree");
    expect(href.replaceAll("%0D%0A", "")).not.toMatch(/%0[AD]/);
  });

  it("adds the WhatsApp number when it was given: an email doesn't show it by itself", () => {
    expect(build(brief).text).not.toContain("رقم واتساب");
    expect(build({ ...brief, whatsapp: "+971 50 123 4567" }).text).toContain("رقم واتساب: +971 50 123 4567");
  });

  it("shortens a longer request before asking to paste it, and keeps all that was typed", () => {
    const typed = { place: "دبي، فندق في وسط المدينة", details: "تفاصيل ".repeat(22).trim(), company: "شركة النخبة", whatsapp: "+971 50 123 4567", email: "sara@example.com" };
    const email = build({ ...brief, ...typed, deadline: "flexible" });
    expect(email.paste).toBe(false);
    const { subject, body } = read(email.href);
    expect(subject).toContain("الفعاليات والضيافة");
    expect(body).toBe(["الموعد: الموعد مرن", typed.place, typed.details, "سارة", typed.company, typed.email, typed.whatsapp].join("\r\n"));
  });

  it("asks to paste a request too long for a link, and never cuts it", () => {
    const details = "تفاصيل ".repeat(80).trim();
    const email = build({ ...brief, details });
    expect(email.paste).toBe(true);
    expect(email.href.length).toBeLessThanOrEqual(MAX_MAILTO);
    expect(read(email.href).body).toBe("الصقوا نص الطلب هنا.");
    expect(email.text).toContain(details);
  });
});

describe("validateBrief by email (D341)", () => {
  it("needs no WhatsApp number, but still checks one that was typed", () => {
    expect(validateBrief(brief, undefined, "2027-03-10")).toEqual({ whatsapp: "whatsappRequired" });
    expect(validateBrief(brief, undefined, "2027-03-10", "email")).toEqual({});
    expect(validateBrief({ ...brief, whatsapp: "12" }, undefined, "2027-03-10", "email")).toEqual({ whatsapp: "whatsappInvalid" });
    expect(validateBrief({ ...brief, name: "" }, undefined, "2027-03-10", "email")).toEqual({ name: "nameRequired" });
  });
});
