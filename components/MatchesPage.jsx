"use client";
import React, { useState, useEffect,useRef } from "react";
import {
  MapPin,
  TimerIcon,
  Calendar,
  Clock,
  Edit2,
  ArrowLeft,
  Menu,
  X,
  Building2,
  Globe,
  Package,
  Award,
  MapPinHouse,
} from "lucide-react";
import { motion } from "framer-motion";
import AIJourneyLoading from "./AIJourneyLoading";
import DistanceCalculator from "./gmap";
import { useRouter } from "next/navigation";
import EventPlanner from "./EventPlanner";
// Placeholder for AIJourneyLoading component


export default function FoodExpo2025() {
  const router=useRouter()
  const [companyName, setCompanyName] = useState("");
  const [companyLink, setcompanyLink] = useState('');
  const [jobTitle, setJobTitle] = useState("");
  const [focus, setFocus] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [exhibitors, setExhibitors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [visitorData, setVisitorData] = useState(null);
  const [overallMatch, setOverallMatch] = useState("");
  const [sectors, setSectors] = useState([]);
  const [selectedSectors, setSelectedSectors] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [uuid, setuuid] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedExhibitor, setSelectedExhibitor] = useState(null);
  const [showExhibitorModal, setShowExhibitorModal] = useState(false);
 const targetRef = useRef(null);
 
const handleScroll = () => {
  targetRef.current?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
};
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const id = urlParams.get('id');
      setuuid(id);
    }
  }, []);

  useEffect(() => {
    const fetchExhibitors = async () => {
      try {
        const res = await fetch('https://stu.globalknowledgetech.com:8447/visitor/match-exhibitors', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ uuid }),
        });

        if (!res.ok) {
          throw new Error(`Server error: ${res.status}`);
        }

        const result = await res.json();
        console.log('API Response:', result);

        if (result.visitor) {
          setVisitorData(result.visitor);
          setCompanyName(result.visitor.companyName || "");
          setJobTitle(result.visitor.role || "");
          setFocus(result.visitor.intent || "");
          setcompanyLink(result.visitor.companyLink || "");
          if (result.visitor.interests) {
            setSelectedSectors(result.visitor.interests);
          }
        }

        if (result.match_result ) {
          const avgMatch = Math.round(
            result.match_result.exhibitor_matches.reduce((sum, match) => sum + match.match_percentage, 0) /
            result.match_result.exhibitor_matches.length
          );
          setOverallMatch(result.match_result.overall_match);
        }

        const transformedExhibitors = result.match_result.exhibitor_matches.map((match) => ({
          name: match.details.company_name,
          match: match.match_percentage,
          category: match.details.sectors,
          desc: match.match_summary,
          location: match.details.stand,
          country: match.details.country,
          hall: match.details.hall,
          info: match.details.info,
          exhibitorId: match.exhibitor_id
        }));

        setExhibitors(transformedExhibitors);

        if (result.match_result && result.match_result.session_matches) {
          setSessions(result.match_result.session_matches);
        } else if (result.match_result && result.match_result.session_details) {
          setSessions(result.match_result.session_details);
        }
      } catch (error) {
        console.error('Error fetching exhibitors:', error);
      } finally {
        setLoading(false);
      }
    };

    const fetchSectors = async () => {
      try {
        const res = await fetch('https://stu.globalknowledgetech.com:8447/visitor/utilHead?utilHead=sector');

        if (!res.ok) {
          throw new Error(`Server error: ${res.status}`);
        }

        const result = await res.json();
        console.log('Sectors Response:', result);

        if (result.data) {
          setSectors(result.data);
        }
      } catch (error) {
        console.error('Error fetching sectors:', error);
      }
    };

    if (uuid) {
      fetchExhibitors();
    }
    fetchSectors();
  }, [uuid]);

  const filters = ["All", ...new Set(exhibitors.map(ex => ex.category))];

  const filteredExhibitors =
    activeFilter === "All"
      ? exhibitors
      : exhibitors.filter((ex) => ex.category === activeFilter);

  const toggleSector = (sector) => {
    setSelectedSectors(prev =>
      prev.includes(sector)
        ? prev.filter(s => s !== sector)
        : [...prev, sector]
    );
  };

  const handleRegenerate = async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const uuid = urlParams.get('id');

    try {
      setLoading(true);

      const payload = {
        companyName: companyName,
        companyLink: companyLink,
        interests: selectedSectors,
        intent: focus,
        role: jobTitle,
        olduuid: uuid
      };

      console.log('Regenerate payload:', payload);

      const res = await fetch('https://stu.globalknowledgetech.com:8447/visitor/create-visitor-info', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error(`Server error: ${res.status}`);
      }

      const result = await res.json();
      console.log('Create Visitor Response:', result);

      if (result.visitor.uuid) {
        const newUrl = `${window.location.pathname}?id=${result.visitor.uuid}`;
        window.history.pushState({ uuid: result.visitor.uuid }, '', newUrl);

        const exhibitorRes = await fetch('https://stu.globalknowledgetech.com:8447/visitor/match-exhibitors', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ uuid: result.visitor.uuid }),
        });

        if (exhibitorRes.ok) {
          const exhibitorResult = await exhibitorRes.json();

          if (exhibitorResult.visitor) {
            setVisitorData(exhibitorResult.visitor);
          }

          if (exhibitorResult.match_result ) {
            const avgMatch = Math.round(
              exhibitorResult.match_result.exhibitor_matches.reduce((sum, match) => sum + match.match_percentage, 0) /
              exhibitorResult.match_result.exhibitor_matches.length
            );
            setOverallMatch(exhibitorResult.match_result.overall_match);
          }

          const transformedExhibitors = exhibitorResult.match_result.exhibitor_matches.map((match) => ({
            name: match.details.company_name,
            match: match.match_percentage,
            category: match.details.sectors,
            desc: match.match_summary,
            location: match.details.stand,
            country: match.details.country,
            hall: match.details.hall,
            info: match.details.info,
            exhibitorId: match.exhibitor_id
          }));

          setExhibitors(transformedExhibitors);
          setActiveFilter("All");

          if (exhibitorResult.match_result && exhibitorResult.match_result.session_matches) {
            setSessions(exhibitorResult.match_result.session_matches);
          }
        }
      }
    } catch (error) {
      console.error('Error regenerating:', error);
      alert('Failed to regenerate. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const openExhibitorModal = (exhibitor) => {
    setSelectedExhibitor(exhibitor);
    setShowExhibitorModal(true);
  };

  const closeExhibitorModal = () => {
    setShowExhibitorModal(false);
    setTimeout(() => setSelectedExhibitor(null), 300);
  };
 const handleDownloadReport = async () => {
    try {
      // Create a new window for the PDF content
      const printWindow = window.open('', '_blank');
     
      const htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <title>Gulfood Expo 2026 - Personalized Report</title>
          <style>
            @page {
              size: A4;
              margin: 15mm;
            }
            * {
              margin: 0;
              padding: 0;
              box-sizing: border-box;
            }
            body {
              font-family: 'Arial', 'Helvetica', sans-serif;
              line-height: 1.6;
              color: #1f2937;
              background: white;
              padding: 20px;
            }
            .cover-page {
              height: 100vh;
              display: flex;
              flex-direction: column;
              justify-content: center;
              align-items: center;
              text-align: center;
              background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%);
              color: white;
              page-break-after: always;
              margin: -20px;
              padding: 40px;
            }
            .cover-page h1 {
              font-size: 48px;
              font-weight: bold;
              margin-bottom: 20px;
              text-shadow: 2px 2px 4px rgba(0,0,0,0.2);
            }
            .cover-page .subtitle {
              font-size: 24px;
              margin-bottom: 10px;
              opacity: 0.95;
            }
            .cover-page .event-details {
              margin-top: 40px;
              font-size: 18px;
              line-height: 2;
            }
            .cover-page .generated-for {
              margin-top: 60px;
              padding: 30px;
              background: rgba(255,255,255,0.1);
              border-radius: 15px;
              backdrop-filter: blur(10px);
            }
            .cover-page .generated-for p {
              font-size: 16px;
              margin: 8px 0;
            }
            .header {
              text-align: center;
              padding: 40px 20px 30px;
              border-bottom: 3px solid #dc2626;
              margin-bottom: 40px;
              background: linear-gradient(to bottom, #fef2f2, white);
            }
            .header h1 {
              color: #dc2626;
              font-size: 36px;
              margin-bottom: 15px;
              font-weight: bold;
            }
            .header .tagline {
              color: #6b7280;
              font-size: 16px;
              font-style: italic;
              margin-top: 10px;
            }
            .section {
              margin-bottom: 40px;
              page-break-inside: avoid;
            }
            .section-title {
              color: #dc2626;
              font-size: 26px;
              font-weight: bold;
              margin-bottom: 20px;
              padding-bottom: 12px;
              border-bottom: 3px solid #fee2e2;
              display: flex;
              align-items: center;
              gap: 10px;
            }
            .profile-summary {
              background: linear-gradient(135deg, #fef2f2, #fff);
              border: 2px solid #fecaca;
              border-radius: 15px;
              padding: 30px;
              margin-bottom: 30px;
              box-shadow: 0 4px 6px rgba(0,0,0,0.05);
            }
            .profile-grid {
              display: grid;
              grid-template-columns: repeat(2, 1fr);
              gap: 20px;
              margin-top: 20px;
            }
            .profile-item {
              padding: 15px;
              background: white;
              border-radius: 10px;
              border-left: 4px solid #dc2626;
            }
            .profile-label {
              font-size: 11px;
              color: #6b7280;
              text-transform: uppercase;
              letter-spacing: 1px;
              margin-bottom: 8px;
              font-weight: 700;
            }
            .profile-value {
              font-size: 16px;
              color: #111827;
              font-weight: 600;
            }
            .match-section {
              text-align: center;
              padding: 30px;
              background: linear-gradient(135deg, #fef2f2, #fff);
              border-radius: 15px;
              margin: 30px 0;
              border: 2px solid #fecaca;
            }
            .match-circle {
              width: 140px;
              height: 140px;
              border-radius: 50%;
              background: linear-gradient(135deg, #dc2626, #ef4444);
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              color: white;
              margin: 0 auto 20px;
              box-shadow: 0 8px 20px rgba(220, 38, 38, 0.4);
            }
            .match-circle .percentage {
              font-size: 48px;
              font-weight: bold;
              line-height: 1;
            }
            .match-circle .label {
              font-size: 12px;
              margin-top: 5px;
              opacity: 0.9;
            }
            .exhibitor-card, .session-card {
              background: white;
              border: 2px solid #e5e7eb;
              border-radius: 15px;
              padding: 25px;
              margin-bottom: 20px;
              page-break-inside: avoid;
              box-shadow: 0 2px 8px rgba(0,0,0,0.06);
              transition: all 0.3s;
            }
            .exhibitor-card:hover {
              box-shadow: 0 4px 12px rgba(0,0,0,0.1);
            }
            .card-header {
              display: flex;
              justify-content: space-between;
              align-items: start;
              margin-bottom: 15px;
              padding-bottom: 15px;
              border-bottom: 2px solid #f3f4f6;
            }
            .card-title {
              font-size: 20px;
              font-weight: bold;
              color: #111827;
              margin-bottom: 6px;
            }
            .card-category {
              color: #dc2626;
              font-size: 13px;
              font-weight: 600;
              text-transform: uppercase;
              letter-spacing: 0.5px;
            }
            .match-badge {
              background: linear-gradient(135deg, #fee2e2, #fecaca);
              color: #991b1b;
              padding: 8px 16px;
              border-radius: 25px;
              font-size: 13px;
              font-weight: 700;
              box-shadow: 0 2px 4px rgba(220, 38, 38, 0.2);
            }
            .session-badge {
              background: linear-gradient(135deg, #dcfce7, #bbf7d0);
              color: #166534;
            }
            .card-description {
              color: #4b5563;
              font-size: 14px;
              line-height: 1.7;
              margin-bottom: 15px;
            }
            .card-meta {
              display: flex;
              gap: 20px;
              flex-wrap: wrap;
              font-size: 13px;
              color: #6b7280;
              margin-top: 15px;
              padding-top: 15px;
              border-top: 1px solid #f3f4f6;
            }
            .meta-item {
              display: flex;
              align-items: center;
              gap: 6px;
            }
            .meta-icon {
              font-size: 16px;
            }
            .footer {
              margin-top: 60px;
              padding: 30px 20px;
              border-top: 3px solid #e5e7eb;
              text-align: center;
              color: #6b7280;
              background: #f9fafb;
              border-radius: 10px;
            }
            .footer p {
              margin: 8px 0;
              font-size: 13px;
            }
            .page-number {
              text-align: center;
              color: #9ca3af;
              font-size: 11px;
              margin-top: 20px;
            }
            @media print {
              body {
                print-color-adjust: exact;
                -webkit-print-color-adjust: exact;
              }
              .page-break {
                page-break-before: always;
              }
            }
          </style>
        </head>
        <body>
          <!-- Cover Page -->
          <div class="cover-page">
            <h1>🍽️ GULFOOD EXPO 2026</h1>
            <div class="subtitle">Your Personalized Event Journey</div>
            <div class="event-details">
              <p>📍 Dubai World Trade Centre, UAE</p>
              <p>📅 January 26-30, 2026</p>
              <p>🕐 9:30 AM – 5:30 PM Daily</p>
            </div>
            <div class="generated-for">
              <p style="font-size: 14px; opacity: 0.8; margin-bottom: 15px;">PERSONALIZED REPORT FOR</p>
              <p style="font-size: 22px; font-weight: bold;">${companyName || 'Your Company'}</p>
              <p style="font-size: 18px; margin-top: 5px;">${jobTitle || 'Professional'}</p>
              <p style="font-size: 14px; margin-top: 20px; opacity: 0.8;">Generated on ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>
          </div>
 
          <!-- Profile Summary Page -->
         
          <div class="match-section">
            <div class="match-circle">
              <div class="percentage">${overallMatch.total_match_percentage}%</div>
              <div class="label">MATCH SCORE</div>
            </div>
            <h3 style="color: #dc2626; margin-bottom: 15px;">Excellent Match!</h3>
            <p style="color: #4b5563; max-width: 600px; margin: 0 auto; line-height: 1.8;">
            ${overallMatch.overall_summary}
              Based on your profile and interests, we've identified <strong>${exhibitors.length} highly relevant exhibitors</strong>
              and <strong>${sessions.length} sessions</strong> that align with your business goals in food innovation,
              sustainability, and global sourcing.
            </p>
          </div>
 
          <!-- Exhibitors Section -->
          <div class="section page-break">
            <div class="section-title">
              🏢 Top ${exhibitors.length} Recommended Exhibitors
            </div>
            <p style="color: #6b7280; margin-bottom: 25px; font-size: 14px;">
              These exhibitors have been carefully selected based on your profile, interests, and business objectives.
            </p>
            ${exhibitors.map((ex, idx) => `
              <div class="exhibitor-card">
                <div class="card-header">
                  <div>
                    <div class="card-title">${idx + 1}. ${ex.name}</div>
                    <div class="card-category">${ex.category}</div>
                  </div>
                  <div class="match-badge">${ex.match}% Match</div>
                </div>
                <div class="card-description">${ex.desc}</div>
                <div class="card-meta">
                  <div class="meta-item">
                    <span class="meta-icon">🏛️</span>
                    <span><strong>Hall:</strong> ${ex.hall || 'TBA'}</span>
                  </div>
                  <div class="meta-item">
                    <span class="meta-icon">📍</span>
                    <span><strong>Stand:</strong> ${ex.location}</span>
                  </div>
                  <div class="meta-item">
                    <span class="meta-icon">🌍</span>
                    <span><strong>Country:</strong> ${ex.country || 'International'}</span>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
 
          ${sessions.length > 0 ? `
            <!-- Sessions Section -->
            <div class="section page-break">
              <div class="section-title">
                🎤 Recommended Sessions & Conferences
              </div>
              <p style="color: #6b7280; margin-bottom: 25px; font-size: 14px;">
                Don't miss these insightful sessions tailored to your professional interests and industry focus.
              </p>
              ${sessions.map((session, idx) => `
                <div class="session-card">
                  <div class="card-header">
                    <div>
                      <div class="card-title">${idx + 1}. ${session.details["Session name"] || 'Session at ' + session.details["Session avenue"]}</div>
                      ${session.details["speaker name"] ? `
                        <div style="color: #16a34a; font-size: 14px; font-weight: 600; margin-top: 8px;">
                          🎙️ Speaker: ${Array.isArray(session.details["speaker name"])
                            ? session.details["speaker name"].join(', ')
                            : session.details["speaker name"]}
                        </div>
                      ` : ''}
                    </div>
                    <div class="match-badge session-badge">${session.match_percentage}% Match</div>
                  </div>
                  <div class="card-description"><strong>Why this matters to you:</strong> ${session.match_summary}</div>
                  ${session.details["session description"] ? `
                    <div style="margin: 15px 0; padding: 15px; background: #f9fafb; border-left: 4px solid #16a34a; border-radius: 8px; font-size: 13px; color: #374151; line-height: 1.7;">
                      <strong>Session Overview:</strong><br/>
                      ${session.details["session description"]}
                    </div>
                  ` : ''}
                  <div class="card-meta">
                    <div class="meta-item">
                      <span class="meta-icon">📅</span>
                      <span><strong>Date:</strong> ${session.details.session_date || 'To be announced'}</span>
                    </div>
                    <div class="meta-item">
                      <span class="meta-icon">🕐</span>
                      <span><strong>Time:</strong> ${session.details["Session timing"] || 'TBA'}</span>
                    </div>
                    <div class="meta-item">
                      <span class="meta-icon">📍</span>
                      <span><strong>Venue:</strong> ${session.details["Session avenue"] || 'TBA'}</span>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : ''}
 
          <!-- Footer -->
          <div class="footer">
            <p style="font-size: 15px; font-weight: 600; color: #111827; margin-bottom: 15px;">
              🍽️ GULFOOD EXPO 2026 | Your Gateway to Global Food Innovation
            </p>
            <p><strong>Report Generated:</strong> ${new Date().toLocaleString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}</p>
            <p style="margin-top: 15px;">This personalized report was created based on your unique profile and business interests.</p>
            <p>For registration and more information, visit <strong style="color: #dc2626;">www.gulfood.com</strong></p>
            <p style="margin-top: 20px; font-size: 11px; color: #9ca3af;">
              © 2026 Gulfood Expo. All rights reserved. | This is a confidential document prepared exclusively for ${companyName || 'your organization'}.
            </p>
          </div>
        </body>
        </html>
      `;
 
      printWindow.document.write(htmlContent);
      printWindow.document.close();
     
      // Wait for content to load then trigger print
      printWindow.onload = function() {
        setTimeout(() => {
          printWindow.print();
        }, 500);
      };
 
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    }
  };
 
  const parseMarkdownInfo = (info) => {
    if (!info) return [];
    
    const sections = [];
    const lines = info.split('\n');
    let currentSection = null;
    let currentContent = [];

    lines.forEach(line => {
      if (line.startsWith('## ')) {
        if (currentSection) {
          sections.push({ title: currentSection, content: currentContent.join('\n') });
        }
        currentSection = line.replace('## ', '');
        currentContent = [];
      } else if (line.startsWith('# ')) {
        // Skip main title
      } else if (currentSection && line.trim()) {
        currentContent.push(line);
      }
    });

    if (currentSection) {
      sections.push({ title: currentSection, content: currentContent.join('\n') });
    }

    return sections;
  };

  if (loading) {
    return (
      <div className="p-2">
        <AIJourneyLoading />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 flex">
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(true)}
        className="md:hidden fixed top-6 left-1 z-50 bg-[#FFC107] text-white p-2 rounded-lg shadow-lg hover:bg-yellow-700 transition-all"
      >
        <Menu size={14} />
      </button>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Fixed Left Panel */}
      <div className={`${
        isMobileMenuOpen ? 'translate-x-0 top-16' : '-translate-x-full'
      } md:translate-x-0 fixed left-0 top-12 bottom-0 w-80 bg-white border-r border-gray-200 p-6 shadow-sm overflow-y-auto transition-transform duration-300 ease-in-out z-30 md:block`}>
        <button
          onClick={() => setIsMobileMenuOpen(false)}
          className="md:hidden absolute top-4 right-4 text-gray-600 hover:text-[#FFC107] transition-colors"
        >
          <X size={24} />
        </button>

        <button
          onClick={() => router.push('/')}
          className="mt-6 mb-2 flex items-center cursor-pointer text-[#FFC107] hover:text-[#FFC107] font-semibold transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back
        </button>
        
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-800">
            My Info
          </h2>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="flex items-center gap-2 px-3 py-1.5 text-sm text-[#FFC107] border border-[#FFC107] rounded-md hover:bg-yellow-50 transition-all"
          >
            <Edit2 size={14} />
            {isEditing ? 'Done' : 'Edit'}
          </button>
        </div>

        <div className="space-y-4 text-sm">
          {isEditing && (
            <>
              <div>
                <label className="block mb-1 font-medium">Company Name</label>
                <input
                  className="w-full p-2 border rounded-md text-sm focus:ring-2 focus:ring-yellow-500"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                />
              </div>
              <div>
                <label className="block mb-1 font-medium">Job Title</label>
                <input
                  className="w-full p-2 border rounded-md text-sm focus:ring-2 focus:ring-yellow-500"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                />
              </div>
            </>
          )}
          <div>
            <label className="block mb-1 font-medium">Tell Us More</label>
            <textarea
              className="w-full p-2 border rounded-md text-sm focus:ring-2 focus:ring-yellow-500"
              rows={3}
              value={focus}
              onChange={(e) => setFocus(e.target.value)}
              placeholder="What kind of exhibitors are you looking for?"
            />
          </div>
          <div>
            <label className="block mb-2 font-medium">Sectors of Interest</label>
            <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto p-2 border rounded-md">
              {sectors.map((sector) => (
                <button
                  key={sector}
                  onClick={() => toggleSector(sector)}
                  className={`px-3 py-1 text-xs rounded-full border transition-all ${
                    selectedSectors.includes(sector)
                      ? "bg-[#FFC107] text-white border-[#FFC107]"
                      : "bg-white text-gray-700 border-gray-300 hover:border-yellow-400"
                  }`}
                >
                  {sector}
                </button>
              ))}
            </div>
            {selectedSectors.length > 0 && (
              <div className="mt-2 text-xs text-gray-600">
                {selectedSectors.length} sector{selectedSectors.length !== 1 ? 's' : ''} selected
              </div>
            )}
          </div>
          <button
            onClick={handleRegenerate}
            disabled={loading}
            className="bg-[#FFC107] hover:bg-yellow-700 text-white w-full py-2 rounded-md text-sm font-medium shadow-md disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {loading ? 'Regenerating...' : 'Regenerate'}
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 md:ml-80 p-4 md:p-8 pt-16 md:pt-8 overflow-y-auto w-full">
        <div className="flex flex-wrap items-start gap-6 mb-10">
          <div className="w-full">
            <div className="text-[#FFC107] text-sm font-semibold mb-2 tracking-wide text-center">
              IN PARTNERSHIP WITH
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-2 leading-tight">
              Your personal event journey for
            </h1>
            <h2 className="text-4xl md:text-5xl font-bold text-[#FFC107] mb-4 text-center">
              GulFood Expo 2026
            </h2>
            <div className="flex flex-wrap gap-5 text-sm text-gray-600 items-center text-center w-full justify-center">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-yellow-500" />
                <span>Dubai, UAE</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-yellow-500" />
                <span>26 – 30 Jan 2026</span>
              </div>
              <div className="flex items-center gap-2">
                <TimerIcon size={16} className="text-yellow-500" />
                <span>9:30 AM – 5:30 PM</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row items-start gap-8">
          <div className="relative mx-auto md:mx-0">
            <svg className="w-32 h-32 transform -rotate-90">
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="#e5e7eb"
                strokeWidth="8"
                fill="none"
              />
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="#FFC107"
                strokeWidth="8"
                fill="none"
                strokeDasharray="351.86"
                strokeDashoffset={351.86 - (351.86 * overallMatch.total_match_percentage) / 100}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-bold text-[#FFC107]">{overallMatch.total_match_percentage}%</span>
            </div>
          </div>

          <div className="flex-1 text-sm text-gray-700">
            {/* <p className="mb-4 leading-relaxed">
              As a{" "}
              <span className="text-[#FFC107] font-semibold">{jobTitle || "professional"}</span> at{" "}
              <span className="text-[#FFC107] font-semibold">{companyName || "your company"}</span>,
              your profile aligns with{" "}
              <span className="font-semibold text-gray-800">
                GulFood Expo 2026
              </span>{" "}
              key themes in food innovation, sustainability, and global
              sourcing. This event offers access to curated B2B networking and
              live culinary showcases tailoyellow to your expertise.
            </p> */}
 <p className="mb-4 leading-relaxed">
             {overallMatch.overall_summary}
            </p>
            <div className="flex flex-wrap gap-3">
              <button
              onClick={handleDownloadReport}
              className="flex cursor-pointer items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                Save report
              </button>
              <button 
                              onClick={()=>{window.open('https://visit.gulfood.com/reg/kM19qqCDulETn8iA6X9vQb9KjSTpNx9f7UepgJlMBnk?utm_source=google&utm_medium=cpc&utm_campaign=LS_Paid_GF_Google_Search_Conv_Brand_SouthAsia_India_0925&utm_content=781461973820&utm_term=gulfood', '_blank', 'noopener,noreferrer')}}

              className="flex items-center cursor-pointer gap-2 px-6 py-2 bg-[#FFC107] text-white font-semibold rounded-lg hover:bg-yellow-700 transition">
                Register now →
              </button>
            </div>
          </div>
        </div>
  <div className="relative mt-4  rounded-3xl overflow-hidden shadow-2xl bg-gray-800">
          <DistanceCalculator handleScroll={handleScroll} />
 
        </div>
        <h1 className="text-2xl font-semibold mb-6 mt-12">
          Top <span className="text-[#FFC107]">{exhibitors.length} Exhibitors</span> You Should Visit
        </h1>

        {visitorData && visitorData.interests && visitorData.interests.length > 0 && (
          <div className="mb-6 flex flex-wrap gap-2">
            <span className="text-sm text-gray-600">Your interests:</span>
            {visitorData.interests.map((interest, idx) => (
              <span key={idx} className="px-3 py-1 bg-yellow-50 text-yellow-700 text-sm rounded-full">
                {interest}
              </span>
            ))}
          </div>
        )}

        <div className="flex flex-wrap gap-3 mb-8">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-2 rounded-full text-sm border transition-all ${
                activeFilter === f
                  ? "bg-[#FFC107] text-white border-[#FFC107]"
                  : "bg-white text-gray-700 border-gray-300 hover:border-yellow-400"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Horizontal Scroll for Exhibitors */}
        <div className="overflow-x-auto pb-4 -mx-2 px-2">
          <div className="flex gap-6 min-w-min">
            {filteredExhibitors.map((ex, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="min-w-[320px] bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 relative"
              >
                <div className="absolute top-3 right-3 bg-yellow-50 text-yellow-700 text-xs font-semibold px-2 py-1 rounded-full">
                  {ex.match}% Match
                </div>
                <div className="w-10 h-10 flex items-center justify-center bg-yellow-100 text-lg font-semibold rounded-md mb-4 text-[#FFC107]">
                  {ex.name[0]}
                </div>
                <h3 className="font-semibold mb-1 text-gray-800">
                  {ex.name}
                </h3>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                  {ex.desc}
                </p>
                <div className="flex items-center justify-between text-sm">
                  <a
  href="https://gktflpln1.expofp.com/?alpha-milkfoods-private-limited"
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center gap-1 text-gray-500 hover:text-blue-600 cursor-pointer"
>
  <MapPinHouse size={14} />
  <span>{ex.location}</span>
</a>
                  <button 
                    onClick={() => openExhibitorModal(ex)}
                    className="text-[#FFC107] hover:text-yellow-700 text-sm font-medium"
                  >
                    Visit Profile →
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Exhibitor Details Modal */}
        {showExhibitorModal && selectedExhibitor && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-[100] flex items-center justify-center p-4"
            onClick={closeExhibitorModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="bg-gradient-to-r from-[#FFC107] to-yellow-700 text-white p-6 relative">
                <button
                  onClick={closeExhibitorModal}
                  className="absolute top-0 right-0 text-white hover:bg-white hover:text-[#FFC107] rounded-full p-2 transition-all"
                >
                  <X size={24} />
                </button>
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 flex items-center justify-center bg-white text-3xl text-[#FFC107] font-bold rounded-xl">
                    {selectedExhibitor.name[0]}
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold mb-2">{selectedExhibitor.name}</h2>
                    <div className="flex flex-wrap gap-4 text-sm text-yellow-100">
                      <div className="flex items-center gap-2">
                        <Globe size={16} />
                        <span>{selectedExhibitor.country}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPinHouse size={16} />
                        <span>{selectedExhibitor.hall} - {selectedExhibitor.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Package size={16} />
                        <span>{selectedExhibitor.category}</span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white text-[#FFC107] px-4 py-2 rounded-full font-bold text-lg">
                    {selectedExhibitor.match}%
                  </div>
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
                <div className="mb-6 p-4 bg-yellow-50 rounded-lg border border-yellow-100">
                  <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                    <Award size={18} className="text-[#FFC107]" />
                    Why This Match?
                  </h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {selectedExhibitor.desc}
                  </p>
                </div>

                {parseMarkdownInfo(selectedExhibitor.info).map((section, idx) => (
                  <div key={idx} className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                      <Building2 size={18} className="text-[#FFC107]" />
                      {section.title}
                    </h3>
                    <div className="text-sm text-gray-700 leading-relaxed whitespace-pre-line pl-6 border-l-2 border-yellow-200">
                      {section.content}
                    </div>
                  </div>
                ))}
              </div>

              {/* Modal Footer */}
              <div className="border-t border-gray-200 p-6 bg-gray-50 flex gap-3">
                <button
                  onClick={closeExhibitorModal}
                  className="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-100 transition-all font-medium"
                >
                  Close
                </button>
                {/* <button className="flex-1 px-6 py-3 bg-[#FFC107] text-white rounded-lg hover:bg-yellow-700 transition-all font-semibold">
                  Add to Calender
                </button> */}
              </div>
            </motion.div>
          </motion.div>
        )}

        {sessions.length > 0 && (
          <>
            <h1 className="text-2xl font-semibold mb-6 mt-12">
              Recommended <span className="text-[#FFC107]">Sessions</span> for You
            </h1>

            {/* Horizontal Scroll for Sessions */}
            <div className="overflow-x-auto pb-4 -mx-2 px-2 mb-12">
              <div className="flex gap-6 min-w-min">
                {sessions.map((session, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="min-w-[320px] bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 relative"
                  >
                    <div className="absolute top-3 right-3 bg-green-50 text-green-700 text-xs font-semibold px-2 py-1 rounded-full">
                      {session.match_percentage}% Match
                    </div>
                    <div className="w-10 h-10 flex items-center justify-center bg-green-100 text-lg font-semibold rounded-md mb-4 text-green-600">
                      S{session.session_id}
                    </div>
                    <h3 className="font-semibold mb-2 text-gray-800">
                      Session {session.details["Session avenue"]}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2 leading-relaxed">
                      {session.match_summary}
                    </p>
                    <div className="flex justify-start gap-5">
  <p className="text-sm text-gray-600 mb-1 leading-relaxed flex gap-2 items-center">
                      <Calendar className="w-4 h-4"/>
                      {session.details["session_date"]}
                    </p>
 <p className="text-sm text-gray-600 mb-1 leading-relaxed flex gap-2 items-center">
                      <Clock className="w-4 h-4"/>
                                            {session.details["Session timing"]}
                    </p>
                    </div>
                  
                    {/* <button className="text-green-600 hover:text-green-700 text-sm font-medium">
                      View Details →
                    </button> */}
                  </motion.div>
                ))}
              </div>
            </div>
          </>
        )}
        <div ref={targetRef}>
        <EventPlanner/>
 
</div>
   <div className="relative mt-4  rounded-3xl overflow-hidden shadow-2xl bg-gray-800">

      <div className="absolute inset-0 opacity-20 bg-black"  style={{
    backgroundImage: "url('/gulfood_bg.png')",
    backgroundSize: "cover",
    backgroundPosition: "center",
  }} />
 
 
          <div className="grid md:grid-cols-2 gap-0 relative z-10">
            <div className="flex flex-col justify-center px-10 py-16 text-white">
              <div className="flex flex-wrap gap-3">
                {[
                  "Dairy",
                  "Frozen Food",
                  "Beverages",
                  "Snacks",
                  "Organic",
                  "Packaging",
                ].map((tag, i) => (
                  <span
                    key={i}
                    className="bg-white text-gray-900 text-xs font-semibold px-4 py-2 rounded-full shadow hover:scale-105 transition-transform duration-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-center px-8 py-10">
              <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md flex flex-col justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-3">
                    GulFood Expo 2026
                  </h2>
                  <p className="text-gray-600 text-sm leading-relaxed mb-5">
                    Join the world's largest annual food & beverage trade exhibition in
                    Dubai. Explore innovations in dairy, frozen foods, beverages, and more
                    — all under one roof.
                  </p>

                  <div className="flex flex-wrap gap-4 text-gray-700 text-sm mb-6">
                    <div className="flex items-center gap-2">
                      <MapPin size={16} />
                      <span>Dubai, UAE</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar size={16} />
                      <span>26–30 Jan 2026</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={16} />
                      <span>9:30 AM – 5:30 PM</span>
                    </div>
                  </div>
                </div>

                <button className="mt-4 cursor-pointer bg-[#FFC107] hover:bg-yellow-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300"
                onClick={()=>{window.open('https://visit.gulfood.com/reg/kM19qqCDulETn8iA6X9vQb9KjSTpNx9f7UepgJlMBnk?utm_source=google&utm_medium=cpc&utm_campaign=LS_Paid_GF_Google_Search_Conv_Brand_SouthAsia_India_0925&utm_content=781461973820&utm_term=gulfood', '_blank', 'noopener,noreferrer')}}
                >
                  Register Now →
                </button>
              </div>
            </div>
          </div>
          </div>
      </div>
    </div>
  );
}