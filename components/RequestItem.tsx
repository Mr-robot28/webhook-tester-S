
import React from 'react';
import { WebhookRequest } from '../types';

interface RequestItemProps {
  request: WebhookRequest;
  isSelected: boolean;
  onClick: () => void;
}

const getMethodColor = (method: WebhookRequest['method']) => {
  switch (method) {
    case 'POST': return 'text-green-400';
    case 'GET': return 'text-blue-400';
    case 'PUT': return 'text-yellow-400';
    case 'PATCH': return 'text-orange-400';
    case 'DELETE': return 'text-red-400';
    default: return 'text-gray-400';
  }
};

const RequestItem: React.FC<RequestItemProps> = ({ request, isSelected, onClick }) => {
  const time = new Date(request.timestamp).toLocaleTimeString();

  return (
    <li
      className={`border-b border-gray-800 cursor-pointer p-3 transition-colors ${
        isSelected ? 'bg-indigo-600/20' : 'hover:bg-gray-800/50'
      }`}
      onClick={onClick}
    >
      <div className="flex justify-between items-center text-sm">
        <span className={`font-bold w-16 ${getMethodColor(request.method)}`}>{request.method}</span>
        <span className="text-gray-500">{time}</span>
      </div>
      <p className="text-xs text-gray-400 truncate mt-1">
        ID: {request.id}
      </p>
    </li>
  );
};

export default RequestItem;
