const { createHandler } = require('@app-core/server');
const parseInstruction = require('@app/services/payment-processor/parse-instruction');
const { executeInstruction } = require('@app/services/payment-processor/execute-instruction');

module.exports = createHandler({
  path: '/payment-instructions',
  method: 'post',
  middlewares: [],

  async handler(rc, helpers) {
    // Compose payload (rc.body contains POST payload)
    const payload = {
      ...rc.body,
    };

    // Parse instruction using service
    const parsed = await parseInstruction(payload);

    // Execute instruction
    const result = await executeInstruction(parsed);

    return {
      status: helpers.http_statuses.HTTP_200_OK,
      message: 'Instruction processed successfully',
      data: result,
    };
  },
});
