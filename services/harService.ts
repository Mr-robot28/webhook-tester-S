
import { WebhookRequest } from '../types';

export const exportToHar = (requests: WebhookRequest[], endpointId: string) => {
  const entries = requests.map(req => {
    const url = `https://hook-tester.fly.dev/${endpointId}${Object.keys(req.query).length > 0 ? '?' + new URLSearchParams(req.query).toString() : ''}`;
    const headers = Object.entries(req.headers).map(([name, value]) => ({ name, value }));

    const postData: any = {};
    if (req.method === 'POST' || req.method === 'PUT' || req.method === 'PATCH') {
      const mimeType = req.headers['content-type'] || 'application/json';
      postData.mimeType = mimeType;
      try {
        postData.text = typeof req.body === 'string' ? req.body : JSON.stringify(req.body, null, 2);
      } catch (e) {
        postData.text = '[Could not serialize body]';
      }
    }

    return {
      startedDateTime: new Date(req.timestamp).toISOString(),
      time: Math.floor(Math.random() * 50) + 10, // Mock response time
      request: {
        method: req.method,
        url,
        httpVersion: 'HTTP/1.1',
        cookies: [],
        headers,
        queryString: Object.entries(req.query).map(([name, value]) => ({ name, value })),
        postData: Object.keys(postData).length > 0 ? postData : undefined,
        headersSize: -1,
        bodySize: postData.text ? new Blob([postData.text]).size : 0,
      },
      response: {
        status: 200,
        statusText: 'OK',
        httpVersion: 'HTTP/1.1',
        cookies: [],
        headers: [
          { name: 'content-type', value: 'text/plain' },
          { name: 'content-length', value: '2' }
        ],
        content: {
          size: 2,
          mimeType: 'text/plain',
          text: 'OK',
        },
        redirectURL: '',
        headersSize: -1,
        bodySize: 2,
      },
      cache: {},
      timings: {
        send: 1,
        wait: Math.floor(Math.random() * 48) + 9,
        receive: 1,
      },
    };
  });

  const harData = {
    log: {
      version: '1.2',
      creator: {
        name: 'Webhook Tester',
        version: '1.0.0',
      },
      entries,
    },
  };

  const blob = new Blob([JSON.stringify(harData, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `hook-tester-${endpointId}-${Date.now()}.har`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
