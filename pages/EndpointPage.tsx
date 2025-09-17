
import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { WebhookRequest } from '../types';
import { generateMockRequest } from '../utils/generator';
import RequestList from '../components/RequestList';
import RequestDetail from '../components/RequestDetail';
import { exportToHar } from '../services/harService';
import Button from '../components/Button';
import { DownloadIcon } from '../components/icons/DownloadIcon';
import { TrashIcon } from '../components/icons/TrashIcon';
import { ClipboardIcon } from '../components/icons/ClipboardIcon';
import Header from '../components/Header';

const EndpointPage: React.FC = () => {
  const { endpointId } = useParams<{ endpointId: string }>();
  const navigate = useNavigate();
  const [requests, setRequests] = useState<WebhookRequest[]>([]);
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!endpointId) {
      navigate('/');
    }
  }, [endpointId, navigate]);

  const addRequest = useCallback(() => {
    const newRequest = generateMockRequest();
    setRequests(prev => [newRequest, ...prev.slice(0, 99)]); // Keep last 100
  }, []);

  useEffect(() => {
    // Initial batch of mock requests
    setTimeout(() => addRequest(), 1000);
    setTimeout(() => addRequest(), 2500);

    const interval = setInterval(() => {
      addRequest();
    }, (Math.random() * 8000) + 4000); // New request every 4-12 seconds

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelectRequest = (id: string) => {
    setSelectedRequestId(id);
  };

  const handleClear = () => {
    setRequests([]);
    setSelectedRequestId(null);
  };

  const handleCopyUrl = () => {
    const url = `https://hook-tester.fly.dev/${endpointId}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const selectedRequest = requests.find(req => req.id === selectedRequestId) || null;
  const webhookUrl = `https://hook-tester.fly.dev/${endpointId}`;

  return (
    <div className="flex flex-col h-screen">
      <Header />
      <div className="flex-grow flex flex-col md:flex-row overflow-hidden">
        <div className="w-full md:w-1/3 lg:w-1/4 flex flex-col border-r border-gray-700 bg-gray-900">
          <div className="p-4 border-b border-gray-700">
            <label className="text-xs font-semibold text-gray-400 uppercase">Your Webhook URL</label>
            <div className="mt-2 flex items-center bg-gray-800 rounded-md">
              <input
                type="text"
                readOnly
                value={webhookUrl}
                className="w-full p-2 bg-transparent text-sm text-green-400 focus:outline-none"
              />
              <button onClick={handleCopyUrl} className="p-2 text-gray-400 hover:text-white transition">
                {copied ? <span className="text-xs px-1">Copied!</span> : <ClipboardIcon />}
              </button>
            </div>
          </div>
          <div className="p-4 flex items-center justify-between border-b border-gray-700">
            <h2 className="text-lg font-semibold">Incoming Requests ({requests.length})</h2>
            <div className="flex items-center space-x-2">
              <Button onClick={() => exportToHar(requests, endpointId || '')} variant="secondary" disabled={requests.length === 0} title="Export as HAR">
                <DownloadIcon />
              </Button>
              <Button onClick={handleClear} variant="secondary" disabled={requests.length === 0} title="Clear Requests">
                <TrashIcon />
              </Button>
            </div>
          </div>
          <div className="flex-grow overflow-y-auto">
            <RequestList requests={requests} onSelectRequest={handleSelectRequest} selectedRequestId={selectedRequestId} />
          </div>
        </div>
        <div className="w-full md:w-2/3 lg:w-3/4 flex-grow overflow-y-auto bg-gray-800">
          <RequestDetail request={selectedRequest} endpointId={endpointId || ''} />
        </div>
      </div>
    </div>
  );
};

export default EndpointPage;
