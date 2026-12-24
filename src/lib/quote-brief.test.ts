import { describe, expect, it } from "vitest";
import { buildQuoteMessage, emptyBrief, formatDate, localToday, NEEDS, parseNeed, quoteHref, quoteRows, validateBrief, type Brief, type QuoteLabels } from "./quote-brief";

/** The day the date tests run on, so they don't depend on the real clock. */
const TODAY = "2027-03-10";

const labels: QuoteLabels = {
  locale: "en",
  hi: "Hello NO TIME, I’d like to request a quote.",
  separator: ", ",
  source: "I found you through {channel}.",
  rows: { needs: "Services", deadline: "Date", start: "Start", place: "Place", details: "Details", name: "Name", company: "Company", email: "Email" },
  needs: {
    "events-hospitality": "Events & Hospitality",
    "marketing-brand": "Marketing & Social Media",
    "software-digital": "Websites & Apps",
    "creative-production": "Visual Production",
    "pr-influencers": "PR & Influencers",
    "production-print-gifts": "Print & Gifts",
    whole: "The whole project",
  },
  deadlines: { fixed: "Yes, a fixed date", flexible: "The date is flexible", undecided: "Not decided yet" },
  starts: { now: "Right away", month: "Within a month", quarter: "In 1 to 3 months", undecided: "Not decided yet" },
};

const filled: Brief = {
  ...emptyBrief(),
  needs: ["events-hospitality", "whole"],
  deadline: "fixed",
  date: "2027-03-15",
  start: "quarter",
  place: " Riyadh ",
  details: "A launch for 300 guests.",
  name: "Sara",
  company: "",
  whatsapp: "+971 50 123 4567",
  email: "sara@example.com",
};

describe("parseNeed (D222.1)", () => {
  it("takes a specialty slug or the whole project from ?need=", () => {
    for (const need of NEEDS) expect(parseNeed(`?need=${need}`)).toBe(need);
    expect(NEEDS).toHaveLength(7);
  });

  it("keeps the old ?category= links working", () => {
    expect(parseNeed("?category=marketing-brand")).toBe("marketing-brand");
  });

  it("maps an old ?service= anchor to its specialty, a renamed anchor too", () => {
    expect(parseNeed("?service=conferences")).toBe("events-hospitality");
    expect(parseNeed("?service=print-ordering")).toBe("production-print-gifts");
    expect(parseNeed("?service=print-store")).toBe("production-print-gifts");
  });

  it("lets ?need= win over the old params", () => {
    expect(parseNeed("?need=pr-influencers&category=marketing-brand&service=conferences")).toBe("pr-influencers");
  });

  it("ignores anything else and never echoes it", () => {
    for (const bad of [
      "",
      "?need=",
      "?need=0",
      "?need=events",
      "?need=EVENTS-HOSPITALITY",
      "?need=constructor",
      "?need=__proto__",
      "?service=toString",
      "?service=hasOwnProperty",
      "?category=whole-thing",
      "?need=%3Cscript%3E",
    ]) {
      expect(parseNeed(bad)).toBeNull();
    }
  });
});

describe("quoteHref (D222, D269)", () => {
  it("links the quote page with the tile preselected", () => {
    expect(quoteHref("events-hospitality")).toBe("/contact?need=events-hospitality");
  });

  it("round-trips through parseNeed for every tile", () => {
    for (const need of NEEDS) expect(parseNeed(new URL(quoteHref(need), "https://notimehub.com").search)).toBe(need);
  });
});

describe("validateBrief", () => {
  it("step 1 needs at least one service", () => {
    expect(validateBrief(emptyBrief(), 0)).toEqual({ needs: "needsRequired" });
    expect(validateBrief({ ...emptyBrief(), needs: ["whole"] }, 0)).toEqual({});
  });

  it("step 2 is all optional: the deadline, the start, the place and the details", () => {
    expect(validateBrief(emptyBrief(), 1, TODAY)).toEqual({});
    expect(validateBrief({ ...emptyBrief(), deadline: "flexible", start: "now" }, 1, TODAY)).toEqual({});
  });

  it("starts with no deadline and no start chosen, so nobody sends a choice they never made", () => {
    expect(emptyBrief()).toMatchObject({ deadline: "", date: "", start: "" });
  });

  it("a fixed date needs the date", () => {
    expect(validateBrief({ ...emptyBrief(), deadline: "fixed" }, 1, TODAY)).toEqual({ date: "dateRequired" });
  });

  it("the date is today or later", () => {
    const fixed = { ...emptyBrief(), deadline: "fixed" as const };
    expect(validateBrief({ ...fixed, date: "2027-03-09" }, 1, TODAY)).toEqual({ date: "datePast" });
    expect(validateBrief({ ...fixed, date: TODAY }, 1, TODAY)).toEqual({});
    expect(validateBrief({ ...fixed, date: "2028-01-01" }, 1, TODAY)).toEqual({});
  });

  it("another choice drops the date and its error", () => {
    for (const deadline of ["flexible", "undecided", ""] as const) {
      expect(validateBrief({ ...emptyBrief(), deadline, date: "2020-01-01" }, 1, TODAY)).toEqual({});
    }
  });

  it("step 3 needs a name and a WhatsApp number, one error per field", () => {
    expect(validateBrief(emptyBrief(), 2)).toEqual({ name: "nameRequired", whatsapp: "whatsappRequired" });
    expect(validateBrief({ ...emptyBrief(), name: "   ", whatsapp: " " }, 2)).toEqual({ name: "nameRequired", whatsapp: "whatsappRequired" });
  });

  it("step 3 rejects a number that is too short, too long or not a number", () => {
    for (const whatsapp of ["050 123", "1234567", "+971 50 123 4567 8901", "call me", "050-abc-4567"]) {
      expect(validateBrief({ ...emptyBrief(), name: "Sara", whatsapp }, 2)).toEqual({ whatsapp: "whatsappInvalid" });
    }
  });

  it("step 3 accepts Arabic-Indic and Persian digits and the usual separators", () => {
    for (const whatsapp of ["+٩٧١ ٥٠ ١٢٣ ٤٥٦٧", "۰۵۰-۱۲۳-۴۵۶۷", "(050) 123.4567", "+971501234567"]) {
      expect(validateBrief({ ...emptyBrief(), name: "Sara", whatsapp }, 2)).toEqual({});
    }
  });

  it("email is optional, but must look like an email when given", () => {
    const ok = { ...emptyBrief(), name: "Sara", whatsapp: "0501234567" };
    expect(validateBrief({ ...ok, email: "  " }, 2)).toEqual({});
    expect(validateBrief({ ...ok, email: " sara@example.com " }, 2)).toEqual({});
    for (const email of ["sara", "sara@", "@example.com", "sara@example", "sa ra@example.com"]) {
      expect(validateBrief({ ...ok, email }, 2)).toEqual({ email: "emailInvalid" });
    }
  });

  it("without a step, checks the whole brief", () => {
    expect(validateBrief({ ...emptyBrief(), deadline: "fixed" }, undefined, TODAY)).toEqual({
      needs: "needsRequired",
      date: "dateRequired",
      name: "nameRequired",
      whatsapp: "whatsappRequired",
    });
    expect(validateBrief(filled, undefined, TODAY)).toEqual({});
  });
});

describe("quoteRows", () => {
  it("lists every row in the prototype's order, empty ones included, with the required ones marked", () => {
    expect(quoteRows(emptyBrief(), labels)).toEqual([
      { key: "needs", label: "Services", value: "", required: true },
      { key: "deadline", label: "Date", value: "", required: false },
      { key: "start", label: "Start", value: "", required: false },
      { key: "place", label: "Place", value: "", required: false },
      { key: "details", label: "Details", value: "", required: false },
      { key: "name", label: "Name", value: "", required: true },
      { key: "company", label: "Company", value: "", required: false },
      { key: "email", label: "Email", value: "", required: false },
    ]);
  });

  it("joins the services in the tile order, whatever order they were picked in", () => {
    const rows = quoteRows({ ...emptyBrief(), needs: ["whole", "pr-influencers"] }, labels);
    expect(rows[0].value).toBe("PR & Influencers, The whole project");
  });

  it("writes a fixed date in the page's language, and the choice until a date is given", () => {
    const deadline = (brief: Partial<Brief>, l = labels) => quoteRows({ ...emptyBrief(), ...brief }, l)[1].value;
    expect(deadline({ deadline: "fixed", date: "2027-03-15" })).toBe("15 March 2027");
    expect(deadline({ deadline: "fixed", date: "2027-03-15" }, { ...labels, locale: "ar" })).toBe("15 مارس 2027");
    expect(deadline({ deadline: "fixed" })).toBe("Yes, a fixed date");
    expect(deadline({ deadline: "flexible", date: "2027-03-15" })).toBe("The date is flexible");
  });
});

describe("formatDate and localToday", () => {
  it("writes a day with Latin digits and the Gregorian month, in both languages", () => {
    expect(formatDate("2027-01-05", "en")).toBe("5 January 2027");
    expect(formatDate("2027-12-31", "ar")).toBe("31 ديسمبر 2027");
  });

  it("gives today in the visitor's own time zone, as the date field writes it", () => {
    expect(localToday(new Date(2027, 2, 9, 23, 59))).toBe("2027-03-09");
    expect(localToday(new Date(2027, 0, 1, 0, 0))).toBe("2027-01-01");
  });
});

describe("buildQuoteMessage (D221.1, D222.6)", () => {
  it("is the greeting, then one 'label: value' line per filled field", () => {
    expect(buildQuoteMessage(filled, labels)).toBe(
      [
        "Hello NO TIME, I’d like to request a quote.",
        "",
        "Services: Events & Hospitality, The whole project",
        "Date: 15 March 2027",
        "Start: In 1 to 3 months",
        "Place: Riyadh",
        "Details: A launch for 300 guests.",
        "Name: Sara",
        "Email: sara@example.com",
      ].join("\n"),
    );
  });

  it("never puts the visitor's own WhatsApp number in the message", () => {
    expect(buildQuoteMessage(filled, labels)).not.toContain("123 4567");
  });

  it("leaves out the date when the deadline changed from a fixed date to another choice", () => {
    expect(buildQuoteMessage({ ...filled, deadline: "flexible" }, labels)).toContain("Date: The date is flexible");
    expect(buildQuoteMessage({ ...filled, deadline: "flexible" }, labels)).not.toContain("March");
    expect(buildQuoteMessage({ ...filled, deadline: "" }, labels)).not.toContain("Date:");
  });

  it("ends with the channel line when the visit shows one", () => {
    expect(buildQuoteMessage({ ...emptyBrief(), name: "Sara" }, labels, "Instagram")).toBe(
      "Hello NO TIME, I’d like to request a quote.\n\nName: Sara\n\nI found you through Instagram.",
    );
  });

  it("builds the Arabic message the same way", () => {
    const ar: QuoteLabels = {
      ...labels,
      hi: "مرحبًا NO TIME، أودّ طلب عرض سعر.",
      separator: "، ",
      source: "وصلتكم من {channel}.",
      rows: { ...labels.rows, needs: "الخدمات", start: "البداية", name: "الاسم" },
      needs: { ...labels.needs, whole: "المشروع كاملًا", "pr-influencers": "العلاقات العامة والمؤثرون" },
      starts: { ...labels.starts, month: "خلال شهر" },
      locale: "ar",
    };
    expect(buildQuoteMessage({ ...emptyBrief(), needs: ["pr-influencers", "whole"], deadline: "fixed", date: "2027-03-15", start: "month", name: "سارة" }, ar, "إنستغرام")).toBe(
      "مرحبًا NO TIME، أودّ طلب عرض سعر.\n\nالخدمات: العلاقات العامة والمؤثرون، المشروع كاملًا\nDate: 15 مارس 2027\nالبداية: خلال شهر\nالاسم: سارة\n\nوصلتكم من إنستغرام.",
    );
  });
});
