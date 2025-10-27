"use client";
import React, { JSX, useState, useRef, useEffect } from "react";

export default function ProfileTabs() {
  type TabId = "about" | "experiences" | "recommended";
  const [activeTab, setActiveTab] = useState<TabId>("about");
  const [scrollPercentage, setScrollPercentage] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);

  const tabs: { id: TabId; label: string }[] = [
    { id: "about", label: "About Me" },
    { id: "experiences", label: "Experiences" },
    { id: "recommended", label: "Recommended" },
  ];

  const content: Record<TabId, JSX.Element> = {
    about: (
      <>
        <p className="mb-6">
          Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now.
        </p>
        <p className="mb-6">
          I was born and raised in Albany, NY & have been living in Santa Carla for the past 10 years my wife Tiffany and my 4 year old twin daughters - Emma and Ella. Both of them are just starting school, so my calendar is usually blocked between 9-10 AM. This is a...
        </p>
      </>
    ),
    experiences: (
      <>
        <p className="mb-6">
          I have over 8 years of experience in sales and customer relations.
        </p>
        <p className="mb-6">
          Before Salesforce, I worked at Oracle for 5 years where I led a team of 15 sales representatives and exceeded our quarterly targets by 40% on average.
        </p>
        <p className="mb-6">
          I hold a Bachelor's degree in Business Administration from NYU and have completed several certifications in CRM systems and sales leadership.
        </p>
                <p className="mb-6">
          I hold a Bachelor's degree in Business Administration from NYU and have completed several certifications in CRM systems and sales leadership.
        </p>
                <p className="mb-6">
          I hold a Bachelor's degree in Business Administration from NYU and have completed several certifications in CRM systems and sales leadership.
        </p>
                <p className="mb-6">
          I hold a Bachelor's degree in Business Administration from NYU and have completed several certifications in CRM systems and sales leadership.
        </p>
      </>
    ),
    recommended: (
      <>
        <p className="mb-6">
          Here are some resources and tools I recommend for anyone in sales:
        </p>
        <p className="mb-6">
          Books: "The Challenger Sale" by Matthew Dixon, "SPIN Selling" by Neil Rackham, and "To Sell Is Human" by Daniel Pink.
        </p>
        <p className="mb-6">
          Tools: Salesforce CRM (of course!), LinkedIn Sales Navigator, HubSpot, and Zoom for virtual meetings. These have been game-changers for my productivity and success.
        </p>
      </>
    ),
  };

  useEffect(() => {
    const handleScroll = () => {
      if (contentRef.current) {
        const { scrollTop, scrollHeight, clientHeight } = contentRef.current;
        const maxScroll = scrollHeight - clientHeight;
        const percentage = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;
        setScrollPercentage(percentage);
      }
    };

    const contentElement = contentRef.current;
    if (contentElement) {
      contentElement.addEventListener('scroll', handleScroll);
      return () => contentElement.removeEventListener('scroll', handleScroll);
    }
  }, []);

  return (
    <div className="bg-[#3a4249] p-6 flex items-center justify-center">
      <div className="w-full max-w-4xl">
        <div className="bg-[#2a3138] border-0 rounded-[32px] overflow-hidden relative p-6">
          <div className="relative flex gap-0 mb-8 rounded-[28px] bg-[#1e2328] p-2 overflow-hidden">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex-1 px-8 py-4 rounded-[24px] text-base font-normal transition-all duration-300 ${
                  activeTab === tab.id
                    ? "text-white"
                    : "text-gray-400 hover:text-gray-300 hover:shadow-[0_4px_12px_rgba(0,0,0,0.3)]"
                }`}
              >
                {activeTab === tab.id && (
                  <div
                    className="absolute inset-0 rounded-[24px] bg-gradient-to-b from-[#2d353d] to-[#252b31] shadow-[0_6px_0_0_rgba(10,13,16,1),0_8px_12px_-2px_rgba(0,0,0,0.4)] animate-tab-enter"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="relative">
            <div 
              ref={contentRef}
              className="pr-12 text-[#9ca3af] text-base leading-loose max-h-64 overflow-y-auto scrollbar-hide"
            >
              <div 
                key={activeTab} 
                className="animate-fade-in"
              >
                {content[activeTab]}
              </div>
            </div>

            <div className="absolute right-0 top-0 bottom-0 w-2 bg-[#1e2328] rounded-full overflow-hidden">
              <div 
                className="w-full bg-[#4a5259] rounded-full transition-all duration-150"
                style={{
                  height: '35%',
                  transform: `translateY(${scrollPercentage * 1.85}%)`
                }}
              ></div>
            </div>
          </div>

          {/* Question Icon */}
          <div className="absolute top-8 left-6">
            <button className="w-10 h-10 rounded-full bg-gradient-to-b from-[#353d45] to-[#2a3139] flex items-center justify-center text-gray-400 hover:from-[#3d454d] hover:to-[#323941] active:translate-y-1 transition-all duration-150 shadow-[0_5px_0_0_rgba(15,18,22,1),0_7px_10px_-2px_rgba(0,0,0,0.4)] active:shadow-[0_2px_0_0_rgba(15,18,22,1),0_4px_6px_-2px_rgba(0,0,0,0.4)]">
              <svg
                width="18"
                height="18"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M8 0C3.6 0 0 3.6 0 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8zm0 13.5c-.4 0-.8-.3-.8-.8s.3-.8.8-.8.8.3.8.8-.4.8-.8.8zm1-3.6c-.2.2-.3.4-.3.7v.4c0 .3-.2.5-.5.5s-.5-.2-.5-.5v-.4c0-.6.2-1.1.6-1.5.5-.5.8-.9.8-1.4 0-.9-.7-1.7-1.6-1.7-.9 0-1.6.7-1.6 1.6 0 .3-.2.5-.5.5s-.5-.2-.5-.5c0-1.5 1.2-2.6 2.6-2.6s2.6 1.2 2.6 2.6c0 .8-.4 1.5-1.1 2.3z"
                  fill="currentColor"
                />
              </svg>
            </button>
          </div>

          {/* Grid Icon */}
          <div className="absolute bottom-8 left-6">
            <button className="w-10 h-10 rounded-sm bg-gradient-to-b from-[#353d45] to-[#2a3139] flex items-center justify-center text-gray-500 hover:from-[#3d454d] hover:to-[#323941] active:translate-y-1 transition-all duration-150 shadow-[0_5px_0_0_rgba(15,18,22,1),0_7px_10px_-2px_rgba(0,0,0,0.4)] active:shadow-[0_2px_0_0_rgba(15,18,22,1),0_4px_6px_-2px_rgba(0,0,0,0.4)]">
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect x="2" y="2" width="5" height="5" fill="currentColor" opacity="0.6"/>
                <rect x="2" y="9" width="5" height="5" fill="currentColor" opacity="0.6"/>
                <rect x="9" y="2" width="5" height="5" fill="currentColor" opacity="0.6"/>
                <rect x="9" y="9" width="5" height="5" fill="currentColor" opacity="0.6"/>
              </svg>
            </button>
          </div>

          <style jsx global>{`
            .scrollbar-hide::-webkit-scrollbar {
              display: none;
            }
            .scrollbar-hide {
              -ms-overflow-style: none;
              scrollbar-width: none;
            }
            
            @keyframes tab-enter {
              0% {
                opacity: 0;
                transform: scale(0.95);
              }
              100% {
                opacity: 1;
                transform: scale(1);
              }
            }
            
            @keyframes fade-in {
              0% {
                opacity: 0;
                transform: translateY(10px);
              }
              100% {
                opacity: 1;
                transform: translateY(0);
              }
            }
            
            .animate-tab-enter {
              animation: tab-enter 0.3s ease-out;
            }
            
            .animate-fade-in {
              animation: fade-in 0.4s ease-out;
            }
          `}</style>
        </div>
      </div>
    </div>
  );
}