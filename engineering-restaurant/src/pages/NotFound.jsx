import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const NotFound = () => {
  return (
    <main className="min-h-[70vh] flex items-center justify-center bg-cream px-6">
      <div className="text-center animate-fade-in">
        <h1 className="text-9xl font-bold text-burgundy-800 font-serif">404</h1>
        <h2 className="text-3xl font-bold text-charcoal mt-6">Page Not Found</h2>
        <p className="mt-4 text-charcoal/70 max-w-md">
          The page you're looking for doesn't exist. Let's get you back to delicious food.
        </p>
        <Link to="/" className="inline-flex items-center gap-2 mt-8 btn-primary">
          <ArrowLeft size={20} />
          Back to Home
        </Link>
      </div>
    </main>
  );
};

export default NotFound;