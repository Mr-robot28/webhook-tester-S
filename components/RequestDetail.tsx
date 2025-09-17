
import React from 'react';
import { WebhookRequest } from '../types';
import CodeBlock from './CodeBlock';
import { generateCurlCommand } from '../services/curlService';

interface RequestDetailProps {
  request: WebhookRequest | null;
  endpointId: string;
}

const RequestDetail: React.FC<RequestDetailProps> = ({ request, endpointId }) => {
  if (!request) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500 p-8 text-center">
        <p>Select a request from the list on the left to see its details.</p>
      </div>
    );
  }

  const renderTable = (data: Record<string, string>) => {
    if (Object.keys(data).length === 0) return <p className="text-gray-500 text-sm">None</p>;
    return (
      <div className="overflow-x-auto rounded-lg border border-gray-700">
        <table className="min-w-full divide-y divide-gray-700 text-sm">
          <tbody className="divide-y divide-gray-700 bg-gray-800">
            {Object.entries(data).map(([key, value]) => (
              <tr key={key}>
                <td className="px-4 py-2 font-medium text-gray-300 whitespace-nowrap">{key}</td>
                <td className="px-4 py-2 text-gray-400 font-mono whitespace-nowrap">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  const curlCommand = generateCurlCommand(request, endpointId);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-white mb-2">Request Details</h2>
        <div className="flex items-center space-x-4 text-sm">
          <span className="font-bold text-green-400">{request.method}</span>
          <span className="text-gray-400">200 OK</span>
          <span className="text-gray-500">{new Date(request.timestamp).toLocaleString()}</span>
        </div>
      </div>
      
      <Section title="cURL Command">
        <CodeBlock content={curlCommand} language="bash" />
      </Section>

      <Section title="Headers">
        {renderTable(request.headers)}
      </Section>

      <Section title="Query Params">
        {renderTable(request.query)}
      </Section>

      <Section title="Body">
        {request.body ? (
          <CodeBlock content={JSON.stringify(request.body, null, 2)} language="json" />
        ) : (
          <p className="text-gray-500 text-sm">Empty body</p>
        )}
      </Section>
    </div>
  );
};

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div>
    <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">{title}</h3>
    {children}
  </div>
);

export default RequestDetail;
