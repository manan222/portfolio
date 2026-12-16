"use client";

import Reveal from "../animations/Reveal";

interface Props {
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ title, subtitle }: Props) {
  return (
    <Reveal className="mb-16 text-center">
      <h2 className="text-display gradient-text">{title}</h2>

      {subtitle && (
        <p className="text-body mx-auto mt-5 max-w-2xl text-gray-400">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
