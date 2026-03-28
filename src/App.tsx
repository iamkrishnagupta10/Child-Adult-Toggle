/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { Baby, Briefcase, Cloud, Star, Loader2, Image as ImageIcon, Building2, ToyBrick, Gamepad2, Coffee } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

// Initialize Gemini API
const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY || '' });

export default function App() {
  const [isAdult, setIsAdult] = useState(false);
  const [childImage, setChildImage] = useState<string | null>(null);
  const [adultImage, setAdultImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateImages = async () => {
    setIsGenerating(true);
    setError(null);
    try {
      const childPrompt = "A cute 3d rendered icon of a happy child's face, vibrant colors, clean solid color background, soft lighting, claymorphism style, UI asset, centered, high quality";
      const adultPrompt = "A cute 3d rendered icon of a professional adult's face with glasses, vibrant colors, clean solid color background, soft lighting, claymorphism style, UI asset, centered, high quality";

      const [childRes, adultRes] = await Promise.all([
        ai.models.generateContent({
          model: 'gemini-3.1-flash-image-preview',
          contents: childPrompt,
          config: { imageConfig: { aspectRatio: "1:1", imageSize: "512px" } }
        }),
        ai.models.generateContent({
          model: 'gemini-3.1-flash-image-preview',
          contents: adultPrompt,
          config: { imageConfig: { aspectRatio: "1:1", imageSize: "512px" } }
        })
      ]);

      const extractImage = (res: any) => {
        for (const part of res.candidates?.[0]?.content?.parts || []) {
          if (part.inlineData) {
            return `data:${part.inlineData.mimeType || 'image/jpeg'};base64,${part.inlineData.data}`;
          }
        }
        return null;
      };

      const cImg = extractImage(childRes);
      const aImg = extractImage(adultRes);

      if (cImg) setChildImage(cImg);
      if (aImg) setAdultImage(aImg);
      
      if (!cImg || !aImg) {
        throw new Error("Failed to extract image data from response.");
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to generate images. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#1a1a1a] flex flex-col items-center justify-center p-8 font-sans selection:bg-sky-500/30">
      <div className="max-w-2xl w-full flex flex-col items-center gap-16">
        
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-extrabold text-white tracking-tight">Life Stage</h1>
          <p className="text-neutral-400 text-lg">An animated toggle inspired by day & night switches.</p>
        </div>

        {/* The Toggle Container */}
        <div 
          className="relative w-[340px] h-[150px] rounded-full p-3 cursor-pointer overflow-hidden shadow-2xl"
          onClick={() => setIsAdult(!isAdult)}
          style={{
            backgroundColor: isAdult ? '#1e293b' : '#7dd3fc', // slate-800 vs sky-300
            boxShadow: isAdult 
              ? 'inset 0 10px 20px rgba(0,0,0,0.5), 0 0 0 4px rgba(30, 41, 59, 0.3)' 
              : 'inset 0 10px 20px rgba(0,0,0,0.15), 0 0 0 4px rgba(125, 211, 252, 0.3)',
            transition: 'background-color 0.8s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.8s ease'
          }}
        >
          {/* --- CHILD BACKGROUND --- */}
          <motion.div
            initial={false}
            animate={{
              opacity: isAdult ? 0 : 1,
              y: isAdult ? 60 : 0,
              scale: isAdult ? 0.8 : 1,
            }}
            transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
            className="absolute inset-0 pointer-events-none"
          >
            {/* Clouds */}
            <motion.div animate={{ x: isAdult ? 30 : 0 }} transition={{ duration: 0.8 }}>
              <Cloud className="absolute top-5 left-8 text-white/90 w-14 h-14 drop-shadow-md" fill="currentColor" />
              <Cloud className="absolute bottom-4 left-28 text-white/70 w-10 h-10 drop-shadow-sm" fill="currentColor" />
              <Cloud className="absolute top-8 right-14 text-white/80 w-16 h-16 drop-shadow-md" fill="currentColor" />
            </motion.div>
            
            {/* Toys */}
            <motion.div animate={{ x: isAdult ? -20 : 0, rotate: isAdult ? -45 : 12 }} transition={{ duration: 0.8 }}>
              <ToyBrick className="absolute bottom-5 right-24 text-sky-500/50 w-12 h-12" />
            </motion.div>
            <motion.div animate={{ x: isAdult ? -30 : 0, rotate: isAdult ? 45 : -15 }} transition={{ duration: 0.8 }}>
              <Gamepad2 className="absolute top-12 left-36 text-sky-500/40 w-10 h-10" />
            </motion.div>
          </motion.div>

          {/* --- ADULT BACKGROUND --- */}
          <motion.div
            initial={false}
            animate={{
              opacity: isAdult ? 1 : 0,
              y: isAdult ? 0 : -60,
              scale: isAdult ? 1 : 0.8,
            }}
            transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
            className="absolute inset-0 pointer-events-none"
          >
            {/* Stars */}
            <motion.div animate={{ x: isAdult ? 0 : -30 }} transition={{ duration: 0.8 }}>
              <Star className="absolute top-6 left-12 text-yellow-200/90 w-6 h-6 drop-shadow-[0_0_8px_rgba(253,224,71,0.8)]" fill="currentColor" />
              <Star className="absolute bottom-10 left-24 text-yellow-200/60 w-4 h-4" fill="currentColor" />
              <Star className="absolute top-10 right-28 text-yellow-200/80 w-7 h-7 drop-shadow-[0_0_8px_rgba(253,224,71,0.8)]" fill="currentColor" />
              <Star className="absolute bottom-8 right-14 text-yellow-200/50 w-5 h-5" fill="currentColor" />
            </motion.div>

            {/* City/Office */}
            <motion.div animate={{ y: isAdult ? 0 : 20 }} transition={{ duration: 0.8 }}>
              <Building2 className="absolute bottom-0 left-16 text-slate-600/60 w-20 h-20" />
              <Building2 className="absolute bottom-0 right-20 text-slate-600/50 w-24 h-24" />
            </motion.div>
            <motion.div animate={{ x: isAdult ? 0 : 20, rotate: isAdult ? 12 : -45 }} transition={{ duration: 0.8 }}>
              <Coffee className="absolute top-8 left-36 text-slate-500/40 w-10 h-10" />
            </motion.div>
          </motion.div>

          {/* --- KNOB --- */}
          <motion.div
            className="relative w-[126px] h-[126px] rounded-full bg-white flex items-center justify-center z-10 overflow-hidden"
            initial={false}
            animate={{
              x: isAdult ? 190 : 0, // 340 - 24(p) - 126 = 190
              rotate: isAdult ? 360 : 0
            }}
            transition={{ 
              type: "spring", 
              stiffness: 150, 
              damping: 18,
              mass: 1.1
            }}
            style={{
              boxShadow: '0 12px 30px -5px rgba(0, 0, 0, 0.4), inset 0 -6px 12px rgba(0,0,0,0.15), inset 0 4px 8px rgba(255,255,255,0.8)'
            }}
          >
            {/* Child Knob Inner */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-yellow-100 to-orange-300"
              initial={false}
              animate={{ opacity: isAdult ? 0 : 1 }}
              transition={{ duration: 0.4 }}
            >
              {childImage ? (
                <img src={childImage} alt="Child" className="w-full h-full object-cover" />
              ) : (
                <Baby className="w-16 h-16 text-orange-600 drop-shadow-sm" />
              )}
            </motion.div>

            {/* Adult Knob Inner */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-400"
              initial={false}
              animate={{ opacity: isAdult ? 1 : 0 }}
              transition={{ duration: 0.4 }}
            >
              {adultImage ? (
                <img src={adultImage} alt="Adult" className="w-full h-full object-cover" />
              ) : (
                <Briefcase className="w-16 h-16 text-slate-700 drop-shadow-sm" />
              )}
            </motion.div>
            
            {/* Knob Shine Overlay */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/20 to-white/60 pointer-events-none" />
          </motion.div>
        </div>

        {/* --- CONTROLS --- */}
        <div className="flex flex-col items-center gap-5 mt-4 w-full max-w-md">
          <button
            onClick={generateImages}
            disabled={isGenerating}
            className="group relative flex items-center justify-center gap-3 w-full py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-white font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-sky-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            {isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin text-sky-400" />
                <span>Generating 3D Assets...</span>
              </>
            ) : (
              <>
                <ImageIcon className="w-5 h-5 text-sky-400 group-hover:scale-110 transition-transform duration-300" />
                <span>Generate AI Images for Toggle</span>
              </>
            )}
          </button>
          
          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full text-red-300 text-sm text-center bg-red-500/10 p-4 rounded-xl border border-red-500/20"
            >
              {error}
            </motion.div>
          )}
          
          <p className="text-neutral-500 text-sm text-center leading-relaxed">
            Click the toggle to switch between states. Use the button above to replace the default icons with high-quality AI-generated 3D assets using the Gemini API.
          </p>
        </div>

      </div>
    </div>
  );
}
