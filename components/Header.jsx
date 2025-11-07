'use client'
import React from 'react';
import { Building2, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import logo from '../public/Gulfood-logo.png'

export default function Header({  }) {
  const router=useRouter()
  return (
    // <header className="fixed top-0 left-0 right-0 bg-gradient-to-r from-white via-red-500 to-white text-white shadow-lg z-40">
          <header className="fixed top-0 left-0 right-0 bg-white to-white text-white shadow-xs z-40">

      <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Image src={logo} height={300} alt='logo' width={300} />
        </div>
       
      </div>
    </header>
  );
}