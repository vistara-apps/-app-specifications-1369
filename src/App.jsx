import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { UploadSection } from './components/UploadSection';
import { AnalysisReport } from './components/AnalysisReport';
import { Dashboard } from './components/Dashboard';
import { SubscriptionModal } from './components/SubscriptionModal';
import { useAccount } from 'wagmi';

function App() {
  const { isConnected } = useAccount();
  const [currentView, setCurrentView] = useState('home');
  const [currentContract, setCurrentContract] = useState(null);
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [userContracts, setUserContracts] = useState([]);

  const handleContractAnalyzed = (contract) => {
    setUserContracts(prev => [...prev, contract]);
    setCurrentContract(contract);
    setCurrentView('report');
  };

  const handleViewContract = (contract) => {
    setCurrentContract(contract);
    setCurrentView('report');
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <Dashboard 
            contracts={userContracts}
            onViewContract={handleViewContract}
            onNewContract={() => setCurrentView('upload')}
          />
        );
      case 'upload':
        return (
          <UploadSection 
            onContractAnalyzed={handleContractAnalyzed}
            onShowSubscription={() => setShowSubscriptionModal(true)}
          />
        );
      case 'report':
        return currentContract ? (
          <AnalysisReport 
            contract={currentContract}
            onBack={() => setCurrentView(isConnected ? 'dashboard' : 'home')}
          />
        ) : null;
      default:
        return (
          <>
            <Hero onGetStarted={() => setCurrentView(isConnected ? 'upload' : 'home')} />
            {isConnected && (
              <UploadSection 
                onContractAnalyzed={handleContractAnalyzed}
                onShowSubscription={() => setShowSubscriptionModal(true)}
              />
            )}
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-bg text-text-light">
      <Header 
        currentView={currentView}
        onNavigate={setCurrentView}
        isConnected={isConnected}
      />
      
      <main className="container-fluid pt-20">
        {renderCurrentView()}
      </main>

      {showSubscriptionModal && (
        <SubscriptionModal 
          onClose={() => setShowSubscriptionModal(false)}
          onSubscribe={() => {
            setShowSubscriptionModal(false);
            // Handle subscription logic
          }}
        />
      )}
    </div>
  );
}

export default App;