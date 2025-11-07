import React from 'react';
import { PlusCircle, LogIn, ArrowLeft, ArrowRight } from 'lucide-react';

export default function ExhibitorTypeSelection({ onSelectType, onBack }) {
  return (
    <div className="min-h-screen bg-linear-to-br from-orange-50 via-red-50 to-yellow-50 py-2 relative overflow-hidden">
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-20 w-24 h-24 bg-orange-200 rounded-full opacity-20 animate-pulse"></div>
      <div className="absolute bottom-40 right-20 w-32 h-32 bg-red-200 rounded-full opacity-20 animate-bounce"></div>
      
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <button
          onClick={onBack}
          className="mb-2 flex items-center mt-2 cursor-pointer text-orange-600 hover:text-orange-700 font-semibold transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          Back to Selection
        </button>

        <div className="text-center mb-4 animate-fade-in">
          <h2 className="text-2xl font-bold text-orange-700 mb-3">Exhibitor Portal</h2>
          <p className="text-md text-gray-700">Are you a new or existing exhibitor?</p>
        </div>

        <div className="flex flex-col md:flex-row gap-30 w-full justify-center">
          {/* New Exhibitor */}
          <div
            onClick={() => onSelectType('new')}
            className="bg-white rounded-3xl p-4 w-80 shadow-2xl hover:shadow-3xl transition-all duration-300 cursor-pointer transform hover:scale-105 border-4 border-transparent hover:border-red-500 group relative overflow-hidden animate-slide-in h-fit"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-linear-to-br from-orange-400 to-red-400 rounded-bl-full opacity-10 group-hover:opacity-20 transition-opacity"></div>
            
            <div className="relative z-10">
              <div className="bg-linear-to-br from-orange-500 to-red-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:shadow-2xl group-hover:rotate-6 transition-all">
                <PlusCircle className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-orange-600 transition-colors">New Exhibitor</h3>
              <p className="text-gray-600 mb-6 text-md">Register your company to exhibit at Gulfood 2025</p>
              
              <ul className="space-y-3 mb-6">
                <li className="flex items-start text-gray-700">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className='text-xs'>Submit your company details</span>
                </li>
                <li className="flex items-start text-gray-700">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className='text-xs'>Get contacted by our sales team</span>
                </li>
                <li className="flex items-start text-gray-700">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className='text-xs'>Access market insights immediately</span>
                </li>
              </ul>

              <div className="flex items-center text-orange-600 font-semibold group-hover:translate-x-2 transition-transform">
                <span>Register Now</span>
                <ArrowRight className="w-5 h-5 ml-2" />
              </div>
            </div>
          </div>

          {/* Existing Exhibitor */}
          <div
            onClick={() => onSelectType('existing')}
            className="bg-white rounded-3xl p-4 w-80 shadow-2xl hover:shadow-3xl transition-all duration-300 cursor-pointer transform hover:scale-105 border-4 border-transparent hover:border-red-500 group relative overflow-hidden animate-slide-in h-fit"
            style={{animationDelay: '150ms'}}
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-linear-to-br from-red-400 to-orange-400 rounded-bl-full opacity-10 group-hover:opacity-20 transition-opacity"></div>
            
            <div className="relative z-10">
              <div className="bg-linear-to-br from-red-500 to-orange-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:shadow-2xl group-hover:rotate-6 transition-all">
                <LogIn className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-red-600 transition-colors">Existing Exhibitor</h3>
              <p className="text-gray-600 mb-6 text-md">Access your dashboard with your stall information</p>
              
              <ul className="space-y-3 mb-6">
                <li className="flex items-start text-gray-700">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className='text-xs'>View competitor analysis</span>
                </li>
                <li className="flex items-start text-gray-700">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className='text-xs'>Check expected visitor traffic</span>
                </li>
                <li className="flex items-start text-gray-700">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className='text-xs'>Discover trending products</span>
                </li>
              </ul>

              <div className="flex items-center text-red-600 font-semibold group-hover:translate-x-2 transition-transform">
                <span>Access Dashboard</span>
                <ArrowRight className="w-5 h-5 ml-2" />
              </div>
            </div>
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-12 text-center animate-fade-in" style={{animationDelay: '300ms'}}>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
            <p className="text-gray-700">
              <span className="font-semibold text-orange-600">Need help?</span> Contact our sales team at <a href="mailto:sales@gulfood.com" className="text-red-600 hover:underline">sales@gulfood.com</a> or call <span className="font-semibold">+971 4 308 6666</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}