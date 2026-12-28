import { PROFILE } from '../data/profile';
import { Magnetic } from './Magnetic';
import type { RouteKey } from './DennisHero';

interface DennisIntroProps {
  onNavigate: (route: RouteKey) => void;
}

export function DennisIntro({ onNavigate }: DennisIntroProps) {
  return (
    <section
      aria-label="Engineering statement"
      className="bg-white pb-20 pt-24 sm:pb-28 sm:pt-36 lg:pt-44"
    >
      <div className="mx-auto max-w-[1040px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* 70% Statement */}
          <div className="lg:col-span-8 lg:pr-8">
            <h2 className="font-display text-[26px] font-medium leading-[1.38] tracking-[-0.025em] text-[#1c1d20] sm:text-[32px] lg:text-[36px]">
              Helping teams ship reliable backend systems &amp; AI-enabled products. Turning real ERP, billing, and operational needs into tested, live web platforms.
            </h2>
          </div>

          {/* 30% Bio + Magnetic Circular "About me" Button */}
          <div className="flex flex-col items-start lg:col-span-4 lg:pl-4">
            <p className="max-w-[260px] text-[15.5px] leading-[1.68] text-[#4f5259]">
              {PROFILE.education.degree} ({PROFILE.education.period}) · SixOrbit ERP. Building in Java 21, Spring Boot, Python, FastAPI, React &amp; PostgreSQL.
            </p>

            <Magnetic strength={0.35} className="mt-10 lg:mt-16">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="flex h-[136px] w-[136px] cursor-pointer items-center justify-center rounded-full bg-[#1c1d20] text-[15px] font-medium text-white transition-colors duration-300 ease-out hover:bg-[#455ce9] sm:h-[154px] sm:w-[154px]"
              >
                About me
              </button>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}
