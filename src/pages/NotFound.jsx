import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-page">
      <div className="max-w-lg w-full text-center p-6">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-accent-soft">404</h1>
          <h2 className="text-3xl font-bold text-ink mt-2">Page Not Found</h2>
        </div>
        <p className="text-muted mb-8">
          The page you are looking for might have been removed or is temporarily unavailable.
        </p>
        <div className="space-y-4">
          <Link 
            to="/" 
            className="block w-full sm:w-auto sm:inline-block px-6 py-3 bg-accent-strong text-white rounded-lg hover:bg-accent transition-colors"
          >
            Return to Homepage
          </Link>
          <Link
            to="/calendar"
            className="block w-full sm:w-auto sm:inline-block px-6 py-3 ml-0 sm:ml-4 mt-4 sm:mt-0 border border-accent text-accent-soft rounded-lg hover:bg-accent-tint transition-colors"
          >
            View Race Calendar
          </Link>
        </div>
        <div className="mt-12">
          <p className="text-muted">
            Looking for races? Check out these categories:
          </p>
          <div className="flex flex-wrap justify-center gap-2 mt-3">
            <Link to="/marathons" className="px-4 py-2 bg-raised hover:bg-line rounded-full text-sm text-soft transition-colors">
              Marathons
            </Link>
            <Link to="/ultramarathons" className="px-4 py-2 bg-raised hover:bg-line rounded-full text-sm text-soft transition-colors">
              Ultramarathons
            </Link>
            <Link to="/staged-ultramarathons" className="px-4 py-2 bg-raised hover:bg-line rounded-full text-sm text-soft transition-colors">
              Staged Ultras
            </Link>
            <Link to="/triathlons" className="px-4 py-2 bg-raised hover:bg-line rounded-full text-sm text-soft transition-colors">
              Triathlons
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NotFound;