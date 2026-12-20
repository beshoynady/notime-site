import { describe, expect, it } from "vitest";
import { buildMessage, normalizeDigits, orderTopics, topicMessage, waHref } from "./whatsapp";

describe("normalizeDigits", () => {
  it("turns Arabic-Indic and Persian digits into ASCII", () => {
    expect(normalizeDigits("٩٧١٥٠")).toBe("97150");
    expect(normalizeDigits("۹۷۱")).toBe("971");
    expect(normalizeDigits("+971 50")).toBe("+971 50");
  });
});

describe("waHref", () => {
  it("returns null without a number", () => {
    expect(waHref("", "hi")).toBeNull();
    expect(waHref(undefined, "hi")).toBeNull();
  });

  it("returns null for a number that is too short or not digits", () => {
    expect(waHref("1234567", "hi")).toBeNull();
    expect(waHref("abc12345678", "hi")).toBeNull();
  });

  it("strips spaces, plus and dashes and encodes the text", () => {
    expect(waHref("+971 50-123 4567", "Hello NO TIME, a question?")).toBe("https://wa.me/971501234567?text=Hello%20NO%20TIME%2C%20a%20question%3F");
  });

  it("accepts Arabic digits", () => {
    expect(waHref("٩٧١٥٠١٢٣٤٥٦٧", "")).toBe("https://wa.me/971501234567");
  });
});

describe("topicMessage", () => {
  const labels = {
    about: "Hello NO TIME, I’d like to ask about {topic}.",
    general: "Hello NO TIME, I have a question.",
    source: "I found you through {channel}.",
  };

  it("names the topic", () => {
    expect(topicMessage("Print & Gifts", labels)).toBe("Hello NO TIME, I’d like to ask about Print & Gifts.");
  });

  it("uses the general line without a topic", () => {
    expect(topicMessage(null, labels)).toBe("Hello NO TIME, I have a question.");
  });

  it("adds the channel on the same line when known", () => {
    expect(topicMessage(null, labels, "Instagram")).toBe("Hello NO TIME, I have a question. I found you through Instagram.");
  });
});

describe("buildMessage", () => {
  it("puts the greeting, then one line per filled field, then the closing", () => {
    expect(
      buildMessage(
        "Hello",
        [
          ["Name", " Sara "],
          ["Company", ""],
          ["Email", undefined],
        ],
        "From Instagram",
      ),
    ).toBe("Hello\n\nName: Sara\n\nFrom Instagram");
  });

  it("is just the greeting when nothing is filled", () => {
    expect(buildMessage("Hello", [["Name", " "]])).toBe("Hello");
  });
});

describe("orderTopics", () => {
  it("moves the current topic to the front and keeps the rest in order", () => {
    expect(orderTopics(["a", "b", "c"], (t) => t, "b")).toEqual(["b", "a", "c"]);
  });

  it("keeps the order when there is no current topic", () => {
    expect(orderTopics(["a", "b"], (t) => t, null)).toEqual(["a", "b"]);
  });
});
