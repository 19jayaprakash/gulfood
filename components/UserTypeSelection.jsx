'use client'
import React, { useState, useEffect } from 'react';
import { Users, Building2, ChevronRight, ArrowRight, PlusCircle, LogIn, ArrowLeft, Globe, MapPin, Send, SquarePlus, Target, Route } from 'lucide-react';
import axiospublic from '../Api/baseurl';
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation';


export default function UserTypeSelection() {
  const router = useRouter();
  const [selectedUserType, setSelectedUserType] = useState(null);
  const [isExhibitorHovered, setIsExhibitorHovered] = useState(false);
  const [selectedExhibitorType, setSelectedExhibitorType] = useState(null);
  const [sectors, setSectors] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  
  // Visitor Form State
  const [visitorFormData, setVisitorFormData] = useState({
    companyName: '',
    companyLink: '',
    role: '',
    interests: [],
    intent: ''
  });

  // New Exhibitor Form State
  const [newFormData, setNewFormData] = useState({
    companyName: '',
    companyLink: '',
    sector: [],
    products: []
  });
  const [productInput, setProductInput] = useState('');

  // Existing Exhibitor Form State
  const [existingFormData, setExistingFormData] = useState({
    companyName: '',
    stallId: ''
  });

  // Fetch sectors from API
  const fetchSectors = async () => {
    try {
      const res = await axiospublic.get('/visitor/utilHead?utilHead=sector');
      console.log('Sectors:', res.data.data);
      setSectors(res.data.data);
    } catch (error) {
      console.error('Error fetching sectors:', error);
      toast.error('Failed to load sectors');
    }
  };

  useEffect(() => {
    fetchSectors();
  }, []);

  // Visitor Form Submit
  const handleVisitorSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const response = await axiospublic.post('/visitor/create-visitor-info', visitorFormData);
      if (response.data) {
        console.log('Visitor UUID:', response.data.visitor.uuid);
        sessionStorage.setItem('visitorData', JSON.stringify(visitorFormData));
        router.push(`/matches?id=${response.data.visitor.uuid}`);
      }
    } catch (error) {
      console.error('Error creating visitor:', error);
      toast.error(error.response?.data?.error || 'Something went wrong!');
    } finally {
      setIsLoading(false);
    }
  };

  // New Exhibitor Form Submit
  const handleNewExhibitorSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const response = await axiospublic.post('/exhibitor/new-exhibitor', newFormData);
      console.log('Response:', response.data);
      if (response.data) {
        // toast.success('Registered successfully!');
        // Navigate to dashboard or insights page
        router.push(`/dashboard?id=${response.data.data.uuid}`);
      }
    } catch (error) {
      console.error('Error creating exhibitor:', error);
      toast.error('Something went wrong!');
    } finally {
      setIsLoading(false);
    }
  };

  // Existing Exhibitor Login Submit
  const handleExistingExhibitorSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await axiospublic.post('/exhibitor/exhibitor-login', {
        company_name: existingFormData.companyName,
        stand: existingFormData.stallId
      });

      if (response.data) {
        // toast.success('Login successful! Redirecting to dashboard...');
        
        if (response.data.exhibitorRecord) {
          localStorage.setItem('exhibitorData', JSON.stringify(response.data.exhibitorRecord));
                    router.push(`/dashboard?id=${response.data.exhibitorRecord.eid}`);

        }
        
      }
    } catch (error) {
      console.error('Login error:', error);
      
      if (error.response) {
        const errorMessage = error.response.data?.message || 
                           error.response.data?.error || 
                           'Invalid credentials. Please check your company name and stand ID.';
        toast.error(errorMessage);
      } else if (error.request) {
        toast.error('No response from server. Please check your internet connection.');
      } else {
        toast.error('An unexpected error occurred. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const toggleSelection = (array, item) => {
    return array.includes(item)
      ? array.filter((i) => i !== item)
      : [...array, item];
  };

  const addProduct = () => {
    const trimmed = productInput.trim();
    if (trimmed && !newFormData.products.includes(trimmed)) {
      setNewFormData({
        ...newFormData,
        products: [...newFormData.products, trimmed],
      });
    }
    setProductInput('');
  };

  const removeProduct = (productToRemove) => {
    setNewFormData({
      ...newFormData,
      products: newFormData.products.filter(product => product !== productToRemove)
    });
  };

  const handleProductKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addProduct();
    }
  };

  const handleBackToSelection = () => {
    setSelectedUserType(null);
    setSelectedExhibitorType(null);
    setIsExhibitorHovered(false);
  };

  const handleBackFromExhibitorForm = () => {
    setSelectedExhibitorType(null);
    setIsExhibitorHovered(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50 overflow-hidden flex items-center justify-center p-4">
      
      <div className="absolute top-20 left-10 w-20 h-20 bg-red-300 rounded-full opacity-50 animate-bounce"></div>
      <div className="absolute top-40 right-20 w-32 h-32 bg-orange-300 rounded-full opacity-50 animate-ping"></div>
      <div className="absolute bottom-20 left-1/2 w-24 h-24 bg-orange-600 rounded-full opacity-20 animate-pulse"></div>
      
      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <div className="text-center mb-4">
          <h2 className="text-4xl font-bold text-red-600 mb-4 flex items-center justify-center gap-4">
            <span>Welcome to</span>
            <span className="text-black">Gul<span className="text-orange-600 ">f</span>ood <span className='text-red-600'>2026</span></span>
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">Choose your role to experience AI-powered Journey</p>
        </div>
        <div className='w-full flex justify-end absolute top-4 -right-4'>
 <button
          onClick={()=>router.push('/organizer')}
          className="bg-red-600 text-white cursor-pointer px-6 py-2.5 rounded-full font-semibold hover:bg-red-500 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center space-x-2"
        >
          <span>Organizer View</span>
          <ArrowRight className="w-4 h-4" />
        </button>
        </div>

        <div className="flex flex-col md:flex-row gap-8 w-full justify-center items-stretch">
          {/* Visitor Card - Fixed Size */}
          <div className="bg-white rounded-3xl w-80 h-[400px] shadow-2xl transition-all duration-500  relative overflow-hidden group hover:border-2 border-red-500">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-red-400 to-orange-400 rounded-bl-full opacity-20 group-hover:opacity-50  "></div>
            
            {/* Initial Visitor State */}
            {selectedUserType !== 'visitor' && (
              <div 
                onClick={() => setSelectedUserType('visitor')}
                className="p-8 relative z-10 cursor-pointer h-full transition-all duration-300"
              >
                <div className="bg-gradient-to-br from-red-500 to-orange-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                  <Users className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">I'm a Visitor</h3>
                <p className="text-gray-600 mb-6 text-sm leading-relaxed">Discover exhibitors perfectly matched to your interests</p>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center text-gray-700">
                    <ChevronRight className="w-5 h-5 text-red-500 mr-2" />
                    <span className="text-sm">AI-Powered Matching</span>
                  </li>
                  <li className="flex items-center text-gray-700">
                    <ChevronRight className="w-5 h-5 text-red-500 mr-2" />
                    <span className="text-sm">Personalized Recommendations</span>
                  </li>
                  <li className="flex items-center text-gray-700">
                    <ChevronRight className="w-5 h-5 text-red-500 mr-2" />
                    <span className="text-sm">Plan Your Visit Efficiently </span>
                  </li>
                </ul>
                <div className="flex items-center text-red-600 font-semibold">
                  <span>Click to Continue</span>
                  <ArrowRight className="w-5 h-5 ml-2" />
                </div>
              </div>
            )}

            {/* Visitor Form - Scrollable */}
            {selectedUserType === 'visitor' && (
              <div className="h-full flex flex-col">
                <div className="p-3 overflow-y-auto flex-1">
                 
                  
                  <div className="flex  items- justify-between gap-2 items-start mb-2">
                    <div className='flex flex-col'>

 <button
                    onClick={handleBackToSelection}
                    className="mb-1 flex items-center text-red-600 cursor-pointer hover:text-red-700 font-semibold text-sm"
                  >
                    <ArrowLeft className="w-4 h-4 mr-1" />
                    Back
                  </button>
 <h3 className="text-xl font-bold text-gray-800">Visitor Journey</h3>

                  </div>
                    <div className=" w-12 h-12 rounded-xl flex items-center justify-center ">
                      <Users className="w-7 h-7 text-red-600" />
                    </div>

                  </div>

                  <div className="space-y-2">

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Company Name *
                      </label>
                      <input
                        type="text"
                        required
                        disabled={isLoading}
                        value={visitorFormData.companyName}
                        onChange={(e) => setVisitorFormData({ ...visitorFormData, companyName: e.target.value })}
                        className="w-full px-3 py-2 text-sm border-2 border-gray-200 rounded-lg focus:border-red-500 focus:outline-none disabled:opacity-50"
                        placeholder="Your company name"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Company Website
                      </label>
                      <input
                        type="text"
                        disabled={isLoading}
                        value={visitorFormData.companyLink}
                        onChange={(e) => setVisitorFormData({ ...visitorFormData, companyLink: e.target.value })}
                        className="w-full px-3 py-2 text-sm border-2 border-gray-200 rounded-lg focus:border-red-500 focus:outline-none disabled:opacity-50"
                        placeholder="yourcompany.com"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Designation *
                      </label>
                      <input
                        type="text"
                        required
                        disabled={isLoading}
                        value={visitorFormData.role}
                        onChange={(e) => setVisitorFormData({ ...visitorFormData, role: e.target.value })}
                        className="w-full px-3 py-2 text-sm border-2 border-gray-200 rounded-lg focus:border-red-500 focus:outline-none disabled:opacity-50"
                        placeholder="e.g., Procurement Manager"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-2">
                        Interest Sectors *
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {sectors.map((sector, index) => {
                          const isSelected = visitorFormData.interests.includes(sector);
                          return (
                            <button
                              type="button"
                              key={index}
                              disabled={isLoading}
                              onClick={() => {
                                setVisitorFormData({ 
                                  ...visitorFormData, 
                                  interests: toggleSelection(visitorFormData.interests, sector)
                                });
                              }}
                              className={`px-3 py-1.5 rounded-lg border-2 transition-all text-xs font-medium disabled:opacity-50 ${
                                isSelected
                                  ? 'border-red-500 bg-red-100 text-red-700'
                                  : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-gray-300'
                              }`}
                            >
                              {sector}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Your Intent *
                      </label>
                      <textarea
                        required
                        disabled={isLoading}
                        value={visitorFormData.intent}
                        onChange={(e) => setVisitorFormData({ ...visitorFormData, intent: e.target.value })}
                        rows="3"
                        className="w-full px-3 py-2 text-sm border-2 border-gray-200 rounded-lg focus:border-red-500 focus:outline-none resize-none disabled:opacity-50"
                        placeholder="What are you looking for at Gulfood?"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={handleVisitorSubmit}
                      disabled={visitorFormData.interests.length === 0 || isLoading}
                      className={`w-full py-2.5 rounded-lg font-semibold text-sm transition-all flex items-center justify-center gap-2 ${
                        visitorFormData.interests.length === 0 || isLoading
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          : 'bg-gradient-to-r from-red-600 to-orange-600 text-white hover:from-red-700 hover:to-orange-700'
                      }`}
                    >
                      {isLoading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Processing...</span>
                        </>
                      ) : (
                        <>
                          <span>Generate Journey</span>
                          <Route className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Exhibitor Card - Fixed Size */}
          <div className="bg-white rounded-3xl w-80 h-[400px] shadow-2xl transition-all duration-500  relative overflow-hidden group hover:border-2 border-orange-500"> 
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-400 to-red-400 rounded-bl-full opacity-20 group-hover:opacity-50"></div>
            
            {/* Initial Exhibitor State */}
            {!isExhibitorHovered && !selectedExhibitorType && (
              <div 
                  onClick={() => setSelectedExhibitorType('new')}
                className="p-8 relative z-10 cursor-pointer h-full transition-all duration-300"
              >
                <div className="bg-gradient-to-br from-orange-500 to-red-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                  <Building2 className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">I'm an Exhibitor</h3>
                <p className="text-gray-600 mb-6 text-sm">Get insights on visitors, competitors, and trends</p>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center text-gray-700">
                    <ChevronRight className="w-5 h-5 text-orange-500 mr-2" />
                    <span className="text-sm">Crowd Analytics</span>
                  </li>
                  <li className="flex items-center text-gray-700">
                    <ChevronRight className="w-5 h-5 text-orange-500 mr-2" />
                    <span className="text-sm">Competitor Intelligence</span>
                  </li>
                  <li className="flex items-center text-gray-700">
                    <ChevronRight className="w-5 h-5 text-orange-500 mr-2" />
                    <span className="text-sm">View all Sectors</span>
                  </li>
                </ul>
                <div className="flex items-center text-orange-600 font-semibold">
                  <span>Click to Continue</span>
                  <ArrowRight className="w-5 h-5 ml-2" />
                </div>
              </div>
            )}

            {/* Exhibitor Type Selection */}
            {/* {isExhibitorHovered && !selectedExhibitorType && (
              <div 
                onMouseLeave={() => setIsExhibitorHovered(false)}
                className="p-8 h-full flex flex-col justify-center space-y-6"
              >
                <h3 className="text-2xl font-bold text-center text-gray-800">Select Your Type</h3>
                
                <div
                  onClick={() => setSelectedExhibitorType('new')}
                  className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-5 border-2 border-orange-200 hover:border-orange-500 hover:shadow-lg transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="bg-gradient-to-br from-orange-500 to-red-500 w-10 h-10 rounded-xl flex items-center justify-center">
                        <PlusCircle className="w-6 h-6 text-white" />
                      </div>
                      <h4 className="text-lg font-bold text-gray-800">New Exhibitor</h4>
                    </div>
                    <ArrowRight className="w-5 h-5 text-orange-500" />
                  </div>
                </div>

                <div
                  onClick={() => setSelectedExhibitorType('existing')}
                  className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-5 border-2 border-red-200 hover:border-red-500 hover:shadow-lg transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="bg-gradient-to-br from-red-500 to-orange-500 w-10 h-10 rounded-xl flex items-center justify-center">
                        <LogIn className="w-6 h-6 text-white" />
                      </div>
                      <h4 className="text-lg font-bold text-gray-800">Existing Exhibitor</h4>
                    </div>
                    <ArrowRight className="w-5 h-5 text-red-500" />
                  </div>
                </div>
              </div>
            )} */}

            {/* New Exhibitor Form - Scrollable */}
            {selectedExhibitorType === 'new' && (
              <div className="h-full flex flex-col">
                <div className="p-3 overflow-y-auto flex-1">
                   <div className="flex  items- justify-between gap-2 items-start mb-2">
                    <div className='flex flex-col'>

 <button
                    onClick={handleBackToSelection}
                    className="mb-1 flex items-center cursor-pointer text-red-600 hover:text-red-700 font-semibold text-sm"
                  >
                    <ArrowLeft className="w-4 h-4 mr-1" />
                    Back
                  </button>
 <h3 className="text-xl font-bold text-gray-800">New Exhibitor</h3>
<button
                  onClick={() => setSelectedExhibitorType('existing')}
                    className=" underline p-1 w-full z-20 cursor-pointer text-orange-600 font-semibold  rounded-xl  text-black  text-xs"
                  >
                   Already Registered?
                  </button>
                  </div>
                  <div className='flex flex-col gap-2 items-end'>
                     <div className=" w-12 h-12 rounded-xl flex items-center justify-center ">
                      <Building2 className="w-7 h-7 text-red-600" />
                    </div>

                   
</div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Company Name *
                      </label>
                      <input
                        type="text"
                        required
                        disabled={isLoading}
                        value={newFormData.companyName}
                        onChange={(e) => setNewFormData({ ...newFormData, companyName: e.target.value })}
                        className="w-full px-3 py-2 text-sm border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none disabled:opacity-50"
                        placeholder="Your company name"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Website *
                      </label>
                      <div className="relative">
                        <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                          type="text"
                          required
                          disabled={isLoading}
                          value={newFormData.companyLink}
                          onChange={(e) => setNewFormData({ ...newFormData, companyLink: e.target.value })}
                          className="w-full pl-9 pr-3 py-2 text-sm border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none disabled:opacity-50"
                          placeholder="yourcompany.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-2">
                        Business Sectors *
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {sectors.map((sector, index) => {
                          const isSelected = newFormData.sector.includes(sector);
                          return (
                            <button
                              type="button"
                              key={index}
                              disabled={isLoading}
                              onClick={() => {
                                setNewFormData({ 
                                  ...newFormData, 
                                  sector: toggleSelection(newFormData.sector, sector)
                                });
                              }}
                              className={`px-3 py-1.5 rounded-lg border-2 transition-all text-xs font-medium disabled:opacity-50 ${
                                isSelected
                                  ? 'border-orange-500 bg-orange-100 text-orange-700'
                                  : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-gray-300'
                              }`}
                            >
                              {sector}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Products *
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          disabled={isLoading}
                          value={productInput}
                          onChange={(e) => setProductInput(e.target.value)}
                          onKeyDown={handleProductKeyDown}
                          className="w-full px-3 py-2 pr-10 text-sm border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none disabled:opacity-50"
                          placeholder="Type and press Enter"
                        />
                        <button
                          type="button"
                          onClick={addProduct}
                          disabled={isLoading}
                          className="absolute right-2 top-1/2 -translate-y-1/2 bg-orange-500 p-1.5 rounded-lg hover:bg-orange-600 transition disabled:opacity-50"
                        >
                          <SquarePlus className="w-4 h-4 text-white" />
                        </button>
                      </div>
                      
                      {newFormData.products.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1">
                          {newFormData.products.map((product, index) => (
                            <div
                              key={index}
                              className="flex items-center gap-1 px-2 py-1 bg-orange-100 border border-orange-300 rounded-lg text-xs"
                            >
                              <span>{product}</span>
                              <button
                                type="button"
                                disabled={isLoading}
                                onClick={() => removeProduct(product)}
                                className="text-red-600 hover:text-red-800 font-bold disabled:opacity-50"
                              >
                                ×
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={handleNewExhibitorSubmit}
                      disabled={newFormData.products.length === 0 || newFormData.sector.length === 0 || isLoading}
                      className={`w-full py-2.5 rounded-lg font-semibold text-sm transition-all flex items-center justify-center gap-2 ${
                        newFormData.products.length === 0 || newFormData.sector.length === 0 || isLoading
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          : 'bg-gradient-to-r from-orange-600 to-red-600 text-white hover:from-orange-700 hover:to-red-700'
                      }`}
                    >
                      {isLoading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Processing...</span>
                        </>
                      ) : (
                        <>
                          <span>View Market Insights</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Existing Exhibitor Form - Scrollable */}
            {selectedExhibitorType === 'existing' && (
              <div className="h-full flex flex-col">
                <div className="p-6 overflow-y-auto flex-1">
                  <button
                    onClick={handleBackToSelection}
                    className="mb-4 flex items-center cursor-pointer text-red-600 hover:text-red-700 font-semibold text-sm"
                  >
                    <ArrowLeft className="w-4 h-4 mr-1" />
                    Back
                  </button>
                  
                  <div className="mb-4">
                    <div className="bg-gradient-to-br from-red-500 to-orange-500 w-12 h-12 rounded-xl flex items-center justify-center mb-3">
                      <LogIn className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">Exhibitor Login</h3>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Company Name *
                      </label>
                      <input
                        type="text"
                        required
                        disabled={isLoading}
                        value={existingFormData.companyName}
                        onChange={(e) => setExistingFormData({ ...existingFormData, companyName: e.target.value })}
                        className="w-full px-3 py-2 text-sm border-2 border-gray-200 rounded-lg focus:border-red-500 focus:outline-none disabled:opacity-50"
                        placeholder="Your registered company name"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Stand ID *
                      </label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                          type="text"
                          required
                          disabled={isLoading}
                          value={existingFormData.stallId}
                          onChange={(e) => setExistingFormData({ ...existingFormData, stallId: e.target.value })}
                          className="w-full pl-9 pr-3 py-2 text-sm border-2 border-gray-200 rounded-lg focus:border-red-500 focus:outline-none disabled:opacity-50"
                          placeholder="e.g., M-C40"
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleExistingExhibitorSubmit}
                      disabled={isLoading}
                      className={`w-full py-2.5 rounded-lg font-semibold text-sm transition-all flex items-center justify-center gap-2 ${
                        isLoading
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          : 'bg-gradient-to-r from-red-600 to-orange-600 text-white hover:from-red-700 hover:to-orange-700'
                      }`}
                    >
                      {isLoading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Logging in...</span>
                        </>
                      ) : (
                        <>
                          <span>Access Dashboard</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
          
        </div>
          <div className="mt-12 text-center">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl max-w-3xl mx-auto">
            <p className="text-gray-700 text-lg">
              <span className="font-bold text-red-600">Join 5,000+ exhibitors</span> and <span className="font-bold text-orange-600">85,000+ visitors</span> at the world's largest food & beverage trade show
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}