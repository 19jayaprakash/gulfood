'use client'
import React, { useState, useEffect } from 'react';
import { Brain, Target, TrendingUp, CheckCircle } from 'lucide-react';
import Image from 'next/image';
import LinearProgress from "@mui/material/LinearProgress";
import Box from "@mui/material/Box";
import bot from '../public/bot.png'
export default function AIJourneyLoading() {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [particles, setParticles] = useState([]); // ✅ moved randomness here

  const steps = [
    {
      icon: Brain,
      text: "Analyzing your profile",
      subtext: "Understanding your interests and goals",
      color: "text-blue-500",
      bgColor: "bg-blue-50"
    },
    {
      icon: Target,
      text: "Calculating compatibility",
      subtext: "Matching based on your industry focus",
      color: "text-orange-500",
      bgColor: "bg-orange-50"
    },
    {
      icon: TrendingUp,
      text: "Ranking top opportunities",
      subtext: "Prioritizing exhibitors by relevance",
      color: "text-green-500",
      bgColor: "bg-green-50"
    },
    {
      icon: CheckCircle,
      text: "Building your journey",
      subtext: "Creating personalized recommendations",
      color: "text-red-500",
      bgColor: "bg-red-50"
    }
  ];

  // Handle step + progress
  useEffect(() => {
    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 1500);

    const progressInterval = setInterval(() => {
      setProgress((prev) => (prev < 90 ? prev + 1 : 90));
    }, 75);

    return () => {
      clearInterval(stepInterval);
      clearInterval(progressInterval);
    };
  }, []);

  // ✅ Generate random particles only on the client
  useEffect(() => {
    const generated = Array.from({ length: 20 }, () => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${Math.random() * 3}s`,
      duration: `${3 + Math.random() * 4}s`,
    }));
    setParticles(generated);
  }, []);

  return (
    <div className="flex items-center justify-center w-full bg-gradient-to-br from-gray-50 via-red-50 to-orange-50 pt-4 pb-10 relative">
      <div className="text-center max-w-lg w-full">
        {/* Icon */}
        <div className="relative mb-4 h-16 flex items-center justify-center">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 bg-white rounded-full opacity-20 animate-ping"></div>
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 bg-white rounded-full opacity-30 animate-ping"></div>
          </div>
          <div className="relative flex items-center justify-center">
            <div className="w-12 h-12 rounded-full flex items-center justify-center shadow-xl">
              <Image src={bot} alt="Loading..." width={120} height={120} />
            </div>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-xl font-bold text-gray-900 mb-1">
          AI is crafting your journey
        </h2>
        <p className="text-sm text-gray-600 mb-4">
          Personalizing your GulFood Expo 2026 experience
        </p>

        {/* Progress bar */}
        <div className="w-full bg-gray-200 rounded-full h-1.5 mb-4 overflow-hidden">
<LinearProgress sx={{ backgroundColor: '#ffcdd2', '& .MuiLinearProgress-bar': { backgroundColor: '#fc8300' } }} />

        </div>
{/* <Box sx={{ width: "100%", mt: 3 }}> */}
    {/* </Box> */}
        {/* Steps */}
        <div className="space-y-2 mb-4">
          {steps.map((step, index) => {
            const StepIcon = step.icon;
            const isActive = index === currentStep;
            const isCompleted = index < currentStep;

            return (
              <div
                key={index}
                className={`flex items-center gap-3 p-2.5 rounded-lg transition-all duration-500 ${
                  isActive
                    ? `${step.bgColor} scale-105 shadow-md`
                    : isCompleted
                    ? 'bg-white border border-green-200'
                    : 'bg-white opacity-40'
                }`}
              >
                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 ${
                    isActive
                      ? `${step.color} bg-white shadow-md animate-bounce`
                      : isCompleted
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-200 text-gray-400'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle className="w-4 h-4" />
                  ) : (
                    <StepIcon
                      className={`w-4 h-4 ${
                        isActive ? 'animate-pulse' : ''
                      }`}
                    />
                  )}
                </div>
                <div className="flex-1 text-left">
                  <p
                    className={`text-sm font-semibold ${
                      isActive || isCompleted ? 'text-gray-900' : 'text-gray-400'
                    }`}
                  >
                    {step.text}
                  </p>
                  <p
                    className={`text-xs ${
                      isActive || isCompleted ? 'text-gray-600' : 'text-gray-400'
                    }`}
                  >
                    {step.subtext}
                  </p>
                </div>
                {isActive && (
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-bounce delay-100"></span>
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-bounce delay-200"></span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* ✅ Floating particles (now safe) */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {particles.map((dot, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-red-400 rounded-full opacity-30 animate-float"
              style={{
                left: dot.left,
                top: dot.top,
                animationDelay: dot.delay,
                animationDuration: dot.duration,
              }}
            />
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          50% {
            opacity: 0.3;
          }
          100% {
            transform: translateY(-100vh) translateX(20px);
            opacity: 0;
          }
        }
        .animate-float {
          animation: float linear infinite;
        }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
      `}</style>
    </div>
  );
}
