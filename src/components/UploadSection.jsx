import React, { useState, useRef } from 'react';
import { Upload, FileText, AlertCircle, CheckCircle } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { LoadingSpinner } from './ui/LoadingSpinner';
import { useAnalyzeContract } from '../hooks/useAnalyzeContract';

export function UploadSection({ onContractAnalyzed, onShowSubscription }) {
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const fileInputRef = useRef(null);
  const { analyzeContract, isAnalyzing, error } = useAnalyzeContract();

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file) => {
    const allowedTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain'
    ];
    
    if (!allowedTypes.includes(file.type)) {
      alert('Please upload a PDF, DOCX, or TXT file.');
      return;
    }

    if (file.size > 10 * 1024 * 1024) { // 10MB limit
      alert('File size must be less than 10MB.');
      return;
    }

    setUploadedFile(file);
  };

  const handleAnalyze = async () => {
    if (!uploadedFile) return;

    try {
      const result = await analyzeContract(uploadedFile);
      onContractAnalyzed(result);
    } catch (err) {
      console.error('Analysis failed:', err);
    }
  };

  const supportedFormats = [
    { ext: 'PDF', desc: 'Portable Document Format' },
    { ext: 'DOCX', desc: 'Microsoft Word Document' },
    { ext: 'TXT', desc: 'Plain Text File' }
  ];

  return (
    <section className="py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text-light mb-4">
            Upload Your Contract
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Drop your legal document below and our AI will analyze it for risks, 
            ambiguities, and provide insights in minutes.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Upload Area */}
          <div className="lg:col-span-2">
            <Card className="p-8">
              <div
                className={`border-2 border-dashed rounded-xl p-8 text-center transition-smooth ${
                  dragActive
                    ? 'border-accent bg-accent/5'
                    : uploadedFile
                    ? 'border-success bg-success/5'
                    : 'border-gray-600 hover:border-gray-500'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                {uploadedFile ? (
                  <div className="space-y-4">
                    <CheckCircle className="w-12 h-12 text-success mx-auto" />
                    <div>
                      <p className="text-lg font-medium text-text-light">
                        {uploadedFile.name}
                      </p>
                      <p className="text-gray-400">
                        {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                      <Button
                        variant="primary"
                        onClick={handleAnalyze}
                        disabled={isAnalyzing}
                        className="w-full sm:w-auto"
                      >
                        {isAnalyzing ? (
                          <>
                            <LoadingSpinner className="w-5 h-5 mr-2" />
                            Analyzing...
                          </>
                        ) : (
                          <>
                            <FileText className="w-5 h-5 mr-2" />
                            Analyze Contract
                          </>
                        )}
                      </Button>
                      <Button
                        variant="ghost"
                        onClick={() => setUploadedFile(null)}
                        className="w-full sm:w-auto"
                      >
                        Choose Different File
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <Upload className="w-12 h-12 text-gray-400 mx-auto" />
                    <div>
                      <p className="text-lg font-medium text-text-light mb-2">
                        Drop your contract here
                      </p>
                      <p className="text-gray-400 mb-4">
                        or click to browse files
                      </p>
                      <Button
                        variant="secondary"
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full sm:w-auto"
                      >
                        Choose File
                      </Button>
                    </div>
                  </div>
                )}
                
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.docx,.txt"
                  onChange={handleFileInput}
                  className="hidden"
                />
              </div>

              {error && (
                <div className="mt-4 p-4 bg-danger/10 border border-danger/20 rounded-lg flex items-start space-x-3">
                  <AlertCircle className="w-5 h-5 text-danger mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-danger font-medium">Analysis Failed</p>
                    <p className="text-gray-400 text-sm mt-1">{error}</p>
                  </div>
                </div>
              )}
            </Card>
          </div>

          {/* Info Panel */}
          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-text-light mb-4">
                Supported Formats
              </h3>
              <div className="space-y-3">
                {supportedFormats.map((format, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                    <div>
                      <span className="font-medium text-text-light">{format.ext}</span>
                      <p className="text-sm text-gray-400">{format.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold text-text-light mb-4">
                What We Analyze
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                  <span className="text-gray-400">Risk assessment of all clauses</span>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                  <span className="text-gray-400">Industry standard comparisons</span>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                  <span className="text-gray-400">Legal jargon simplification</span>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                  <span className="text-gray-400">Enforceability assessment</span>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
              <h3 className="text-lg font-semibold text-text-light mb-2">
                Upgrade for More
              </h3>
              <p className="text-gray-400 text-sm mb-4">
                Get unlimited analyses, expert review features, and priority support.
              </p>
              <Button
                variant="primary"
                size="sm"
                onClick={onShowSubscription}
                className="w-full"
              >
                View Plans
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}