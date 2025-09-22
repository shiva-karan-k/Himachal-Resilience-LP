'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft, 
  Heart, 
  Users, 
  Clock, 
  Shield, 
  Target, 
  Zap, 
  Globe, 
  TrendingUp,
  AlertTriangle,
  Home,
  Droplets,
  Mountain,
  Cog
} from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function ProposalPage() {
  const router = useRouter();
  
  // State for donation kits
  const [standardKits, setStandardKits] = useState(0);
  const [biggerKits, setBiggerKits] = useState(0);
  const [selectedGalaOption, setSelectedGalaOption] = useState('');

  useEffect(() => {
    // Add smooth scrolling animation
    const elements = document.querySelectorAll('.animate-fade-in');
    elements.forEach((el, index) => {
      setTimeout(() => {
        el.classList.add('opacity-100', 'translate-y-0');
      }, index * 100);
    });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/10 border-b border-white/20 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Button 
              variant="ghost" 
              onClick={() => router.push('/')}
              className="text-white hover:bg-white/20"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            
            <div className="hidden lg:flex items-center space-x-1">
              <a href="#hero" className="text-white/80 hover:text-white px-2 py-1 rounded-md text-xs font-medium transition-colors hover:bg-white/10">
                Hero
              </a>
              <a href="#reality" className="text-white/80 hover:text-white px-2 py-1 rounded-md text-xs font-medium transition-colors hover:bg-white/10">
                Reality
              </a>
              <a href="#problem" className="text-white/80 hover:text-white px-2 py-1 rounded-md text-xs font-medium transition-colors hover:bg-white/10">
                Problem
              </a>
              <a href="#solution" className="text-white/80 hover:text-white px-2 py-1 rounded-md text-xs font-medium transition-colors hover:bg-white/10">
                Solution
              </a>
              <a href="#tech-arsenal" className="text-white/80 hover:text-white px-2 py-1 rounded-md text-xs font-medium transition-colors hover:bg-white/10">
                Tech Arsenal
              </a>
              <a href="#funding" className="text-white/80 hover:text-white px-2 py-1 rounded-md text-xs font-medium transition-colors hover:bg-white/10">
                Funding
              </a>
              <a href="#timeline" className="text-white/80 hover:text-white px-2 py-1 rounded-md text-xs font-medium transition-colors hover:bg-white/10">
                Timeline
              </a>
              <a href="#stakeholders" className="text-white/80 hover:text-white px-2 py-1 rounded-md text-xs font-medium transition-colors hover:bg-white/10">
                Stakeholders
              </a>
              <a href="#gala" className="text-white/80 hover:text-white px-2 py-1 rounded-md text-xs font-medium transition-colors hover:bg-white/10">
                Gala
              </a>
            </div>
            
            <div className="text-lg font-bold text-white">
              Himachal Resilience
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section with Tragedy Impact */}
      <section id="hero" className="relative py-20 px-4 sm:px-6 lg:px-8">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/hp.webp" 
            alt="Himachal Pradesh mountains and landscape"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/80 via-slate-800/60 to-slate-900/90"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
          <div className="animate-fade-in opacity-0 translate-y-8 transition-all duration-1000">
            <Badge className="bg-red-600/20 text-red-300 border-red-500/30 mb-4">
              URGENT: Lives at Stake
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-red-400 via-orange-300 to-yellow-400 bg-clip-text text-transparent mb-6">
              When Nature Strikes, We Must Be Ready
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              "Paani aa gaya hai" (Water has come) - A mother's last call before the floods took everything. 
              <br />This cannot happen again.
            </p>
          </div>

          {/* Tragedy Statistics */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="bg-slate-800/40 backdrop-blur-xl border-red-500/30 animate-fade-in opacity-0 translate-y-8 transition-all duration-1000">
              <CardContent className="p-6 text-center">
                <AlertTriangle className="w-12 h-12 text-red-400 mx-auto mb-4" />
                <div className="text-3xl font-bold text-red-300 mb-2">400+</div>
                <div className="text-gray-400">Lives Lost in Recent Floods</div>
                <div className="text-sm text-gray-500 mt-2">Kullu, Mandi, Shimla, Kinnaur</div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/40 backdrop-blur-xl border-orange-500/30 animate-fade-in opacity-0 translate-y-8 transition-all duration-1000">
              <CardContent className="p-6 text-center">
                <Home className="w-12 h-12 text-orange-400 mx-auto mb-4" />
                <div className="text-3xl font-bold text-orange-300 mb-2">50,000+</div>
                <div className="text-gray-400">Families Displaced</div>
                <div className="text-sm text-gray-500 mt-2">Homes turned to debris overnight</div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/40 backdrop-blur-xl border-yellow-500/30 animate-fade-in opacity-0 translate-y-8 transition-all duration-1000">
              <CardContent className="p-6 text-center">
                <Mountain className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
                <div className="text-3xl font-bold text-yellow-300 mb-2">₹15,000Cr</div>
                <div className="text-gray-400">Economic Damage</div>
                <div className="text-sm text-gray-500 mt-2">3 generations of apple orchards lost</div>
              </CardContent>
            </Card>
          </div>

          {/* Heart-touching Stories */}
          <div className="bg-slate-800/20 backdrop-blur-xl rounded-2xl p-8 border border-slate-700/30 animate-fade-in opacity-0 translate-y-8 transition-all duration-1000">
            <h3 className="text-2xl font-semibold text-white mb-6">Stories That Break Our Hearts</h3>
            <div className="grid md:grid-cols-2 gap-6 text-left">
              <div className="space-y-4">
                <p className="text-gray-300">
                  <strong className="text-red-300">7-year-old Priya from Kullu:</strong> Found her school bag floating in the debris, 
                  still clutching her drawing of "My Beautiful Himachal" - now just a memory.
                </p>
                <p className="text-gray-300">
                  <strong className="text-orange-300">Elderly couple in Mandi:</strong> Married 50 years ago in their village temple. 
                  Last seen holding hands as the waters rose, temple now completely submerged.
                </p>
              </div>
              <div className="space-y-4">
                <p className="text-gray-300">
                  <strong className="text-yellow-300">Teacher Sunita, Chamba:</strong> Used her last moments to ensure all 30 children 
                  reached safety. Her classroom diary still reads "Tomorrow we learn about rivers."
                </p>
                <p className="text-gray-300">
                  <strong className="text-teal-300">Apple farmer Ramesh:</strong> "My grandfather planted these trees. My father grew them. 
                  I was to pass them to my son. Now there's only mud."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reality Showcase with Real Images */}
      <section id="reality" className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              The Reality We Face
            </h2>
            <p className="text-xl text-gray-300">
              Every 6 minutes, a family loses everything. This is not just statistics - this is our reality.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="relative group">
              <img 
                src="/flood-temple.jpg" 
                alt="Devastating floods in Himachal Pradesh showing submerged buildings and infrastructure"
                className="w-full h-80 object-cover rounded-2xl shadow-2xl group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent rounded-2xl"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-xl font-bold text-white mb-2">Bridges Washed Away</h3>
                <p className="text-gray-300 text-sm">
                  Critical infrastructure destroyed in minutes. Communities cut off from essential services and supplies.
                </p>
              </div>
            </div>

            <div className="relative group">
              <img 
                src="/flood-bridge.jpg" 
                alt="Flood aftermath in Himachal Pradesh showing destroyed infrastructure and muddy terrain"
                className="w-full h-80 object-cover rounded-2xl shadow-2xl group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent rounded-2xl"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-xl font-bold text-white mb-2">Infrastructure Collapse</h3>
                <p className="text-gray-300 text-sm">
                  Roads, bridges, and lifelines destroyed. Entire communities isolated from rescue and relief efforts.
                </p>
              </div>
            </div>

            <div className="relative group">
              <img 
                src="/hp3.avif" 
                alt="Beautiful Himachal Pradesh landscape contrasting with flood vulnerability"
                className="w-full h-80 object-cover rounded-2xl shadow-2xl group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent rounded-2xl"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-xl font-bold text-white mb-2">Heritage at Risk</h3>
                <p className="text-gray-300 text-sm">
                  Centuries-old temples, traditional architecture, and cultural heritage sites face unprecedented threat from changing climate patterns.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center space-x-4 bg-red-900/30 backdrop-blur-xl rounded-full px-8 py-4 border border-red-500/30">
              <Droplets className="w-6 h-6 text-red-400" />
              <span className="text-red-300 font-semibold">
                Without early warning, families have less than 10 minutes to escape
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Solution */}
      <section id="tech-arsenal" className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Our Technical Arsenal: Complete Flood Resilience System
            </h2>
            <p className="text-xl text-gray-300">
              From drones to 3D printing - every tool needed to predict, respond, and rebuild
            </p>
          </div>

          {/* Execution Flow */}
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
              Execution Flow
            </h2>
            
            <div className="grid md:grid-cols-4 gap-6">
              {/* Phase 0 - Kickoff */}
              <div className="bg-gradient-to-br from-purple-800/60 via-indigo-900/40 to-blue-900/50 backdrop-blur-xl border border-purple-500/40 rounded-2xl p-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-2xl"></div>
                <div className="relative z-10">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold">0</div>
                    <h3 className="text-xl font-semibold text-white">Kickoff</h3>
                  </div>
                  <div className="text-sm text-purple-400 mb-3">Gala Night Launch</div>
                  <ul className="space-y-2 text-gray-300 text-sm">
                    <li>• Open Source Fund announcement</li>
                    <li>• Live funding bucket visualization</li>
                    <li>• Tokenized movement launch</li>
                    <li>• Community onboarding starts</li>
                    <li>• Tech arsenal showcase</li>
                    <li>• DAO ecosystem deployment</li>
                    <li className="text-yellow-300 font-semibold">• 🏆 Maha KhumbJal NFT launch (3 NFTs worth 3 BTC)</li>
                  </ul>
                  <div className="mt-4 p-3 bg-yellow-900/20 rounded-lg border border-yellow-500/30">
                    <p className="text-xs text-yellow-300">
                      <strong>💎 First Contribution:</strong> 3 Legendary Maha KhumbJal NFTs (1 BTC each) will seed the creation of Himachal DAO, Save Ganga DAO & SaveUsGanga DAO
                    </p>
                  </div>
                  <div className="mt-4 p-3 bg-purple-900/30 rounded-lg border border-purple-500/20">
                    <p className="text-xs text-purple-300">
                      <strong>🚀 Live Event:</strong> Watch funds flow in real-time as the movement begins
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Phase 1 */}
              <div className="bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white font-bold">1</div>
                  <h3 className="text-xl font-semibold text-white">Emergency Response</h3>
                </div>
                <div className="text-sm text-gray-400 mb-3">Months 1-6</div>
                <ul className="space-y-2 text-gray-300 text-sm">
                  <li>• Deploy 100 emergency sensors</li>
                  <li>• Launch SMS alert system</li>
                  <li>• Train 500 community volunteers</li>
                  <li>• Establish 10 relief coordination centers</li>
                  <li>• Deploy emergency drone fleet</li>
                </ul>
              </div>

              {/* Phase 2 */}
              <div className="bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center text-white font-bold">2</div>
                  <h3 className="text-xl font-semibold text-white">Scale & Strengthen</h3>
                </div>
                <div className="text-sm text-gray-400 mb-3">Months 7-18</div>
                <ul className="space-y-2 text-gray-300 text-sm">
                  <li>• Complete 500-sensor network</li>
                  <li>• Launch AI prediction system</li>
                  <li>• Build community resilience hubs</li>
                  <li>• Deploy 3D printing stations</li>
                  <li>• Install micro-hydro network</li>
                </ul>
              </div>

              {/* Phase 3 */}
              <div className="bg-slate-800/80 backdrop-blur-xl border border-emerald-500/40 rounded-2xl p-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/30 to-teal-900/30 rounded-2xl"></div>
                <div className="relative z-10">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center text-white font-bold">3</div>
                    <h3 className="text-xl font-semibold text-white">Deep Tech Geo-Engineering</h3>
                  </div>
                  <div className="text-sm text-emerald-400 mb-3">Months 19-36</div>
                  <ul className="space-y-2 text-gray-300 text-sm">
                    <li>• <span className="text-emerald-400">Autonomous Reconstruction Fleet:</span> AI construction bots</li>
                    <li>• <span className="text-teal-400">Swarm Robotics:</span> Coordinated debris clearance</li>
                    <li>• <span className="text-cyan-400">Mobile 3D Factories:</span> Rapid infrastructure printing</li>
                    <li>• <span className="text-blue-400">Geo-Engineering:</span> Smart terrain modification</li>
                    <li>• <span className="text-purple-400">Self-Healing Infrastructure:</span> Adaptive guardrails</li>
                  </ul>
                  <div className="mt-4 p-3 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
                    <p className="text-xs text-emerald-300">
                      <strong>Vision:</strong> Infrastructure that adapts faster than climate change can damage it
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Add spacing after timeline */}
          <div className="mb-16"></div>

          {/* Tech Arsenal Cards */}
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
              Tech Arsenal
            </h2>
            
            <div className="grid lg:grid-cols-4 gap-6 mb-12">
              <Card className="bg-slate-800/40 backdrop-blur-xl border-blue-500/30">
                <CardHeader>
                  <CardTitle className="text-white text-lg flex items-center">
                    <TrendingUp className="w-5 h-5 text-blue-400 mr-2" />
                    Data & AI Systems
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm text-gray-300">
                    <div>
                      <strong className="text-blue-300">AI Prediction Engine:</strong>
                      <ul className="mt-1 space-y-1">
                        <li>• Machine learning flood models</li>
                        <li>• Real-time weather integration</li>
                        <li>• Historical pattern analysis</li>
                        <li>• Village-level risk assessment</li>
                      </ul>
                    </div>
                    <div>
                      <strong className="text-blue-300">Data Processing:</strong>
                      <ul className="mt-1 space-y-1">
                        <li>• Edge computing for speed</li>
                        <li>• Blockchain data integrity</li>
                        <li>• Open data APIs</li>
                        <li>• Community data validation</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/40 backdrop-blur-xl border-purple-500/30">
                <CardHeader>
                  <CardTitle className="text-white text-lg flex items-center">
                    <Zap className="w-5 h-5 text-purple-400 mr-2" />
                    Smart Sensors Network
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm text-gray-300">
                    <div>
                      <strong className="text-purple-300">IoT Sensor Array:</strong>
                      <ul className="mt-1 space-y-1">
                        <li>• Water level & flow sensors</li>
                        <li>• Rainfall & weather stations</li>
                        <li>• Soil moisture detectors</li>
                        <li>• Seismic activity monitors</li>
                      </ul>
                    </div>
                    <div>
                      <strong className="text-purple-300">Deployment:</strong>
                      <ul className="mt-1 space-y-1">
                        <li>• 500 sensors across 12 districts</li>
                        <li>• Solar-powered sustainability</li>
                        <li>• Satellite connectivity backup</li>
                        <li>• Community maintenance training</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/40 backdrop-blur-xl border-green-500/30">
                <CardHeader>
                  <CardTitle className="text-white text-lg flex items-center">
                    <Users className="w-5 h-5 text-green-400 mr-2" />
                    Relief Management Systems
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm text-gray-300">
                    <div>
                      <strong className="text-green-300">Digital Coordination:</strong>
                      <ul className="mt-1 space-y-1">
                        <li>• Real-time resource tracking</li>
                        <li>• Volunteer coordination app</li>
                        <li>• Supply chain optimization</li>
                        <li>• Family reunification system</li>
                      </ul>
                    </div>
                    <div>
                      <strong className="text-green-300">Emergency Response:</strong>
                      <ul className="mt-1 space-y-1">
                        <li>• Mobile relief units</li>
                        <li>• Drone delivery network</li>
                        <li>• Medical triage systems</li>
                        <li>• Shelter management tools</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/40 backdrop-blur-xl border-orange-500/30">
                <CardHeader>
                  <CardTitle className="text-white text-lg flex items-center">
                    <Home className="w-5 h-5 text-orange-400 mr-2" />
                    Rebuilding Systems
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm text-gray-300">
                    <div>
                      <strong className="text-orange-300">Smart Reconstruction:</strong>
                      <ul className="mt-1 space-y-1">
                        <li>• 3D printed emergency shelters</li>
                        <li>• Flood-resistant building designs</li>
                        <li>• Heritage site restoration</li>
                        <li>• Climate-adaptive infrastructure</li>
                      </ul>
                    </div>
                    <div>
                      <strong className="text-orange-300">Community Programs:</strong>
                      <ul className="mt-1 space-y-1">
                        <li>• Livelihood restoration</li>
                        <li>• Agricultural recovery support</li>
                        <li>• Tourism infrastructure rebuild</li>
                        <li>• Youth skill development</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Disaster Management Systems */}
          <div className="bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-8 mb-8">
            <div className="flex items-center space-x-3 mb-6">
              <Shield className="w-8 h-8 text-red-400" />
              <h3 className="text-2xl font-bold text-white">Disaster Management Systems</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-lg font-semibold text-red-300 mb-3">Crisis Command Center</h4>
                <ul className="space-y-2 text-gray-300">
                  <li>• Real-time incident mapping & resource allocation</li>
                  <li>• Multi-agency coordination dashboard</li>
                  <li>• Automated emergency response protocols</li>
                  <li>• Satellite communication backup systems</li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-red-300 mb-3">Emergency Response Tech</h4>
                <ul className="space-y-2 text-gray-300">
                  <li>• AI-powered evacuation route optimization</li>
                  <li>• Crowd management & safety systems</li>
                  <li>• Emergency supply chain automation</li>
                  <li>• Medical triage & ambulance dispatch AI</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Advanced Technology Showcase */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="bg-slate-800/40 backdrop-blur-xl border-cyan-500/30">
              <CardHeader>
                <CardTitle className="text-white text-xl flex items-center">
                  <Globe className="w-6 h-6 text-cyan-400 mr-3" />
                  Drone & Aerial Systems
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-gray-300">
                    <strong className="text-cyan-300">Autonomous Drone Fleet:</strong>
                    <ul className="mt-2 space-y-1 text-sm">
                      <li>• Real-time flood monitoring and mapping</li>
                      <li>• Emergency supply drops to isolated areas</li>
                      <li>• Search and rescue operations</li>
                      <li>• Damage assessment and documentation</li>
                      <li>• Communication relay in network blackouts</li>
                    </ul>
                  </div>
                  <div className="text-gray-300">
                    <strong className="text-cyan-300">Advanced Capabilities:</strong>
                    <ul className="mt-2 space-y-1 text-sm">
                      <li>• AI-powered object detection</li>
                      <li>• Thermal imaging for survivor location</li>
                      <li>• Weather-resistant all-terrain operation</li>
                      <li>• Swarm coordination for large area coverage</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/40 backdrop-blur-xl border-pink-500/30">
              <CardHeader>
                <CardTitle className="text-white text-xl flex items-center">
                  <Target className="w-6 h-6 text-pink-400 mr-3" />
                  3D Printing & Rapid Manufacturing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-gray-300">
                    <strong className="text-pink-300">Emergency Manufacturing:</strong>
                    <ul className="mt-2 space-y-1 text-sm">
                      <li>• Portable 3D printing units for remote areas</li>
                      <li>• Emergency shelter components</li>
                      <li>• Medical equipment and prosthetics</li>
                      <li>• Water filtration system parts</li>
                      <li>• Replacement parts for critical infrastructure</li>
                    </ul>
                  </div>
                  <div className="text-gray-300">
                    <strong className="text-pink-300">Sustainable Materials:</strong>
                    <ul className="mt-2 space-y-1 text-sm">
                      <li>• Recycled plastic from flood debris</li>
                      <li>• Bio-degradable emergency structures</li>
                      <li>• Local material integration</li>
                      <li>• Community-operated printing hubs</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Force of Nature Energy Systems */}
          <div className="bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-8 mb-8">
            <div className="flex items-center space-x-3 mb-6">
              <Zap className="w-8 h-8 text-yellow-400" />
              <h3 className="text-2xl font-bold text-white">Force of Nature Energy Systems</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-lg font-semibold text-yellow-300 mb-3">Distributed Hydro Network</h4>
                <ul className="space-y-2 text-gray-300">
                  <li>• 1000+ pico & micro hydro installations</li>
                  <li>• Tesla turbines for low-head applications</li>
                  <li>• Ram pumps for uphill water transport</li>
                  <li>• Grid-tied renewable energy systems</li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-yellow-300 mb-3">Water Management Revolution</h4>
                <ul className="space-y-2 text-gray-300">
                  <li>• Restore dried lakes & natural reservoirs</li>
                  <li>• Gravity-fed distribution networks</li>
                  <li>• Flood water capture & storage systems</li>
                  <li>• Sustainable mountain water cycles</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Community Integration Systems */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-slate-800/40 backdrop-blur-xl border-yellow-500/30">
              <CardHeader>
                <CardTitle className="text-white text-lg flex items-center">
                  <AlertTriangle className="w-5 h-5 text-yellow-400 mr-2" />
                  Early Warning Network
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm text-gray-300">
                  <div>
                    <strong className="text-yellow-300">Multi-Channel Alerts:</strong>
                    <ul className="mt-1 space-y-1">
                      <li>• SMS in local languages (Hindi, Pahari)</li>
                      <li>• WhatsApp community broadcasts</li>
                      <li>• Temple/mosque loudspeaker integration</li>
                      <li>• School-based alert systems</li>
                      <li>• Radio and TV emergency broadcasts</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/40 backdrop-blur-xl border-indigo-500/30">
              <CardHeader>
                <CardTitle className="text-white text-lg flex items-center">
                  <Shield className="w-5 h-5 text-indigo-400 mr-2" />
                  Community Resilience Hubs
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm text-gray-300">
                  <div>
                    <strong className="text-indigo-300">Local Infrastructure:</strong>
                    <ul className="mt-1 space-y-1">
                      <li>• Solar-powered community centers</li>
                      <li>• Emergency supply stockpiles</li>
                      <li>• Communication equipment caches</li>
                      <li>• First aid and medical supplies</li>
                      <li>• Backup power and water systems</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/40 backdrop-blur-xl border-teal-500/30">
              <CardHeader>
                <CardTitle className="text-white text-lg flex items-center">
                  <Heart className="w-5 h-5 text-teal-400 mr-2" />
                  Heritage Preservation Tech
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm text-gray-300">
                  <div>
                    <strong className="text-teal-300">Cultural Protection:</strong>
                    <ul className="mt-1 space-y-1">
                      <li>• 3D scanning of heritage sites</li>
                      <li>• Digital archive creation</li>
                      <li>• Flood-resistant restoration techniques</li>
                      <li>• Traditional knowledge documentation</li>
                      <li>• Community cultural mapping</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

        </div>
      </section>

      {/* Funding Goals */}
      <section id="funding" className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-emerald-500 to-teal-400 mb-6 drop-shadow-2xl">
              💰 FUNDING GOALS
            </h2>
            <p className="text-xl text-gray-300 mb-6">
              Every rupee counts. Every life matters.
            </p>
            
            {/* Total Funding Requirement */}
            <div className="bg-gradient-to-r from-green-900/40 to-emerald-900/40 backdrop-blur-xl rounded-2xl p-8 border border-green-500/30 mb-8">
              <h3 className="text-2xl font-bold text-white mb-4">📊 Total Funding Requirement</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-green-300 mb-2">₹22.08 Crores</div>
                  <div className="text-green-200 text-lg">Total INR Requirement</div>
                  <div className="text-sm text-gray-400 mt-2">
                    Phase 0: ₹1.08Cr + Phase 1: ₹2Cr + Phase 2: ₹8Cr + Phase 3: ₹12Cr
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-green-300 mb-2">$3.6 Million USD</div>
                  <div className="text-green-200 text-lg">Including Open Source Fund</div>
                  <div className="text-sm text-gray-400 mt-2">
                    ₹22.08Cr + $1M Open Source Fund = Total Global Initiative
                  </div>
                </div>
              </div>
              <div className="mt-6 p-4 bg-green-500/10 rounded-lg">
                <p className="text-green-300 text-sm">
                  <strong>💡 Funding Impact:</strong> This investment will protect 7+ million people across Himachal Pradesh and create a global template for flood resilience that can be replicated worldwide, potentially saving 500+ million lives.
                </p>
              </div>
            </div>
          </div>

          {/* $1M Open Source Fund Card */}
          <div className="mb-8">
            <Card className="bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-green-400/20 via-emerald-500/10 to-teal-600/20"></div>
              <div className="relative z-10">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="text-white text-2xl flex items-center">
                    <Globe className="w-8 h-8 text-green-400 mr-3" />
                    Open Source Emergency Fund
                  </CardTitle>
                  <Badge className="bg-white/20 backdrop-blur-sm text-green-300 border-green-400/50 text-lg px-4 py-2">
                    $1 Million USD
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-semibold text-white mb-4 text-lg">Global Open Source Initiative:</h4>
                    <ul className="space-y-2 text-gray-300">
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-green-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>Complete codebase released under MIT license</span>
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-green-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>AI models and training data made publicly available</span>
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-green-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>Hardware designs and sensor specifications open-sourced</span>
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-green-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>Implementation guides for other flood-prone regions</span>
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-green-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>Global developer community support and documentation</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-4 text-lg">Global Impact Potential:</h4>
                    <div className="space-y-4">
                      <div className="bg-slate-800/30 rounded-lg p-4">
                        <div className="text-2xl font-bold text-green-300">500M+</div>
                        <div className="text-sm text-gray-400">People in flood-prone areas worldwide</div>
                      </div>
                      <div className="bg-slate-800/30 rounded-lg p-4">
                        <div className="text-2xl font-bold text-green-300">50+ Countries</div>
                        <div className="text-sm text-gray-400">Can implement this solution immediately</div>
                      </div>
                      <div className="bg-slate-800/30 rounded-lg p-4">
                        <div className="text-2xl font-bold text-green-300">$100B+</div>
                        <div className="text-sm text-gray-400">Annual flood damage that could be prevented</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
                  <p className="text-green-300 font-semibold mb-2">Why Open Source?</p>
                  <p className="text-gray-300 text-sm">
                    By making this solution completely open source, we ensure that no community anywhere in the world 
                    has to face floods without early warning. Every line of code, every sensor design, every AI model 
                    will be freely available for governments, NGOs, and communities to implement immediately.
                  </p>
                </div>
              </CardContent>
              </div>
            </Card>
          </div>

          <div className="space-y-8">
            <Card className="bg-gradient-to-br from-purple-800/60 via-indigo-900/40 to-blue-900/50 backdrop-blur-xl border border-purple-500/40 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-lg"></div>
              <div className="relative z-10">
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-white text-xl">Phase 0: Gala Kickoff & Movement Launch</CardTitle>
                    <Badge className="bg-purple-600/20 text-purple-300 border-purple-500/30">
                      ₹1.08 Crores
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="w-full bg-slate-700 rounded-full h-2 mb-4">
                    <div className="bg-purple-500 h-2 rounded-full" style={{width: '10%'}}></div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-white mb-2">Immediate Relief:</h4>
                      <ul className="space-y-1 text-gray-300 text-sm">
                        <li>• ₹40 Lakhs for emergency supplies</li>
                        <li>• Rapid deployment teams</li>
                        <li>• Community support infrastructure</li>
                        <li>• Emergency communication setup</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-2">Kickoff Event:</h4>
                      <div className="text-2xl font-bold text-purple-300">₹68 Lakhs</div>
                      <div className="text-sm text-gray-400">Resilience system launch</div>
                      <ul className="space-y-1 text-gray-300 text-xs mt-2">
                        <li>• Tokenized movement setup</li>
                        <li>• Community onboarding</li>
                        <li>• Tech arsenal showcase</li>
                        <li>• DAO ecosystem deployment</li>
                        <li>• Maha KhumbJal NFT launch</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </div>
            </Card>
            
            <Card className="bg-slate-800/40 backdrop-blur-xl border-slate-700/50">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="text-white text-xl">Phase 1: Emergency Response System</CardTitle>
                  <Badge className="bg-red-600/20 text-red-300 border-red-500/30">
                    ₹2 Crores
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="w-full bg-slate-700 rounded-full h-2 mb-4">
                  <div className="bg-red-500 h-2 rounded-full" style={{width: '25%'}}></div>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-white mb-2">Immediate Impact:</h4>
                    <ul className="space-y-1 text-gray-300 text-sm">
                      <li>• 100 community sensors deployed</li>
                      <li>• Early warning system for 50 villages</li>
                      <li>• Emergency response coordination center</li>
                      <li>• Training for 500 local volunteers</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-2">Lives Saved:</h4>
                    <div className="text-2xl font-bold text-red-300">2,000+ families</div>
                    <div className="text-sm text-gray-400">Protected from future floods</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/40 backdrop-blur-xl border-slate-700/50">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="text-white text-xl">Phase 2: Comprehensive Resilience</CardTitle>
                  <Badge className="bg-blue-600/20 text-blue-300 border-blue-500/30">
                    ₹8 Crores
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="w-full bg-slate-700 rounded-full h-2 mb-4">
                  <div className="bg-blue-500 h-2 rounded-full" style={{width: '8%'}}></div>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-white mb-2">Expanded Coverage:</h4>
                    <ul className="space-y-1 text-gray-300 text-sm">
                      <li>• 500 sensors across all districts</li>
                      <li>• AI prediction for entire state</li>
                      <li>• Mobile relief coordination units</li>
                      <li>• Climate-resilient infrastructure</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-2">State-wide Protection:</h4>
                    <div className="text-2xl font-bold text-blue-300">7 Million people</div>
                    <div className="text-sm text-gray-400">Entire Himachal Pradesh protected</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/40 backdrop-blur-xl border-slate-700/50">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="text-white text-xl">Phase 3: Deep Tech Geo-Engineering & Open Source Release</CardTitle>
                  <Badge className="bg-purple-600/20 text-purple-300 border-purple-500/30">
                    ₹12 Crores
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="w-full bg-slate-700 rounded-full h-2 mb-4">
                  <div className="bg-purple-500 h-2 rounded-full" style={{width: '2%'}}></div>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-white mb-2">Deep Tech Deployment:</h4>
                    <ul className="space-y-1 text-gray-300 text-sm">
                      <li>• AI construction bots deployment</li>
                      <li>• Autonomous reconstruction systems</li>
                      <li>• Geo-engineering infrastructure</li>
                      <li>• Self-healing landscape technology</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-2">Global Reach:</h4>
                    <div className="text-2xl font-bold text-purple-300">500M+ people</div>
                    <div className="text-sm text-gray-400">Worldwide flood protection potential</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Implementation Timeline - Detailed */}
      <section id="timeline" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-teal-400 to-cyan-400 mb-6 drop-shadow-2xl">
              🚀 IMPLEMENTATION TIMELINE
            </h2>
            <p className="text-xl text-gray-300">
              Rapid deployment with measurable milestones
            </p>
          </div>

          <div className="space-y-8">
            <Card className="bg-gradient-to-br from-purple-800/60 via-indigo-900/40 to-blue-900/50 backdrop-blur-xl border border-purple-500/40 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-lg"></div>
              <div className="relative z-10">
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-white text-xl">Phase 0: Gala Kickoff & DAO Launch</CardTitle>
                    <Badge className="bg-purple-600/20 text-purple-300 border-purple-500/30">
                      ₹1.08 Crores
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <h4 className="font-semibold text-white mb-2">Kullu Dussehra Gala Night</h4>
                      <ul className="space-y-1 text-gray-300 text-sm">
                        <li>• ₹20L crowdfunding for 800-1000 families</li>
                        <li>• Devis from 200+ villages meet Lord Raghunathji</li>
                        <li>• Distinguished guests & celebrities</li>
                        <li>• Open Source Fund announcement</li>
                        <li>• Live funding bucket visualization</li>
                        <li>• Tech arsenal showcase</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-2">DAO Ecosystem</h4>
                      <ul className="space-y-1 text-gray-300 text-sm">
                        <li>• Himachal DAO deployment</li>
                        <li>• Save Ganga DAO launch</li>
                        <li>• SaveUsGanga DAO setup</li>
                        <li>• Maha KhumbJal NFT mint</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-2">Immediate Relief</h4>
                      <ul className="space-y-1 text-gray-300 text-sm">
                        <li>• ₹40L emergency supplies</li>
                        <li>• Community coordination</li>
                        <li>• Tokenized movement</li>
                        <li>• Blockchain governance</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </div>
            </Card>
            
            <Card className="bg-slate-800/40 backdrop-blur-xl border-teal-500/30">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="text-white text-xl">Phase 1: Emergency Deployment (Months 1-6)</CardTitle>
                  <Badge className="bg-teal-600/20 text-teal-300 border-teal-500/30">
                    ₹2 Crores
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <h4 className="font-semibold text-white mb-2">Months 1-2: Setup</h4>
                    <ul className="space-y-1 text-gray-300 text-sm">
                      <li>• Team recruitment & training</li>
                      <li>• Technology procurement</li>
                      <li>• Community partnerships</li>
                      <li>• Pilot site selection</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-2">Months 3-4: Deployment</h4>
                    <ul className="space-y-1 text-gray-300 text-sm">
                      <li>• 100 sensors installed</li>
                      <li>• AI system calibration</li>
                      <li>• Alert system testing</li>
                      <li>• Volunteer training</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-2">Months 5-6: Operations</h4>
                    <ul className="space-y-1 text-gray-300 text-sm">
                      <li>• Live monitoring begins</li>
                      <li>• Community drills</li>
                      <li>• System optimization</li>
                      <li>• Impact measurement</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/40 backdrop-blur-xl border-blue-500/30">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="text-white text-xl">Phase 2: State-wide Expansion (Months 7-18)</CardTitle>
                  <Badge className="bg-blue-600/20 text-blue-300 border-blue-500/30">
                    ₹8 Crores
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <h4 className="font-semibold text-white mb-2">Months 7-12: Scale Up</h4>
                    <ul className="space-y-1 text-gray-300 text-sm">
                      <li>• 500 total sensors deployed</li>
                      <li>• All 12 districts covered</li>
                      <li>• Mobile app launch</li>
                      <li>• Advanced AI features</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-2">Months 13-15: Integration</h4>
                    <ul className="space-y-1 text-gray-300 text-sm">
                      <li>• Government system integration</li>
                      <li>• Emergency response protocols</li>
                      <li>• Cross-border coordination</li>
                      <li>• Tourism safety features</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-2">Months 16-18: Optimization</h4>
                    <ul className="space-y-1 text-gray-300 text-sm">
                      <li>• Performance optimization</li>
                      <li>• Community feedback integration</li>
                      <li>• Sustainability planning</li>
                      <li>• Knowledge transfer</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Add spacing between phases */}
          <div className="mt-8"></div>

          {/* Phase 3: Deep Tech Geo-Engineering */}
          <div className="space-y-8">
            <Card className="bg-slate-800/80 backdrop-blur-xl border border-emerald-500/40 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/30 to-teal-900/30 rounded-lg"></div>
              <div className="relative z-10">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-white text-xl">Phase 3: Deep Tech Geo-Engineering (Months 19-36)</CardTitle>
                <Badge className="bg-emerald-600/20 text-emerald-300 border-emerald-500/30">
                  ₹12 Crores
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="w-full bg-slate-700 rounded-full h-2 mb-4">
                <div className="bg-emerald-500 h-2 rounded-full" style={{width: '0%'}}></div>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <h4 className="font-semibold text-white mb-2">Months 19-24: Advanced Systems</h4>
                  <ul className="space-y-1 text-gray-300 text-sm">
                    <li>• AI construction bots deployment</li>
                    <li>• Swarm robotics for debris clearance</li>
                    <li>• Mobile 3D printing factories</li>
                    <li>• Autonomous reconstruction fleet</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-2">Months 25-30: Geo-Engineering</h4>
                  <ul className="space-y-1 text-gray-300 text-sm">
                    <li>• AI-designed flood barriers</li>
                    <li>• Automated guardrail systems</li>
                    <li>• Slope stabilization with bio-engineering</li>
                    <li>• Smart terrain modification</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-2">Months 31-36: Integration</h4>
                  <ul className="space-y-1 text-gray-300 text-sm">
                    <li>• Self-healing infrastructure</li>
                    <li>• Adaptive climate response</li>
                    <li>• Global replication framework</li>
                    <li>• Technology transfer protocols</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 p-4 bg-emerald-900/30 rounded-lg">
                <p className="text-emerald-200 font-medium">
                  🚀 <strong>Vision:</strong> Deploy autonomous systems that can rebuild infrastructure faster than disasters can destroy it, creating a self-healing landscape that adapts to climate change.
                </p>
              </div>
            </CardContent>
              </div>
          </Card>
          </div>
        </div>
      </section>

      {/* Blockchain & DePIN Integration */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 relative">
        {/* Background overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/10 to-teal-900/20"></div>
        
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Decentralized Climate Resilience
            </h2>
            <p className="text-xl text-gray-300">
              Leveraging DePIN, RWAs, Blockchain & AI for decentralized flood prevention and community empowerment
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <Card className="bg-slate-800/40 backdrop-blur-xl border-blue-500/30">
              <CardHeader>
                <CardTitle className="text-white text-lg flex items-center">
                  <Globe className="w-6 h-6 text-blue-400 mr-3" />
                  DePIN Network
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 text-sm mb-3">
                  Decentralized Physical Infrastructure Network connecting sensors, devices, and community nodes across Himachal.
                </p>
                <ul className="space-y-1 text-gray-400 text-xs">
                  <li>• 500+ IoT sensors distributed ownership</li>
                  <li>• Community-operated nodes</li>
                  <li>• Reward-based maintenance</li>
                  <li>• Edge computing infrastructure</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/40 backdrop-blur-xl border-purple-500/30">
              <CardHeader>
                <CardTitle className="text-white text-lg flex items-center">
                  <TrendingUp className="w-6 h-6 text-purple-400 mr-3" />
                  Real World Assets
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 text-sm mb-3">
                  Tokenizing flood prevention infrastructure and community resources for transparent ownership and funding.
                </p>
                <ul className="space-y-1 text-gray-400 text-xs">
                  <li>• Infrastructure asset tokenization</li>
                  <li>• Community land rights</li>
                  <li>• Watershed management tokens</li>
                  <li>• Carbon credit integration</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/40 backdrop-blur-xl border-yellow-500/30">
              <CardHeader>
                <CardTitle className="text-white text-lg flex items-center">
                  <Shield className="w-6 h-6 text-yellow-400 mr-3" />
                  Blockchain Governance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 text-sm mb-3">
                  Transparent, community-driven decision making through DAOs and smart contract automation.
                </p>
                <ul className="space-y-1 text-gray-400 text-xs">
                  <li>• Multi-DAO ecosystem governance</li>
                  <li>• Smart contract fund distribution</li>
                  <li>• Community voting mechanisms</li>
                  <li>• Immutable impact tracking</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/40 backdrop-blur-xl border-green-500/30">
              <CardHeader>
                <CardTitle className="text-white text-lg flex items-center">
                  <Zap className="w-6 h-6 text-green-400 mr-3" />
                  AI & Automation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 text-sm mb-3">
                  Machine learning algorithms optimizing flood prediction, resource allocation, and autonomous response systems.
                </p>
                <ul className="space-y-1 text-gray-400 text-xs">
                  <li>• Predictive flood modeling</li>
                  <li>• Automated emergency response</li>
                  <li>• Resource optimization AI</li>
                  <li>• Autonomous reconstruction bots</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="bg-slate-800/20 backdrop-blur-xl rounded-2xl p-8 border border-slate-700/30">
            <h3 className="text-2xl font-semibold text-white mb-6 text-center">Decentralized Support Funnel</h3>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-blue-400" />
                </div>
                <h4 className="text-lg font-semibold text-white mb-3">Community Ownership</h4>
                <p className="text-gray-300 text-sm">
                  Local stakeholders own and operate infrastructure through tokenized governance, ensuring long-term sustainability and community buy-in.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-purple-400" />
                </div>
                <h4 className="text-lg font-semibold text-white mb-3">Transparent Impact</h4>
                <p className="text-gray-300 text-sm">
                  Every donation, every sensor reading, every life saved is recorded immutably on-chain, providing unprecedented transparency and accountability.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-8 h-8 text-green-400" />
                </div>
                <h4 className="text-lg font-semibold text-white mb-3">Global Replication</h4>
                <p className="text-gray-300 text-sm">
                  Open-source architecture enables rapid deployment to any flood-prone region worldwide, creating a global network of climate resilience.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team & Partners */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Our Team & Partners
            </h2>
            <p className="text-xl text-gray-300">
              Combining global expertise with local knowledge
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-slate-800/40 backdrop-blur-xl border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-white text-lg">sted.space & STED Studio</CardTitle>
                <CardDescription className="text-gray-400">Technology Partner</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>• AI/ML development expertise</li>
                  <li>• IoT sensor network design</li>
                  <li>• Mobile app development</li>
                  <li>• System integration</li>
                  <li>• Open source development</li>
                  <li>• Technical architecture</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/40 backdrop-blur-xl border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-white text-lg">CyberCubes</CardTitle>
                <CardDescription className="text-gray-400">Implementation Partner</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>• Ground deployment operations</li>
                  <li>• Community engagement</li>
                  <li>• Training & capacity building</li>
                  <li>• Local partnerships</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/40 backdrop-blur-xl border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-white text-lg">Local Partners</CardTitle>
                <CardDescription className="text-gray-400">Community Network</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>• Village panchayats</li>
                  <li>• Local NGOs</li>
                  <li>• Educational institutions</li>
                  <li>• Religious organizations</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Local Stakeholders */}
      <section id="stakeholders" className="py-16 px-4 sm:px-6 lg:px-8 relative">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/hp2.webp" 
            alt="Himachal Pradesh local community and landscape"
            className="w-full h-full object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-slate-800/80 to-slate-900/95"></div>
        </div>
        
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Calling All Local & Global Stakeholders
            </h2>
            <p className="text-xl text-gray-300">
              Together, we are stronger. Join us in building a resilient Himachal Pradesh.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="bg-slate-800/40 backdrop-blur-xl border-orange-500/30">
              <CardHeader>
                <CardTitle className="text-white text-lg flex items-center">
                  <Users className="w-6 h-6 text-orange-400 mr-3" />
                  Village Panchayats
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 text-sm mb-3">
                  Local governance leaders who understand community needs and can coordinate village-level response.
                </p>
                <ul className="space-y-1 text-gray-400 text-xs">
                  <li>• Early warning dissemination</li>
                  <li>• Community evacuation coordination</li>
                  <li>• Local resource mobilization</li>
                  <li>• Traditional knowledge sharing</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/40 backdrop-blur-xl border-blue-500/30">
              <CardHeader>
                <CardTitle className="text-white text-lg flex items-center">
                  <Heart className="w-6 h-6 text-blue-400 mr-3" />
                  Religious Organizations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 text-sm mb-3">
                  Temples, gurdwaras, and mosques that serve as community centers and trusted communication hubs.
                </p>
                <ul className="space-y-1 text-gray-400 text-xs">
                  <li>• Emergency shelter provision</li>
                  <li>• Community announcements</li>
                  <li>• Spiritual support during crisis</li>
                  <li>• Cultural preservation efforts</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/40 backdrop-blur-xl border-green-500/30">
              <CardHeader>
                <CardTitle className="text-white text-lg flex items-center">
                  <Target className="w-6 h-6 text-green-400 mr-3" />
                  Local Businesses
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 text-sm mb-3">
                  Tourism operators, traders, and entrepreneurs who power the local economy and know the terrain.
                </p>
                <ul className="space-y-1 text-gray-400 text-xs">
                  <li>• Emergency transportation</li>
                  <li>• Supply chain coordination</li>
                  <li>• Tourist safety protocols</li>
                  <li>• Economic recovery planning</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/40 backdrop-blur-xl border-purple-500/30">
              <CardHeader>
                <CardTitle className="text-white text-lg flex items-center">
                  <Globe className="w-6 h-6 text-purple-400 mr-3" />
                  Educational Institutions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 text-sm mb-3">
                  Schools, colleges, and universities that can train future generations in flood resilience.
                </p>
                <ul className="space-y-1 text-gray-400 text-xs">
                  <li>• Student volunteer training</li>
                  <li>• Community education programs</li>
                  <li>• Emergency response drills</li>
                  <li>• Research and development</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/40 backdrop-blur-xl border-yellow-500/30">
              <CardHeader>
                <CardTitle className="text-white text-lg flex items-center">
                  <TrendingUp className="w-6 h-6 text-yellow-400 mr-3" />
                  Impact Investors
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 text-sm mb-3">
                  Forward-thinking investors who understand that climate resilience is both a humanitarian imperative and smart investment.
                </p>
                <ul className="space-y-1 text-gray-400 text-xs">
                  <li>• ESG-focused funding</li>
                  <li>• Scalable solution investment</li>
                  <li>• Global replication financing</li>
                  <li>• Measurable impact tracking</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/40 backdrop-blur-xl border-cyan-500/30">
              <CardHeader>
                <CardTitle className="text-white text-lg flex items-center">
                  <Cog className="w-6 h-6 text-cyan-400 mr-3" />
                  Startups & Innovation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 text-sm mb-3">
                  Local and global tech startups driving climate-tech innovation, disaster management solutions, and sustainable development.
                </p>
                <ul className="space-y-1 text-gray-400 text-xs">
                  <li>• Climate-tech ventures</li>
                  <li>• IoT & sensor startups</li>
                  <li>• AI/ML solution providers</li>
                  <li>• Drone technology companies</li>
                  <li>• Blockchain & fintech innovators</li>
                  <li>• 3D printing & manufacturing</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 text-center">
            <div className="bg-slate-800/40 backdrop-blur-xl rounded-2xl p-8 border border-slate-700/30">
              <h3 className="text-2xl font-semibold text-white mb-6">How You Can Get Involved - The Time Is Now</h3>
              
              <div className="grid md:grid-cols-3 gap-8 text-left mb-8">
                <div className="bg-orange-900/20 rounded-xl p-6 border border-orange-500/30">
                  <div className="text-lg font-semibold text-orange-300 mb-3 flex items-center">
                    <span className="text-2xl mr-3">📞</span> Connect & Register
                  </div>
                  <p className="text-gray-300 text-sm mb-4">
                    Reach out to our community coordinators to register your organization and understand how you can contribute to this life-saving mission.
                  </p>
                  <ul className="text-xs text-orange-200 space-y-1">
                    <li>• Fill out stakeholder registration form</li>
                    <li>• Attend community orientation sessions</li>
                    <li>• Join WhatsApp coordination groups</li>
                    <li>• Get matched with relevant working groups</li>
                  </ul>
                </div>
                
                <div className="bg-blue-900/20 rounded-xl p-6 border border-blue-500/30">
                  <div className="text-lg font-semibold text-blue-300 mb-3 flex items-center">
                    <span className="text-2xl mr-3">🤝</span> Collaborate & Plan
                  </div>
                  <p className="text-gray-300 text-sm mb-4">
                    Participate in planning sessions, share invaluable local knowledge, and help design solutions that truly work for your community.
                  </p>
                  <ul className="text-xs text-blue-200 space-y-1">
                    <li>• Monthly stakeholder planning meetings</li>
                    <li>• Share traditional flood management wisdom</li>
                    <li>• Help identify optimal sensor locations</li>
                    <li>• Design community-specific alert protocols</li>
                  </ul>
                </div>
                
                <div className="bg-green-900/20 rounded-xl p-6 border border-green-500/30">
                  <div className="text-lg font-semibold text-green-300 mb-3 flex items-center">
                    <span className="text-2xl mr-3">🚀</span> Implement & Lead
                  </div>
                  <p className="text-gray-300 text-sm mb-4">
                    Take ownership of specific components, from sensor maintenance to community training, based on your unique strengths and capabilities.
                  </p>
                  <ul className="text-xs text-green-200 space-y-1">
                    <li>• Lead sensor maintenance teams</li>
                    <li>• Coordinate volunteer training programs</li>
                    <li>• Manage local emergency response units</li>
                    <li>• Operate community resilience hubs</li>
                  </ul>
                </div>
              </div>

              <div className="bg-gradient-to-r from-red-900/30 to-orange-900/30 rounded-xl p-6 border border-red-500/30">
                <h4 className="text-xl font-bold text-white mb-4 flex items-center justify-center">
                  <span className="text-2xl mr-3">⏰</span> Why Your Participation Matters Right Now
                </h4>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h5 className="font-semibold text-red-300 mb-2">Immediate Impact Opportunities:</h5>
                    <ul className="text-sm text-gray-300 space-y-1">
                      <li>• Help deploy first 100 sensors by winter</li>
                      <li>• Train community volunteers before monsoon season</li>
                      <li>• Establish emergency supply caches in your area</li>
                      <li>• Create local early warning communication networks</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-semibold text-red-300 mb-2">Long-term Leadership Roles:</h5>
                    <ul className="text-sm text-gray-300 space-y-1">
                      <li>• Become regional coordination center leaders</li>
                      <li>• Lead technology training workshops</li>
                      <li>• Manage community resilience fund allocation</li>
                      <li>• Represent Himachal in global flood networks</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-4 text-center">
                  <p className="text-yellow-300 font-semibold">
                    📧 Email: stakeholders@himachal-resilience.org | 📱 WhatsApp: +91-XXXX-XXXXXX
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who's Coming - Distinguished Guests */}
      <section id="gala" className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-900/20 via-blue-900/10 to-indigo-900/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 mb-6">
              🎭 WHO'S COMING TO THE GALA
            </h2>
            <p className="text-xl text-gray-300 mb-4">
              Divine blessings, distinguished guests, and communities united for relief
            </p>
            <div className="bg-gradient-to-r from-yellow-900/40 to-orange-900/40 backdrop-blur-xl rounded-2xl p-6 border border-yellow-500/30 max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center justify-center">
                🙏 Divine Gathering 🙏
              </h3>
              <p className="text-yellow-200 text-lg mb-2">
                <strong>Devis from 200+ local villages</strong> arrive to meet <strong>Lord Raghunathji</strong>
              </p>
              <p className="text-gray-300">
                This sacred event brings together the divine presence of village deities with Lord Raghunathji, creating a spiritually charged atmosphere where tradition meets compassion. The blessings of these divine entities will grace our relief efforts, making this gala not just a fundraiser, but a sacred mission of service.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Political Leaders */}
            <Card className="bg-slate-800/40 backdrop-blur-xl border-blue-500/30">
              <CardHeader>
                <CardTitle className="text-white text-lg flex items-center">
                  <Users className="w-6 h-6 text-blue-400 mr-3" />
                  Political Leaders
                </CardTitle>
                <CardDescription className="text-blue-300">Government Support</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    <span className="text-gray-300">Sukhvinder Singh Sukhu</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    <span className="text-gray-300">Jai Ram Thakur</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    <span className="text-gray-300">Vikramaditya Singh</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    <span className="text-gray-300">Harsh Vardhan Chauhan</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    <span className="text-gray-300">Mukesh Agnihotri</span>
                  </div>
                  <div className="text-xs text-blue-400 mt-3">+ 8 more leaders</div>
                </div>
              </CardContent>
            </Card>

            {/* Bollywood Celebrities */}
            <Card className="bg-slate-800/40 backdrop-blur-xl border-pink-500/30">
              <CardHeader>
                <CardTitle className="text-white text-lg flex items-center">
                  <Globe className="w-6 h-6 text-pink-400 mr-3" />
                  Bollywood Stars
                </CardTitle>
                <CardDescription className="text-pink-300">Celebrity Support</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
                    <span className="text-gray-300">Kangana Ranaut</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
                    <span className="text-gray-300">Preity Zinta</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
                    <span className="text-gray-300">Yami Gautam</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
                    <span className="text-gray-300">Anupam Kher</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
                    <span className="text-gray-300">Pankaj Tripathi</span>
                  </div>
                  <div className="text-xs text-pink-400 mt-3">+ 8 more stars</div>
                </div>
              </CardContent>
            </Card>

            {/* Digital Influencers */}
            <Card className="bg-slate-800/40 backdrop-blur-xl border-green-500/30">
              <CardHeader>
                <CardTitle className="text-white text-lg flex items-center">
                  <TrendingUp className="w-6 h-6 text-green-400 mr-3" />
                  Digital Influencers
                </CardTitle>
                <CardDescription className="text-green-300">Social Media Reach</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span className="text-gray-300">Ranveer Allahbadia</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span className="text-gray-300">Ankur Warikoo</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span className="text-gray-300">Raj Shamani</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span className="text-gray-300">Tanmay Bhat</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span className="text-gray-300">Bhuvan Bam</span>
                  </div>
                  <div className="text-xs text-green-400 mt-3">+ 8 more creators</div>
                </div>
              </CardContent>
            </Card>

            {/* Media & Industry */}
            <Card className="bg-slate-800/40 backdrop-blur-xl border-purple-500/30">
              <CardHeader>
                <CardTitle className="text-white text-lg flex items-center">
                  <Target className="w-6 h-6 text-purple-400 mr-3" />
                  Media & Industry
                </CardTitle>
                <CardDescription className="text-purple-300">Industry Leaders</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                    <span className="text-gray-300">Tech Entrepreneurs</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                    <span className="text-gray-300">Media Personalities</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                    <span className="text-gray-300">Business Leaders</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                    <span className="text-gray-300">Social Activists</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                    <span className="text-gray-300">Cultural Artists</span>
                  </div>
                  <div className="text-xs text-purple-400 mt-3">+ many more</div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 text-center">
            <div className="bg-gradient-to-r from-indigo-900/40 to-purple-900/40 backdrop-blur-xl rounded-2xl p-8 border border-indigo-500/30">
              <h3 className="text-2xl font-bold text-white mb-4">🎪 Want to Join Them on Stage?</h3>
              <p className="text-gray-300 mb-6">
                Get a Patron or Corporate table and be part of our acknowledgment ceremony during the gala night.
              </p>
              <div className="grid md:grid-cols-4 gap-4 text-center">
                <div 
                  className={`cursor-pointer transition-all duration-300 rounded-lg p-4 border-2 ${
                    selectedGalaOption === 'general' 
                      ? 'bg-blue-500/30 border-blue-500 shadow-lg shadow-blue-500/20' 
                      : 'bg-slate-800/40 border-slate-700/50 hover:border-blue-500/60 hover:bg-blue-500/10'
                  }`}
                  onClick={() => setSelectedGalaOption('general')}
                >
                  <div className="text-lg font-bold text-blue-300">General ₹999</div>
                  <div className="text-sm text-gray-400 mb-2">Standing area + performances</div>
                  <ul className="text-xs text-gray-500 space-y-1">
                    <li>• Cultural performances</li>
                    <li>• Light refreshments</li>
                    <li>• Commons area access</li>
                  </ul>
                  {selectedGalaOption === 'general' && (
                    <div className="mt-3 text-blue-400 font-semibold text-sm">✓ Selected</div>
                  )}
                </div>

                <div 
                  className={`cursor-pointer transition-all duration-300 rounded-lg p-4 border-2 ${
                    selectedGalaOption === 'vip' 
                      ? 'bg-green-500/30 border-green-500 shadow-lg shadow-green-500/20' 
                      : 'bg-slate-800/40 border-slate-700/50 hover:border-green-500/60 hover:bg-green-500/10'
                  }`}
                  onClick={() => setSelectedGalaOption('vip')}
                >
                  <div className="text-lg font-bold text-green-300">VIP ₹2,499</div>
                  <div className="text-sm text-gray-400 mb-2">Priority seating + full dinner</div>
                  <ul className="text-xs text-gray-500 space-y-1">
                    <li>• Priority seating</li>
                    <li>• Full dinner included</li>
                    <li>• Welcome drink</li>
                    <li>• Cultural performances</li>
                  </ul>
                  {selectedGalaOption === 'vip' && (
                    <div className="mt-3 text-green-400 font-semibold text-sm">✓ Selected</div>
                  )}
                </div>

                <div 
                  className={`cursor-pointer transition-all duration-300 rounded-lg p-4 border-2 ${
                    selectedGalaOption === 'patron' 
                      ? 'bg-yellow-500/30 border-yellow-500 shadow-lg shadow-yellow-500/20' 
                      : 'bg-slate-800/40 border-yellow-500/30 hover:border-yellow-500/60 hover:bg-yellow-500/10'
                  }`}
                  onClick={() => setSelectedGalaOption('patron')}
                >
                  <div className="text-lg font-bold text-yellow-300">Patron ₹7,999</div>
                  <div className="text-sm text-gray-400 mb-2">Table for 4 + stage acknowledgment</div>
                  <ul className="text-xs text-gray-500 space-y-1">
                    <li>• Reserved table for 4</li>
                    <li>• Premium dinner menu</li>
                    <li>• Complimentary beverages</li>
                    <li>• Meet & greet with guests</li>
                    <li>• Certificate of appreciation</li>
                  </ul>
                  {selectedGalaOption === 'patron' && (
                    <div className="mt-3 text-yellow-400 font-semibold text-sm">✓ Selected</div>
                  )}
                </div>

                <div 
                  className={`cursor-pointer transition-all duration-300 rounded-lg p-4 border-2 ${
                    selectedGalaOption === 'corporate' 
                      ? 'bg-purple-500/30 border-purple-500 shadow-lg shadow-purple-500/20' 
                      : 'bg-slate-800/40 border-purple-500/30 hover:border-purple-500/60 hover:bg-purple-500/10'
                  }`}
                  onClick={() => setSelectedGalaOption('corporate')}
                >
                  <div className="text-lg font-bold text-purple-300">Corporate ₹25,000</div>
                  <div className="text-sm text-gray-400 mb-2">Table for 10 + brand visibility</div>
                  <ul className="text-xs text-gray-500 space-y-1">
                    <li>• Corporate table for 10</li>
                    <li>• Premium dinner & beverages</li>
                    <li>• Brand visibility opportunities</li>
                    <li>• Stage acknowledgment</li>
                    <li>• CSR certificate</li>
                  </ul>
                  {selectedGalaOption === 'corporate' && (
                    <div className="mt-3 text-purple-400 font-semibold text-sm">✓ Selected</div>
                  )}
                </div>
              </div>

              {/* Gala Selection Summary */}
              {selectedGalaOption && (
                <div className="mt-6 bg-gradient-to-r from-indigo-900/40 to-purple-900/40 rounded-xl p-4 border border-indigo-500/30">
                  <h5 className="text-lg font-bold text-white mb-2">Your Gala Selection:</h5>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">
                      {selectedGalaOption === 'general' && 'General Admission'}
                      {selectedGalaOption === 'vip' && 'VIP Experience'}
                      {selectedGalaOption === 'patron' && 'Patron Table (4 seats)'}
                      {selectedGalaOption === 'corporate' && 'Corporate Table (10 seats)'}
                    </span>
                    <span className="text-indigo-300 font-bold">
                      ₹{selectedGalaOption === 'general' && '999'}
                      {selectedGalaOption === 'vip' && '2,499'}
                      {selectedGalaOption === 'patron' && '7,999'}
                      {selectedGalaOption === 'corporate' && '25,000'}
                    </span>
                  </div>
                  <Button className="w-full mt-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold">
                    Book Your Gala Experience
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Gala Night Crowdfunding Campaign */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 mb-6">
              🎯 GALA NIGHT CROWDFUNDING
            </h2>
            <p className="text-xl text-gray-300">
              Kullu Dussehra • October 4–7 • Immediate Relief First
            </p>
          </div>

          <div className="bg-gradient-to-br from-orange-900/40 via-red-900/30 to-pink-900/40 backdrop-blur-xl rounded-3xl p-8 border border-orange-500/30 mb-8">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-white mb-4">₹20 Lakh Emergency Campaign</h3>
              <p className="text-orange-200 text-lg">
                Immediate groceries & essentials for families affected by floods & landslides
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-orange-300 mb-2">₹20 Lakhs</div>
                <div className="text-orange-200 text-lg">Crowdfunding Goal</div>
                <div className="text-sm text-gray-400 mt-2">For immediate relief operations</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-red-300 mb-2">800-1000</div>
                <div className="text-red-200 text-lg">Families to Support</div>
                <div className="text-sm text-gray-400 mt-2">Across affected regions</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-pink-300 mb-2">₹2,000-₹2,500</div>
                <div className="text-pink-200 text-lg">Per Family Kit</div>
                <div className="text-sm text-gray-400 mt-2">2-3 weeks supply</div>
              </div>
            </div>

            <div className="bg-slate-800/30 rounded-2xl p-6 mb-6">
              <h4 className="text-xl font-bold text-white mb-4">📦 Interactive Donation Kits:</h4>
              
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div 
                  className={`cursor-pointer transition-all duration-300 rounded-xl p-4 border-2 ${
                    standardKits > 0 
                      ? 'border-orange-500 bg-orange-500/20' 
                      : 'border-orange-500/30 bg-orange-500/10 hover:border-orange-500/60 hover:bg-orange-500/15'
                  }`}
                  onClick={() => setStandardKits(standardKits + 1)}
                >
                  <div className="flex justify-between items-center mb-3">
                    <h5 className="font-semibold text-orange-300">Standard Kit (₹2,000)</h5>
                    {standardKits > 0 && (
                      <div className="flex items-center space-x-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="w-8 h-8 p-0 text-orange-300 border-orange-500/50 hover:bg-orange-500/20"
                          onClick={(e) => {
                            e.stopPropagation();
                            setStandardKits(Math.max(0, standardKits - 1));
                          }}
                        >
                          -
                        </Button>
                        <span className="text-orange-300 font-bold min-w-[20px] text-center">{standardKits}</span>
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="w-8 h-8 p-0 text-orange-300 border-orange-500/50 hover:bg-orange-500/20"
                          onClick={(e) => {
                            e.stopPropagation();
                            setStandardKits(standardKits + 1);
                          }}
                        >
                          +
                        </Button>
                      </div>
                    )}
                  </div>
                  <ul className="space-y-1 text-gray-300 text-sm">
                    <li>• Rice (10kg) - ₹600</li>
                    <li>• Dal (3kg) - ₹450</li>
                    <li>• Cooking Oil (2L) - ₹300</li>
                    <li>• Salt, Spices, Milk Powder - ₹350</li>
                    <li>• Hygiene Essentials - ₹300</li>
                  </ul>
                  {standardKits === 0 && (
                    <div className="mt-3 text-orange-400 text-sm font-medium">Click to add kits</div>
                  )}
                </div>

                <div 
                  className={`cursor-pointer transition-all duration-300 rounded-xl p-4 border-2 ${
                    biggerKits > 0 
                      ? 'border-red-500 bg-red-500/20' 
                      : 'border-red-500/30 bg-red-500/10 hover:border-red-500/60 hover:bg-red-500/15'
                  }`}
                  onClick={() => setBiggerKits(biggerKits + 1)}
                >
                  <div className="flex justify-between items-center mb-3">
                    <h5 className="font-semibold text-red-300">Bigger Family Kit (₹2,500)</h5>
                    {biggerKits > 0 && (
                      <div className="flex items-center space-x-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="w-8 h-8 p-0 text-red-300 border-red-500/50 hover:bg-red-500/20"
                          onClick={(e) => {
                            e.stopPropagation();
                            setBiggerKits(Math.max(0, biggerKits - 1));
                          }}
                        >
                          -
                        </Button>
                        <span className="text-red-300 font-bold min-w-[20px] text-center">{biggerKits}</span>
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="w-8 h-8 p-0 text-red-300 border-red-500/50 hover:bg-red-500/20"
                          onClick={(e) => {
                            e.stopPropagation();
                            setBiggerKits(biggerKits + 1);
                          }}
                        >
                          +
                        </Button>
                      </div>
                    )}
                  </div>
                  <ul className="space-y-1 text-gray-300 text-sm">
                    <li>• Rice (15kg) - ₹900</li>
                    <li>• Dal (4kg) - ₹600</li>
                    <li>• Cooking Oil (3L) - ₹450</li>
                    <li>• Salt, Spices, Milk Powder - ₹350</li>
                    <li>• Hygiene + Baby Essentials - ₹200</li>
                  </ul>
                  {biggerKits === 0 && (
                    <div className="mt-3 text-red-400 text-sm font-medium">Click to add kits</div>
                  )}
                </div>
              </div>

              {/* Donation Summary */}
              {(standardKits > 0 || biggerKits > 0) && (
                <div className="bg-gradient-to-r from-green-900/40 to-emerald-900/40 rounded-xl p-4 border border-green-500/30">
                  <h5 className="text-lg font-bold text-white mb-2">Your Donation Summary:</h5>
                  <div className="space-y-1 text-sm">
                    {standardKits > 0 && (
                      <div className="flex justify-between text-gray-300">
                        <span>{standardKits} × Standard Kit(s)</span>
                        <span>₹{(standardKits * 2000).toLocaleString()}</span>
                      </div>
                    )}
                    {biggerKits > 0 && (
                      <div className="flex justify-between text-gray-300">
                        <span>{biggerKits} × Bigger Family Kit(s)</span>
                        <span>₹{(biggerKits * 2500).toLocaleString()}</span>
                      </div>
                    )}
                    <div className="border-t border-green-500/30 pt-2 mt-2">
                      <div className="flex justify-between text-green-300 font-bold text-lg">
                        <span>Total Donation:</span>
                        <span>₹{((standardKits * 2000) + (biggerKits * 2500)).toLocaleString()}</span>
                      </div>
                      <div className="text-green-400 text-xs mt-1">
                        Supporting {standardKits + biggerKits} families for 2-3 weeks
                      </div>
                    </div>
                  </div>
                  <Button className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white font-bold">
                    Proceed to Donate ₹{((standardKits * 2000) + (biggerKits * 2500)).toLocaleString()}
                  </Button>
                </div>
              )}
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-green-900/30 rounded-xl p-4 border border-green-500/30">
                <h5 className="font-semibold text-green-300 mb-2">🏪 Local Partnership</h5>
                <p className="text-gray-300 text-sm">
                  Local kirana partners + panchayats ensure faster, cheaper, dignified help through local procurement.
                </p>
              </div>
              <div className="bg-blue-900/30 rounded-xl p-4 border border-blue-500/30">
                <h5 className="font-semibold text-blue-300 mb-2">🔄 Nightly Updates</h5>
                <p className="text-gray-300 text-sm">
                  Transparency posts every 24 hours. Collections → kits → locations published nightly during Oct 4-7.
                </p>
              </div>
              <div className="bg-purple-900/30 rounded-xl p-4 border border-purple-500/30">
                <h5 className="font-semibold text-purple-300 mb-2">📜 Tax Benefits</h5>
                <p className="text-gray-300 text-sm">
                  80G tax exemption certificate provided for all donations above ₹500. 100% direct impact guaranteed.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white font-bold py-4 px-8 rounded-2xl text-xl shadow-2xl border border-emerald-400/30">
              🎭 This Crowdfunding Campaign Bridges Immediate Relief & Long-term Resilience 🎭
            </div>
            <p className="text-gray-300 mt-4">
              The Gala Night will launch both our ₹20L emergency relief AND our comprehensive ₹22+ Crore flood resilience system
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900/80 backdrop-blur-xl border-t border-slate-700/30 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold text-white mb-4">Himachal Hydro-Resilience</h3>
              <p className="text-gray-400 mb-4">
                Building flood resilience through open data and community collaboration.
              </p>
              <div className="text-sm text-gray-500">
                Built with ❤️ by <span className="text-teal-400 font-semibold">sted.space, STED Studio & CyberCubes</span>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Quick Links</h4>
              <div className="space-y-2 text-gray-400">
                <div>• Project Timeline</div>
                <div>• Impact Dashboard</div>
                <div>• Volunteer Portal</div>
                <div>• Transparency Reports</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Contact</h4>
              <div className="space-y-2 text-gray-400">
                <div>Email: help@himachal-resilience.org</div>
                <div>Phone: +91-XXXX-XXXXXX</div>
                <div>Address: Shimla, Himachal Pradesh</div>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-700/30 mt-8 pt-8 text-center text-gray-500">
            <p>&copy; 2024 Himachal Hydro-Resilience. Built with ❤️ for the people of Himachal Pradesh.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}