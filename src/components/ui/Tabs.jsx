import React from 'react';

export function Tabs({ tabs, activeTab, onTabChange, className = '' }) {
  return (
    <div className={`border-b border-white/10 ${className}`}>
      <nav className="flex space-x-8 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-smooth ${
              activeTab === tab.id
                ? 'border-accent text-accent'
                : 'border-transparent text-gray-400 hover:text-text-light hover:border-gray-600'
            }`}
          >
            {tab.icon && <tab.icon className="w-5 h-5" />}
            <span>{tab.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}