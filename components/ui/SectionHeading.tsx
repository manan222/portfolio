"use client";

import Reveal from "../animations/Reveal";

interface Props {
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ title, subtitle }: Props) {
  return (
    <Reveal className="mb-16 text-center">
      <h2 className="gradient-text text-4xl font-black sm:text-5xl">{title}</h2>

      {subtitle && (
        <p className="mx-auto mt-5 max-w-2xl text-gray-400">{subtitle}</p>
      )}
    </Reveal>
  );
}
