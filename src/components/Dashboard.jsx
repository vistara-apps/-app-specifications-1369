import React, { useState } from 'react';
import { Plus, FileText, Calendar, AlertTriangle, TrendingUp } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Table } from './ui/Table';

export function Dashboard({ contracts, onViewContract, onNewContract }) {
  const [sortBy, setSortBy] = useState('date');

  const getRiskBadge = (score) => {
    if (score >= 70) return { label: 'High Risk', color: 'bg-danger/20 text-danger' };
    if (score >= 40) return { label: 'Medium Risk', color: 'bg-warning/20 text-warning' };
    return { label: 'Low Risk', color: 'bg-success/20 text-success' };
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const sortedContracts = [...contracts].sort((a, b) => {
    switch (sortBy) {
      case 'risk':
        return b.analysis.overallRiskScore - a.analysis.overallRiskScore;
      case 'name':
        return a.fileName.localeCompare(b.fileName);
      default:
        return new Date(b.uploadDate) - new Date(a.uploadDate);
    }
  });

  const totalContracts = contracts.length;
  const highRiskContracts = contracts.filter(c => c.analysis.overallRiskScore >= 70).length;
  const avgRiskScore = contracts.length > 0 
    ? Math.round(contracts.reduce((sum, c) => sum + c.analysis.overallRiskScore, 0) / contracts.length)
    : 0;

  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-text-light mb-2">
              Contract Dashboard
            </h1>
            <p className="text-gray-400">
              Monitor and manage your analyzed contracts
            </p>
          </div>
          <Button
            variant="primary"
            onClick={onNewContract}
            className="w-full lg:w-auto"
          >
            <Plus className="w-5 h-5 mr-2" />
            Analyze New Contract
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Total Contracts</p>
                <p className="text-2xl font-bold text-text-light">{totalContracts}</p>
              </div>
              <FileText className="w-8 h-8 text-accent" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">High Risk</p>
                <p className="text-2xl font-bold text-danger">{highRiskContracts}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-danger" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Avg Risk Score</p>
                <p className="text-2xl font-bold text-warning">{avgRiskScore}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-warning" />
            </div>
          </Card>
        </div>

        {/* Contracts Table */}
        <Card className="overflow-hidden">
          <div className="p-6 border-b border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h2 className="text-xl font-semibold text-text-light">
                Recent Contracts
              </h2>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-400">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-surface border border-white/10 rounded-md px-3 py-1 text-sm text-text-light focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <option value="date">Date</option>
                  <option value="risk">Risk Score</option>
                  <option value="name">Name</option>
                </select>
              </div>
            </div>
          </div>

          {contracts.length === 0 ? (
            <div className="p-12 text-center">
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-text-light mb-2">
                No contracts analyzed yet
              </h3>
              <p className="text-gray-400 mb-6">
                Upload your first contract to get started with AI-powered analysis.
              </p>
              <Button variant="primary" onClick={onNewContract}>
                <Plus className="w-5 h-5 mr-2" />
                Analyze Your First Contract
              </Button>
            </div>
          ) : (
            <Table className="w-full">
              <thead className="bg-surface/50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                    Contract Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                    Upload Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                    Risk Score
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                    Red Flags
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {sortedContracts.map((contract, index) => {
                  const riskBadge = getRiskBadge(contract.analysis.overallRiskScore);
                  return (
                    <tr 
                      key={index} 
                      className="hover:bg-white/5 transition-smooth cursor-pointer"
                      onClick={() => onViewContract(contract)}
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <FileText className="w-5 h-5 text-accent mr-3 flex-shrink-0" />
                          <div>
                            <div className="text-sm font-medium text-text-light">
                              {contract.fileName}
                            </div>
                            <div className="text-xs text-gray-400">
                              {contract.fileSize}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center text-sm text-gray-400">
                          <Calendar className="w-4 h-4 mr-2" />
                          {formatDate(contract.uploadDate)}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${riskBadge.color}`}>
                          {contract.analysis.overallRiskScore}/100
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <AlertTriangle className="w-4 h-4 text-danger mr-2" />
                          <span className="text-sm text-text-light">
                            {contract.analysis.redFlags.length}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            onViewContract(contract);
                          }}
                        >
                          View Report
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </Table>
          )}
        </Card>
      </div>
    </div>
  );
}