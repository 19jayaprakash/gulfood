'use client'
import React, { useState, useEffect } from 'react';
import { Building2, ArrowLeft, Send, Mail, Phone, Globe, Package, Sparkles,SquarePlus  } from 'lucide-react';
import axiospublic from '../Api/baseurl';
import { toast } from 'react-toastify';

export default function ExhibitorForm({ onSubmit, onBack }) {
  const [sectors, setSectors] = useState([]);
  
  const [formData, setFormData] = useState({
    companyName: '',
    companyLink: '',
    sector: [],
    products: []
  });

  const [productInput, setProductInput] = useState('');

  // Fetch sectors from API
  const fetchSectors = async () => {
    try {
      const res = await axiospublic.get('/visitor/utilHead?utilHead=sector');
      console.log('Sectors:', res.data.data);
      setSectors(res.data.data);
    } catch (error) {
      console.error('Error fetching sectors:', error);
    }
  };

  useEffect(() => {
    fetchSectors();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Form Data:', formData);
    
    try {
      const response = await axiospublic.post('/exhibitor/new-exhibitor', formData);
      console.log('Response:', response.data);
      if (response.data) {
              onSubmit(formData);
    toast.success('register successfully!');

      }
    } catch (error) {
      console.error('Error creating exhibitor:', error);
          toast.error('something went wrong!');

    }
  };

  const handleContactSales = async () => {
    const message = `
New Exhibitor Inquiry

Company: ${formData.companyName}
Website: ${formData.companyLink}
Sectors: ${formData.sector.join(', ')}
Products: ${formData.products.join(', ')}

Please contact them to discuss stall booking and pricing.
    `;
    
    alert('Message sent to sales team!\n\nOur team will contact you within 24 hours to discuss stall booking options and pricing.');
    
    // Navigate to dashboard anyway to show insights
    onSubmit(formData);
  };

  const toggleSelection = (array, item) => {
    return array.includes(item)
      ? array.filter((i) => i !== item)
      : [...array, item];
  };

  const addProduct = () => {
  const trimmed = productInput.trim();
  if (trimmed && !formData.products.includes(trimmed)) {
    setFormData({
      ...formData,
      products: [...formData.products, trimmed],
    });
  }
  setProductInput('');
};

// Handle Enter key
const handleProductKeyDown = (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    addProduct();
  }
};

  const removeProduct = (productToRemove) => {
    setFormData({
      ...formData,
      products: formData.products.filter(product => product !== productToRemove)
    });
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-orange-50 via-red-50 to-yellow-50 py-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZG90cyIgd2lkdGg9IjIwIiBoZWlnaHQ9IjIwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48Y2lyY2xlIGN4PSIyIiBjeT0iMiIgcj0iMSIgZmlsbD0icmdiYSgyMzksMzEsMzgsMC4xKSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNkb3RzKSIvPjwvc3ZnPg==')] opacity-40"></div>
      
      {/* Floating Elements */}
      <div className="absolute top-10 right-10 w-16 h-16 bg-orange-200 rounded-full opacity-30 animate-pulse"></div>
      <div className="absolute bottom-20 left-10 w-20 h-20 bg-red-200 rounded-full opacity-30 animate-bounce"></div>
      <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-yellow-200 rounded-full opacity-20 animate-pulse" style={{animationDelay: '1.5s'}}></div>
      
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <button
          onClick={onBack}
          className="mb-4 flex items-center text-orange-600 hover:text-orange-700 font-semibold transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back
        </button>

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden animate-fade-in">
          {/* Header Section */}
          <div className="bg-gradient-to-r from-orange-600 to-red-600 p-6 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-10 rounded-full -ml-24 -mb-24"></div>
            <div className="relative z-10 flex items-center space-x-4">
              <div className="bg-white/20 backdrop-blur-sm p-3 rounded-2xl">
                <Building2 className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-1">New Exhibitor Registration</h2>
                <p className="text-orange-100 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Join Gulfood 2025 - The World's Largest F&B Trade Show
                </p>
              </div>
            </div>
          </div>

          {/* Form Section */}
          <div className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Company Details Row */}
              <div className="flex md:flex-row flex-col justify-between gap-4">
                {/* Company Name */}
                <div className="group md:w-1/2 w-full">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Company Name <span className="text-orange-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none transition-colors group-hover:border-gray-300 bg-gray-50 focus:bg-white"
                    placeholder="Enter your company name"
                  />
                </div>

                {/* Company Website */}
                <div className="group md:w-1/2 w-full">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Company Website <span className="text-orange-500">*</span>
                  </label>
                  <div className="relative">
                    <Globe className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      required
                      value={formData.companyLink}
                      onChange={(e) => setFormData({ ...formData, companyLink: e.target.value })}
                      className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none transition-colors group-hover:border-gray-300 bg-gray-50 focus:bg-white"
                      placeholder="https://yourcompany.com"
                    />
                  </div>
                </div>
              </div>

              {/* Business Sector Selection */}
              <div className="group">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Business Sector <span className="text-orange-500">*</span>
                </label>
                <p className="text-xs text-gray-500 mb-3">Select all sectors that apply to your business</p>
                <div className="flex flex-wrap gap-3">
                  {sectors.map((sector, index) => {
                    const isSelected = formData.sector.includes(sector);
                    return (
                      <button
                        type="button"
                        key={index}
                        onClick={() => {
                          setFormData({ 
                            ...formData, 
                            sector: toggleSelection(formData.sector, sector)
                          });
                        }}
                        className={`px-4 py-2 rounded-xl border-2 transition-all duration-300 font-medium
                          ${isSelected
                            ? 'border-orange-500 bg-orange-100 text-orange-700 shadow-md scale-105'
                            : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-gray-300 hover:bg-white'
                          }`}
                      >
                        {sector}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Products/Services */}
              <div className="group">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Products & Services <span className="text-orange-500">*</span>
                </label>
               <div className="relative w-full group">
  <input
    type="text"
    value={productInput}
    onChange={(e) => setProductInput(e.target.value)}
    onKeyDown={handleProductKeyDown}
    className="w-full px-4 py-3 pr-12 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none transition-colors bg-gray-50 focus:bg-white"
    placeholder="Type a product and press Enter to add..."
  />

  <button
    type="button"
    onClick={addProduct}
        className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer bg-red-500 p-2.5 rounded-xl shadow-md hover:bg-orange-600 transition"
  >
    <SquarePlus className="w-5 h-5 text-white" />
  </button>
</div>

               
                <p className="text-xs text-gray-500 mt-2">Press Enter after typing each product to add it to the list</p>
                
                {/* Products Display */}
                {formData.products.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {formData.products.map((product, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 px-3 py-2 bg-linear-to-r from-orange-100 to-red-100 border-2 border-orange-300 rounded-xl text-gray-800 font-medium"
                      >
                        <Package className="w-4 h-4 text-orange-600" />
                        <span>{product}</span>
                        <button
                          type="button"
                          onClick={() => removeProduct(product)}
                          className="ml-1 text-red-600 hover:text-red-800 font-bold"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Buttons */}
              <div className="flex items-center justify-between pt-4 border-t-2 border-gray-100">
                <div className="text-sm text-gray-600">
                  <span className="text-orange-500 font-bold">*</span> Required fields
                  {formData.products.length > 0 && (
                    <span className="ml-3 text-green-600 font-semibold">
                      ✓ {formData.products.length} product{formData.products.length !== 1 ? 's' : ''} added
                    </span>
                  )}
                </div>
                <button
                  type="submit"
                  disabled={formData.products.length === 0}
                  className={`px-8 py-3 rounded-full font-semibold transition-all shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center space-x-2 ${
                    formData.products.length === 0
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-gradient-to-r from-orange-600 to-red-600 text-white hover:from-orange-700 hover:to-red-700'
                  }`}
                >
                  <span>View Market Insights</span>
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </form>

            {/* Contact Sales Section */}
            <div className="mt-8 pt-6 border-t-2 border-gray-100">
              <div className="bg-gradient-to-r from-orange-50 to-red-50 border-2 border-orange-200 rounded-2xl p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-300 rounded-full opacity-20 -mr-16 -mt-16"></div>
                <div className="relative z-10">
                  <div className="flex items-start space-x-4 mb-4">
                    <div className="bg-orange-500 p-3 rounded-xl shadow-lg">
                      <Package className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-800 mb-2">Ready to Book Your Stall?</h3>
                      <p className="text-gray-700 mb-4 text-sm">
                        Contact our sales team to discuss prime stall locations, competitive pricing, and exclusive exhibitor benefits.
                      </p>
                      <div className="flex flex-wrap gap-3">
                        <button
                          type="button"
                          onClick={handleContactSales}
                          className="bg-linear-to-r from-orange-600 to-red-600 text-white px-6 py-2.5 rounded-full font-semibold hover:from-orange-700 hover:to-red-700 transition-all shadow-md hover:shadow-lg flex items-center space-x-2"
                        >
                          <Mail className="w-4 h-4" />
                          <span>Contact Sales Team</span>
                        </button>
                        <a 
                          href="tel:+97143086666"
                          className="bg-white border-2 border-orange-500 text-orange-600 px-6 py-2.5 rounded-full font-semibold hover:bg-orange-50 transition-all shadow-md hover:shadow-lg flex items-center space-x-2"
                        >
                          <Phone className="w-4 h-4" />
                          <span>+971 4 308 6666</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Benefits Grid */}
            <div className="mt-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4 text-center">Why Exhibit at Gulfood 2025?</h3>
              <div className="grid md:grid-cols-4 gap-3">
                <div className="bg-linear-to-br from-red-50 to-orange-50 p-4 rounded-xl text-center hover:shadow-md transition-shadow">
                  <div className="text-3xl mb-2">🌍</div>
                  <p className="text-sm font-semibold text-gray-800">85,000+ Visitors</p>
                  <p className="text-xs text-gray-600 mt-1">From 125 countries</p>
                </div>
                <div className="bg-linear-to-br from-orange-50 to-yellow-50 p-4 rounded-xl text-center hover:shadow-md transition-shadow">
                  <div className="text-3xl mb-2">🏢</div>
                  <p className="text-sm font-semibold text-gray-800">5,000+ Exhibitors</p>
                  <p className="text-xs text-gray-600 mt-1">Global brands</p>
                </div>
                <div className="bg-linear-to-br from-yellow-50 to-orange-50 p-4 rounded-xl text-center hover:shadow-md transition-shadow">
                  <div className="text-3xl mb-2">📊</div>
                  <p className="text-sm font-semibold text-gray-800">AI-Powered</p>
                  <p className="text-xs text-gray-600 mt-1">Smart matchmaking</p>
                </div>
                <div className="bg-linear-to-br from-orange-50 to-red-50 p-4 rounded-xl text-center hover:shadow-md transition-shadow">
                  <div className="text-3xl mb-2">🎯</div>
                  <p className="text-sm font-semibold text-gray-800">Premium Location</p>
                  <p className="text-xs text-gray-600 mt-1">Dubai World Trade Centre</p>
                </div>
              </div>
            </div>

            {/* Info Box */}
            <div className="mt-6 bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-500 p-4 rounded-lg">
              <div className="flex items-start space-x-3">
                <Sparkles className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-gray-800 mb-1">Pro Tip</p>
                  <p className="text-sm text-gray-700">
                    Submit your registration now to get early bird pricing and priority stall selection. You'll get immediate access to market insights and competitor analysis!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}