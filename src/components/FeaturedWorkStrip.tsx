import { ArrowUpRight } from 'lucide-react';
import { PROJECT_MAP } from '../data/projects';
import type { Project } from '../types';

interface FeaturedWorkStripProps {
  onSelectProject: (project: Project) => void;
}

export function FeaturedWorkStrip({ onSelectProject }: FeaturedWorkStripProps) {
  const featured = [PROJECT_MAP.fleetwise, PROJECT_MAP.dermalens, PROJECT_MAP.docuverify];

  return (
    <section
      aria-labelledby="featured-heading"
      className="border-b border-[#eaeaea] bg-[#fafafa] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        {/* Adham Dannaway flanked uppercase divider heading */}
        <div className="mb-10 flex items-center gap-5">
          <span className="h-px flex-1 bg-[#dedede]" aria-hidden="true" />
          <h2
            id="featured-heading"
            className="shrink-0 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#666970]"
          >
            Some of my latest work
          </h2>
          <span className="h-px flex-1 bg-[#dedede]" aria-hidden="true" />
        </div>

        {/* 3-Column Crisp Framed Cards */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-3 lg:gap-9">
          {featured.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              className="editorial-card group flex cursor-pointer flex-col rounded-[10px] p-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#455ce9]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden rounded-[6px] border border-[#efefef] bg-[#f4f5f7]">
                <img
                  src={project.screenshot}
                  alt={project.screenshotAlt}
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                />
              </div>
              <div className="flex items-start justify-between gap-2 px-1 pb-1.5 pt-4">
                <div className="min-w-0">
                  <h3 className="truncate font-display text-[17px] font-semibold tracking-tight text-[#1c1d20] transition-colors group-hover:text-[#455ce9]">
                    {project.name}
                  </h3>
                  <p className="mt-0.5 text-[13px] text-[#757880]">
                    {project.category} · {project.headlineMetric.value}
                  </p>
                </div>
                <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#999d9e] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#455ce9]" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
