"use client"

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FaDownload } from 'react-icons/fa';
import { USER_INFO, CONTACTS } from '@/data';

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-secondary py-12 md:py-0">
      {/* Background Gradient Effect */}
      <div className="absolute inset-0 z-0 opacity-30 dark:opacity-20">
        <div className="absolute top-20 left-10 w-64 h-64 md:w-96 md:h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
        <div className="absolute top-40 right-10 w-64 h-64 md:w-96 md:h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 w-64 h-64 md:w-96 md:h-96 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2 text-center md:text-left"
        >
          <p className="text-base md:text-lg font-semibold text-primary mb-2 md:mb-4">مرحباً، أنا</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 mb-4 md:mb-6 leading-tight break-words">
            {USER_INFO.name}
          </h1>
          <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-muted-foreground mb-6 md:mb-8">
            {USER_INFO.title}
          </h2>
          
          <div className="flex flex-wrap justify-center md:justify-start gap-3 mb-6 md:mb-8">
            {CONTACTS.map((contact, index) => (
              <motion.a
                key={index}
                href={contact.link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="p-2.5 md:p-3 rounded-full bg-card hover:bg-secondary border border-border transition-all duration-300 shadow-md hover:shadow-lg"
                aria-label={contact.name}
              >
                <contact.icon className={`w-5 h-5 md:w-6 md:h-6 ${contact.color}`} />
              </motion.a>
            ))}
          </div>

          <motion.a
            href={USER_INFO.cvPath}
            download
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center justify-center px-6 md:px-8 py-2.5 md:py-3 text-base md:text-lg font-semibold text-white bg-gradient-to-r from-blue-500 to-purple-600 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 w-full md:w-auto"
          >
            <FaDownload className="w-4 h-4 md:w-5 md:h-5 mr-2 md:mr-3" />
            تحميل السيرة الذاتية
          </motion.a>
        </motion.div>

        {/* Image Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full md:w-1/2 flex justify-center"
        >
          <motion.div
            whileHover={{ scale: 1.02, rotate: 1 }}
            className="relative w-56 h-56 sm:w-72 sm:h-72 md:w-96 md:h-96 rounded-full overflow-hidden shadow-2xl border-4 border-gradient-to-r from-blue-500 to-purple-500 bg-card"
          >
            <Image
              src={USER_INFO.profileImage}
              alt={USER_INFO.name}
              fill
              className="object-cover transition-transform duration-500 hover:scale-110"
              priority
              sizes="(max-width: 640px) 224px, (max-width: 768px) 288px, 384px"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
