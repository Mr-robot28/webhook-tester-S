
import { WebhookRequest } from '../types';

export const generateEndpointId = (length: number = 8): string => {
  const characters = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
};

const samplePayloads = [
  { event: 'push', repository: { name: 'hook-tester', full_name: 'user/hook-tester' } },
  { type: 'payment_intent.succeeded', data: { object: { id: 'pi_123', amount: 2000, currency: 'usd' } } },
  { type: 'message.received', from: '+15551234567', body: 'Hello from Twilio!' },
  { text: 'New deployment succeeded!', channel: 'C12345' },
];

let requestCounter = 0;

export const generateMockRequest = (): WebhookRequest => {
  requestCounter++;
  const methods: WebhookRequest['method'][] = ['POST', 'POST', 'POST', 'GET'];
  const method = methods[Math.floor(Math.random() * methods.length)];
  const body = method === 'POST' ? samplePayloads[Math.floor(Math.random() * samplePayloads.length)] : null;
  const contentType = body ? 'application/json' : 'text/plain';

  return {
    id: `req_${Date.now()}_${requestCounter}`,
    method,
    headers: {
      'content-type': contentType,
      'user-agent': 'GitHub-Hookshot/1.0',
      'x-request-id': `uuid_${Date.now()}`,
      'host': 'hook-tester.fly.dev',
      'accept': '*/*',
      'content-length': body ? JSON.stringify(body).length.toString() : '0',
    },
    query: method === 'GET' ? { source: 'test', version: '1.2' } : {},
    body: body,
    timestamp: Date.now(),
  };
};
