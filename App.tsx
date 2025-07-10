
import React, { useState, useCallback } from 'react';
import type { AuctionFlyerData } from './types';
import { generateBrochureContent } from './services/geminiService';
import Header from './components/Header';
import FlyerForm from './components/FlyerForm';
import FlyerDisplay from './components/FlyerDisplay';
import Loader from './components/Loader';
import { PrintIcon } from './components/Icon';

const initialPrompt = `Create a promotional tri-fold brochure for a 'Travel & Experience Auction' for the GRACE Foundation.

## Welcome Section
- Title: Welcome to the Adventure!
- Body: Thank you for joining us. Your bids help fund futures. Explore our amazing travel packages, sports memorabilia, and more. Get ready to bid on unforgettable experiences!

## Main Info & Front Cover:
- Headline: Travel & Experience Auction
- Tagline: Bid on Adventure. Fund a Future.
- Hero Image Idea: A stunning, high-definition panoramic view that captures the essence of luxurious travel. Imagine a blend of sun-drenched Mediterranean coastline, reminiscent of the Amalfi Coast, with charming, rustic Tuscan villas nestled amidst rolling vineyards in warm, golden hour light. The scene should evoke feelings of aspiration, tranquility, and adventure. High-end photography style, no text.

## Travel Packages (Inside Spread):
1. Tuscany Villa Escape: 8 Days/7 Nights for up to 8 guests. Starting Bid: $6,150. Stay in a private 4-bedroom villa in Cortona with a pool, a gourmet chef-prepared dinner, and wine. Image Idea: A beautiful stone villa in Tuscany at sunset, with a vineyard in the foreground.
2. Savannah Getaway: 3 Days/2 Nights for 2 guests. Starting Bid: $2,000. Stay at the Andaz or Thompson Savannah with a historic trolley tour. Image Idea: A charming, tree-lined street in Savannah, Georgia, with historic Southern architecture, Spanish moss hanging from oak trees, and a classic red trolley car in the distance.
3. Costa Rica Villa: 7 Days/6 Nights for up to 8 guests. Starting Bid: $5,700. A luxury tropical villa in Playa Herradura or Hermosa. Image Idea: A modern luxury villa in Costa Rica with an infinity pool overlooking a lush jungle and the ocean.
4. Amalfi Coast Retreat: 6 Days/5 Nights for 4 guests. Starting Bid: $5,850. Sea-view terraces in Praiano, a lemon grove tour, and a private sunset cruise. Image Idea: A colorful village clinging to the cliffs of the Amalfi Coast, with the sparkling blue sea below.

## Sports & Event Packages:
- Pats vs Giants: $300, Section 132, Row 10 – Dec 1
- RIFC Field Access: $100, 4 Premium Seats + VIP Experience
- Red Sox vs Astros: $200, Aug 1, Section F74, Row H

## Sponsors (Back Cover):
- Platinum: Beltone
- Silver: Nelnet, Aspire College Counseling
- Friends of GRACE: SDS Productions, Casali's Trattoria

## How to Bid:
- Bid Online: Use the QR code or visit our site.
- Auction Opens: [Insert Date]
- Contact Info: [Insert Name / Email / Phone]

## Foundation Info:
- Proceeds support the GRACE Foundation’s mission to empower and enrich lives.`;

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>(initialPrompt);
  const [brochureData, setBrochureData] = useState<AuctionFlyerData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateBrochure = useCallback(async () => {
    if (!prompt.trim()) {
      setError('Please enter a description for your brochure.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setBrochureData(null);

    try {
      const data = await generateBrochureContent(prompt);
      setBrochureData(data);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [prompt]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-4 sm:p-6 lg:p-8 font-sans">
      <div className="w-full max-w-7xl print-hidden">
        <Header />
      </div>
      <main className="w-full max-w-full 2xl:max-w-screen-2xl flex flex-col xl:flex-row gap-8 mt-8">
        <div className="w-full xl:w-1/3 flex-shrink-0 print-hidden">
          <FlyerForm
            prompt={prompt}
            setPrompt={setPrompt}
            onSubmit={handleGenerateBrochure}
            isLoading={isLoading}
          />
        </div>
        <div className="w-full xl:w-2/3 flex flex-col">
            {brochureData && !isLoading && (
              <div className="flex justify-end mb-4 print-hidden">
                <button
                  onClick={handlePrint}
                  className="flex items-center gap-2 bg-gray-700 text-white font-bold py-2 px-4 rounded-lg shadow-lg hover:bg-gray-600 transition-all duration-300"
                >
                  <PrintIcon />
                  Print / Export PDF
                </button>
              </div>
            )}
            <div className="flex-grow flex items-center justify-center bg-gray-900/50 rounded-2xl p-4 min-h-[600px] border border-gray-800">
              {isLoading && <Loader />}
              {error && (
                <div className="w-full h-full flex flex-col items-center justify-center bg-red-900/20 rounded-2xl p-8 border border-red-500/50">
                  <h3 className="text-xl font-bold text-red-400 mb-2">Generation Failed</h3>
                  <p className="text-center text-red-300">{error}</p>
                </div>
              )}
              {!isLoading && !error && (
                <FlyerDisplay brochureData={brochureData} />
              )}
            </div>
        </div>
      </main>
    </div>
  );
};

export default App;