import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import Hyperspeed from '../bg-style/Hyperspeed';
import { FaAward, FaExternalLinkAlt, FaTimes, FaFilePdf, FaCheckCircle } from 'react-icons/fa';

// PDF imports from assets
import awsPdf from '../assets/certificates/AWS_coursera.pdf';
import pythonPdf from '../assets/certificates/Coursera Python.pdf';
import ibmPdf from '../assets/certificates/IBMDesign20261109-20-497jz7.pdf';
import mlPdf from '../assets/certificates/ML_Coursera_Certificate.pdf';
import networkingPdf from '../assets/certificates/NetworkingBasics.pdf';

const certificatesData = [
  {
    id: 1,
    title: 'AWS Cloud Technical Essentials',
    issuer: 'Coursera & Amazon Web Services',
    date: 'October 2026',
    category: 'Cloud & Infrastructure',
    description: 'Fundamentals of AWS compute, database, networking, storage, and security practices.',
    pdfUrl: awsPdf,
    pdfUrls: [
      { label: 'AWS Certificate', url: awsPdf }
    ],
    badgeColor: 'from-amber-400 to-orange-500',
  },
  {
    id: 2,
    title: 'Machine Learning Specialization',
    issuer: 'DeepLearning.AI & IBM / Coursera',
    date: 'November 2026',
    category: 'AI & Machine Learning',
    description: 'Supervised and unsupervised learning, gradient descent, deep neural networks, and ML best practices.',
    pdfUrl: mlPdf,
    pdfUrls: [
      { label: 'ML Certificate', url: mlPdf },
      { label: 'IBM Certificate', url: ibmPdf },
    ],
    badgeColor: 'from-purple-400 to-indigo-500',
  },
  {
    id: 3,
    title: 'Python for Everybody / Programming',
    issuer: 'Coursera & Meta',
    date: 'September 2026',
    category: 'Core Programming',
    description: 'Data structures, networked application program interfaces, and database manipulation in Python.',
    pdfUrl: pythonPdf,
    pdfUrls: [
      { label: 'Python Certificate', url: pythonPdf }
    ],
    badgeColor: 'from-blue-400 to-cyan-500',
  },
  {
    id: 4,
    title: 'Networking Basics',
    issuer: 'Cisco Networking Academy',
    date: 'November 2026',
    category: 'Networking & Systems',
    description: 'TCP/IP, subnetting, network protocols, routing, packet inspection, and distributed communications.',
    pdfUrl: networkingPdf,
    pdfUrls: [
      { label: 'Networking Certificate', url: networkingPdf }
    ],
    badgeColor: 'from-teal-400 to-emerald-500',
  },
];

const Certificates = ({ id = 'certificates' }) => {
  const [selectedCert, setSelectedCert] = useState(null);
  const [activePdfIndex, setActivePdfIndex] = useState(0);

  const handleOpenModal = (cert) => {
    setSelectedCert(cert);
    setActivePdfIndex(0);
  };

  return (
    <section id={id} className="relative min-h-screen py-24 sm:py-32 overflow-hidden bg-black text-white">
      {/* Hyperspeed Interactive Canvas Background */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <Hyperspeed
          effectOptions={{
            onSpeedUp: () => {},
            onSlowDown: () => {},
            distortion: 'turbulentDistortion',
            length: 400,
            roadWidth: 10,
            islandWidth: 2,
            lanesPerRoad: 3,
            fov: 90,
            fovSpeedUp: 150,
            speedUp: 2,
            carLightsFade: 0.4,
            totalSideLightSticks: 20,
            lightPairsPerRoadWay: 40,
            shoulderLinesWidth: 0,
            brokenLinesWidth: 0.1,
            brokenLinesLength: 10,
            lightStickWidth: [0.12, 0.5],
            lightStickHeight: [1.3, 1.7],
            movingAwaySpeed: [60, 80],
            movingCloserSpeed: [-120, -160],
            carLightsLength: [400 * 0.03, 400 * 0.2],
            carLightsRadius: [0.05, 0.14],
            carWidthPercentage: [0.3, 0.5],
            carShiftX: [-0.8, 0.8],
            carFloorSeparation: [0, 5],
            colors: {
              roadColor: 0x08080a,
              islandColor: 0x0a0a0f,
              background: 0x000000,
              shoulderLines: 0x131318,
              brokenLines: 0x202028,
              leftCars: [0xd856bf, 0x6750a2, 0xc247ac],
              rightCars: [0x03b3c3, 0x0e5ea5, 0x324555],
              sticks: 0x03b3c3,
            },
          }}
        />
      </div>

      {/* Subtle top/bottom gradient overlays for smooth transition between sections */}
      <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-black to-transparent z-10 pointer-events-none" />
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-black to-transparent z-10 pointer-events-none" />

      {/* Main Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Credentials"
          title="Certifications & Learning"
          subtitle="Verified credentials demonstrating continuous learning across distributed architectures, cloud platforms, and machine learning."
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1 },
            },
          }}
        >
          {certificatesData.map((cert) => (
            <motion.div
              key={cert.id}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className="group relative flex flex-col justify-between rounded-2xl bg-gray-900/40 backdrop-blur-md border border-white/10 p-6 sm:p-7 hover:border-white/30 transition-all duration-300 hover:-translate-y-1.5 shadow-xl hover:shadow-cyan-500/10"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-white/[0.06] border border-white/10 text-cyan-300">
                    <FaAward className="w-3.5 h-3.5" />
                    <span>{cert.category}</span>
                  </div>
                  <span className="text-xs text-gray-400 font-mono">{cert.date}</span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors leading-snug">
                  {cert.title}
                </h3>

                <p className="text-sm font-medium text-gray-300 mb-3 flex items-center gap-1.5">
                  <FaCheckCircle className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span>{cert.issuer}</span>
                </p>

                <p className="text-sm text-gray-400 font-light leading-relaxed mb-6">
                  {cert.description}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => handleOpenModal(cert)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-white bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl transition-colors"
                >
                  <FaFilePdf className="text-red-400 w-4 h-4" />
                  Quick View {cert.pdfUrls && cert.pdfUrls.length > 1 ? `(${cert.pdfUrls.length})` : ''}
                </button>
                <a
                  href={cert.pdfUrls && cert.pdfUrls.length > 0 ? cert.pdfUrls[0].url : cert.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center p-2 text-gray-300 hover:text-white bg-white/5 hover:bg-white/15 border border-white/10 rounded-xl transition-colors"
                  title="Open PDF in new tab"
                >
                  <FaExternalLinkAlt className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* PDF Quick View Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl h-[85vh] bg-gray-900 border border-white/20 rounded-2xl overflow-hidden flex flex-col shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-black/50">
                <div className="flex items-center gap-3">
                  <FaAward className="text-cyan-400 w-5 h-5 flex-shrink-0" />
                  <div>
                    <h4 className="text-base sm:text-lg font-semibold text-white leading-tight">
                      {selectedCert.title}
                    </h4>
                    <p className="text-xs text-gray-400">{selectedCert.issuer}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={selectedCert.pdfUrls ? selectedCert.pdfUrls[activePdfIndex]?.url : selectedCert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-cyan-300 hover:text-cyan-200 border border-cyan-500/30 rounded-lg hover:bg-cyan-500/10 transition-colors"
                  >
                    Open New Tab
                    <FaExternalLinkAlt className="w-3 h-3" />
                  </a>
                  <button
                    onClick={() => setSelectedCert(null)}
                    className="p-1.5 text-gray-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
                  >
                    <FaTimes className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Multi-Certificate Tab Bar (When course has multiple certificates like ID 2) */}
              {selectedCert.pdfUrls && selectedCert.pdfUrls.length > 1 && (
                <div className="flex items-center gap-2 px-6 py-2.5 bg-gray-950/80 border-b border-white/10">
                  <span className="text-xs text-gray-400 mr-2 font-medium">Certificates:</span>
                  {selectedCert.pdfUrls.map((item, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActivePdfIndex(idx)}
                      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        activePdfIndex === idx
                          ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 shadow-sm'
                          : 'bg-white/5 text-gray-400 hover:text-gray-200 hover:bg-white/10 border border-transparent'
                      }`}
                    >
                      <FaFilePdf className={activePdfIndex === idx ? 'text-cyan-400' : 'text-gray-400'} />
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              )}

              {/* PDF Preview Frame */}
              <div className="flex-1 w-full bg-black">
                <iframe
                  key={selectedCert.pdfUrls ? selectedCert.pdfUrls[activePdfIndex]?.url : selectedCert.pdfUrl}
                  src={`${
                    selectedCert.pdfUrls
                      ? selectedCert.pdfUrls[activePdfIndex]?.url
                      : selectedCert.pdfUrl
                  }#toolbar=0`}
                  title={selectedCert.title}
                  className="w-full h-full border-0"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certificates;
