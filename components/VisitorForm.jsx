'use client'
import React, { useEffect, useState } from 'react';
import { Target, ArrowLeft, Send, Sparkles,route, Route } from 'lucide-react';
import { categories } from '../lib/mockdata';
import axiospublic from '../Api/baseurl';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';

export default function VisitorForm({  onBack }) {
  const router=useRouter()
  const [sector,setsector]=useState([])
  const [formData, setFormData] = useState({
    companyName: '',
    companyLink: '',
    role: '',
    interests: '',
    intent: ''
  });

  const sectordata=async()=>{
  const res=await axiospublic.get('/visitor/utilHead?utilHead=sector')
console.log(res.data.data);
setsector(res.data.data)

  }

useEffect(()=>{
  sectordata()
},[])

  const handleSubmit = async(e) => {
    e.preventDefault();
    console.log(formData);
    
 try {
    const response = await axiospublic.post('/visitor/create-visitor-info', formData);
if (response.data) {
  console.log(response.data.visitor.uuid);
  // toast.success('journey started')
    sessionStorage.setItem('visitorData', JSON.stringify(formData));
  router.push(`/matches?id=${response.data.visitor.uuid}`);
}
   
  } catch (error) {
    console.log(error.response.data.error);
    
    toast.error(error.response.data?.error)
    console.error('Error creating visitor:', error);
    throw error;
  }
  
    
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-red-50 via-orange-50 to-yellow-50 py-4 relative overflow-hidden">
      
      {/* Floating Elements */}
      <div className="absolute top-10 right-10 w-16 h-16 bg-red-200 rounded-full opacity-30 animate-pulse"></div>
      <div className="absolute bottom-20 left-10 w-20 h-20 bg-orange-200 rounded-full opacity-30 animate-bounce"></div>
      
      <div className="max-w-3xl mx-auto px-6 relative z-10">
        <button
          onClick={onBack}
          className="mb-2 flex items-center text-red-600 hover:text-red-700 font-semibold transition-colors group"
        >
          <ArrowLeft className="w-5 h-5  group-hover:-translate-x-1 transition-transform" />
          Back to Selection
        </button>

        <div className="bg-white rounded-3xl shadow-2xl p-5 border-t-8 border-red-600 animate-fade-in">
          <div className="flex items-center space-x-4 mb-8">
            <div className="bg-linear-to-br from-red-500 to-orange-500 p-3 rounded-2xl shadow-lg">
              <Target className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800">Visitor Journey</h2>
              <p className="text-gray-600 flex text-xs items-center mt-1">
                <Sparkles className="w-2 h-2 mr-1 text-orange-500" />
                Help us find your perfect journey
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-2">
            <div className='flex md:flex-row flex-col justify-between gap-2'>
  <div className="group md:w-1/2 w-full">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Company Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.companyName}
                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-red-500 focus:outline-none transition-colors group-hover:border-gray-300 bg-gray-50 focus:bg-white"
                placeholder="Enter your company name"
              />
            </div>

            <div className="group md:w-1/2 w-full">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Company Website
              </label>
              <input
                type="text"
                value={formData.companyLink}
                onChange={(e) => {setFormData({ ...formData, companyLink: e.target.value }),console.log(e.target.value)}}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-red-500 focus:outline-none transition-colors group-hover:border-gray-300 bg-gray-50 focus:bg-white"
                placeholder="https://yourcompany.com"
              />
            </div>
            </div>
          

            <div className="group">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Designation <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-red-500 focus:outline-none transition-colors group-hover:border-gray-300 bg-gray-50 focus:bg-white"
                placeholder="Your role/title (e.g., Procurement Manager)"
              />
            </div>

            <div className="group">
  <label className="block text-sm font-semibold text-gray-700 mb-3">
    Interest Sector <span className="text-red-500">*</span>
  </label>

  <div className="flex flex-wrap gap-3">
    {sector.map((cat, index) => {
      const isSelected = formData.interests.includes(cat);

      return (
        <button
          type="button"
          key={index}
          onClick={() => {
            // toggle selection
            const updated = isSelected
              ? formData.interests.filter((c) => c !== cat)
              : [...formData.interests, cat];
            setFormData({ ...formData, interests: updated });
          }}
          className={`px-4 py-2 rounded-xl border-2 transition-all duration-300 
            ${
              isSelected
                ? 'border-red-500 bg-red-100 text-red-700 shadow-md scale-105'
                : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-gray-300 hover:bg-white'
            }`}
        >
          {cat}
        </button>
      );
    })}
  </div>
</div>


            <div className="group">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Your Intent <span className="text-red-500">*</span>
              </label>
              <textarea
                required
                value={formData.intent}
                onChange={(e) => setFormData({ ...formData, intent: e.target.value })}
                rows="4"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-red-500 focus:outline-none transition-colors group-hover:border-gray-300 bg-gray-50 focus:bg-white resize-none"
                placeholder="Tell us what you're looking for... (e.g., sourcing organic dairy products for retail chain)"
              />
              <p className="text-sm text-gray-500 mt-2">Share your goals, interests, or what you're looking to achieve at Gulfood</p>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-gray-200">
              <div className="text-sm text-gray-600">
                <span className="text-red-500">*</span> Required fields
              </div>
              <button
                type="submit"
                className="bg-linear-to-r from-red-600 to-orange-600 text-white px-8 py-3 rounded-full font-semibold hover:from-red-700 hover:to-orange-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center space-x-2"
              >
                <span>Generate Journey</span>
                <Route className="w-5 h-5" />
              </button>
            </div>
          </form>

          {/* Info Box */}
          <div className="mt-2 bg-linear-to-r from-red-50 to-orange-50 border-l-4 border-red-500 p-4 rounded-lg">
            <p className="text-sm text-gray-700">
              <span className="font-semibold text-red-700">AI Tip:</span> The more specific your intent, the better we can match you with relevant exhibitors!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}