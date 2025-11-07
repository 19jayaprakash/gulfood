'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import ExhibitorTypeSelection from '@/components/ExhibitorTypeSelection';
import ExhibitorForm from '@/components/ExhibitorForm';
import ExistingExhibitorForm from '@/components/ExistingExhibitorForm';

export default function ExhibitorPage() {
  const router = useRouter();
  const [exhibitorType, setExhibitorType] = useState(null);

  const handleLogin = () => {
    alert('Login functionality to be implemented');
  };

  const handleSelectExhibitorType = (type) => {
    setExhibitorType(type);
  };

  const handleNewExhibitorSubmit = (formData) => {
    sessionStorage.setItem('exhibitorData', JSON.stringify(formData));
    router.push('/dashboard');
  };

  const handleExistingExhibitorSubmit = (formData) => {
    sessionStorage.setItem('exhibitorData', JSON.stringify(formData));
    router.push('/dashboard');
  };

  const handleBack = () => {
    if (exhibitorType) {
      setExhibitorType(null);
    } else {
      router.push('/');
    }
  };

  return (
    <div className="min-h-screen">
      <Header onLogin={handleLogin} />
      {!exhibitorType ? (
        <ExhibitorTypeSelection 
          onSelectType={handleSelectExhibitorType}
          onBack={handleBack}
        />
      ) : exhibitorType === 'new' ? (
        <ExhibitorForm 
          onSubmit={handleNewExhibitorSubmit}
          onBack={handleBack}
        />
      ) : (
        <ExistingExhibitorForm 
          onSubmit={handleExistingExhibitorSubmit}
          onBack={handleBack}
        />
      )}
    </div>
  );
}