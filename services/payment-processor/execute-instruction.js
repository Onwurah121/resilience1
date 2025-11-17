const validator = require('@app-core/validator');
const { throwAppError, ERROR_CODE } = require('@app-core/errors');
const { appLogger } = require('@app-core/logger');
const PaymentMessages = require('@app/messages/payment');

// reuse the low-level executor implementation under src/
const { executeInstruction: lowLevelExecute, executeBatch: lowLevelBatch } = require('../../../src/executor');

const spec = `root {
  id? string
  type? string
  amount? number
  currency? string
  from? object
  to? object
}`;
const parsedSpec = validator.parse(spec);

async function executeInstruction(serviceData, options = {}) {
  let response;

  // Validation first (per README2.md)
  const data = validator.validate(serviceData, parsedSpec);

  try {
    // Basic sanity check
    if (!data || !data.id) {
      // allow execution of an instruction object without id; low-level executor will catch invalid
      appLogger.warn({ data }, 'execute-instruction-no-id');
    }

    // Delegate to low-level executor which returns a promise
    response = await lowLevelExecute(data, options);
  } catch (err) {
    appLogger.errorX(err, 'execute-instruction-error');
    // Map errors to application errors when appropriate
    if (err.code === 'SIMULATED_FAILURE') {
      throwAppError(PaymentMessages.TRANSACTION_PENDING, ERROR_CODE.APPERR);
    }
    throw err;
  }

  return response;
}

async function executeBatch(serviceData, options = {}) {
  let response;
  // serviceData expected to be an array
  const data = validator.validate(serviceData, parsedSpec);
  try {
    response = await lowLevelBatch(data, options);
  } catch (err) {
    appLogger.errorX(err, 'execute-batch-error');
    throw err;
  }
  return response;
}

module.exports = { executeInstruction, executeBatch };
