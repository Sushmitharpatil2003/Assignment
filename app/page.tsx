"use client";
import React from "react";
import ImageGallery from "./components/Gallery";
import ProfileTabs from "./components/ProfileTabs";

export default function LayoutWrapper() {
  return (
    <div className="w-full min-h-screen bg-[#3a4249] p-6 flex gap-6">
      <div className="w-1/2 bg-[#4a5258] rounded-4xl p-8"></div>

      <div className="w-1/2 flex flex-col gap-6">
        <ProfileTabs />
        <ImageGallery />
      </div>
    </div>
  );
}
