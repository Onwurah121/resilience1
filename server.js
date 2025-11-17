const express = require('express');
const bodyParser = require('body-parser');
const parseInstruction = require('../services/payment-processor/parse-instruction');
const executeInstruction = require('../services/payment-processor/execute-instruction');

const app = express();
app.use(bodyParser.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Payment instruction endpoint
app.post('/api/payment-instructions/process', async (req, res) => {
  try {
    // Parse instruction
    const parsed = await parseInstruction(req.body);
    // Execute instruction
    const result = await executeInstruction(parsed);
    res.json({ success: true, result });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message || 'Unknown error' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Express server running on port ${PORT}`);
});


/* eslint-disable global-require */
/* eslint-disable import/no-dynamic-require */
// if (!process.env.__ALREADY_BOOTSTRAPPED_ENVS) require('dotenv').config();

// const fs = require('fs');
// const { createServer } = require('@app-core/server');
// const { createConnection } = require('@app-core/mongoose');
// const { createQueue } = require('@app-core/queue');

// const canLogEndpointInformation = process.env.CAN_LOG_ENDPOINT_INFORMATION;

// createConnection({
//   uri: process.env.MONGODB_URI,
// });

// createQueue();

// const server = createServer({
//   port: process.env.PORT,
//   JSONLimit: '150mb',
//   enableCors: true,
// });

// const ENDPOINT_CONFIGS = [
//   {
//     path: './endpoints/onboarding/',
//   },
// ];

// function logEndpointMetaData(endpointConfigs) {
//   const endpointData = [];
//   const storageDirName = './endpoint-data';
//   const EXEMPTED_ENDPOINTS_REGEX = /onboarding/;

//   endpointConfigs.forEach((endpointConfig) => {
//     const { path: basePath, options } = endpointConfig;

//     const dirs = fs.readdirSync(basePath);

//     dirs.forEach((file) => {
//       const handler = require(`${basePath}${file}`);

//       if (!EXEMPTED_ENDPOINTS_REGEX.test(basePath) && handler.middlewares?.length) {
//         const entry = { method: handler.method, endpoint: handler.path };
//         entry.name = file.replaceAll('-', ' ').replace('.js', '');
//         entry.display_name = `can ${entry.name}`;

//         if (options?.pathPrefix) {
//           entry.endpoint = `${options.pathPrefix}${entry.endpoint}`;
//           entry.name = `${entry.name} (${options.pathPrefix.replace('/', '')})`;
//         }

//         endpointData.push(entry);
//       }
//     });
//   });

//   if (!fs.existsSync(storageDirName)) {
//     fs.mkdirSync(storageDirName);
//   }

//   fs.writeFileSync(`${storageDirName}/endpoints.json`, JSON.stringify(endpointData, null, 2), {
//     encoding: 'utf-8',
//   });
// }

// if (canLogEndpointInformation) {
//   logEndpointMetaData(ENDPOINT_CONFIGS);
// }

// function setupEndpointHandlers(basePath, options = {}) {
//   const dirs = fs.readdirSync(basePath);

//   dirs.forEach((file) => {
//     const handler = require(`${basePath}${file}`);

//     if (options.pathPrefix) {
//       handler.path = `${options.pathPrefix}${handler.path}`;
//     }

//     server.addHandler(handler);
//   });
// }

// ENDPOINT_CONFIGS.forEach((config) => {
//   setupEndpointHandlers(config.path, config.options);
// });

// server.startServer();