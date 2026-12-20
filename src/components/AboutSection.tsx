import React from 'react';
import { ArrowUpRight, Gamepad2 } from 'lucide-react';
import { NavSection } from './Navbar';
import { Breadcrumb } from './Breadcrumb';
import { NaskenLogoMark } from './NaskenVisuals';

interface AboutSectionProps {
  onNavigate: (section: NavSection) => void;
  onOpenGame: () => void;
}

export function AboutSection({ onNavigate, onOpenGame }: AboutSectionProps) {
  return (
    <div className="max-w-[1160px] mx-auto px-5 md:px-8 py-12 space-y-12">
      {/* Header matching Canva design */}
      <div className="border-b border-[#DFD9CD] pb-8">
        <Breadcrumb
          currentLabel="About Nasken"
          onNavigateHome={() => onNavigate('home')}
          tone="light"
          className="mb-5"
        />
        <p className="text-xs font-semibold tracking-widest uppercase text-[#4D5E53]">
          About Us
        </p>
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-[#17231C] mt-2">
          Local Heart, Premium Quality
        </h1>
      </div>

      {/* Block 1: Who We Are & Collage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-4">
          <h2 className="font-serif text-2xl font-bold text-[#17231C]">Who We Are</h2>
          <p className="text-base text-[#394A40] leading-relaxed">
            Nasken Coffee is a Malaysian coffee brand that originated in Kelantan. The
            company aims to provide premium-quality coffee and authentic local cuisine at
            affordable prices. Inspired by modern café culture and Malaysian flavours, we
            aim to create a welcoming space where everyone can enjoy good food, quality
            beverages and meaningful moments.
          </p>
        </div>

        <div className="lg:col-span-6 h-64 sm:h-72 rounded-xl overflow-hidden border border-[#DFD9CD] bg-[#16271D]">
          <img
            src="/assets/aistudio/WhatsApp_Image_2026-12-17_at_6.40.01_PM__1__d06b663e.jpeg"
            alt="NCM Bakery display, Nasken Coffee iced beverages, and authentic Malaysian dishes"
            className="w-full h-full object-cover object-center"
          />
        </div>
      </div>

      {/* Block 2: Our Customers */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-4">
          <h2 className="font-serif text-2xl font-bold text-[#17231C]">Our Customers</h2>
          <p className="text-base text-[#394A40] leading-relaxed">
            At Nasken Coffee, we welcome customers from all walks of life. Our café is
            designed for teenagers, adults, senior citizens and families who appreciate a
            comfortable café experience. Whether it is a casual visit, a family reunion, a
            birthday celebration or a company dinner, we aim to make every occasion
            enjoyable. We also provide delivery services for customers who value
            convenience and prefer enjoying our food without visiting the café.
          </p>
        </div>

        <div className="lg:col-span-6 h-64 sm:h-72 rounded-xl overflow-hidden border border-[#DFD9CD] bg-[#16271D]">
          <img
            src="/assets/aistudio/WhatsApp_Image_2026-12-17_at_6.40.02_PM_17a1f225.jpeg"
            alt="Two cups of Nasken Coffee"
            className="w-full h-full object-cover object-center"
          />
        </div>
      </div>

      {/* Block 3: Together We Create More */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-4">
          <h2 className="font-serif text-2xl font-bold text-[#17231C]">
            Together We Create More
          </h2>
          <p className="text-base text-[#394A40] leading-relaxed">
            We believe that great food brings people together. With our family-oriented
            concept, we strive to create a friendly and comfortable dining experience for
            everyone. Our food is freshly prepared in our kitchen, offering a variety of
            menu choices, including rice dishes, pastries and other delicious options.
          </p>
        </div>

        <div className="lg:col-span-6 h-64 sm:h-72 rounded-xl overflow-hidden border border-[#DFD9CD] bg-[#16271D]">
          <img
            src="/assets/aistudio/WhatsApp_Image_2026-12-17_at_6.40.02_PM__2__767e753e.jpeg"
            alt="Friends gathering at Nasken Coffee"
            className="w-full h-full object-cover object-[center_35%]"
          />
        </div>
      </div>

      {/* Pull Quote */}
      <div className="py-6 border-y border-[#DFD9CD]">
        <p className="text-xl md:text-2xl font-bold text-[#17231C] leading-snug max-w-4xl">
          More than just a coffee shop, Nasken Coffee is a place where families and friends
          can connect, celebrate and create memorable experiences together.
        </p>
      </div>

      {/* Block 4: Our Promise + Milestones */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-4">
          <h2 className="font-serif text-2xl font-bold text-[#17231C]">Our Promise</h2>
          <p className="text-base text-[#394A40] leading-relaxed">
            Rooted in local values and driven by our passion for quality, we continue to
            showcase the potential of Malaysian home-grown brands through dedication,
            authentic taste and customer trust.
          </p>
          <div className="pt-3 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#163828] hover:bg-[#1F4A35] text-white text-sm font-semibold transition-colors"
            >
              <span>Explore Our Menu</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenGame}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#EFE8D8] hover:bg-[#E5DBCA] text-[#17231C] text-sm font-semibold border border-[#D4CBB8] transition-colors"
            >
              <Gamepad2 className="w-4 h-4" aria-hidden="true" />
              <span>Play Nasken XO Challenge</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-[#163828] text-white rounded-xl overflow-hidden flex flex-col justify-between min-h-[180px]">
            <div className="aspect-[16/10] w-full overflow-hidden border-b border-white/15">
              <img
                src="/assets/aistudio/WhatsApp_Image_2026-12-17_at_6.40.03_PM_4edcb360.jpeg"
                alt="Nasken Coffee Cawangan Ke-36 team"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="p-5 space-y-2">
              <div className="flex items-center gap-2.5">
                <NaskenLogoMark size={30} />
                <p className="text-xs uppercase tracking-wider text-[#F5B82E] font-semibold">
                  Cawangan Ke-36
                </p>
              </div>
              <p className="text-base font-bold leading-snug">
                Officiated at Sultan Ismail Petra Airport (LTSIP KBR)
              </p>
            </div>
          </div>

          <div className="bg-white border border-[#DFD9CD] rounded-xl overflow-hidden flex flex-col justify-between min-h-[180px]">
            <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#DFD9CD]">
              <img
                src="/assets/aistudio/WhatsApp_Image_2026-12-17_at_6.40.01_PM_29ed5f76.jpeg"
                alt="Nasken Coffee outlet team and officials"
                className="w-full h-full object-cover object-[center_20%]"
              />
            </div>
            <div className="p-5 space-y-1.5">
              <p className="text-xs uppercase tracking-wider text-[#1F5134] font-semibold">
                Community &amp; Certification
              </p>
              <p className="text-base font-bold text-[#17231C] leading-snug">
                JAHEAIK Halal Certified &amp; Main Sponsor of Kelantan Red Warriors
              </p>
              <p className="text-xs text-[#5B6B61]">
                2025/2026 Season · East Coast Pride
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
