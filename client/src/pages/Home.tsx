import React from "react";
import { CommunitySection } from "./sections/CommunitySection";
import { ContactSection } from "./sections/ContactSection";
import { ImpactSection } from "./sections/ImpactSection";
import { StoriesSection } from "./sections/StoriesSection";
import { TestimonialSliderSection } from "./sections/TestimonialSliderSection";
import { VideoSection } from "./sections/VideoSection";

export const Home = (): JSX.Element => {
  return (
    <main className="bg-white w-full">
      <div className="bg-white w-full max-w-[1440px] mx-auto relative">
        <div className="flex">
          {/* Left sidebar */}
          <aside className="w-[65px] flex-shrink-0">
            <img
              className="w-[65px] h-full object-cover"
              alt="Left bar"
              src="/figmaAssets/left-bar.svg"
            />
          </aside>

          {/* Main content area */}
          <div className="flex-1 relative">
            {/* Logo */}
            <div className="absolute top-5 right-[34px] z-10">
              <img className="w-32 h-8" alt="One child logo" src="/attached_assets/90_992_1756989322896.png" />
            </div>

            {/* Sections in order from image */}
            <section className="w-full relative">
              <TestimonialSliderSection />
            </section>

            <section className="w-full relative">
              <StoriesSection />
            </section>

            <section className="w-full relative">
              <CommunitySection />
            </section>

            <section className="w-full relative">
              <VideoSection />
            </section>

            <section className="w-full relative">
              <ContactSection />
            </section>

            <section className="w-full relative">
              <ImpactSection />
            </section>
          </div>
        </div>

        {/* Footer */}
        <footer className="w-full bg-gray-900 text-white p-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="mb-4 md:mb-0">
                <img className="w-24 h-6" alt="One child logo" src="/attached_assets/90_992_1756989322896.png" />
              </div>
              <div className="text-center md:text-right">
                <p className="text-sm text-gray-300">
                  OneChild Campaign - Supporting children worldwide
                </p>
                <p className="text-xs text-gray-400 mt-2">
                  © 2024 OneChild. All rights reserved.
                </p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
};
