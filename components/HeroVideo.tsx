"use client";

import { useState } from "react";
import { heroProject, type Project } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import VideoModal from "./VideoModal";

export default function HeroVideo() {
  const [active, setActive] = useState<Project | null>(null);
  return (
    <>
      <ProjectCard project={heroProject} index={0} onPlay={setActive} />
      <VideoModal project={active} onClose={() => setActive(null)} />
    </>
  );
}
