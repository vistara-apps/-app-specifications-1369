import React, { useState } from 'react';
import { X, Check, Crown, Shield, Star } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { usePaymentContext } from '../hooks/usePaymentContext';

export function SubscriptionModal({ onClose, onSubscribe }) {
  const [selectedPlan, setSelectedPlan] = useState('pro');
  const [isProcessing, setIsProcessing] = useState(false);
  const { createSession } = usePaymentContext();

  const plans = [
    {
      id: 'basic',
      name: 'Basic',
      price: '$19',
      period: '/month',
      description: 'Perfect for small businesses',
      icon: Shield,
      features: [
        '5 contract analyses per month',
        'Basic risk assessment',
        'PDF export',
        'Email support',
        '30-day history'
      ]
    },
    {
      id: 'pro',
      name: 'Professional',
      price: '$49',
      period: '/month',
      description: 'Most popular for growing businesses',
      icon: Star,
      popular: true,
      features: [
        'Unlimited contract analyses',
        'Advanced risk assessment',
        'Comparative clause analysis',
        'Jargon simplification',
        'Priority support',
        'Unlimited history',
        'Team collaboration'
      ]
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: '$99',
      period: '/month',
      description: 'For large organizations',
      icon: Crown,
      features: [
        'Everything in Professional',
        'Custom AI model training',
        'API access',
        'White-label reports',
        'Dedicated account manager',
        'SLA guarantee',
        'Advanced integrations'
      ]
    }
  ];

  const handleSubscribe = async () => {
    setIsProcessing(true);
    try {
      await createSession();
      onSubscribe(selectedPlan);
    } catch (error) {
      console.error('Subscription failed:', error);
      alert('Subscription failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative w-full max-w-6xl max-h-[90vh] overflow-y-auto">
        <Card className="p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-text-light mb-2">
                Choose Your Plan
              </h2>
              <p className="text-gray-400">
                Unlock the full power of AI contract analysis
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-white/10 transition-smooth"
            >
              <X className="w-6 h-6 text-gray-400" />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`relative p-6 rounded-xl border-2 cursor-pointer transition-smooth ${
                  selectedPlan === plan.id
                    ? 'border-accent bg-accent/5'
                    : 'border-white/10 hover:border-white/20'
                } ${plan.popular ? 'ring-2 ring-accent/30' : ''}`}
                onClick={() => setSelectedPlan(plan.id)}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-accent text-white px-3 py-1 rounded-full text-xs font-medium">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <plan.icon className="w-8 h-8 text-accent mx-auto mb-3" />
                  <h3 className="text-xl font-semibold text-text-light mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4">
                    {plan.description}
                  </p>
                  <div className="flex items-baseline justify-center">
                    <span className="text-3xl font-bold text-text-light">
                      {plan.price}
                    </span>
                    <span className="text-gray-400 ml-1">
                      {plan.period}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-gray-400 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              variant="primary"
              size="lg"
              onClick={handleSubscribe}
              disabled={isProcessing}
              className="w-full sm:w-auto min-w-[200px]"
            >
              {isProcessing ? 'Processing...' : `Subscribe to ${plans.find(p => p.id === selectedPlan)?.name}`}
            </Button>
            <Button
              variant="ghost"
              size="lg"
              onClick={onClose}
              className="w-full sm:w-auto"
            >
              Maybe Later
            </Button>
          </div>

          <div className="mt-6 text-center text-sm text-gray-400">
            <p>
              All plans include a 7-day free trial. Cancel anytime.
              <br />
              Secure payment processing via blockchain technology.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}