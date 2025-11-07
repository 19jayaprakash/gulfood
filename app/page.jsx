'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import UserTypeSelection from '@/components/UserTypeSelection';
import VisitorForm from '@/components/VisitorForm';
import ExhibitorTypeSelection from '@/components/ExhibitorTypeSelection';
import ExhibitorForm from '@/components/ExhibitorForm';
import ExistingExhibitorForm from '@/components/ExistingExhibitorForm';

export default function Home() {
  const router = useRouter();
  const [currentView, setCurrentView] = useState('selection'); 
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleLogin = () => {
    alert('Login functionality to be implemented');
  };

  const transitionTo = (newView) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentView(newView);
      setTimeout(() => {
        setIsTransitioning(false);
      }, 50);
    }, 300);
  };

  const handleSelectType = (type) => {
    if (type === 'visitor') {
      transitionTo('visitor');
    } else if (type === 'new') {
      transitionTo('newExhibitor');
    }else if(type=='existing'){
      transitionTo('existingExhibitor');
    }
  };

  const handleSelectExhibitorType = (type) => {
    if (type === 'new') {
      transitionTo('newExhibitor');
    } else {
      transitionTo('existingExhibitor');
    }
  };

  const handleVisitorSubmit = (formData) => {
    console.log('Visitor Data:', formData);
    router.push('/matches');
  };

  const handleExhibitorSubmit = (formData) => {
    console.log('Exhibitor Data:', formData);
    router.push('/dashboard');
  };

  const handleBack = () => {
    switch (currentView) {
      case 'visitor':
      case 'exhibitorType':
        transitionTo('selection');
        break;
      case 'newExhibitor':
      case 'existingExhibitor':
        transitionTo('selection');
        break;
      default:
        transitionTo('selection');
    }
  };

  return (
    <div className="min-h-screen overflow-hidden bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50">
      <Header onLogin={handleLogin} />
      
      {/* Animated Container with Flip Effect */}
      <div className="relative perspective-1000">
        {/* Transition Overlay */}
        <div
          className={`fixed inset-0 bg-gradient-to-r from-red-600 via-orange-600 to-yellow-600 z-50 pointer-events-none transition-all duration-500 ${
            isTransitioning 
              ? 'opacity-20 backdrop-blur-sm' 
              : 'opacity-0'
          }`}
        />

        {/* User Type Selection */}
        <div
          className={`transform-gpu transition-all duration-700 ease-out ${
            currentView === 'selection'
              ? 'opacity-100 translate-x-0 translate-y-0 scale-100 rotate-0'
              : 'opacity-0 translate-x-[-100%] translate-y-4 scale-90 -rotate-3 absolute inset-0 pointer-events-none'
          }`}
          style={{
            transformStyle: 'preserve-3d',
          }}
        >
          <UserTypeSelection onSelectType={handleSelectType} />
        </div>

        {/* Visitor Form */}
        <div
          className={`transform-gpu transition-all duration-700 ease-out ${
            currentView === 'visitor'
              ? 'opacity-100 translate-x-0 translate-y-0 scale-100 rotate-0'
              : currentView === 'selection'
              ? 'opacity-0 translate-x-[100%] translate-y-4 scale-90 rotate-3 absolute inset-0 pointer-events-none'
              : 'opacity-0 translate-x-[-100%] translate-y-4 scale-90 -rotate-3 absolute inset-0 pointer-events-none'
          }`}
          style={{
            transformStyle: 'preserve-3d',
          }}
        >
          <VisitorForm onSubmit={handleVisitorSubmit} onBack={handleBack} />
        </div>

        {/* Exhibitor Type Selection */}
        <div
          className={`transform-gpu transition-all duration-700 ease-out ${
            currentView === 'exhibitorType'
              ? 'opacity-100 translate-x-0 translate-y-0 scale-100 rotate-0'
              : currentView === 'selection'
              ? 'opacity-0 translate-x-[100%] translate-y-4 scale-90 rotate-3 absolute inset-0 pointer-events-none'
              : currentView === 'newExhibitor' || currentView === 'existingExhibitor'
              ? 'opacity-0 translate-x-[-100%] translate-y-4 scale-90 -rotate-3 absolute inset-0 pointer-events-none'
              : 'opacity-0 translate-x-[100%] translate-y-4 scale-90 rotate-3 absolute inset-0 pointer-events-none'
          }`}
          style={{
            transformStyle: 'preserve-3d',
          }}
        >
          {/* <ExhibitorTypeSelection onSelectType={handleSelectExhibitorType} onBack={handleBack} /> */}
        </div>

        {/* New Exhibitor Form */}
        <div
          className={`transform-gpu transition-all duration-700 ease-out ${
            currentView === 'newExhibitor'
              ? 'opacity-100 translate-x-0 translate-y-0 scale-100 rotate-0'
              : currentView === 'exhibitorType'
              ? 'opacity-0 translate-x-full translate-y-4 scale-90 rotate-3 absolute inset-0 pointer-events-none'
              : 'opacity-0 translate-x-[-100%] translate-y-4 scale-90 -rotate-3 absolute inset-0 pointer-events-none'
          }`}
          style={{
            transformStyle: 'preserve-3d',
          }}
        >
          <ExhibitorForm onSubmit={handleExhibitorSubmit} onBack={handleBack} />
        </div>

        {/* Existing Exhibitor Form */}
        <div
          className={`transform-gpu transition-all duration-700 ease-out ${
            currentView === 'existingExhibitor'
              ? 'opacity-100 translate-x-0 translate-y-0 scale-100 rotate-0'
              : currentView === 'exhibitorType'
              ? 'opacity-0 translate-x-[100%] translate-y-4 scale-90 rotate-3 absolute inset-0 pointer-events-none'
              : 'opacity-0 translate-x-[-100%] translate-y-4 scale-90 -rotate-3 absolute inset-0 pointer-events-none'
          }`}
          style={{
            transformStyle: 'preserve-3d',
          }}
        >
          <ExistingExhibitorForm onSubmit={handleExhibitorSubmit} onBack={handleBack} />
        </div>
      </div>

      {/* Animated Background Particles */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className={`absolute top-20 left-10 w-2 h-2 bg-red-400 rounded-full animate-ping ${isTransitioning ? 'opacity-100' : 'opacity-0'}`} style={{animationDelay: '0s'}}></div>
        <div className={`absolute top-40 right-20 w-3 h-3 bg-orange-400 rounded-full animate-ping ${isTransitioning ? 'opacity-100' : 'opacity-0'}`} style={{animationDelay: '0.1s'}}></div>
        <div className={`absolute bottom-40 left-1/3 w-2 h-2 bg-yellow-400 rounded-full animate-ping ${isTransitioning ? 'opacity-100' : 'opacity-0'}`} style={{animationDelay: '0.2s'}}></div>
        <div className={`absolute top-1/2 right-1/4 w-3 h-3 bg-red-400 rounded-full animate-ping ${isTransitioning ? 'opacity-100' : 'opacity-0'}`} style={{animationDelay: '0.3s'}}></div>
      </div>
    </div>
  );
}