import React from 'react';

export default function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-white mb-4">
        Advanced Video Generation
      </h1>
      <p className="text-gray-400 text-lg mb-8">
        Create stunning videos with 3D graphics, AI, and professional effects
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {['Video Editor', 'AI Generation', 'Templates'].map((item) => (
          <div key={item} className="bg-gray-800 p-6 rounded-lg">
            <h3 className="text-xl font-bold text-white">{item}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}