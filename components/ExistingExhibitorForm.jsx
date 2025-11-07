import React, { useState } from 'react';
import { LogIn, ArrowLeft, ArrowRight, MapPin } from 'lucide-react';
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation';
import axiospublic from '../Api/baseurl'; // Adjust the path based on your folder structure

export default function ExistingExhibitorForm({ onSubmit, onBack }) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    companyName: '',
    stallId: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await axiospublic.post('/exhibitor/exhibitor-login', {
        company_name: formData.companyName,
        stand: formData.stallId
      });

      if (response.data) {
        toast.success('Login successful! Redirecting to dashboard...', {
          position: 'top-right',
          autoClose: 2000,
        });
        
        // Optional: Store any returned data if needed
        if (response.data.exhibitor) {
          localStorage.setItem('exhibitorData', JSON.stringify(response.data.exhibitor));
        }
        
        // Navigate to dashboard after short delay
        setTimeout(() => {
          router.push('/dashboard');
        }, 1000);
      }
    } catch (error) {
      console.error('Login error:', error);
      
      // Handle different error scenarios
      if (error.response) {
        // Server responded with error status
        const errorMessage = error.response.data?.message || 
                           error.response.data?.error || 
                           'Invalid credentials. Please check your company name and stand ID.';
        toast.error(errorMessage, {
          position: 'top-right',
          autoClose: 4000,
        });
      } else if (error.request) {
        // Request made but no response received
        toast.error('No response from server. Please check your internet connection.', {
          position: 'top-right',
          autoClose: 4000,
        });
      } else {
        // Something else happened
        toast.error('An unexpected error occurred. Please try again.', {
          position: 'top-right',
          autoClose: 4000,
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 py-12 relative overflow-hidden flex items-center">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZG90cyIgd2lkdGg9IjIwIiBoZWlnaHQ9IjIwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48Y2lyY2xlIGN4PSIyIiBjeT0iMiIgcj0iMSIgZmlsbD0icmdiYSgyMzksMzEsMzgsMC4xKSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNkb3RzKSIvPjwvc3ZnPg==')] opacity-40"></div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-20 w-32 h-32 bg-red-200 rounded-full opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-24 h-24 bg-orange-200 rounded-full opacity-20 animate-bounce"></div>
      <div className="absolute top-1/2 right-10 w-16 h-16 bg-yellow-200 rounded-full opacity-20 animate-pulse" style={{animationDelay: '1s'}}></div>
      
      <div className="max-w-2xl mx-auto px-6 relative z-10 w-full">
        <button
          onClick={onBack}
          className="mb-6 flex items-center text-red-600 hover:text-red-700 font-semibold transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back
        </button>

        <div className="bg-white rounded-3xl shadow-2xl p-12 border-t-8 border-red-600 animate-fade-in">
          <div className="flex items-center justify-center space-x-4 mb-8">
            <div className="bg-gradient-to-br from-red-500 to-orange-500 p-5 rounded-2xl shadow-lg">
              <LogIn className="w-10 h-10 text-white" />
            </div>
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-800">Welcome Back!</h2>
              <p className="text-gray-600">Access your exhibitor dashboard</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="group">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Company Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                disabled={isLoading}
                value={formData.companyName}
                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:border-red-500 focus:outline-none transition-colors group-hover:border-gray-300 bg-gray-50 focus:bg-white text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="Enter your registered company name"
              />
            </div>

            <div className="group">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Stand ID <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  required
                  disabled={isLoading}
                  value={formData.stallId}
                  onChange={(e) => setFormData({ ...formData, stallId: e.target.value })}
                  className="w-full pl-12 pr-5 py-4 border-2 border-gray-200 rounded-xl focus:border-red-500 focus:outline-none transition-colors group-hover:border-gray-300 bg-gray-50 focus:bg-white text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder="e.g., M-C40, R-M2"
                />
              </div>
              <p className="text-sm text-gray-500 mt-2">Find your stall ID in your registration confirmation email</p>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-red-600 to-orange-600 text-white py-4 rounded-xl font-semibold hover:from-red-700 hover:to-orange-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02] flex items-center justify-center space-x-2 text-lg mt-8 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Verifying...</span>
                </>
              ) : (
                <>
                  <span>Access Dashboard</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          {/* Info Boxes */}
          <div className="mt-8 space-y-4">
            <div className="bg-gradient-to-r from-red-50 to-orange-50 border-l-4 border-red-500 p-4 rounded-lg">
              <p className="text-sm text-gray-700">
                <span className="font-semibold text-red-700">Security Note:</span> We verify your information to ensure secure access to your dashboard
              </p>
            </div>

            <div className="bg-gradient-to-r from-orange-50 to-yellow-50 border-l-4 border-orange-500 p-4 rounded-lg">
              <p className="text-sm text-gray-700">
                <span className="font-semibold text-orange-700">Need Help?</span> Can't find your stall ID? Contact us at <a href="mailto:support@gulfood.com" className="text-red-600 hover:underline font-semibold">support@gulfood.com</a>
              </p>
            </div>
          </div>

          {/* Features Preview */}
          <div className="mt-10 pt-8 border-t border-gray-200">
            <h3 className="text-lg font-bold text-gray-800 mb-4 text-center">What You'll Get:</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-3 bg-gray-50 rounded-xl hover:bg-red-50 transition-colors">
                <div className="text-2xl mb-1">📊</div>
                <p className="text-xs font-semibold text-gray-700">Crowd Analytics</p>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-xl hover:bg-orange-50 transition-colors">
                <div className="text-2xl mb-1">🎯</div>
                <p className="text-xs font-semibold text-gray-700">Competitor Intel</p>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-xl hover:bg-yellow-50 transition-colors">
                <div className="text-2xl mb-1">📈</div>
                <p className="text-xs font-semibold text-gray-700">Trending Insights</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}