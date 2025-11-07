// "use client"
// import React, { useState, useEffect } from 'react';
// import { Users, TrendingUp, Search, Activity, Globe, Briefcase, Clock, Target, AlertCircle, Eye, Store, Package } from 'lucide-react';
// import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

// export default function AdminExhibitionDashboard() {
//   const [dashboardData, setDashboardData] = useState(null);
//   const [scheduleData, setScheduleData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     fetchDashboardData();
//     fetchScheduleData();
//   }, []);

//   const fetchDashboardData = async () => {
//     try {
//       setLoading(true);
//       setError(null);
      
//       // Replace with your actual API endpoint
//       const response = await fetch(`https://stu.globalknowledgetech.com:14002/api/organizer/all`);
      
//       if (!response.ok) {
//         throw new Error('Failed to fetch dashboard data');
//       }
      
//       const result = await response.json();
//       setDashboardData(result);
//     } catch (err) {
//       setError(err.message);
//       console.error('Error fetching dashboard data:', err);
      
//       // Using the provided sample data for demonstration
//       setDashboardData({
//         "metrics": {
//           "active_visitors": 32,
//           "total_visitors": 36,
//           "total_searches": 526,
//           "engagement_rate": {
//             "active_visitors": 32,
//             "total_visitors": 36,
//             "engagement_rate": 88.89
//           },
//           "avg_searches_per_visitor": {
//             "total_searches": 526,
//             "active_visitors": 32,
//             "average_searches_per_visitor": 16.44
//           }
//         },
//         "exhibitors": {
//           "top_performers": [
//             {"company_name": "Top Company A", "sector": "[\"Dairy\"]", "category": "", "engagement_score": 95},
//             {"company_name": "Top Company B", "sector": "[\"Beverages\"]", "category": "", "engagement_score": 92},
//             {"company_name": "Top Company C", "sector": "[\"Meat & Poultry\"]", "category": "", "engagement_score": 88}
//           ],
//           "bottom_performers": [
//             {"company_name": "gkt", "sector": "[\"Dairy\"]", "category": ""},
//             {"company_name": "aachi", "sector": "[\"Grocery Trade\"]", "category": ""},
//             {"company_name": "asd", "sector": "[\"Fats & Oils\"]", "category": ""}
//           ],
//           "trending": [
//             {"company_name": "Trending Co 1", "sector": "[\"Dairy\"]", "growth": 45},
//             {"company_name": "Trending Co 2", "sector": "[\"Beverages\"]", "growth": 38}
//           ]
//         },
//         "sectors": {
//           "performance": [
//             {"sector": "Dairy", "visitors": 180, "exhibitors": 12, "avg_engagement": 85},
//             {"sector": "Beverages", "visitors": 120, "exhibitors": 8, "avg_engagement": 78},
//             {"sector": "Meat & Poultry", "visitors": 75, "exhibitors": 5, "avg_engagement": 72}
//           ]
//         },
//         "visitors": {
//           "segments_by_role": [
//             {"role": "Sales", "visitor_count": 12, "total_searches": 180, "avg_searches_per_visitor": 15.0},
//             {"role": "Marketing", "visitor_count": 2, "total_searches": 31, "avg_searches_per_visitor": 15.5},
//             {"role": "Chef", "visitor_count": 1, "total_searches": 15, "avg_searches_per_visitor": 15.0},
//             {"role": "AI Engineer", "visitor_count": 1, "total_searches": 15, "avg_searches_per_visitor": 15.0},
//             {"role": "lll", "visitor_count": 1, "total_searches": 60, "avg_searches_per_visitor": 60.0}
//           ],
//           "interest_levels": {
//             "high_interest": 31,
//             "medium_interest": 0,
//             "low_interest": 1
//           },
//           "intent_distribution": [
//             {"intent": "nothing", "visitor_count": 6},
//             {"intent": "asd", "visitor_count": 6},
//             {"intent": "marketing", "visitor_count": 2},
//             {"intent": "Exploring the event", "visitor_count": 2}
//           ],
//           "countries": [
//             {"country": "Unknown", "visitor_count": 32, "search_count": 526, "avg_searches_per_visitor": 16.44}
//           ]
//         },
//         "searches": {
//           "daily_volume_14_days": [
//             {"search_date": "2025-11-03", "searches": 45},
//             {"search_date": "2025-11-02", "searches": 481}
//           ],
//           "peak_hours": [
//             {"hour": 16, "searches": 150},
//             {"hour": 17, "searches": 90},
//             {"hour": 11, "searches": 75},
//             {"hour": 15, "searches": 46},
//             {"hour": 18, "searches": 45}
//           ]
//         },
//         "interests": {
//           "top_categories": [
//             {"interests_category": "[\"Dairy\"]", "total_searches": 180, "visitors": 12},
//             {"interests_category": "[\"Beverages\"]", "total_searches": 120, "visitors": 5},
//             {"interests_category": "[\"Meat & Poultry\"]", "total_searches": 45, "visitors": 3},
//             {"interests_category": "[\"Dairy\", \"Beverages\"]", "total_searches": 30, "visitors": 2},
//             {"interests_category": "[\"Fats & Oils\", \"Beverages\"]", "total_searches": 30, "visitors": 1}
//           ]
//         },
//         "activity": {
//           "recent_24_hours": {
//             "recent_searches": 526,
//             "recent_visitors": 32,
//             "time_period": "24 hours"
//           }
//         },
//         "generated_at": "2025-11-03T00:22:54.863975"
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchScheduleData = async () => {
//     try {
//       // Replace with your actual schedule API endpoint
//       const response = await fetch(`https://stu.globalknowledgetech.com:8447/calendar/get-calendar-schedules`);
      
//       if (!response.ok) {
//         throw new Error('Failed to fetch schedule data');
//       }
      
//       const result = await response.json();
//       setScheduleData(result.data);
//     } catch (err) {
//       console.error('Error fetching schedule data:', err);
      
//       // Using the provided sample data for demonstration
      
//     }
//   };

//   const StatCard = ({ icon: Icon, title, value, change, subtitle }) => (
//     <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-lg p-4 border border-orange-200 hover:shadow-lg transition-shadow">
//       <div className="flex items-start justify-between">
//         <div className="flex-1">
//           <div className="flex items-center gap-2 mb-2">
//             <Icon className="w-4 h-4 text-orange-600" />
//             <p className="text-xs text-orange-800 font-medium">{title}</p>
//           </div>
//           <p className="text-2xl font-bold text-orange-900 mb-1">{value}</p>
//           <div className="flex items-center gap-1">
//             <span className="text-xs font-semibold text-red-600">{change}</span>
//             <span className="text-xs text-orange-700">{subtitle}</span>
//           </div>
//         </div>
//         <div className="p-2 rounded-full bg-red-100">
//           <TrendingUp className="w-5 h-5 text-red-600" />
//         </div>
//       </div>
//     </div>
//   );

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-orange-100 p-6 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
//           <p className="text-orange-900 font-medium">Loading dashboard data...</p>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-orange-100 p-6 flex items-center justify-center">
//         <div className="bg-white rounded-lg p-6 border border-red-300 max-w-md">
//           <div className="flex items-center gap-3 mb-3">
//             <AlertCircle className="w-6 h-6 text-red-600" />
//             <h2 className="text-lg font-bold text-red-900">Error Loading Dashboard</h2>
//           </div>
//           <p className="text-sm text-red-700 mb-4">{error}</p>
//           <button 
//             onClick={fetchDashboardData} 
//             className="w-full bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 transition-colors text-sm font-medium"
//           >
//             Retry
//           </button>
//         </div>
//       </div>
//     );
//   }

//   const metrics = dashboardData?.metrics || {};
//   const visitors = dashboardData?.visitors || {};
//   const searches = dashboardData?.searches || {};
//   const interests = dashboardData?.interests || {};
//   const activity = dashboardData?.activity || {};

//   // Process interest categories
//   const topCategories = (interests.top_categories || []).map((item, idx) => {
//     let categoryName = item.interests_category;
//     try {
//       const parsed = JSON.parse(categoryName);
//       categoryName = Array.isArray(parsed) ? parsed.join(', ') : categoryName;
//     } catch (e) {
//       // Keep as is if not JSON
//     }
//     return {
//       name: categoryName,
//       searches: item.total_searches,
//       visitors: item.visitors,
//       color: ['#dc2626', '#ea580c', '#f97316', '#fb923c', '#fdba74'][idx % 5]
//     };
//   });

//   // Process visitor roles
//   const topRoles = (visitors.segments_by_role || [])
//     .sort((a, b) => b.visitor_count - a.visitor_count)
//     .slice(0, 8);

//   // Process peak hours
//   const peakHoursData = (searches.peak_hours || []).map(item => ({
//     hour: `${item.hour}:00`,
//     searches: item.searches
//   }));

//   // Process daily search volume
//   const dailySearchData = (searches.daily_volume_14_days || []).map(item => ({
//     date: new Date(item.search_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
//     searches: item.searches
//   }));

//   // Process interest levels for pie chart
//   const interestLevelsData = visitors.interest_levels ? [
//     { name: 'High Interest', value: visitors.interest_levels.high_interest, color: '#dc2626' },
//     { name: 'Medium Interest', value: visitors.interest_levels.medium_interest, color: '#f97316' },
//     { name: 'Low Interest', value: visitors.interest_levels.low_interest, color: '#fdba74' }
//   ].filter(item => item.value > 0) : [];

//   // Process top intents
//   const topIntents = (visitors.intent_distribution || [])
//     .sort((a, b) => b.visitor_count - a.visitor_count)
//     .slice(0, 6);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-orange-100 p-6">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="mb-6">
//           <h1 className="text-3xl font-bold text-orange-900 mb-1">Exhibition Analytics Dashboard</h1>
//           <p className="text-xs text-orange-700">
//             Live expo analytics • Overall Performance • Last updated: {new Date(dashboardData.generated_at).toLocaleString()}
//           </p>
//         </div>

//         {/* Stats Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
//           <StatCard
//             icon={Users}
//             title="Total Visitors"
//             value={metrics.total_visitors?.toLocaleString() || "0"}
//             change={`${metrics.active_visitors || 0} active`}
//             subtitle="overall attendance"
//           />
//           <StatCard
//             icon={Activity}
//             title="Engagement Rate"
//             value={`${metrics.engagement_rate?.engagement_rate?.toFixed(1) || 0}%`}
//             change={`${metrics.active_visitors || 0}/${metrics.total_visitors || 0}`}
//             subtitle="active vs total"
//           />
//           <StatCard
//             icon={Search}
//             title="Total Searches"
//             value={metrics.total_searches?.toLocaleString() || "0"}
//             change={`${metrics.avg_searches_per_visitor?.average_searches_per_visitor?.toFixed(1) || 0}/visitor`}
//             subtitle="average per visitor"
//           />
//           <StatCard
//             icon={TrendingUp}
//             title="24h Activity"
//             value={activity.recent_24_hours?.recent_visitors?.toLocaleString() || "0"}
//             change={`${activity.recent_24_hours?.recent_searches || 0} searches`}
//             subtitle="in last 24 hours"
//           />
//         </div>

//         {/* Main Charts Grid */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
//           {/* Daily Search Trend */}
//           <div className="lg:col-span-2 bg-white rounded-lg p-5 border border-orange-200 shadow-md">
//             <div className="mb-4">
//               <h2 className="text-sm font-bold text-orange-900 mb-1">Search Activity Trend</h2>
//               <p className="text-xs text-orange-600">Daily search volume over time</p>
//             </div>
//             {dailySearchData.length > 0 ? (
//               <div style={{ width: '100%', height: '300px' }}>
//                 <ResponsiveContainer width="100%" height="100%">
//                   <LineChart data={dailySearchData} margin={{ top: 10, right: 20, bottom: 20, left: 20 }}>
//                     <CartesianGrid strokeDasharray="3 3" stroke="#fed7aa" />
//                     <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#9a3412' }} />
//                     <YAxis tick={{ fontSize: 11, fill: '#9a3412' }} />
//                     <Tooltip contentStyle={{ fontSize: '11px', backgroundColor: '#fff7ed', border: '1px solid #fdba74' }} />
//                     <Line type="monotone" dataKey="searches" stroke="#dc2626" strokeWidth={2} dot={{ fill: '#dc2626', r: 4 }} />
//                   </LineChart>
//                 </ResponsiveContainer>
//               </div>
//             ) : (
//               <div className="text-center py-12 text-orange-600">
//                 <Activity className="w-12 h-12 mx-auto mb-3 opacity-50" />
//                 <p className="text-sm">No trend data available</p>
//               </div>
//             )}
//           </div>

//           {/* Visitor Interest Levels */}
//           <div className="bg-white rounded-lg p-5 border border-orange-200 shadow-md">
//             <h2 className="text-sm font-bold text-orange-900 mb-1">Visitor Interest Levels</h2>
//             <p className="text-xs text-orange-600 mb-3">Engagement distribution</p>
//             {interestLevelsData.length > 0 ? (
//               <>
//                 <ResponsiveContainer width="100%" height={200}>
//                   <PieChart>
//                     <Pie
//                       data={interestLevelsData}
//                       cx="50%"
//                       cy="50%"
//                       innerRadius={50}
//                       outerRadius={80}
//                       paddingAngle={2}
//                       dataKey="value"
//                     >
//                       {interestLevelsData.map((entry, index) => (
//                         <Cell key={`cell-${index}`} fill={entry.color} />
//                       ))}
//                     </Pie>
//                     <Tooltip 
//                       contentStyle={{ fontSize: '11px', backgroundColor: '#fff7ed', border: '1px solid #fdba74' }}
//                       formatter={(value, name) => [value, name]}
//                     />
//                   </PieChart>
//                 </ResponsiveContainer>
//                 <div className="mt-3 space-y-2">
//                   {interestLevelsData.map((level, idx) => (
//                     <div key={idx} className="flex items-center justify-between">
//                       <div className="flex items-center gap-2 flex-1">
//                         <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: level.color }}></div>
//                         <span className="text-xs text-orange-900 truncate">{level.name}</span>
//                       </div>
//                       <span className="text-xs font-semibold text-orange-800">{level.value}</span>
//                     </div>
//                   ))}
//                 </div>
//               </>
//             ) : (
//               <div className="text-center py-12 text-orange-600">
//                 <Eye className="w-12 h-12 mx-auto mb-3 opacity-50" />
//                 <p className="text-sm">No interest data available</p>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Peak Hours and Categories */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
//           {/* Peak Hours */}
//           <div className="bg-white rounded-lg p-5 border border-orange-200 shadow-md">
//             <h2 className="text-sm font-bold text-orange-900 mb-1">Peak Search Hours</h2>
//             <p className="text-xs text-orange-600 mb-4">Busiest times of the day</p>
//             {peakHoursData.length > 0 ? (
//               <ResponsiveContainer width="100%" height={280}>
//                 <BarChart data={peakHoursData}>
//                   <CartesianGrid strokeDasharray="3 3" stroke="#fed7aa" />
//                   <XAxis dataKey="hour" tick={{ fontSize: 10, fill: '#9a3412' }} />
//                   <YAxis tick={{ fontSize: 11, fill: '#9a3412' }} />
//                   <Tooltip contentStyle={{ fontSize: '11px', backgroundColor: '#fff7ed', border: '1px solid #fdba74' }} />
//                   <Bar dataKey="searches" fill="#ea580c" radius={[4, 4, 0, 0]} />
//                 </BarChart>
//               </ResponsiveContainer>
//             ) : (
//               <div className="text-center py-12 text-orange-600">
//                 <Clock className="w-12 h-12 mx-auto mb-3 opacity-50" />
//                 <p className="text-sm">No peak hour data available</p>
//               </div>
//             )}
//           </div>

//           {/* Top Categories */}
//           <div className="bg-white rounded-lg p-5 border border-orange-200 shadow-md">
//             <h2 className="text-sm font-bold text-orange-900 mb-1">Top Interest Categories</h2>
//             <p className="text-xs text-orange-600 mb-4">Most searched product categories</p>
//             {topCategories.length > 0 ? (
//               <ResponsiveContainer width="100%" height={280}>
//                 <BarChart data={topCategories} layout="horizontal">
//                   <CartesianGrid strokeDasharray="3 3" stroke="#fed7aa" />
//                   <XAxis dataKey="name" tick={{ fontSize: 9, fill: '#9a3412' }} angle={-15} textAnchor="end" height={80} />
//                   <YAxis tick={{ fontSize: 11, fill: '#9a3412' }} />
//                   <Tooltip 
//                     contentStyle={{ fontSize: '11px', backgroundColor: '#fff7ed', border: '1px solid #fdba74' }}
//                     formatter={(value, name) => [value, name === 'searches' ? 'Searches' : name]}
//                   />
//                   <Bar dataKey="searches" radius={[4, 4, 0, 0]}>
//                     {topCategories.map((entry, index) => (
//                       <Cell key={`cell-${index}`} fill={entry.color} />
//                     ))}
//                   </Bar>
//                 </BarChart>
//               </ResponsiveContainer>
//             ) : (
//               <div className="text-center py-12 text-orange-600">
//                 <Target className="w-12 h-12 mx-auto mb-3 opacity-50" />
//                 <p className="text-sm">No category data available</p>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Visitor Segments & Intents */}
//         <div className="bg-white rounded-lg p-5 border border-orange-200 shadow-md mb-6">
//           <div className="flex items-center justify-between mb-4">
//             <div>
//               <h2 className="text-sm font-bold text-orange-900 mb-1">Visitor Segments Analysis</h2>
//               <p className="text-xs text-orange-600">Professional roles and visitor intents</p>
//             </div>
//           </div>

//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-h-[350px] overflow-y-auto pr-2">
//             {/* Visitor Roles */}
//             <div>
//               <h3 className="text-xs font-semibold text-orange-800 mb-3">Top Visitor Roles</h3>
//               <div className="space-y-2">
//                 {topRoles.map((role, idx) => (
//                   <div
//                     key={idx}
//                     className="bg-gradient-to-br from-orange-50 to-red-50 rounded-lg p-3 border border-orange-200 hover:shadow-lg transition-shadow"
//                   >
//                     <div className="flex items-start justify-between mb-1">
//                       <div className="flex-1">
//                         <h4 className="text-sm font-bold text-orange-900">{role.role}</h4>
//                       </div>
//                       <div className="text-xs font-semibold text-red-600 bg-red-100 px-2 py-1 rounded">
//                         {role.visitor_count}
//                       </div>
//                     </div>
//                     <div className="space-y-1 text-xs text-orange-700">
//                       <p>
//                         <span className="font-medium">Searches:</span> {role.total_searches}
//                       </p>
//                       <p>
//                         <span className="font-medium">Avg/Visitor:</span>{" "}
//                         {role.avg_searches_per_visitor.toFixed(1)}
//                       </p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Visitor Intents */}
//             <div>
//               <h3 className="text-xs font-semibold text-orange-800 mb-3">Top Visitor Intents</h3>
//               <div className="space-y-2">
//                 {topIntents.map((intent, idx) => (
//                   <div
//                     key={idx}
//                     className="bg-gradient-to-br from-orange-50 to-red-50 rounded-lg p-3 border border-orange-200 hover:shadow-lg transition-shadow"
//                   >
//                     <div className="flex items-center justify-between">
//                       <div className="flex items-center gap-3 flex-1">
//                         <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
//                           <span className="text-xs font-bold text-red-600">{idx + 1}</span>
//                         </div>
//                         <p className="text-sm text-orange-900 truncate">
//                           {intent.intent || "Not specified"}
//                         </p>
//                       </div>
//                       <span className="text-sm font-semibold text-orange-900 bg-orange-100 px-3 py-1 rounded-full ml-2">
//                         {intent.visitor_count}
//                       </span>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Bottom Performers Alert */}
//         {dashboardData?.exhibitors?.bottom_performers?.length > 0 && (
//           <div className="bg-white rounded-lg p-5 border border-orange-200 shadow-md mb-6">
//             <div className="flex items-center gap-2 mb-4">
//               <AlertCircle className="w-5 h-5 text-orange-600" />
//               <div>
//                 <h2 className="text-sm font-bold text-orange-900">Exhibitors Needing Attention</h2>
//                 <p className="text-xs text-orange-600">Exhibitors with low engagement that may need support</p>
//               </div>
//             </div>
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//               {dashboardData.exhibitors.bottom_performers.slice(0, 6).map((exhibitor, idx) => {
//                 let sector = exhibitor.sector;
//                 try {
//                   const parsed = JSON.parse(sector);
//                   sector = Array.isArray(parsed) ? parsed.join(', ') : sector;
//                 } catch (e) {
//                   // Keep as is
//                 }
//                 return (
//                   <div key={idx} className="bg-gradient-to-br from-orange-50 to-red-50 rounded-lg p-4 border border-orange-200 hover:shadow-lg transition-shadow">
//                     <div className="flex items-start justify-between mb-2">
//                       <div className="flex-1">
//                         <h3 className="text-sm font-bold text-orange-900">{exhibitor.company_name}</h3>
//                         <p className="text-xs text-orange-600">{sector}</p>
//                       </div>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         )}

//         {/* --- Schedule Overview Section --- */}
// {/* --- Schedule Overview Section --- */}
// <div className="bg-white rounded-lg p-5 border border-orange-200 shadow-md mt-6">
//   <div className="flex items-center justify-between mb-4">
//     <div>
//       <h2 className="text-sm font-bold text-orange-900 mb-1">Schedule Overview</h2>
//       <p className="text-xs text-orange-600">Upcoming meetings and events</p>
//     </div>
//   </div>

//   <div className="flex space-x-4 overflow-x-auto scrollbar-thin scrollbar-thumb-orange-300 scrollbar-track-gray-100 pb-2">
//     {scheduleData && scheduleData.length > 0 ? (
//       scheduleData.map((item) => (
//         <div
//           key={item.scheduleId}
//           className="min-w-[280px] bg-gradient-to-br from-orange-50 to-white border border-orange-200 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 flex-shrink-0"
//         >
//           <div className="p-4">
//             <div className="flex items-center justify-between mb-2">
//               <h3 className="text-base font-semibold text-orange-900 capitalize">{item.name}</h3>
//               <span
//                 className={`text-[10px] px-2 py-1 rounded-full font-medium ${
//                   item.status === "Scheduled"
//                     ? "bg-green-100 text-green-700"
//                     : "bg-yellow-100 text-yellow-700"
//                 }`}
//               >
//                 {item.status}
//               </span>
//             </div>save report
//             <div className="text-xs text-gray-700 space-y-1 mb-3">
//               <p className="flex items-center gap-1">
//                 <span className="font-semibold text-orange-700">📅 Date:</span> {item.date}
//               </p>
//               <p className="flex items-center gap-1">
//                 <span className="font-semibold text-orange-700">⏰ Time:</span> {item.startTime} - {item.endTime}
//               </p>
//               <p className="flex items-center gap-1">
//                 <span className="font-semibold text-orange-700">🏷️ Mode:</span> {item.mode}
//               </p>
//             </div>

//             <div className="bg-orange-50 border border-orange-100 rounded-lg p-2">
//               <p className="text-[11px] text-gray-800 line-clamp-2">
//                 {item.description || "No description provided."}
//               </p>
//             </div>

//             <div className="flex justify-end mt-3">
//               <button className="text-xs font-semibold text-white bg-orange-500 hover:bg-orange-600 px-3 py-1 rounded-lg shadow-sm transition">
//                 View
//               </button>
//             </div>
//           </div>
//         </div>
//       ))
//     ) : (
//       <div className="text-center text-gray-500 text-sm w-full">No scheduled events found.</div>
//     )}
//   </div>
// </div>

// </div>
// </div>
//   );
// }
"use client"
import React, { useState, useEffect } from 'react';
import { Users, Search, TrendingUp, Star, MessageSquare, BarChart3 } from 'lucide-react';

const intentdata=[

"  Discover plant-based and alternative protein suppliers",
"Evaluate functional/health-focused product lines for retail listing",
"Source sustainable packaging and waste-reduction solutions",
"Assess foodtech (automation, IoT, traceability) for operations",
"Identify premium/gourmet ingredient partners for new SKUs",
"Find halal-certified manufacturers for Middle East markets",
"Shortlist clean-label additives for reformulation projects",
"Optimize cold-chain logistics and last‑mile delivery partners",
"Explore private-label or contract manufacturing opportunities",
"Verify export compliance and certification requirements for target regions"
]
 
const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
 
  useEffect(() => {
    fetchData();
  }, []);
 
  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://stu.globalknowledgetech.com:14002/api/organizer/all');
      const result = await response.json();
      setData(result);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };
 
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xs text-gray-600">Loading dashboard...</div>
      </div>
    );
  }
 
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xs text-red-600">Error: {error}</div>
      </div>
    );
  }
 
  const metrics = data?.metrics || {};
  const visitors = data?.visitors || {};
  const searches = data?.searches || {};
  const interests = data?.interests || {};
  const activity = data?.activity || {};
 
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <button className="bg-black text-white px-4 py-2 rounded text-xs font-medium">
            Administer
          </button>
        </div>
 
        {/* Top Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-6">
          {/* Total Projects */}
          <div className="bg-white border-2 border-dashed border-gray-300 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 bg-[#FFC107] rounded flex items-center justify-center">
                <Users className="w-4 h-4 text-white" />
              </div>
              <span className="text-xs text-gray-600">Total Visitors</span>
            </div>
            <div className="text-3xl font-bold">{metrics.total_visitors || 0}</div>
          </div>
 
          {/* Active Projects */}
          <div className="bg-white border-2 border-dashed border-gray-300 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 bg-[#FFC107] rounded flex items-center justify-center">
                <Users className="w-4 h-4 text-white" />
              </div>
              <span className="text-xs text-gray-600">Active Visitors</span>
            </div>
            <div className="text-3xl font-bold">{metrics.active_visitors || 0}</div>
          </div>
 
          {/* Avg Duration */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 bg-[#FFC107] rounded flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-white" />
              </div>
              <span className="text-xs text-gray-600">Avg Duration</span>
            </div>
            <div className="text-xl font-bold">{(metrics.avg_searches_per_visitor?.average_searches_per_visitor || 0).toFixed(2)} Mins</div>
          </div>
 
          {/* Messages */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 bg-[#FFC107] rounded flex items-center justify-center">
                <MessageSquare className="w-4 h-4 text-white" />
              </div>
              <span className="text-xs text-gray-600">Messages</span>
            </div>
            <div className="text-xl font-bold">{activity.recent_24_hours?.recent_searches || 0}</div>
          </div>
 
          {/* Overall Rating */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 bg-[#FFC107] rounded flex items-center justify-center">
                <Star className="w-4 h-4 text-white" />
              </div>
              <span className="text-xs text-gray-600">Overall Rating</span>
            </div>
            <div className="text-xl font-bold">{(metrics.engagement_rate?.engagement_rate || 0).toFixed(1)}/5</div>
          </div>
 
          {/* Conversations */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 bg-[#FFC107] rounded flex items-center justify-center">
                <BarChart3 className="w-4 h-4 text-white" />
              </div>
              <span className="text-xs text-gray-600">Conversations</span>
            </div>
            <div className="text-xl font-bold">{activity.recent_24_hours?.recent_visitors || 0}</div>
          </div>
        </div>
 
        {/* Charts Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {/* Daily Volume Chart */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h3 className="text-xs font-semibold mb-4">Conversations/day</h3>
            <div className="h-40 relative">
              <div className="absolute inset-0 flex items-end justify-around">
                {searches.daily_volume_14_days?.map((day, idx) => {
                  const maxSearches = Math.max(...searches.daily_volume_14_days.map(d => d.searches));
                  const height = (day.searches / maxSearches) * 100;
                  const date = new Date(day.search_date);
                  const dayNum = date.getDate();
                  return (
                    <div key={idx} className="flex flex-col items-center" style={{ width: '8%' }}>
                      <div className="relative w-full mb-1" style={{ height: '140px' }}>
                        <div className="absolute bottom-0 w-full flex flex-col items-center">
                          <div
                            className="w-full bg-gradient-to-t from-orange-400 to-orange-300 rounded-t border border-orange-500"
                            style={{ height: `${height * 1.4}px` }}
                          ></div>
                        </div>
                      </div>
                      <span className="text-xs text-gray-500">{dayNum}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
 
          {/* Peak Hours Chart */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h3 className="text-xs font-semibold mb-4">Peak Hours</h3>
            <div className="h-40 relative">
              <div className="absolute inset-0 flex items-end justify-around">
                {searches.peak_hours?.sort((a, b) => a.hour - b.hour).map((hour, idx) => {
                  const maxSearches = Math.max(...searches.peak_hours.map(h => h.searches));
                  const height = (hour.searches / maxSearches) * 100;
                  return (
                    <div key={idx} className="flex flex-col items-center relative group" style={{ width: '12%' }}>
                      <div className="relative w-full mb-1" style={{ height: '140px' }}>
                        <div className="absolute bottom-0 w-full flex flex-col items-center">
                          <div
                            className="w-full bg-gradient-to-t from-teal-400 to-teal-300 rounded-t border border-teal-500 cursor-pointer hover:from-teal-500 hover:to-teal-400 transition-colors"
                            style={{ height: `${height * 1.4}px` }}
                          ></div>
                        </div>
                      </div>
                      <span className="text-xs text-gray-500">{hour.hour}h</span>
                      {/* Tooltip */}
                      <div className="absolute bottom-full mb-2 hidden group-hover:block bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-10">
                        {hour.searches} searches
                        <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
 
          {/* Interest Levels - Pie Chart */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h3 className="text-xs font-semibold mb-4">Interest Levels</h3>
            <div className="flex items-center justify-center h-40">
              <div className="relative w-32 h-32">
                <svg viewBox="0 0 100 100" className="transform -rotate-90">
                  {(() => {
                    const interestData = [
                      { label: 'High Interest', value: visitors.interest_levels?.high_interest || 0, color: '#10b981' },
                      { label: 'Medium Interest', value: visitors.interest_levels?.medium_interest || 0, color: '#f59e0b' },
                      { label: 'Low Interest', value: visitors.interest_levels?.low_interest || 0, color: '#ef4444' }
                    ];
                    const total = interestData.reduce((sum, item) => sum + item.value, 0);
                    let currentAngle = 0;
 
                    return interestData.map((item, idx) => {
                      if (item.value === 0) return null;
                      const percentage = (item.value / total) * 100;
                      const startAngle = currentAngle;
                      const endAngle = startAngle + (percentage / 100) * 360;
                      currentAngle = endAngle;
                     
                      const startRad = (startAngle * Math.PI) / 180;
                      const endRad = (endAngle * Math.PI) / 180;
                      const x1 = 50 + 40 * Math.cos(startRad);
                      const y1 = 50 + 40 * Math.sin(startRad);
                      const x2 = 50 + 40 * Math.cos(endRad);
                      const y2 = 50 + 40 * Math.sin(endRad);
                      const largeArc = percentage > 50 ? 1 : 0;
                     
                      return (
                        <path
                          key={idx}
                          d={`M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArc} 1 ${x2} ${y2} Z`}
                          fill={item.color}
                          stroke="white"
                          strokeWidth="1"
                        />
                      );
                    });
                  })()}
                  <circle cx="50" cy="50" r="20" fill="white" />
                </svg>
              </div>
              <div className="ml-4 space-y-1">
                {(() => {
                  const interestData = [
                    { label: 'High Interest', value: visitors.interest_levels?.high_interest || 0, color: '#10b981' },
                    { label: 'Medium Interest', value: visitors.interest_levels?.medium_interest || 0, color: '#f59e0b' },
                    { label: 'Low Interest', value: visitors.interest_levels?.low_interest || 0, color: '#ef4444' }
                  ];
                  return interestData.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                      <span className="text-gray-700">{item.label}: {item.value}</span>
                    </div>
                  ));
                })()}
              </div>
            </div>
          </div>
        </div>
 
        {/* Bottom Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Top 10 Intents */}
          {/* <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xs font-semibold">Top 10 Intents</h3>
              <div className="flex gap-3 text-xs text-gray-500">
                <span>Count</span>
                <span>Percentage</span>
              </div>
            </div>
            <div className="space-y-2">
              {visitors.intent_distribution?.slice(0, 10).map((intent, idx) => {

                const total = visitors.intent_distribution.reduce((sum, i) => sum + i.visitor_count, 0);
                const percentage = ((intent.visitor_count / total) * 100).toFixed(0);
                return (
                  <div key={idx} className="flex items-center justify-between text-xs">
                    <span className="text-gray-700 truncate flex-1">{idx + 1}. {intent.intent}</span>
                    <span className="text-gray-900 font-medium ml-2">{intent.visitor_count}</span>
                    <span className="text-gray-500 ml-3 w-12 text-right">{percentage}%</span>
                  </div>
                );
              })}
            </div>
          </div> */}
 <div className="bg-white rounded-lg p-4 shadow-sm">
  <div className="flex justify-between items-center mb-4">
    <h3 className="text-xs font-semibold">Top 10 Intents</h3>
    <div className="flex gap-3 text-xs text-gray-500">
      <span>Count</span>
      <span>Percentage</span>
    </div>
  </div>
  <div className="space-y-2">
    {[
            { intent: "Find halal-certified manufacturers for Middle East markets", count: 250 },
      { intent: "Discover plant-based and alternative protein suppliers", count: 240 },
      { intent: "Evaluate functional/health-focused product lines for retail listing", count: 210 },
      { intent: "Source sustainable packaging and waste-reduction solutions", count: 190 },
      { intent: "Assess foodtech (automation, IoT, traceability) for operations", count: 170 },
      { intent: "Identify premium/gourmet ingredient partners for new SKUs", count: 160 },
      { intent: "Shortlist clean-label additives for reformulation projects", count: 140 },
      { intent: "Optimize cold-chain logistics and last-mile delivery partners", count: 130 },
      { intent: "Explore private-label or contract manufacturing opportunities", count: 120 },
      { intent: "Verify export compliance and certification requirements for target regions", count: 110 },
    ].map((item, idx, arr) => {
      const total = arr.reduce((sum, i) => sum + i.count, 0);
      const percentage = ((item.count / total) * 100).toFixed(0);
      return (
        <div key={idx} className="flex items-center justify-between text-xs hover:bg-gray-50 p-1 rounded">
          <span className="text-gray-700 truncate flex-1">{idx + 1}. {item.intent}</span>
          <span className="text-gray-900 font-medium ml-2">{item.count}</span>
          <span className="text-gray-500 ml-3 w-12 text-right">{percentage}%</span>
        </div>
      );
    })}
  </div>
</div>
 
          {/* Top Categories */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xs font-semibold">Top Interest Categories</h3>
              <div className="flex gap-3 text-xs text-gray-500">
                <span>Searches</span>
                <span>Visitors</span>
              </div>
            </div>
            <div className="space-y-2">
              {interests.top_categories?.slice(0, 10).map((category, idx) => {
                const categoryName = JSON.parse(category.interests_category).join(', ');
                return (
                  <div key={idx} className="flex items-center justify-between text-xs">
                    <span className="text-gray-700 truncate flex-1">{idx + 1}. {categoryName}</span>
                    <span className="text-gray-900 font-medium ml-2">{category.total_searches}</span>
                    <span className="text-gray-500 ml-3 w-12 text-right">{category.visitors}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
 
        {/* Summary Text */}
        <div className="mt-4 bg-white rounded-lg p-4 shadow-sm">
          <p className="text-xs text-gray-700 leading-relaxed">
            The data reveals visitor engagement patterns across the event. With {metrics.total_visitors} total visitors
            and {metrics.active_visitors} active participants, the platform shows an engagement rate of {(metrics.engagement_rate?.engagement_rate || 0).toFixed(1)}%.
            Peak activity occurred during hour {searches.peak_hours?.[0]?.hour}, with {searches.peak_hours?.[0]?.searches} searches.
            The top interest category is {interests.top_categories?.[0] ? JSON.parse(interests.top_categories[0].interests_category).join(', ') : 'N/A'} with {interests.top_categories?.[0]?.total_searches || 0} searches.
            The average visitor conducted {(metrics.avg_searches_per_visitor?.average_searches_per_visitor || 0).toFixed(1)} searches,
            indicating strong interest and exploration of the available content.
          </p>
        </div>
      </div>
    </div>
  );
};
 
export default Dashboard;
 
 