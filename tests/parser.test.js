const parseInstruction = require("../services/payment-processor/parse-instruction.js");

describe("parseInstruction", () => {
  test("parses valid instruction object", async () => {
    const input = {
      id: "x1",
      type: "transfer",
      amount: 10.5,
      currency: "eur",
      from: { accountId: "a" },
      to: { accountId: "b" }
    };
    const out = await parseInstruction(input);
    expect(out.id).toBe("x1");
    expect(out.amount).toBeCloseTo(10.5);
    expect(out.currency).toBe("EUR");
  });

  test("throws on invalid JSON string", async () => {
    await expect(parseInstruction("not-json")).rejects.toThrow(/Invalid JSON/);
  });

  test("throws on missing required fields", async () => {
    const bad = { id: "1" };
    await expect(parseInstruction(bad)).rejects.toThrow(/Instruction validation failed/);
  });
});
