'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Sparkles, Wand2, Palette, Code, Zap } from 'lucide-react';

interface ForgeBuilderProps {
  onComplete?: (websiteData: any) => void;
}

export function ForgeBuilder({ onComplete }: ForgeBuilderProps) {
  const [userInput, setUserInput] = useState('');
  const [isBuilding, setIsBuilding] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState('');
  const [websiteData, setWebsiteData] = useState<any>(null);

  const buildWebsite = async () => {
    if (!userInput.trim()) return;

    setIsBuilding(true);
    setProgress(0);

    try {
      // Step 1: Architecture
      setCurrentStep('Architect analyzing your requirements...');
      setProgress(25);

      const response = await fetch('/api/forge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userInput }),
      });

      if (!response.ok) throw new Error('Build failed');

      // Step 2: Content generation
      setCurrentStep('Copywriter crafting your content...');
      setProgress(50);
      await new Promise(r => setTimeout(r, 1500));

      // Step 3: Visual design
      setCurrentStep('Visual designer creating your theme...');
      setProgress(75);
      await new Promise(r => setTimeout(r, 1500));

      // Step 4: Integration
      setCurrentStep('Integration agent setting up features...');
      setProgress(90);

      const data = await response.json();

      setProgress(100);
      setCurrentStep('Website complete!');
      setWebsiteData(data);

      if (onComplete) {
        onComplete(data);
      }

      setTimeout(() => {
        window.location.href = `/preview/${data.websiteId}`;
      }, 2000);

    } catch (error) {
      console.error('Build error:', error);
      setCurrentStep('Build failed. Please try again.');
      setIsBuilding(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-8"
      >
        {/* Header */}
        <div className="text-center space-y-4">
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-block"
          >
            <Sparkles className="w-16 h-16 text-purple-600 mx-auto" />
          </motion.div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            NexaForge Pro
          </h1>
          <p className="text-xl text-gray-600">
            Describe your dream website. AI agents will build it.
          </p>
        </div>

        {/* Input Section */}
        {!isBuilding && !websiteData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="space-y-4"
          >
            <div className="relative">
              <textarea
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="Example: I need a modern e-commerce site for selling handmade jewelry with a minimalist design, payment integration, and a booking system for custom consultations..."
                className="w-full h-40 p-6 text-lg border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:outline-none resize-none"
              />
            </div>
            <Button
              onClick={buildWebsite}
              disabled={!userInput.trim()}
              size="lg"
              className="w-full h-14 text-lg bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
            >
              <Wand2 className="w-5 h-5 mr-2" />
              Build My Website with AI
            </Button>
          </motion.div>
        )}

        {/* Building Progress */}
        {isBuilding && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 p-8 rounded-2xl space-y-6">
              <div className="flex items-center justify-center space-x-4">
                {progress >= 25 && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="p-3 bg-white rounded-full shadow-lg"
                  >
                    <Code className="w-6 h-6 text-purple-600" />
                  </motion.div>
                )}
                {progress >= 50 && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="p-3 bg-white rounded-full shadow-lg"
                  >
                    <Palette className="w-6 h-6 text-blue-600" />
                  </motion.div>
                )}
                {progress >= 75 && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="p-3 bg-white rounded-full shadow-lg"
                  >
                    <Zap className="w-6 h-6 text-yellow-600" />
                  </motion.div>
                )}
              </div>

              <Progress value={progress} className="h-3" />

              <motion.p
                key={currentStep}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center text-lg font-medium text-gray-700"
              >
                {currentStep}
              </motion.p>
            </div>
          </motion.div>
        )}

        {/* Features Grid */}
        {!isBuilding && !websiteData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="grid md:grid-cols-4 gap-4 pt-8"
          >
            {[
              { icon: Code, label: '24 Industries' },
              { icon: Palette, label: '20 Themes' },
              { icon: Zap, label: 'AI-Powered' },
              { icon: Sparkles, label: 'Instant Deploy' },
            ].map((feature, i) => (
              <div
                key={i}
                className="p-4 bg-white border-2 border-gray-100 rounded-xl text-center space-y-2 hover:border-purple-200 transition-colors"
              >
                <feature.icon className="w-8 h-8 mx-auto text-purple-600" />
                <p className="font-medium text-gray-700">{feature.label}</p>
              </div>
            ))}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
