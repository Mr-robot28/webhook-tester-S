
import { WebhookRequest } from '../types';

export const generateCurlCommand = (request: WebhookRequest, endpointId: string): string => {
  const url = `https://hook-tester.fly.dev/${endpointId}${Object.keys(request.query).length > 0 ? '?' + new URLSearchParams(request.query).toString() : ''}`;

  let command = `curl -X ${request.method} '${url}'`;

  for (const [key, value] of Object.entries(request.headers)) {
    command += ` \\\n  -H '${key}: ${value}'`;
  }

  if (request.body) {
    const bodyString = typeof request.body === 'string' ? request.body : JSON.stringify(request.body);
    // Escape single quotes in the body
    const escapedBody = bodyString.replace(/'/g, "'\\''");
    command += ` \\\n  --data '${escapedBody}'`;
  }

  return command;
};
