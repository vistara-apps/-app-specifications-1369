import React from 'react';
import { Shield, FileText, AlertTriangle, CheckCircle } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';

export function Hero({ onGetStarted }) {
  const features = [
    {
      icon: AlertTriangle,
      title: 'Red Flag Detection',
      description: 'Instantly identify risky clauses and hidden liabilities'
    },
    {
      icon: FileText,
      title: 'Clause Analysis',
      description: 'Compare terms against industry standards and best practices'
    },
    {
      icon: CheckCircle,
      title: 'Plain English',
      description: 'Translate complex legal jargon into understandable language'
    },
    {
      icon: Shield,
      title: 'Enforceability Check',
      description: 'Identify ambiguous statements and potential disputes'
    }
  ];

  return (
    <section className="py-20 lg:py-32">
      <div className="text-center max-w-4xl mx-auto mb-16">
        <div className="inline-flex items-center px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium mb-6">
          <Shield className="w-4 h-4 mr-2" />
          AI-Powered Legal Protection
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold text-text-light mb-6 leading-tight">
          Instantly Flag
          <span className="text-transparent bg-gradient-to-r from-primary to-accent bg-clip-text">
            {' '}Risky Clauses{' '}
          </span>
          in Legal Contracts
        </h1>
        
        <p className="text-xl text-gray-400 mb-8 leading-relaxed max-w-2xl mx-auto">
          Upload any contract and receive an immediate AI-driven assessment highlighting 
          perilous clauses, hidden liabilities, and areas needing clarity.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Button
            variant="primary"
            size="lg"
            onClick={onGetStarted}
            className="w-full sm:w-auto"
          >
            <FileText className="w-5 h-5 mr-2" />
            Analyze Your First Contract
          </Button>
          <Button
            variant="ghost"
            size="lg"
            className="w-full sm:w-auto"
          >
            View Demo Report
          </Button>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {features.map((feature, index) => (
          <Card key={index} className="p-6 text-center hover:shadow-card transition-smooth">
            <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center mx-auto mb-4">
              <feature.icon className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-lg font-semibold text-text-light mb-2">
              {feature.title}
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              {feature.description}
            </p>
          </Card>
        ))}
      </div>

      {/* Stats */}
      <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-8 text-center">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <div className="text-3xl md:text-4xl font-bold text-accent mb-2">98%</div>
            <div className="text-gray-400">Risk Detection Accuracy</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-accent mb-2">5min</div>
            <div className="text-gray-400">Average Analysis Time</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-accent mb-2">50k+</div>
            <div className="text-gray-400">Contracts Analyzed</div>
          </div>
        </div>
      </div>
    </section>
  );
}