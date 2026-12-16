"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MdWorkspacePremium, MdLocationOn } from "react-icons/md";

import Button from "../../components/ui/Button";
import developerImage from "../../public/images/abdul-manan-ali.jpeg";
import { fadeLeft, fadeRight } from "../../utils/animation";
import { scrollToSection } from "../../utils/scrollToSection";

export default function AboutContent() {
  return (
    <div className="grid items-center gap-20 lg:grid-cols-2">
      <motion.div variants={fadeLeft()}>
        <div className="relative mx-auto w-fit">
          <div className="absolute -inset-6 rounded-3xl bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 opacity-30 blur-3xl" />

          <div className="glass relative overflow-hidden rounded-3xl border border-white/10">
            <Image
              src={developerImage}
              alt="Abdul Manan Ali"
              width={520}
              height={620}
              className="object-cover transition duration-700 hover:scale-105"
            />
          </div>
        </div>
      </motion.div>

      <motion.div variants={fadeRight()}>
        <span className="rounded-full bg-indigo-500/20 px-5 py-2 text-sm text-indigo-300">
          Senior Frontend Engineer
        </span>

        <h2 className="mt-6 text-5xl font-black leading-tight">
          Creating
          <span className="gradient-text"> Modern Digital Experiences</span>
        </h2>

        <p className="mt-8 leading-8 text-gray-300">
          I&apos;m Abdul Manan Ali, a Senior Frontend Engineer with over six
          years of experience building enterprise applications, SaaS products,
          CMS platforms, fintech solutions and e-commerce applications using
          modern JavaScript technologies.
        </p>

        <p className="mt-6 leading-8 text-gray-300">
          I enjoy transforming complex business requirements into intuitive user
          experiences while focusing on performance, scalability and
          maintainable architecture.
        </p>

        <div className="mt-10 grid gap-5">
          <div className="flex items-center gap-4">
            <MdWorkspacePremium className="text-indigo-400" size={28} />
            <div>
              <h4 className="font-semibold">Experience</h4>
              <p className="text-gray-400">6+ Years Professional Experience</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <MdLocationOn className="text-indigo-400" size={28} />
            <div>
              <h4 className="font-semibold">Location</h4>
              <p className="text-gray-400">Lahore, Pakistan</p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap gap-5">
          <Button onClick={() => scrollToSection("projects")}>
            View Projects
          </Button>
          <Button
            href="/Abdul_Manan_resumee.pdf"
            download="Abdul_Manan_resumee.pdf"
            variant="secondary"
          >
            Download Resume
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
