'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ArrowRight, MapPin } from 'lucide-react';

export default function Home() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 flex items-center justify-center">
      <div className="max-w-2xl mx-auto px-4 text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-teal-400 via-cyan-300 to-blue-400 bg-clip-text text-transparent font-['Saira_Extra_Condensed']">
            Himachal Hydro-Resilience
          </h1>
          <p className="text-xl text-gray-300">
            Building flood resilience through open data and community collaboration
          </p>
          <div className="flex items-center justify-center space-x-2 text-gray-400">
            <MapPin className="w-4 h-4" />
            <span>Himachal Pradesh, India</span>
          </div>
        </div>

        <div className="bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-8 space-y-6">
          <h2 className="text-2xl font-semibold text-white">
            Crowdfunding Proposal
          </h2>
          <p className="text-gray-400">
            A comprehensive plan to predict floods sooner, coordinate relief faster, 
            and rebuild smarter across Himachal Pradesh.
          </p>
          
          <Button 
            size="lg" 
            className="bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700"
            onClick={() => router.push('/proposal')}
          >
            View Full Proposal
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>

        <p className="text-sm text-gray-500">
          Built with ❤️ by <span className="text-teal-400 font-semibold">sted.space, STED Studio & CyberCubes</span>
        </p>
      </div>
    </div>
  );
}