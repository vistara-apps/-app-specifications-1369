import React, { useState } from 'react';
import { ArrowLeft, Download, AlertTriangle, CheckCircle, Info, BookOpen } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Tabs } from './ui/Tabs';
import { Alert } from './ui/Alert';

export function AnalysisReport({ contract, onBack }) {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Info },
    { id: 'redflags', label: 'Red Flags', icon: AlertTriangle },
    { id: 'comparison', label: 'Comparison', icon: CheckCircle },
    { id: 'jargon', label: 'Plain English', icon: BookOpen }
  ];

  const riskLevelColors = {
    high: 'text-danger bg-danger/10 border-danger/20',
    medium: 'text-warning bg-warning/10 border-warning/20',
    low: 'text-success bg-success/10 border-success/20'
  };

  const handleExportReport = () => {
    // Mock export functionality
    console.log('Exporting report for:', contract.fileName);
    alert('Report export functionality would be implemented here');
  };

  return (
    <div className="py-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-8 gap-4">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              onClick={onBack}
              className="flex-shrink-0"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-text-light">
                Analysis Report
              </h1>
              <p className="text-gray-400 mt-1">{contract.fileName}</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="secondary"
              onClick={handleExportReport}
              className="w-full sm:w-auto"
            >
              <Download className="w-5 h-5 mr-2" />
              Export PDF
            </Button>
          </div>
        </div>

        {/* Overall Risk Score */}
        <Card className="p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-warning mb-2">
                {contract.analysis.overallRiskScore}/100
              </div>
              <div className="text-gray-400">Overall Risk Score</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-danger mb-2">
                {contract.analysis.redFlags.length}
              </div>
              <div className="text-gray-400">Red Flags Identified</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent mb-2">
                {contract.analysis.recommendations.length}
              </div>
              <div className="text-gray-400">Recommendations</div>
            </div>
          </div>
        </Card>

        {/* Tabs Navigation */}
        <Tabs
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          className="mb-8"
        />

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="text-xl font-semibold text-text-light mb-4">
                Executive Summary
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {contract.analysis.summary}
              </p>
            </Card>

            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-text-light mb-4">
                  Key Findings
                </h3>
                <div className="space-y-3">
                  {contract.analysis.keyFindings.map((finding, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-400">{finding}</span>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold text-text-light mb-4">
                  Quick Actions
                </h3>
                <div className="space-y-3">
                  {contract.analysis.quickActions.map((action, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                      <span className="text-gray-400">{action}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        )}

        {activeTab === 'redflags' && (
          <div className="space-y-6">
            {contract.analysis.redFlags.map((flag, index) => (
              <Alert
                key={index}
                variant={flag.riskLevel === 'high' ? 'error' : flag.riskLevel === 'medium' ? 'warning' : 'info'}
                className="p-6"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <AlertTriangle className="w-5 h-5" />
                      <span className="font-semibold capitalize">{flag.riskLevel} Risk</span>
                      <span className={`px-2 py-1 rounded text-xs font-medium border ${riskLevelColors[flag.riskLevel]}`}>
                        {flag.category}
                      </span>
                    </div>
                    <h4 className="text-lg font-medium mb-2">{flag.title}</h4>
                    <p className="text-gray-400 mb-4">{flag.description}</p>
                    <div className="bg-surface/50 rounded-lg p-4">
                      <p className="text-sm font-mono text-gray-300 italic">
                        "{flag.clause}"
                      </p>
                    </div>
                    {flag.recommendation && (
                      <div className="mt-4 p-4 bg-accent/10 rounded-lg">
                        <p className="text-sm text-accent">
                          <strong>Recommendation:</strong> {flag.recommendation}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </Alert>
            ))}
          </div>
        )}

        {activeTab === 'comparison' && (
          <div className="space-y-6">
            {contract.analysis.comparativeInsights.map((insight, index) => (
              <Card key={index} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <h4 className="text-lg font-medium text-text-light">{insight.title}</h4>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    insight.deviation === 'favorable' ? 'bg-success/20 text-success' :
                    insight.deviation === 'unfavorable' ? 'bg-danger/20 text-danger' :
                    'bg-warning/20 text-warning'
                  }`}>
                    {insight.deviation}
                  </span>
                </div>
                <p className="text-gray-400 mb-4">{insight.analysis}</p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-surface/50 rounded-lg p-4">
                    <h5 className="font-medium text-text-light mb-2">Your Contract</h5>
                    <p className="text-sm text-gray-300 font-mono">"{insight.yourClause}"</p>
                  </div>
                  <div className="bg-surface/50 rounded-lg p-4">
                    <h5 className="font-medium text-text-light mb-2">Industry Standard</h5>
                    <p className="text-sm text-gray-300 font-mono">"{insight.standardClause}"</p>
                  </div>
                </div>
                {insight.recommendation && (
                  <div className="mt-4 p-4 bg-accent/10 rounded-lg">
                    <p className="text-sm text-accent">
                      <strong>Recommendation:</strong> {insight.recommendation}
                    </p>
                  </div>
                )}
              </Card>
            ))}
          </div>
        )}

        {activeTab === 'jargon' && (
          <div className="space-y-6">
            {contract.analysis.simplifiedJargon.map((item, index) => (
              <Card key={index} className="p-6">
                <div className="grid lg:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium text-text-light mb-3">Legal Term</h4>
                    <div className="bg-surface/50 rounded-lg p-4">
                      <p className="font-mono text-gray-300">"{item.originalTerm}"</p>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-text-light mb-3">Plain English</h4>
                    <div className="bg-accent/10 rounded-lg p-4">
                      <p className="text-gray-300">{item.plainExplanation}</p>
                    </div>
                  </div>
                </div>
                {item.implications && (
                  <div className="mt-4 p-4 bg-warning/10 rounded-lg">
                    <h5 className="font-medium text-warning mb-2">Key Implications:</h5>
                    <p className="text-sm text-gray-300">{item.implications}</p>
                  </div>
                )}
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}