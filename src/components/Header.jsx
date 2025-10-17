import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { FileText, Shield, Menu, X } from 'lucide-react';
import { Button } from './ui/Button';

export function Header({ currentView, onNavigate, isConnected }) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navigationItems = [
    { id: 'home', label: 'Home', show: true },
    { id: 'dashboard', label: 'Dashboard', show: isConnected },
    { id: 'upload', label: 'Analyze Contract', show: isConnected },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/95 backdrop-blur-sm border-b border-white/10">
      <div className="container-fluid">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div 
            className="flex items-center space-x-2 cursor-pointer hover:opacity-80 transition-smooth"
            onClick={() => onNavigate('home')}
          >
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-md flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-semibold text-text-light">AI Contract Auditor</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navigationItems.filter(item => item.show).map(item => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-smooth ${
                  currentView === item.id
                    ? 'text-accent bg-accent/10'
                    : 'text-text-light hover:text-accent hover:bg-accent/5'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Desktop Connect Button */}
          <div className="hidden md:block">
            <ConnectButton />
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-md text-text-light hover:bg-white/10 transition-smooth"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/10">
            <nav className="flex flex-col space-y-2">
              {navigationItems.filter(item => item.show).map(item => (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-3 py-2 rounded-md text-sm font-medium text-left transition-smooth ${
                    currentView === item.id
                      ? 'text-accent bg-accent/10'
                      : 'text-text-light hover:text-accent hover:bg-accent/5'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-2 mt-2 border-t border-white/10">
                <ConnectButton />
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}