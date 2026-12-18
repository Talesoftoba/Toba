"use client";

import { useState } from "react";
import type { Project } from "@/lib/data";
import { cn } from "@/lib/utils";

function hostOf(url: string) {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
}

/**
 * Browser-window screenshot of a project.
 * 1) your own file in public/images/projects/<slug>.png
 * 2) an automatic live screenshot (WordPress mShots) of the deployed site
 * 3) a clean illustration if neither is available
 */
export function ProjectShot({ project, className }: { project: Project; className?: string }) {
  const sources = [project.image, `https://s0.wp.com/mshots/v1/${encodeURIComponent(project.live)}?w=1400&h=900`];
  const [i, setI] = useState(0);

  return (
    <div
      className={cn(
        "overflow-hidden rounded-[14px] bg-white shadow-[0_30px_60px_rgba(9,21,16,.2),0_6px_14px_rgba(9,21,16,.08)]",
        className
      )}
    >
      <div className="flex h-7 items-center gap-1.5 border-b border-black/5 bg-[#f2f4f0] px-3">
        <i className="h-2 w-2 rounded-full bg-[#ff6159]" />
        <i className="h-2 w-2 rounded-full bg-[#ffbd2e]" />
        <i className="h-2 w-2 rounded-full bg-[#28c940]" />
        <span className="ml-3 max-w-[60%] truncate rounded-full bg-white px-3 py-0.5 font-mono text-[9px] text-black/50">
          {hostOf(project.live)}
        </span>
      </div>
      <div className="relative aspect-[16/10] bg-[#eef1ec]">
        {i < sources.length ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={sources[i]}
            src={sources[i]}
            alt={`${project.name} screenshot`}
            loading="lazy"
            decoding="async"
            draggable={false}
            onError={() => setI((v) => v + 1)}
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center p-6">
            <div className="w-full max-w-[70%] space-y-3">
              <div className="h-10 w-1/2 rounded-lg bg-black/10" />
              <div className="h-24 rounded-xl bg-black/[.07]" />
              <div className="h-2.5 w-4/5 rounded-full bg-black/10" />
              <div className="h-2.5 w-3/5 rounded-full bg-black/10" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
