
import React from 'react';
import { WebhookRequest } from '../types';
import RequestItem from './RequestItem';

interface RequestListProps {
  requests: WebhookRequest[];
  onSelectRequest: (id: string) => void;
  selectedRequestId: string | null;
}

const RequestList: React.FC<RequestListProps> = ({ requests, onSelectRequest, selectedRequestId }) => {
  if (requests.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500 p-4">
        <p>Waiting for requests...</p>
      </div>
    );
  }

  return (
    <ul>
      {requests.map(request => (
        <RequestItem
          key={request.id}
          request={request}
          isSelected={request.id === selectedRequestId}
          onClick={() => onSelectRequest(request.id)}
        />
      ))}
    </ul>
  );
};

export default RequestList;
