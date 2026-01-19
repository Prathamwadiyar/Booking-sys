import React from 'react';

export const GlassCard: React.FC<{ children: React.ReactNode; className?: string; style?: React.CSSProperties }> = ({ children, className = "", style }) => (
  <div className={`glass-card p-6 border border-white/10 shadow-glass backdrop-blur-xl bg-white/5 rounded-3xl hover:shadow-neon transition-all duration-500 ${className}`} style={style}>
    {children}
  </div>
);

export const Button: React.FC<{ 
  children: React.ReactNode; 
  onClick?: () => void; 
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
}> = ({ children, onClick, variant = 'primary', className = "" }) => {
  const variants = {
    primary: "bg-apple-blue hover:bg-opacity-90 text-white",
    secondary: "bg-white bg-opacity-10 hover:bg-opacity-20 text-white",
    ghost: "bg-transparent hover:bg-white hover:bg-opacity-5 text-white"
  };

  return (
    <button 
      onClick={onClick}
      className={`px-4 py-2 rounded-full font-medium transition-all duration-300 active:scale-95 flex items-center gap-2 ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export const Badge: React.FC<{ status: 'Active' | 'Upcoming' | 'Completed' }> = ({ status }) => {
  const colors = {
    Active: "bg-green-500/20 text-green-400 border-green-500/30",
    Upcoming: "bg-apple-blue/20 text-apple-blue border-apple-blue/30",
    Completed: "bg-white/10 text-gray-400 border-white/20"
  };

  return (
    <span className={`px-2 py-1 rounded-md text-xs font-semibold border ${colors[status]}`}>
      {status}
    </span>
  );
};

export const Typography = {
  H1: ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
    <h1 className={`text-5xl font-bold tracking-tight text-white ${className}`}>{children}</h1>
  ),
  H2: ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
    <h2 className={`text-3xl font-semibold tracking-tight text-white ${className}`}>{children}</h2>
  ),
  H3: ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
    <h3 className={`text-xl font-medium text-white ${className}`}>{children}</h3>
  ),
  Body: ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
    <p className={`text-apple-gray text-base leading-relaxed ${className}`}>{children}</p>
  ),
};

export const Tabs: React.FC<{ tabs: string[]; activeTab: string; onChange: (tab: string) => void }> = ({ tabs, activeTab, onChange }) => (
  <div className="flex p-1 bg-white/10 rounded-full backdrop-blur-md border border-white/5 w-fit">
    {tabs.map((tab) => (
      <button
        key={tab}
        onClick={() => onChange(tab)}
        className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeTab === tab ? 'bg-apple-blue text-white shadow-lg' : 'text-apple-gray hover:text-white'}`}
      >
        {tab}
      </button>
    ))}
  </div>
);

export const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = ({ className = "", ...props }) => (
  <input
    className={`w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-apple-gray focus:outline-none focus:border-apple-blue focus:ring-1 focus:ring-apple-blue transition-all duration-300 ${className}`}
    {...props}
  />
);

export const Select: React.FC<React.SelectHTMLAttributes<HTMLSelectElement>> = ({ className = "", children, ...props }) => (
  <div className="relative">
    <select
      className={`w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white appearance-none focus:outline-none focus:border-apple-blue focus:ring-1 focus:ring-apple-blue transition-all duration-300 ${className}`}
      {...props}
    >
      {children}
    </select>
    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-apple-gray">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
    </div>
  </div>
);
