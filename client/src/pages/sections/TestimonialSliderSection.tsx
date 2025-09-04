import React from "react";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";

const navigationItems = [
  { label: "Home", href: "#" },
  { label: "About", href: "#" },
  { label: "Get Involved", href: "#" },
  { label: "Contact Us", href: "#" },
];

export const TestimonialSliderSection = (): JSX.Element => {
  return (
    <section className="w-full bg-off-white">
      <div className="flex flex-col min-h-[870px]">
        <nav className="flex justify-end pt-8 pr-12">
          <NavigationMenu>
            <NavigationMenuList className="flex gap-8">
              {navigationItems.map((item, index) => (
                <NavigationMenuItem key={index}>
                  <NavigationMenuLink
                    href={item.href}
                    className="font-image-text-02 font-[number:var(--image-text-02-font-weight)] text-black text-[length:var(--image-text-02-font-size)] tracking-[var(--image-text-02-letter-spacing)] leading-[var(--image-text-02-line-height)] [font-style:var(--image-text-02-font-style)] [text-shadow:0px_4px_4px_#00000040] [-webkit-text-stroke:1px_#000000] hover:opacity-80 transition-opacity"
                  >
                    {item.label}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </nav>

        <div className="flex-1 flex flex-col items-center justify-center px-4">
          <div className="w-full max-w-[1440px] h-[651px] relative">
            <img
              className="w-full h-full object-cover"
              alt="Hero video"
              src="/figmaAssets/hero-video.svg"
            />
          </div>

          <div className="mt-8 text-center">
            <p className="font-image-caption font-[number:var(--image-caption-font-weight)] [font-style:var(--image-caption-font-style)] text-black text-[length:var(--image-caption-font-size)] tracking-[var(--image-caption-letter-spacing)] leading-[var(--image-caption-line-height)]">
              One child—Many stories.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
