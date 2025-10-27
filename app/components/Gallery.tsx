"use client";
import React, { useState, ChangeEvent } from 'react';

export default function ImageGallery() {
  const [images, setImages] = useState([
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400',
    'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=400',
    'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=400',
    'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400',
    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400'
  ]);

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (reader.result && typeof reader.result === 'string') {
          setImages([...images, reader.result]);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const scrollLeft = () => {
    const container = document.querySelector('.gallery-grid');
    if (container) {
      container.scrollBy({ left: -400, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    const container = document.querySelector('.gallery-grid');
    if (container) {
      container.scrollBy({ left: 400, behavior: 'smooth' });
    }
  };

  return (
<div className="bg-[#2a3138]  border-0 rounded-[32px] p-6 flex items-center justify-center">
  <div className="w-full max-w-[900px] mx-auto">


        {/* Header Section */}
        <div className="flex items-center justify-between mb-6">
          <div className="bg-[#2a3138] px-6 py-3 rounded-full">
            <h2 className="text-xl font-semibold text-white">Gallery</h2>
          </div>
          <div className="flex items-center gap-3">
            <label className="cursor-pointer px-5 py-2.5 bg-gradient-to-b from-[#353d45] to-[#2a3139] text-white rounded-full hover:from-[#3d454d] hover:to-[#323941] active:translate-y-1 transition-all duration-150 text-sm font-medium flex items-center gap-2 shadow-[0_6px_0_0_rgba(15,18,22,1),0_8px_12px_-2px_rgba(0,0,0,0.4)] active:shadow-[0_2px_0_0_rgba(15,18,22,1),0_4px_8px_-2px_rgba(0,0,0,0.4)]">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M7 2V12M2 7H12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              ADD IMAGE
              <input 
                type="file" 
                accept="image/*" 
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
            <button 
              onClick={scrollLeft}
              className="w-11 h-11 rounded-full bg-gradient-to-b from-[#353d45] to-[#2a3139] flex items-center justify-center hover:from-[#3d454d] hover:to-[#323941] active:translate-y-1 transition-all duration-150 shadow-[0_6px_0_0_rgba(15,18,22,1),0_8px_12px_-2px_rgba(0,0,0,0.4)] active:shadow-[0_2px_0_0_rgba(15,18,22,1),0_4px_8px_-2px_rgba(0,0,0,0.4)]"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M12 15L7 10L12 5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button 
              onClick={scrollRight}
              className="w-11 h-11 rounded-full bg-gradient-to-b from-[#353d45] to-[#2a3139] flex items-center justify-center hover:from-[#3d454d] hover:to-[#323941] active:translate-y-1 transition-all duration-150 shadow-[0_6px_0_0_rgba(15,18,22,1),0_8px_12px_-2px_rgba(0,0,0,0.4)] active:shadow-[0_2px_0_0_rgba(15,18,22,1),0_4px_8px_-2px_rgba(0,0,0,0.4)]"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M8 5L13 10L8 15" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Image Grid */}
        <div className="gallery-grid flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {images.map((img, index) => (
            <div 
              key={index}
              className="relative flex-shrink-0 w-64 h-64 rounded-3xl overflow-hidden group cursor-pointer"
            >
              {/* Image */}
              <img 
                src={img}
                alt={`Gallery ${index + 1}`}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 ease-out group-hover:translate-y-[-8px] group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}