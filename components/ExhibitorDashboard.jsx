"use client"
import React, { useState, useEffect } from 'react';
import { Users, TrendingUp, Store, Package, AlertCircle, ArrowLeft, Calendar, Phone, Mail, MessageSquare, Building } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useRouter } from 'next/navigation';
 
export default function ExhibitionDashboard() {
  const router=useRouter()
  const [timeRange, setTimeRange] = useState('today');
  const [dashboardData, setDashboardData] = useState(null);
  const [usertype,setusertype]=useState('newuser')
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showScheduleForm, setShowScheduleForm] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [selectedCompetitor, setSelectedCompetitor] = useState(null);
  const [showAnalysisPopup, setShowAnalysisPopup] = useState(false);
  const [userId, setUserId] = useState('');
  
  // Form states
  const [scheduleForm, setScheduleForm] = useState({
    userId:'',
    name: '',
    date: '',
    startTime: '',
    endTime: '',
    eventType: '',
    eventTitle: '',
    description: '',
    boothNo: '',
    status: 'Scheduled',
    mode: 'Offline'
  });

  const [contactForm, setContactForm] = useState({
    companyName: "",
    contactPersonName:'',
    mobile: '',
    email: '',
    enquiry: ''
  });

  // Extract eid from URL
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const eid = urlParams.get('id');
    const uid = urlParams.get('userId') || urlParams.get('userid') || urlParams.get('uid');
    
    if (uid) {
      setUserId(uid);
      
    }
          setScheduleForm(prev => ({ ...prev, userId: eid }));
      console.log(scheduleForm);

    fetchDashboardData(eid);
  }, []);

  // Auto scroll to form when opened
  useEffect(() => {
    if (showScheduleForm) {
      setTimeout(() => {
        document.getElementById('schedule-section')?.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start' 
        });
      }, 100);
    }
  }, [showScheduleForm]);
  
  const fetchDashboardData = async (eid) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(`https://stu.globalknowledgetech.com:8447/dashboard/get-dashboard-overview/${eid}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch dashboard data');
      }
      
      const result = await response.json();
      setusertype(result.id_type=='eid'?'existinguser':'newuser')
      setDashboardData(result.data);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };
 
  // Process expected crowd data from API
  const getCrowdData = () => {
    if (!dashboardData?.expected_crowd_by_category) return [];
    
    // Create hourly distribution based on expected crowd data
    const totalExpected = dashboardData.total_expected_visitors || 0;
    const hours = ['9AM', '10AM', '11AM', '12PM', '1PM', '2PM', '3PM', '4PM', '5PM', '6PM'];
    
    // Distribution pattern: gradual increase to peak at 1PM, then decrease
    const pattern = [0.08, 0.12, 0.15, 0.18, 0.20, 0.15, 0.08, 0.03, 0.01, 0.005];
    
    return hours.map((time, idx) => ({
      time,
      visitors: Math.round(totalExpected * pattern[idx])
    }));
  };
 
  // Process categories from API data
  const getCategories = () => {
    if (!dashboardData?.sector_wise_exhibitors) return [];
    
    return dashboardData.sector_wise_exhibitors
      .filter(sector => sector.sector !== null)
      .map((sector, index) => ({
        name: sector.sector,
        value: parseFloat(sector.occupancy_percentage),
        exhibitorCount: sector.exhibitor_count,
        color: ['#dc2626', '#ea580c', '#f97316', '#fb923c', '#fdba74', '#fed7aa', '#fecaca', '#fef2f2'][index % 8]
      }));
  };
 
  // Get competitor data from API
  const getCompetitors = () => {
    return dashboardData?.Potential_competitors?.competitors || [];
  };
  
  // Generate competitor comparison data from API
  const getCompetitorComparison = () => {
    const categories = getCategories();
    const competitors = getCompetitors();
    
    if (categories.length === 0) return [];
    
    return categories.slice(0, 6).map(cat => {
      const dataPoint = { category: cat.name };
      
      // Use exhibitor count as base score
      dataPoint['Your Expo'] = Math.min(100, cat.exhibitorCount * 0.9);
      
      competitors.slice(0, 2).forEach((comp) => {
        // Simulate competitor scores based on similarity
        dataPoint[comp.company_name] = Math.min(100, Math.round(comp.similarity_score * 100 * 0.85));
      });
      
      return dataPoint;
    });
  };
 
  // Get expected crowd by category
  const getExpectedCrowdByCategory = () => {
    if (!dashboardData?.expected_crowd_by_category) return [];
    
    return dashboardData.expected_crowd_by_category.map((item, idx) => {
      const categoryName = Array.isArray(item.category) ? item.category.join(', ') : item.category;
      return {
        name: categoryName,
        visitors: item.expected_crowd,
        color: ['#dc2626', '#ea580c', '#f97316', '#fb923c', '#fdba74'][idx % 5]
      };
    });
  };

  // Get min date (Gulfood event start - January of current year)
  const getMinDate = () => {
    return new Date().toISOString().split('T')[0];
  };

  // Get max date (one year from now for scheduling future events)
  const getMaxDate = () => {
    const today = new Date();
    const nextYear = new Date(today);
    nextYear.setFullYear(today.getFullYear() + 1);
    return nextYear.toISOString().split('T')[0];
  };

  // Handle schedule form submission
  const handleScheduleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    
    try {
      const response = await fetch('https://stu.globalknowledgetech.com:8447/calendar/add-calendar-schedule', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(scheduleForm)
      });

      if (!response.ok) throw new Error('Failed to schedule event');
      
      setShowSuccessPopup(true);
      setShowScheduleForm(false);
      
      // Reset form
      setScheduleForm({
        userId: '',
        name: '',
        date: '',
        startTime: '',
        endTime: '',
        eventType: '',
        eventTitle: '',
        description: '',
        boothNo: '',
        status: 'Scheduled',
        mode: 'Offline'
      });

      setTimeout(() => setShowSuccessPopup(false), 4000);
    } catch (err) {
      alert('Failed to schedule. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // Handle contact form submission
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    
    try {
      // Simulated API call - replace with actual endpoint
      const response = await fetch('https://stu.globalknowledgetech.com:8447/sales/add-contact-sales', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(contactForm)
      });

      if (!response.ok) throw new Error('Failed to schedule event');
            
      setShowSuccessPopup(true);
      setShowScheduleForm(false);
      
      // Reset form
      setContactForm({
       companyName: "",
    contactPersonName:'',
    mobile: '',
    email: '',
    enquiry: ''
      });

      setTimeout(() => setShowSuccessPopup(false), 4000);
    } catch (err) {
      alert('Failed to submit. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // Handle competitor analysis view
  const handleViewAnalysis = (competitor) => {
    setSelectedCompetitor(competitor);
    setShowAnalysisPopup(true);
  };
 
  const StatCard = ({ icon: Icon, title, value, change, subtitle }) => (
    <div className="bg-white rounded-lg p-4 border border-orange-200 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Icon className="w-4 h-4 text-orange-600" />
            <p className="text-xs text-orange-800 font-medium">{title}</p>
          </div>
          <p className="text-2xl font-bold text-orange-900 mb-1">{value}</p>
          <div className="flex items-center gap-1">
            <span className="text-xs font-semibold text-red-600">{change}</span>
            <span className="text-xs text-orange-700">{subtitle}</span>
          </div>
        </div>
        <div className="p-2 rounded-full bg-red-100">
          <TrendingUp className="w-5 h-5 text-red-600" />
        </div>
      </div>
    </div>
  );
 
  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-orange-100 p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className="text-orange-900 font-medium">Loading dashboard data...</p>
        </div>
      </div>
    );
  }
  
  // Show error state
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-orange-100 p-6 flex items-center justify-center">
        <div className="bg-white rounded-lg p-6 border border-red-300 max-w-md">
          <div className="flex items-center gap-3 mb-3">
            <AlertCircle className="w-6 h-6 text-red-600" />
            <h2 className="text-lg font-bold text-red-900">Error Loading Dashboard</h2>
          </div>
          <p className="text-sm text-red-700 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="w-full bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 transition-colors text-sm font-medium"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }
 
  const crowdData = getCrowdData();
  const categories = getCategories();
  const competitors = getCompetitors();
  const competitorComparison = getCompetitorComparison();
  const expectedCrowdByCategory = getExpectedCrowdByCategory();
  
  const totalCrowdExpected = crowdData.reduce((sum, item) => sum + item.visitors, 0);
  const peakHour = crowdData.length > 0 ? crowdData.reduce((max, item) => item.visitors > max.visitors ? item : max) : { time: 'N/A', visitors: 0 };
  const highestCategory = Array.isArray(dashboardData?.highest_footfall_category?.category) 
    ? dashboardData.highest_footfall_category.category.join(', ') 
    : (dashboardData?.highest_footfall_category?.category || 'N/A');
 
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-orange-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <button
          onClick={() => router.push('/')}
          className="mb-2 flex items-center cursor-pointer text-red-600 hover:text-red-700 font-semibold transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back
        </button>
        
        <div className="mb-6 flex items-start justify-between flex-wrap gap-4">
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-orange-900 mb-1">
              {dashboardData?.Potential_competitors?.exhibitor?.company_name || 'Food Exhibition Dashboard'}
            </h1>
            <p className="text-xs text-orange-700">
              Live expo analytics • {dashboardData?.Potential_competitors?.exhibitor?.sectors || 'Multiple Sectors'} • 
              Stand: {dashboardData?.Potential_competitors?.exhibitor?.stand || 'N/A'} • 
              Hall: {dashboardData?.Potential_competitors?.exhibitor?.hall || 'N/A'}
            </p>
          </div>
          
          <button
            onClick={() => {
              setShowScheduleForm(true);
              setTimeout(() => {
                document.getElementById('schedule-section')?.scrollIntoView({ 
                  behavior: 'smooth', 
                  block: 'start' 
                });
              }, 100);
            }}
            className="px-6 py-3 cursor-pointer bg-gradient-to-r from-red-600 to-orange-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-2 animate-pulse hover:animate-none"
          >
            {usertype === 'existinguser' ? (
              <>
                <Phone className="w-5 h-5" />
                Schedule Your Call
              </>
            ) : (
              <>
                <Users className="w-5 h-5" />
                Contact Sales
              </>
            )}
          </button>
        </div>
 
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-4 mb-6">
          <StatCard
            icon={Users}
            title="Expected Visitors"
            value={dashboardData?.total_expected_visitors?.toLocaleString() || "0"}
            change={dashboardData?.total_product_categories || 0}
            subtitle="product categories"
          />
          <StatCard
            icon={Store}
            title="Active Exhibitors"
            value={dashboardData?.total_active_exhibitors?.toLocaleString() || "0"}
            change={`${categories.length} sectors`}
            subtitle="participating"
          />
          <StatCard
            icon={Package}
            title="Top Sector"
            value={highestCategory}
            change={dashboardData?.highest_footfall_category?.footfall_count?.toLocaleString() || "0"}
            subtitle="expected visitors"
          />
        </div>
 
        {/* Main Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {expectedCrowdByCategory.length > 0 && (
            <div className="lg:col-span-2 bg-white rounded-lg p-5 border border-orange-200 shadow-md">
              <div className="mb-4">
                <h2 className="text-sm font-bold text-orange-900 mb-1">Expected Crowd by Sector</h2>
                <p className="text-xs text-orange-600">Visitor distribution across product sectors</p>
              </div>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={expectedCrowdByCategory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#fed7aa" />
                  <XAxis 
                    dataKey="name" 
                    tick={{ fontSize: 10, fill: '#9a3412' }} 
                    angle={-15} 
                    textAnchor="end" 
                    height={100}
                    interval={0}
                  />
                  <YAxis tick={{ fontSize: 11, fill: '#9a3412' }} />
                  <Tooltip contentStyle={{ fontSize: '11px', backgroundColor: '#fff7ed', border: '1px solid #fdba74' }} />
                  <Bar dataKey="visitors" radius={[4, 4, 0, 0]}>
                    {expectedCrowdByCategory.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
          
          {/* Category Distribution */}
          <div className="bg-white rounded-lg p-5 border border-orange-200 shadow-md">
            <h2 className="text-sm font-bold text-orange-900 mb-1">Sector Distribution</h2>
            <p className="text-xs text-orange-600 mb-3">Exhibitor participation by sector</p>
            {categories.length > 0 ? (
              <>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={categories}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {categories.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ fontSize: '11px', backgroundColor: '#fff7ed', border: '1px solid #fdba74' }}
                      formatter={(value, name, props) => [`${value.toFixed(1)}% (${props.payload.exhibitorCount} exhibitors)`, name]}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-3 space-y-2 max-h-48 overflow-y-auto">
                  {categories.map((cat, idx) => (
                    <div key={idx} className="flex items-center justify-between">
                      <div className="flex items-center gap-2 flex-1">
                        <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: cat.color }}></div>
                        <span className="text-xs text-orange-900 truncate">{cat.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-orange-600">{cat.exhibitorCount}</span>
                        <span className="text-xs font-semibold text-orange-800">{cat.value.toFixed(1)}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-12 text-orange-600">
                <Package className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p className="text-sm">No sector data available</p>
              </div>
            )}
          </div>
        </div>
 
        {/* Competitor Comparison */}
        <div className="bg-white rounded-lg p-5 border border-orange-200 shadow-md mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-orange-900 mb-1">Competitor Analysis</h2>
              <p className="text-xs text-orange-600">
                {dashboardData?.Potential_competitors?.competitors_count || 0} potential competitors identified
              </p>
            </div>
          </div>
          
          {competitors.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {competitors.map((comp, idx) => (
                <div key={comp.eid} className="bg-gradient-to-br from-orange-50 to-red-50 rounded-lg p-5 border-2 border-orange-200 hover:border-red-400 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="text-base font-bold text-orange-900 mb-1">{comp.company_name}</h3>
                      <p className="text-xs text-orange-600 font-medium">{comp.sectors}</p>
                    </div>
                    <div className="text-xs font-bold text-white bg-gradient-to-r from-red-600 to-orange-600 px-3 py-1.5 rounded-full shadow-md">
                      {(comp.similarity_score * 100).toFixed(0)}%
                    </div>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-xs text-orange-700">
                      <Store className="w-3.5 h-3.5 text-red-600" />
                      <span className="font-medium">Stand:</span> 
                      <span className="font-semibold">{comp.stand}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-orange-700">
                      <Package className="w-3.5 h-3.5 text-red-600" />
                      <span className="font-medium">Hall:</span> 
                      <span className="font-semibold">{comp.hall}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-orange-700">
                      <Users className="w-3.5 h-3.5 text-red-600" />
                      <span className="font-medium">Country:</span> 
                      <span className="font-semibold">{comp.country}</span>
                    </div>
                  </div>

                  {comp.competitive_analysis && (
                    <button
                      onClick={() => handleViewAnalysis(comp)}
                      className="w-full mt-3 px-4 py-2.5 cursor-pointer bg-gradient-to-r  from-red-600 to-orange-600 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
                    >
                      <TrendingUp className="w-4 h-4" />
                      View Analysis
                    </button>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-orange-600">
              <Package className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p className="text-sm">No competitor data available</p>
            </div>
          )}
        </div>

        {/* Schedule/Contact Form Section */}
  
          <div id="schedule-section" className="bg-gradient-to-br from-white via-orange-50 to-red-50 rounded-2xl p-8 border-2 border-orange-300 shadow-2xl mb-6 animate-fade-in">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-8">
                <div className="inline-block p-4 bg-gradient-to-r from-red-600 to-orange-600 rounded-full mb-4 animate-bounce">
                  {usertype === 'existinguser' ? (
                    <Calendar className="w-8 h-8 text-white" />
                  ) : (
                    <Users className="w-8 h-8 text-white" />
                  )}
                </div>
                <h2 className="text-3xl font-bold text-orange-900 mb-2">
                  {usertype === 'existinguser' ? 'Schedule Your Call' : 'Contact Our Sales Team'}
                </h2>
                <p className="text-orange-700">
                  {usertype === 'existinguser' 
                    ? 'Book your slot for the upcoming Gulfood exhibition' 
                    : 'Get in touch with us to book your stall at Gulfood'}
                </p>
              </div>

              {usertype === 'existinguser' ? (
                <form onSubmit={handleScheduleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    <div className={`transform hover:scale-105 transition-transform ${!userId ? '' : 'md:col-span-2'}`}>
                      <label className="block text-sm font-semibold text-orange-900 mb-2">Name *</label>
                      <input
                        type="text"
                        required
                        value={scheduleForm.name}
                        onChange={(e) => setScheduleForm({...scheduleForm, name: e.target.value})}
                        className="w-full px-4 py-3 rounded-lg border-2 border-orange-300 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all bg-white"
                        placeholder="Your full name"
                      />
                    </div>
                     <div className="transform hover:scale-105 transition-transform">
                      <label className="block text-sm font-semibold text-orange-900 mb-2">Event Date *</label>
                      <input
                        type="date"
                        required
                        value={scheduleForm.date}
                        onChange={(e) => setScheduleForm({...scheduleForm, date: e.target.value})}
                        min={getMinDate()}
                        max={getMaxDate()}
                        className="w-full px-4 py-3 rounded-lg border-2 border-orange-300 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   


                    <div className="transform hover:scale-105 transition-transform">
                      <label className="block text-sm font-semibold text-orange-900 mb-2">Start Time *</label>
                      <input
                        type="time"
                        required
                        value={scheduleForm.startTime}
                        onChange={(e) => setScheduleForm({...scheduleForm, startTime: e.target.value})}
                        className="w-full px-4 py-3 rounded-lg border-2 border-orange-300 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all bg-white"
                      />
                    </div>

                    <div className="transform hover:scale-105 transition-transform">
                      <label className="block text-sm font-semibold text-orange-900 mb-2">End Time *</label>
                      <input
                        type="time"
                        required
                        value={scheduleForm.endTime}
                        onChange={(e) => setScheduleForm({...scheduleForm, endTime: e.target.value})}
                        className="w-full px-4 py-3 rounded-lg border-2 border-orange-300 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all bg-white"
                      />
                    </div>
                  </div>

                

                  <div className="transform hover:scale-105 transition-transform">
                    <label className="block text-sm font-semibold text-orange-900 mb-2">Description</label>
                    <textarea
                      value={scheduleForm.description}
                      onChange={(e) => setScheduleForm({...scheduleForm, description: e.target.value})}
                      rows={4}
                      className="w-full px-4 py-3 rounded-lg border-2 border-orange-300 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all bg-white resize-none"
                      placeholder="Describe your event..."
                    />
                  </div>

                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => { setScheduleForm({
        name: '',
        date: '',
        startTime: '',
        endTime: '',
        eventType: '',
        eventTitle: '',
        description: '',
        boothNo: '',
        status: 'Scheduled',
        mode: 'Offline'
      });}}
                      className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition-all duration-300"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-red-600 to-orange-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {submitting ? 'Scheduling...' : 'Schedule Call'}
                    </button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="transform hover:scale-105 transition-transform">
                      <label className="block text-sm font-semibold text-orange-900 mb-2 flex items-center gap-2">
                        <Building className="w-4 h-4 text-red-600" />
                        companyName *
                      </label>
                      <input
                        type="text"
                        required
                        value={contactForm.companyName}
                        onChange={(e) => setContactForm({...contactForm, companyName: e.target.value})}
                        className="w-full px-4 py-3 rounded-lg border-2 border-orange-300 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all bg-white"
                        placeholder="Your full name"
                      />
                    </div>
                     <div className="transform hover:scale-105 transition-transform">
                      <label className="block text-sm font-semibold text-orange-900 mb-2 flex items-center gap-2">
                        <Users className="w-4 h-4 text-red-600" />
                        ContactPersonName *
                      </label>
                      <input
                        type="text"
                        required
                        value={contactForm.contactPersonName}
                        onChange={(e) => setContactForm({...contactForm, contactPersonName: e.target.value})}
                        className="w-full px-4 py-3 rounded-lg border-2 border-orange-300 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all bg-white"
                        placeholder="Your full name"
                      />
                    </div>

                    <div className="transform hover:scale-105 transition-transform">
                      <label className="block text-sm font-semibold text-orange-900 mb-2 flex items-center gap-2">
                        <Phone className="w-4 h-4 text-red-600" />
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={contactForm.mobile}
                        onChange={(e) => setContactForm({...contactForm, mobile: e.target.value})}
                        className="w-full px-4 py-3 rounded-lg border-2 border-orange-300 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all bg-white"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                        <div className="transform hover:scale-105 transition-transform">
                    <label className="block text-sm font-semibold text-orange-900 mb-2 flex items-center gap-2">
                      <Mail className="w-4 h-4 text-red-600" />
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={contactForm.email}
                      onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                      className="w-full px-4 py-3 rounded-lg border-2 border-orange-300 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all bg-white"
                      placeholder="your.email@example.com"
                    />
                  </div>
                  </div>

              

                  <div className="transform hover:scale-105 transition-transform">
                    <label className="block text-sm font-semibold text-orange-900 mb-2 flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-red-600" />
                      Enquiry *
                    </label>
                    <textarea
                      required
                      value={contactForm.enquiry}
                      onChange={(e) => setContactForm({...contactForm, enquiry: e.target.value})}
                      rows={4}
                      className="w-full px-4 py-3 rounded-lg border-2 border-orange-300 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all bg-white resize-none"
                      placeholder="Tell us about your requirements for booking a stall..."
                    />
                  </div>

                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => { setContactForm({
        name: '',
        phone: '',
        email: '',
        query: ''
      });}}
                      className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition-all duration-300"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-red-600 to-orange-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {submitting ? 'Submitting...' : 'Submit Query'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
      

        {/* Success Popup */}
        {showSuccessPopup && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 animate-fade-in">
            <div className="bg-white rounded-2xl p-8 max-w-md mx-4 shadow-2xl transform animate-bounce-in">
              <div className="text-center">
                <div className="inline-block p-4 bg-gradient-to-r from-green-400 to-green-600 rounded-full mb-4">
                  <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Success!</h3>
                <p className="text-gray-600 mb-2">
                  {usertype === 'existinguser' 
                    ? 'Your event has been scheduled successfully!' 
                    : 'Thank you for your interest!'}
                </p>
                <p className="text-sm text-gray-500">
                  {usertype === 'existinguser' 
                    ? 'You will receive a confirmation shortly.' 
                    : 'Our team will contact you within 24 hours.'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Competitive Analysis Popup */}
        {showAnalysisPopup && selectedCompetitor && (
          <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 animate-fade-in overflow-y-auto" onClick={() => setShowAnalysisPopup(false)}>
            <div className="bg-gradient-to-br from-white via-orange-50 to-red-50 rounded-2xl max-w-2xl w-full my-8 shadow-2xl transform animate-slide-up max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              {/* Header - Sticky */}
              <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-t-2xl p-6 sticky top-0 z-10">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2">{selectedCompetitor.company_name}</h3>
                    <p className="text-orange-100 text-sm">{selectedCompetitor.sectors}</p>
                  </div>
                  <button
                    onClick={() => setShowAnalysisPopup(false)}
                    className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-2 transition-all"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Scrollable Content */}
              <div className="p-6 overflow-y-auto">
                {/* Company Details */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="bg-white rounded-lg p-4 border-2 border-orange-200 text-center">
                    <Store className="w-5 h-5 text-red-600 mx-auto mb-2" />
                    <p className="text-xs text-orange-600 mb-1">Stand</p>
                    <p className="text-sm font-bold text-orange-900">{selectedCompetitor.stand}</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 border-2 border-orange-200 text-center">
                    <Package className="w-5 h-5 text-red-600 mx-auto mb-2" />
                    <p className="text-xs text-orange-600 mb-1">Hall</p>
                    <p className="text-sm font-bold text-orange-900">{selectedCompetitor.hall}</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 border-2 border-orange-200 text-center">
                    <Users className="w-5 h-5 text-red-600 mx-auto mb-2" />
                    <p className="text-xs text-orange-600 mb-1">Country</p>
                    <p className="text-sm font-bold text-orange-900">{selectedCompetitor.country}</p>
                  </div>
                </div>

                {/* Similarity Score */}
                <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-4 border-2 border-orange-200 mb-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <TrendingUp className="w-6 h-6 text-red-600" />
                      <div>
                        <p className="text-sm font-bold text-orange-900">Similarity Score</p>
                        <p className="text-xs text-orange-600">Match with your business profile</p>
                      </div>
                    </div>
                    <div className="text-3xl font-bold text-red-600">
                      {(selectedCompetitor.similarity_score * 100).toFixed(0)}%
                    </div>
                  </div>
                </div>

                {/* Competitive Analysis */}
                <div className="bg-white rounded-lg p-5 border-2 border-orange-200 mb-6">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="p-2 bg-gradient-to-r from-red-600 to-orange-600 rounded-lg">
                      <TrendingUp className="w-5 h-5 text-white" />
                    </div>
                    <h4 className="text-lg font-bold text-orange-900">Competitive Analysis</h4>
                  </div>
                  <div className="prose prose-sm max-w-none">
                    <p className="text-sm text-orange-800 leading-relaxed whitespace-pre-line">
                      {selectedCompetitor.competitive_analysis}
                    </p>
                  </div>
                </div>

                {/* Close Button - Sticky at bottom */}
                <div className="sticky bottom-0 bg-gradient-to-t from-orange-50 to-transparent pt-4">
                  <button
                    onClick={() => setShowAnalysisPopup(false)}
                    className="w-full px-6 py-3 bg-gradient-to-r from-red-600 to-orange-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        <style jsx>{`
          @keyframes fade-in {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes bounce-in {
            0% {
              opacity: 0;
              transform: scale(0.3);
            }
            50% {
              transform: scale(1.05);
            }
            70% {
              transform: scale(0.9);
            }
            100% {
              opacity: 1;
              transform: scale(1);
            }
          }

          @keyframes slide-up {
            from {
              opacity: 0;
              transform: translateY(100px) scale(0.9);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }

          .animate-fade-in {
            animation: fade-in 0.5s ease-out;
          }

          .animate-bounce-in {
            animation: bounce-in 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
          }

          .animate-slide-up {
            animation: slide-up 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
          }
        `}</style>
      </div>
    </div>
  );
}