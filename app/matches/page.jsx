'use client';

import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import MatchesPage from '@/components/MatchesPage';

export default function Matches() {
  const router = useRouter();

  const handleLogin = () => {
    alert('Login functionality to be implemented');
  };

  const handleBack = () => {
    router.push('/visitor');
  };

  return (
    <div >
      <Header onLogin={handleLogin} />
      <MatchesPage onBack={handleBack} />
    </div>
  );
}