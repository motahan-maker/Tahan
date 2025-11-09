"use client"

import React, { useState } from 'react';
import { motion } from 'framer-motion';

import { USER_INFO, CONTACTS } from '@/data';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:${USER_INFO.email}?subject=رسالة من ${formData.name}&body=${formData.message}`;
    window.location.href = mailtoLink;
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-12 md:py-20 px-4 sm:px-6 lg:px-8 bg-card">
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
            تواصل معي
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6 md:space-y-8"
          >
            {/* Email */}
            <motion.a
              href={`mailto:${USER_INFO.email}`}
              whileHover={{ x: 5 }}
              className="flex items-start space-x-4 p-4 md:p-6 rounded-lg bg-gradient-to-br from-background to-muted border border-border hover:border-primary hover:shadow-lg transition-all duration-300 group cursor-pointer"
            >
              <div className="flex-shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                <svg className="w-6 h-6 md:w-7 md:h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="text-xs md:text-sm text-muted-foreground font-semibold mb-1">البريد الإلكتروني</p>
                <p className="text-sm md:text-base font-bold text-foreground break-all">{USER_INFO.email}</p>
              </div>
            </motion.a>

            {/* WhatsApp */}
            <motion.a
              href={`https://wa.me/${USER_INFO.whatsapp.replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 5 }}
              className="flex items-start space-x-4 p-4 md:p-6 rounded-lg bg-gradient-to-br from-background to-muted border border-border hover:border-green-500 hover:shadow-lg transition-all duration-300 group cursor-pointer"
            >
              <div className="flex-shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-full bg-green-500/10 flex items-center justify-center group-hover:bg-green-500/20 transition-colors duration-300">
                <svg className="w-6 h-6 md:w-7 md:h-7 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.255.949c-1.238.503-2.335 1.236-3.356 2.258-1.02 1.022-1.756 2.119-2.259 3.357-.544 1.34-.82 2.802-.82 4.255 0 1.454.276 2.916.82 4.255.503 1.238 1.239 2.335 2.259 3.356 1.022 1.02 2.119 1.756 3.357 2.259 1.338.544 2.8.82 4.255.82 1.454 0 2.916-.276 4.255-.82 1.238-.503 2.335-1.239 3.356-2.259 1.02-1.022 1.756-2.119 2.259-3.357.544-1.338.82-2.8.82-4.255 0-1.454-.276-2.916-.82-4.255-.503-1.238-1.239-2.335-2.259-3.356-1.022-1.02-2.119-1.756-3.357-2.259-1.338-.544-2.8-.82-4.255-.82z" />
                </svg>
              </div>
              <div>
                <p className="text-xs md:text-sm text-muted-foreground font-semibold mb-1">واتساب</p>
                <p className="text-sm md:text-base font-bold text-foreground">{USER_INFO.whatsapp}</p>
              </div>
            </motion.a>

            {/* Location */}
            <motion.div
              whileHover={{ x: 5 }}
              className="flex items-start space-x-4 p-4 md:p-6 rounded-lg bg-gradient-to-br from-background to-muted border border-border hover:border-primary hover:shadow-lg transition-all duration-300 group"
            >
              <div className="flex-shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                <svg className="w-6 h-6 md:w-7 md:h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <p className="text-xs md:text-sm text-muted-foreground font-semibold mb-1">الموقع</p>
                <p className="text-sm md:text-base font-bold text-foreground">{USER_INFO.location}</p>
              </div>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="pt-4 md:pt-6 border-t border-border"
            >
              <p className="text-sm md:text-base font-semibold text-foreground mb-4">تواصل معي على وسائل التواصل</p>
              <div className="flex flex-wrap gap-3">
                {CONTACTS.map((contact, index) => (
                  <motion.a
                    key={index}
                    href={contact.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-3 rounded-full bg-gradient-to-br from-background to-muted border border-border hover:border-primary hover:shadow-lg transition-all duration-300"
                    aria-label={contact.name}
                  >
                    <contact.icon className={`w-5 h-5 md:w-6 md:h-6 ${contact.color}`} />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="space-y-4 md:space-y-6 p-6 md:p-8 rounded-xl bg-gradient-to-br from-background to-muted border border-border shadow-lg"
          >
            {/* Name Field */}
            <div>
              <label className="block text-sm md:text-base font-semibold text-foreground mb-2 md:mb-3">الاسم</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="أدخل اسمك"
                required
                className="w-full px-4 md:px-5 py-2.5 md:py-3 rounded-lg bg-card border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 text-sm md:text-base"
              />
            </div>

            {/* Email Field */}
            <div>
              <label className="block text-sm md:text-base font-semibold text-foreground mb-2 md:mb-3">البريد الإلكتروني</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="أدخل بريدك الإلكتروني"
                required
                className="w-full px-4 md:px-5 py-2.5 md:py-3 rounded-lg bg-card border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 text-sm md:text-base"
              />
            </div>

            {/* Message Field */}
            <div>
              <label className="block text-sm md:text-base font-semibold text-foreground mb-2 md:mb-3">الرسالة</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="اكتب رسالتك هنا..."
                required
                rows={5}
                className="w-full px-4 md:px-5 py-2.5 md:py-3 rounded-lg bg-card border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 resize-none text-sm md:text-base"
              />
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full px-6 md:px-8 py-3 md:py-3.5 text-base md:text-lg font-semibold text-white bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg hover:shadow-lg transition-all duration-300"
            >
              إرسال الرسالة
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
