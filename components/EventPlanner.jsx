 
'use client';
import React, { useEffect, useState } from 'react';
import { Calendar, Clock, Building2, Star, Coffee, Car, Download, Home, Footprints } from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-toastify';
import Lottie from 'lottie-react';
import loadingAnimation from '../public/animation/load.json';
 
const EventPlanner = () => {
  const [itinerary, setItineraryData] = useState(null);
  const [days, setDays] = useState('');
  const [hotelStay, setHotelStay] = useState('');
  const [uuid, setuuid] = useState(null);
  const [loading, setLoading] = useState(false);
 
  const fromLocations = [
    "Aloft Dubai Airport", "Aloft Al Mina", "Fairmont Hotel, SZR", "Hyde, Dubai",
    "ibis, One Central Dubai", "ibis, World Trade Centre", "Le Meridien Dubai Hotel & Conference Centre",
    "Mariott Hotel, Al Jaddaf", "Millennium Plaza Downtown Hotel", "Novotel, World Trade Centre",
    "STUDIO M Arabian Plaza", "Swissotel, Al Ghurair", "Mama Shelter, Dubai",
    "Aparthotel Adagio, Deira (Coming Soon)", "Ibis Style, Gold District (Coming Soon)",
    "Ibis Styles, Deira (Coming Soon)", "Mercure, Deira (Coming Soon)",
    "JA Lake View Hotel", "JA Palm Tree Court", "JA Ocean View Hotel", "The Manor by JA",
    "Mövenpick Grand Plaza", "Novotel Barsha", "Pullman, JLT", "Sofitel Dubai Jumeirah Beach",
  ];
 
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const id = urlParams.get('id');
      setuuid(id);
    }
  }, []);
 
  const generatePrintableHTML = () => {
    if (!itinerary) return '';
 
    const formatDateSimple = (dateString) => {
      const date = new Date(dateString);
      const month = date.toLocaleDateString('en-US', { month: 'short' });
      const dateNum = date.getDate();
      return `${dateNum} ${month}`;
    };
 
    let html = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Event Itinerary</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 40px; background: white; }
            .header { margin-bottom: 30px; border-bottom: 3px solid #E07856; padding-bottom: 15px; }
            .title { font-size: 28px; font-weight: bold; color: #E07856; margin-bottom: 10px; }
            .day-section { page-break-inside: avoid; margin-bottom: 30px; }
            .day-header { background: #E07856; color: white; padding: 12px; border-radius: 6px; font-size: 18px; font-weight: bold; margin-bottom: 15px; }
            .travel-notes { background: #FFF5E6; padding: 15px; border-radius: 6px; margin-bottom: 15px; font-size: 13px; line-height: 1.5; }
            .visit-card { border: 1px solid #E5E7EB; border-radius: 6px; padding: 15px; margin-bottom: 12px; page-break-inside: avoid; }
            .visit-header { display: flex; justify-content: space-between; margin-bottom: 10px; }
            .visit-title { font-size: 14px; font-weight: bold; color: #1F2937; }
            .visit-time { font-size: 12px; color: #6B7280; }
            .visit-details { font-size: 12px; color: #4B5563; line-height: 1.8; }
            .match-badge { display: inline-block; background: #FFF5E6; color: #E07856; padding: 4px 8px; border-radius: 4px; font-size: 11px; font-weight: bold; margin-top: 8px; }
            .reason-box { background: #FFF5E6; padding: 10px; border-radius: 4px; margin-top: 10px; font-size: 11px; color: #374151; }
            .break-text { font-style: italic; color: #6B7280; font-size: 12px; }
            @media print { body { padding: 20px; } .day-section { page-break-inside: avoid; } }
          </style>
        </head>
        <body>
       
    `;
 
    itinerary.daily_plans.forEach((day) => {
      html += `
        <div class="day-section">
          <div class="day-header">Day ${day.day} - ${formatDateSimple(day.date)}</div>
      `;
 
      if (day.travel_notes) {
        html += `<div class="travel-notes">${day.travel_notes}</div>`;
      }
 
      day.visits.forEach((visit) => {
        const isBreak = visit.exhibitor_name === 'Lunch Break' || visit.exhibitor_name === 'Travel between venues';
        html += `<div class="visit-card"><div class="visit-header">
          <div class="visit-title">${visit.exhibitor_name}</div>
          <div class="visit-time">${visit.time}</div></div>`;
        if (!isBreak) {
          html += `
            <div class="visit-details">
              <div>Hall: ${visit.hall}</div>
              <div>Stand: ${visit.stand}</div>
              <div>Duration: ${visit.duration_minutes} minutes</div>
              ${visit.match_percentage > 0 ? `<div class="match-badge">Match: ${visit.match_percentage}%</div>` : ''}
              ${visit.reason ? `<div class="reason-box">${visit.reason}</div>` : ''}
            </div>
          `;
        } else {
          html += `<div class="break-text">${visit.exhibitor_name}</div>`;
        }
        html += `</div>`;
      });
 
      html += `</div>`;
    });
 
    html += `
      <div style="margin-top: 30px; text-align: center; font-size: 11px; color: #9CA3AF;">
        Generated on ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
      </div>
    </body></html>`;
 
    return html;
  };
 
  // ✅ Function to open printable tab
  const ItineraryPDF = () => {
    if (!itinerary) {
      toast.warning('No itinerary available yet.');
      return;
    }
 
    const printWindow = window.open('', '_blank');
    const content = generatePrintableHTML();
    printWindow.document.write(content);
    printWindow.document.close();
 
    // wait for HTML to render before printing
    setTimeout(() => {
      printWindow.print();
    }, 400);
  };
 
  // ✅ handleSubmit - Fetch itinerary
  const handleSubmit = async () => {
    if (!days || !hotelStay) {
      toast.warning("Please select both fields");
      return;
    }
 
    setLoading(true);
    try {
      const response = await axios.post(
        "https://stu.globalknowledgetech.com:8448/generate-itinerary",
        { plan_no_of_days: Number(days), uuid: uuid, hotel_stay: hotelStay },
        {method: 'POST',
             headers: { "Content-Type": "application/json" } }
      );
 
      setItineraryData(response.data);
      toast.success("Itinerary generated successfully!");
    } catch (error) {
      console.error("Error:", error);
      toast.error("Failed to generate itinerary");
    } finally {
      setLoading(false);
    }
  };
 
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = date.toLocaleDateString('en-US', { weekday: 'short' });
    const month = date.toLocaleDateString('en-US', { month: 'short' });
    const dateNum = date.getDate();
    return { day, month, dateNum };
  };
 
  return (
    <div className="h-auto bg-gradient-to-br from-rose-50 via-orange-50 to-amber-50 ">
      {/* HEADER SECTION */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-700">I'm staying At:</label>
            <select
              value={hotelStay}
              onChange={(e) => setHotelStay(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-1.5 text-sm w-64"
            >
              <option value="">Select Hotel</option>
              {fromLocations.map((hotel) => (
                <option key={hotel} value={hotel}>
                  {hotel}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-700">Days:</label>
            <select
              value={days}
              onChange={(e) => setDays(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-1.5 text-sm"
            >
              <option value="">Select Days</option>
              {[1, 2, 3, 4, 5].map((num) => (
                <option key={num} value={num}>
                  {num} {num === 1 ? 'Day' : 'Days'}
                </option>
              ))}
            </select>
          </div>
 
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-blue-600 text-white px-5 cursor-pointer py-1.5 rounded-md text-sm font-medium hover:bg-blue-700 disabled:bg-gray-400"
          >
            {loading ? 'Generating your plans...' : 'View Plans'}
          </button>
        </div>
      </div>
 
      {/* LOADING */}
      {loading && (
        <div className="py-12 flex flex-col justify-center items-center bg-white">
          <Lottie animationData={loadingAnimation} loop className="w-40 h-40" />
          <p className="text-sm mt-3">AI is generating your schedules...</p>
        </div>
      )}
 
      {/* NO ITINERARY YET */}
      {!loading && !itinerary && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <Calendar className="w-16 h-16 mx-auto text-gray-400 mb-4" />
          <h3 className="text-xl font-semibold text-gray-700 mb-2">No Plans Yet</h3>
          <p className="text-gray-500">
            Select days and hotel, then click “View Plans” to generate your itinerary.
          </p>
        </div>
      )}
 
      {/* ITINERARY DISPLAY */}
      {!loading && itinerary && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {itinerary.daily_plans.map((day, index) => {
            const dateInfo = formatDate(day.date);
            return (
              <div key={index} className="mb-10">
                <h2 className="text-xl font-bold mb-4 text-black">
                  Day {day.day} - {dateInfo.dateNum} {dateInfo.month}
                </h2>
 
                <div className="bg-[#FFC107] rounded-xl p-4 text-white mb-5">
                  <div className="flex items-center gap-3 mb-2">
                    <Car className="w-5 h-5" />
                    <h3 className="text-lg font-bold">Day Overview</h3>
                  </div>
                  <p className="text-sm opacity-90">{day.travel_notes}</p>
                </div>
 
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {day.visits.map((visit, idx) => {
                    const isBreak =
                      visit.exhibitor_name === 'Lunch Break' ||
                      visit.exhibitor_name === 'Travel between venues';
                    const isHighMatch = visit.match_percentage >= 71;
 
                    return (
                      <div
                        key={idx}
                        className="bg-white shadow-md rounded-xl p-4 border border-gray-100 hover:shadow-lg transition"
                      >
                        <div className="flex justify-between items-center mb-2">
                          <h4 className="text-sm font-semibold text-gray-800">
                            {visit.exhibitor_name}
                          </h4>
                          <span className="text-xs text-gray-500 flex items-center gap-1">
                            <Clock size={14} /> {visit.time}
                          </span>
                        </div>
 
                        {!isBreak ? (
                          <>
                            <div className="space-y-1 text-xs text-gray-600">
                              <div className="flex items-center gap-2">
                                <Building2 size={12} /> {visit.hall}
                              </div>
                              <div className="flex items-center gap-2">
                                <Home size={12} /> Stand: {visit.stand}
                              </div>
                              <div className="flex items-center gap-2">
                                <Footprints size={12} /> {visit.duration_minutes} min
                              </div>
                            </div>
 
                            {visit.reason && (
                              <div className="bg-orange-50 rounded-md mt-3 p-2 text-xs text-gray-700">
                                {visit.reason}
                              </div>
                            )}
 
                            {visit.match_percentage > 0 && (
                              <div className="flex items-center gap-1 mt-2">
                                <Star
                                  size={14}
                                  className={
                                    isHighMatch
                                      ? 'text-yellow-500 fill-yellow-500'
                                      : 'text-gray-400'
                                  }
                                />
                                <span
                                  className={`font-semibold text-xs ${
                                    isHighMatch ? 'text-[#FFC107]' : 'text-[#FFC107]'
                                  }`}
                                >
                                  {visit.match_percentage}% Match
                                </span>
                              </div>
                            )}
                          </>
                        ) : (
                          <div className="flex items-center gap-2 mt-2 text-sm text-gray-600">
                            {visit.exhibitor_name === 'Lunch Break' ? (
                              <Coffee size={16} />
                            ) : (
                              <Car size={16} />
                            )}
                            {visit.exhibitor_name}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
 
          {/* ✅ Download Button */}
          <div className="flex justify-center">
            <button
              className="text-center mt-8 flex items-center gap-1 bg-[#FFC107] p-2 rounded-md text-white cursor-pointer"
              onClick={ItineraryPDF}
            >
              <Download size={16} />
              Download Plans as PDF
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
 
export default EventPlanner;
 
 