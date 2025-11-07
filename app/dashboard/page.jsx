'use client';

import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import ExhibitorDashboard from '@/components/ExhibitorDashboard';

export default function Dashboard() {
  const router = useRouter();

  const handleLogin = () => {
    alert('Login functionality to be implemented');
  };

  const handleBack = () => {
    router.push('/exhibitor');
  };

  return (
    <div className="min-h-screen">
      <Header onLogin={handleLogin} />
      <ExhibitorDashboard onBack={handleBack} />
    </div>
  );
}