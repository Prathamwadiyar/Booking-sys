import React from 'react';
import Dashboard from './components/Dashboard';
import Background3D from './components/Background3D';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen text-white font-sans antialiased selection:bg-apple-blue selection:text-white overflow-x-hidden">
      <Background3D />
      <main className="relative z-10">
        <Dashboard />
      </main>
    </div>
  );
};

export default App;