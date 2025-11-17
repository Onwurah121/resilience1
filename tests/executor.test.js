const { resetExecutor, executeInstruction, executeBatch } = require("../src/executor.js");
const { parseInstruction } = require("../src/parser.js");

beforeEach(() => {
  resetExecutor();
});

describe("executor", () => {
  test("executes a simple instruction", async () => {
    const instr = parseInstruction({
      id: "t1",
      type: "transfer",
      amount: 5,
      currency: "usd",
      from: { accountId: "f1" },
      to: { accountId: "t1" }
    });
    const r = await executeInstruction(instr);
    expect(r.status).toBe("success");
    expect(r.id).toBe("t1");
  });

  test("idempotency: second run is skipped", async () => {
    const instr = parseInstruction({
      id: "idemp",
      type: "transfer",
      amount: 2.5,
      currency: "usd",
      from: { accountId: "f" },
      to: { accountId: "t" }
    });
    const r1 = await executeInstruction(instr);
    expect(r1.status).toBe("success");
    const r2 = await executeInstruction(instr);
    expect(r2.status).toBe("skipped");
  });

  test("batch returns mixed results and collects errors", async () => {
    const good = parseInstruction({
      id: "b1",
      type: "transfer",
      amount: 1,
      currency: "usd",
      from: { accountId: "f" },
      to: { accountId: "t" }
    });
    const bad = { id: "b2", type: "transfer", amount: 9999, currency: "usd", from: { accountId: "f" } }; // missing 'to'

    const results = await executeBatch([good, bad], { simulateFailureForAmountAbove: 5000 });
    expect(results.length).toBe(2);
    expect(results[0].result.status).toBe("success");
    expect(results[1].error).toBeDefined();
  });
});
