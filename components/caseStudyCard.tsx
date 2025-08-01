"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

type CaseStudyProps = {
  title: string;
  subtitle?: string;
  description: string;
  keywords: string[];
  date: string;
  category: string;
  onClick: () => void;
};

export default function CaseStudyCard({
  title,
  subtitle,
  description,
  keywords,
  date,
  category,
  onClick,
}: CaseStudyProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0.8 1", "1.25 1"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.7, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [15, 0]);

  return (
    <motion.div
      ref={ref}
      style={{ opacity, y, scale }}
      className="group cursor-pointer mb-10"
      onClick={onClick}
    >
      {/* Single centered card */}
      <div className="
        bg-white dark:bg-gray-900
        border border-gray-200 dark:border-gray-800
        rounded-3xl
        max-w-4xl
        mx-auto
        overflow-hidden
        shadow-lg
        hover:shadow-2xl
        transition-all duration-500
        p-8
        text-center
      ">
        <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          {title}
        </h3>

        {subtitle && (
          <p className="text-lg text-indigo-600 dark:text-indigo-400 font-medium mb-3">
            {subtitle}
          </p>
        )}

        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6 max-w-3xl mx-auto">
          {description}
        </p>

        <div className="flex justify-center flex-wrap gap-3 mb-4">
          {keywords.map((keyword, idx) => (
            <span
              key={idx}
              className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm px-4 py-1.5 rounded-xl"
            >
              {keyword}
            </span>
          ))}
        </div>


      </div>
    </motion.div>
  );
}
