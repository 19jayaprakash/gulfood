'use client';

import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import VisitorForm from '@/components/VisitorForm';

export default function VisitorPage() {
  const router = useRouter();

  const handleLogin = () => {
    alert('Login functionality to be implemented');
  };



  const handleBack = () => {
    router.push('/');
  };

  return (
    <div className="min-h-screen">
      <Header onLogin={handleLogin} />
      <VisitorForm  onBack={handleBack} />
    </div>
  );
}