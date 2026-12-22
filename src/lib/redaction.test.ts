import { describe, expect, it } from "vitest";
import { addManual, buildSegments, findAll, redactedText, restore, restoreTable, type Detection } from "./redaction";

const text = "Anna met Bob. Anna paid Bob.";

function detection(start: number, end: number, label = "GIVEN_NAME"): Detection {
  return { id: `${start}`, start, end, label, confidence: 0.9, source: "model" };
}

const detections = [detection(0, 4), detection(9, 12), detection(14, 18), detection(24, 27)];
const all = () => true;

describe("buildSegments", () => {
  it("gives a repeated value the same placeholder", () => {
    const segments = buildSegments(text, detections, all);
    expect(redactedText(segments)).toBe("[GIVEN_NAME_1] met [GIVEN_NAME_2]. [GIVEN_NAME_1] paid [GIVEN_NAME_2].");
  });

  it("leaves a detection in place when it is not redacted", () => {
    const segments = buildSegments(text, detections, (d) => d.start !== 0);
    expect(redactedText(segments)).toBe("Anna met [GIVEN_NAME_1]. [GIVEN_NAME_2] paid [GIVEN_NAME_1].");
  });

  it("drops a detection that overlaps an earlier one", () => {
    const segments = buildSegments(text, [detection(0, 4), detection(2, 8, "SURNAME")], all);
    expect(redactedText(segments)).toBe("[GIVEN_NAME_1] met Bob. Anna paid Bob.");
  });
});

describe("restore", () => {
  it("round-trips the redacted text back to the source", () => {
    const segments = buildSegments(text, detections, all);
    expect(restore(redactedText(segments), restoreTable(segments))).toBe(text);
  });

  it("leaves unknown placeholders alone", () => {
    expect(restore("Hi [EMAIL_9]", new Map())).toBe("Hi [EMAIL_9]");
  });
});

describe("findAll", () => {
  it("finds every whole-word match", () => {
    expect(findAll("Ann and Annual and Ann.", "Ann")).toEqual([
      { start: 0, end: 3 },
      { start: 19, end: 22 },
    ]);
  });
});

describe("addManual", () => {
  it("replaces the detections it overlaps", () => {
    const result = addManual(detections, [{ start: 0, end: 8 }]);
    expect(result.map((d) => d.source)).toEqual(["manual", "model", "model", "model"]);
  });
});
