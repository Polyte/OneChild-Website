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
            <div className="absolute top-5 left-[34px] z-10">
              <img className="w-40 h-[30px]" alt="One child logo" src="/figmaAssets/onechild-logo.svg" />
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
        <footer className="w-full">
          <img className="w-full h-[870px] object-cover" alt="Footer" />
        </footer>
      </div>
    </main>
  );
};
