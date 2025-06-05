import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center text-center">
      <h1 className="text-6xl font-bold text-surface-900">404</h1>
      <h2 className="mt-4 text-2xl font-semibold text-surface-700">Page not found</h2>
      <p className="mt-2 text-surface-500">
        The page you're looking for doesn't exist or you don't have permission to view it.
      </p>
      <Link to="/" className="mt-6 btn btn-primary">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Dashboard
      </Link>
    </div>
  );
};

export default NotFound;