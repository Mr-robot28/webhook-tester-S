
export interface WebhookRequest {
  id: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  headers: Record<string, string>;
  query: Record<string, string>;
  body: any;
  timestamp: number;
}
