
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { generateEndpointId } from '../utils/generator';
import Button from '../components/Button';

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  const handleCreateEndpoint = () => {
    const newId = generateEndpointId();
    navigate(`/${newId}`);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
      <div className="max-w-2xl">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 tracking-tight">
          Inspect & Debug Webhooks Instantly
        </h1>
        <p className="text-lg md:text-xl text-gray-400 mb-8">
          Get a free, disposable URL to test your webhooks in real-time. No sign-up required. Your endpoint and data are automatically deleted after 24 hours.
        </p>
        <Button onClick={handleCreateEndpoint} size="large">
          Create a Free Endpoint
        </Button>
      </div>
       <footer className="absolute bottom-4 text-gray-500 text-sm">
        <p>Built for developers. No tracking, no logs, no cookies.</p>
      </footer>
    </div>
  );
};

export default HomePage;
