'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useSectionInView } from '@/lib/hooks';
import SectionHeading from './section-heading';
import CaseStudyCard from './caseStudyCard';

// Inline case study data
const caseStudiesData = [
  {
    id: "youtube-clone",
    title: "YouTube Clone Build",
    subtitle: "React & RapidAPI Integration",
    description: "Built a responsive YouTube interface with real-time video streaming, search, and playback using React and RapidAPI.",
    keywords: ["React", "RapidAPI", "Tailwind", "Axios", "Player"],
    date: "Mar 2024",
    category: "Frontend",
  },
  {
    id: "db-optimization",
    title: "Database Query Optimization",
    subtitle: "Fixing N+1 in Rails Monolith",
    description: "Reduced API response time by 30% by eliminating N+1 queries and adding eager loading and caching layers.",
    keywords: ["Rails", "PostgreSQL", "Optimization", "Redis", "Bullet"],
    date: "Jan 2024",
    category: "Backend",
  },
  {
    id: "microservices-arch",
    title: "Microservices Communication",
    subtitle: "Kafka vs gRPC vs RabbitMQ",
    description: "Compared messaging systems for microservices: latency, reliability, and scalability in high-load environments.",
    keywords: ["Kafka", "gRPC", "RabbitMQ", "Microservices", "Architecture"],
    date: "Feb 2024",
    category: "Architecture",
  },
];

export default function CaseStudies() {
  const { ref } = useSectionInView('CaseStudies');
  const [activeStudy, setActiveStudy] = useState<any>(null);

  const openModal = (study: any) => {
    setActiveStudy(study);
  };

  const closeModal = () => {
    setActiveStudy(null);
  };

  return (
    <>
      <motion.section
        ref={ref}
        id="case-studies"
        className="mb-28 max-w-6xl mx-auto text-center leading-8 sm:mb-40 scroll-mt-28 px-4"
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.175 }}
      >
        <SectionHeading>Case Studies</SectionHeading>

        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-16">
          Real engineering deep dives with measurable impact — performance, architecture, and user experience.
        </p>

        <div className="space-y-8">
          {caseStudiesData.map((study, index) => (
            <CaseStudyCard
              key={index}
              {...study}
              onClick={() => openModal(study)}
            />
          ))}
        </div>
      </motion.section>

      {/* Modal */}
      {/* {activeStudy && <DataBase study={activeStudy} onClose={closeModal} />} */}
    </>
  );
}
