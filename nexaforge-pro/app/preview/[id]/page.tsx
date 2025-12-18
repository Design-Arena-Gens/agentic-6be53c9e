'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, ExternalLink, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function PreviewPage({ params }: PageProps) {
  const [websiteData, setWebsiteData] = useState<any>(null);
  const [resolvedParams, setResolvedParams] = useState<{ id: string } | null>(null);

  useEffect(() => {
    params.then(setResolvedParams);
  }, [params]);

  useEffect(() => {
    if (!resolvedParams) return;

    // In production, fetch from Supabase
    // For demo, use mock data
    const mockData = {
      architect: {
        industry: 'E-commerce',
        theme: 'Modern',
        structure: {
          sections: ['Hero', 'About', 'Products', 'Testimonials', 'Contact'],
          layout: 'single-page scroll',
        },
      },
      copywriter: {
        hero: {
          headline: 'Discover Handcrafted Excellence',
          subheadline: 'Premium artisan jewelry, uniquely designed for you',
          cta: 'Shop Collection',
        },
        sections: {
          About: {
            title: 'Our Story',
            content: 'We create unique, handmade jewelry pieces that tell your story.',
          },
          Products: {
            title: 'Featured Collection',
            content: 'Explore our carefully curated selection of artisan jewelry.',
          },
          Testimonials: {
            title: 'What Our Customers Say',
            content: 'Join thousands of satisfied customers who love our designs.',
          },
          Contact: {
            title: 'Get In Touch',
            content: 'Book a consultation or reach out with any questions.',
          },
        },
        seo: {
          title: 'Handcrafted Artisan Jewelry | Premium Designs',
          description: 'Discover unique handmade jewelry pieces. Custom consultations available.',
          keywords: ['handmade jewelry', 'artisan', 'custom jewelry', 'handcrafted'],
        },
      },
      visual: {
        colorPalette: {
          primary: '#3B82F6',
          secondary: '#10B981',
          accent: '#F59E0B',
          background: '#FFFFFF',
          text: '#1F2937',
        },
        designStyle: 'glassmorphism',
      },
    };
    setWebsiteData(mockData);
  }, [resolvedParams]);

  if (!websiteData || !resolvedParams) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  const { copywriter, visual } = websiteData;

  return (
    <div className="min-h-screen bg-white">
      {/* Preview Header */}
      <div className="fixed top-0 left-0 right-0 bg-black/90 backdrop-blur-sm z-50 p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="text-white">
            <p className="text-sm opacity-75">Preview Mode</p>
            <p className="font-semibold">Website ID: {resolvedParams.id}</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="sm" className="bg-white">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
            <Button variant="outline" size="sm" className="bg-white">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
              <ExternalLink className="w-4 h-4 mr-2" />
              Publish
            </Button>
          </div>
        </div>
      </div>

      {/* Generated Website */}
      <div className="pt-24">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="relative min-h-screen flex items-center justify-center"
          style={{
            background: `linear-gradient(135deg, ${visual.colorPalette.primary}20 0%, ${visual.colorPalette.secondary}20 100%)`,
          }}
        >
          <div className="relative z-10 text-center max-w-4xl px-6">
            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-6xl md:text-7xl font-bold mb-6"
              style={{ color: visual.colorPalette.text }}
            >
              {copywriter.hero.headline}
            </motion.h1>
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-2xl mb-8 opacity-75"
              style={{ color: visual.colorPalette.text }}
            >
              {copywriter.hero.subheadline}
            </motion.p>
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <Button
                size="lg"
                className="text-lg px-12 py-6 h-auto"
                style={{
                  backgroundColor: visual.colorPalette.primary,
                  color: 'white',
                }}
              >
                {copywriter.hero.cta}
              </Button>
            </motion.div>
          </div>

          {/* Glassmorphism Decorations */}
          {visual.designStyle === 'glassmorphism' && (
            <>
              <div
                className="absolute top-20 left-20 w-72 h-72 rounded-full blur-3xl opacity-30"
                style={{ backgroundColor: visual.colorPalette.primary }}
              />
              <div
                className="absolute bottom-20 right-20 w-96 h-96 rounded-full blur-3xl opacity-30"
                style={{ backgroundColor: visual.colorPalette.secondary }}
              />
            </>
          )}
        </motion.section>

        {/* Content Sections */}
        {Object.entries(copywriter.sections).map(([key, section]: [string, any], index) => (
          <motion.section
            key={key}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`py-24 px-6 ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}
          >
            <div className="max-w-4xl mx-auto text-center">
              <h2
                className="text-4xl md:text-5xl font-bold mb-6"
                style={{ color: visual.colorPalette.text }}
              >
                {section.title}
              </h2>
              <p
                className="text-xl opacity-75"
                style={{ color: visual.colorPalette.text }}
              >
                {section.content}
              </p>
            </div>
          </motion.section>
        ))}

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-12 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-lg opacity-75">Built with NexaForge Pro</p>
            <p className="text-sm opacity-50 mt-2">AI-Powered Website Builder</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
