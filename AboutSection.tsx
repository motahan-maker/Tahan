"use client"

import React from 'react';
import { motion } from 'framer-motion';
import { SKILLS } from '@/data';

const AboutSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="about" className="py-12 md:py-20 px-4 sm:px-6 lg:px-8 bg-card">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600 mb-3 md:mb-4">
            عني
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        </motion.div>

        {/* Academic Journey */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-10 md:mb-16 p-4 sm:p-6 md:p-8 rounded-xl border border-border bg-gradient-to-br from-background to-muted shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <h3 className="text-2xl sm:text-3xl font-bold text-primary mb-4 md:mb-6 pb-3 md:pb-4 border-b-2 border-primary">
            رحلتي الأكاديمية
          </h3>
          <p className="text-base md:text-lg text-muted-foreground mb-4 md:mb-6 leading-relaxed">
            أنا طالب متخصص في علوم البيانات بكلية الذكاء الاصطناعي بجامعة المنوفية. أركز على استخدام البيانات لاستخلاص الرؤى والحلول الفعالة.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
            <div className="p-3 md:p-4 bg-card rounded-lg border border-border">
              <p className="text-xs md:text-sm text-muted-foreground font-semibold mb-1">التخصص</p>
              <p className="text-sm md:text-base font-bold text-foreground">علوم البيانات</p>
            </div>
            <div className="p-3 md:p-4 bg-card rounded-lg border border-border">
              <p className="text-xs md:text-sm text-muted-foreground font-semibold mb-1">الكلية</p>
              <p className="text-sm md:text-base font-bold text-foreground">كلية الذكاء الاصطناعي</p>
            </div>
            <div className="p-3 md:p-4 bg-card rounded-lg border border-border">
              <p className="text-xs md:text-sm text-muted-foreground font-semibold mb-1">الجامعة</p>
              <p className="text-sm md:text-base font-bold text-foreground">جامعة المنوفية</p>
            </div>
            <div className="p-3 md:p-4 bg-card rounded-lg border border-border">
              <p className="text-xs md:text-sm text-muted-foreground font-semibold mb-1">الموقع</p>
              <p className="text-sm md:text-base font-bold text-foreground">مصر</p>
            </div>
          </div>
        </motion.div>

        {/* Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl sm:text-3xl font-bold text-primary mb-4 md:mb-8 text-center">
            مهاراتي
          </h3>
          <p className="text-center text-muted-foreground mb-6 md:mb-10 text-base md:text-lg">
            الأدوات والتقنيات التي أعمل معها
          </p>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-4"
          >
            {SKILLS.map((skill, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                className="p-3 md:p-4 rounded-lg bg-gradient-to-br from-background to-muted border border-border hover:border-primary shadow-md hover:shadow-lg transition-all duration-300 flex flex-col items-center justify-center text-center cursor-pointer group"
              >
                <skill.icon className={`w-8 h-8 md:w-10 md:h-10 mb-2 md:mb-3 ${skill.color} group-hover:scale-110 transition-transform duration-300`} />
                <p className="text-xs md:text-sm font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                  {skill.name}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
