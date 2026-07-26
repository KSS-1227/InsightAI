// src/pages/NotFoundPage.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ArrowLeft } from 'lucide-react';

const NotFoundPage: React.FC = () => (
  <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="text-center max-w-md"
    >
      {/* Glowing 404 */}
      <div className="relative mb-8 inline-block">
        <div className="absolute inset-0 blur-3xl bg-primary/20 rounded-full scale-150" />
        <span className="relative text-[8rem] font-black gradient-text leading-none select-none">
          404
        </span>
      </div>

      <h1 className="text-2xl font-bold text-white mb-3">Page not found</h1>
      <p className="text-white/40 mb-8 leading-relaxed">
        This page doesn't exist or has been moved. Head back to the home page or
        start a new research session.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link to="/" className="btn-primary">
          <Home className="w-4 h-4" />
          Go Home
        </Link>
        <button
          onClick={() => window.history.back()}
          className="btn-secondary"
        >
          <ArrowLeft className="w-4 h-4" />
          Go Back
        </button>
      </div>
    </motion.div>
  </div>
);

export default NotFoundPage;
