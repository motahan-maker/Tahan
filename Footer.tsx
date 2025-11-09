"use client"

import React from 'react';
import { FaHeart } from 'react-icons/fa';
import { USER_INFO, CONTACTS } from '@/data';

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border mt-16">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          {/* Copyright and Name */}
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} {USER_INFO.name}. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex space-x-6">
            {CONTACTS.filter(c => c.name !== 'WhatsApp' && c.name !== 'Email').map((contact, index) => (
              <a
                key={index}
                href={contact.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-blue-500 transition-colors duration-300"
                aria-label={contact.name}
              >
                <contact.icon className="w-6 h-6" />
              </a>
            ))}
          </div>

          {/* Made with Love */}
          <p className="text-sm text-muted-foreground flex items-center">
            Made with <FaHeart className="w-4 h-4 text-red-500 mx-1" /> and Next.js
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
