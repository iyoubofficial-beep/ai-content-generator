import { describe, expect, it } from "vitest";
import {
  MAX_BRIEF_LENGTH,
  MIN_BRIEF_LENGTH,
  validateInput,
} from "../src/lib/validate";

const valid = {
  brief: "Announce a weekend flash sale on running shoes",
  contentType: "social",
  tone: "bold",
  length: "short",
};

describe("validateInput", () => {
  it("accepts a well-formed payload and trims the brief", () => {
    const result = validateInput({ ...valid, brief: `  ${valid.brief}  ` });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.brief).toBe(valid.brief);
      expect(result.value.contentType).toBe("social");
    }
  });

  it("rejects a non-object body", () => {
    expect(validateInput(null).ok).toBe(false);
    expect(validateInput("nope").ok).toBe(false);
    expect(validateInput(42).ok).toBe(false);
  });

  it("rejects a missing or too-short brief", () => {
    expect(validateInput({ ...valid, brief: undefined }).ok).toBe(false);
    expect(
      validateInput({ ...valid, brief: "a".repeat(MIN_BRIEF_LENGTH - 1) }).ok
    ).toBe(false);
  });

  it("rejects a brief that exceeds the maximum length", () => {
    const result = validateInput({
      ...valid,
      brief: "a".repeat(MAX_BRIEF_LENGTH + 1),
    });
    expect(result.ok).toBe(false);
  });

  it("rejects invalid enum values", () => {
    expect(validateInput({ ...valid, contentType: "blog" }).ok).toBe(false);
    expect(validateInput({ ...valid, tone: "angry" }).ok).toBe(false);
    expect(validateInput({ ...valid, length: "epic" }).ok).toBe(false);
  });
});
