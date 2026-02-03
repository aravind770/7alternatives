'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowLeft } from 'lucide-react'

export default function UnaniPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 text-amber-700 hover:text-amber-800 transition">
            <ArrowLeft className="w-5 h-5" />
            <span className="font-semibold">Back to Home</span>
          </Link>
          <div className="text-2xl font-bold text-amber-700">Unani Medicine</div>
        </div>
      </nav>

      <section className="bg-gradient-to-r from-amber-600 to-orange-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-4">Unani Medicine: Greek-Arabic Healing</h1>
          <p className="text-xl opacity-90 max-w-3xl">
            Ancient Greek-Arabic system based on four humors (Blood, Phlegm, Yellow Bile, Black Bile), using herbal remedies and dietary adjustments for holistic wellness and disease prevention.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">Overview</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-lg text-slate-700 leading-relaxed mb-4">
                Unani medicine, also known as Greco-Arabic medicine, originated in ancient Greece and was further developed in the Islamic world. It is based on the theory of four humors and emphasizes the balance of these humors for maintaining health and treating diseases.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                The system uses natural substances including herbs, minerals, and animal products, combined with dietary modifications and lifestyle adjustments tailored to individual temperament and disease conditions.
              </p>
            </div>
            <Card className="p-8 bg-amber-50 border-amber-200">
              <h3 className="font-bold text-xl mb-4 text-amber-900">Fundamental Principles</h3>
              <ul className="space-y-3 text-slate-700">
                <li className="flex gap-3">
                  <span className="text-amber-600 font-bold">•</span>
                  <span><strong>Four Humors:</strong> Blood, Phlegm, Yellow Bile, Black Bile</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-amber-600 font-bold">•</span>
                  <span><strong>Temperament:</strong> Hot, Cold, Wet, Dry qualities</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-amber-600 font-bold">•</span>
                  <span><strong>Natural Healing:</strong> Using nature's resources</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-amber-600 font-bold">•</span>
                  <span><strong>Personalized Treatment:</strong> Based on individual constitution</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-8">Research on Chronic Diseases</h2>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card className="p-6 border-l-4 border-l-amber-600">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Liver & Metabolic Disorders</h3>
              <p className="text-slate-700 mb-4">
                Unani approach to liver health and metabolism:
              </p>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li>• Herbal formulations supporting hepatic function</li>
                <li>• Dietary protocols balancing humoral temperament</li>
                <li>• Detoxification through natural remedies</li>
                <li>• Metabolic regulation through temperament correction</li>
              </ul>
            </Card>

            <Card className="p-6 border-l-4 border-l-amber-600">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Kidney Disease & Urinary Health</h3>
              <p className="text-slate-700 mb-4">
                Unani management of renal conditions:
              </p>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li>• Herbal diuretics and kidney tonics</li>
                <li>• Dietary modifications for kidney support</li>
                <li>• Humoral balancing for urinary health</li>
                <li>• Prevention of kidney stone formation</li>
              </ul>
            </Card>

            <Card className="p-6 border-l-4 border-l-amber-600">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Chronic Inflammation</h3>
              <p className="text-slate-700 mb-4">
                Anti-inflammatory Unani approaches:
              </p>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li>• Cooling herbs for inflammatory conditions</li>
                <li>• Temperament correction reducing inflammation</li>
                <li>• Dietary anti-inflammatory protocols</li>
                <li>• Herbal combinations with proven efficacy</li>
              </ul>
            </Card>

            <Card className="p-6 border-l-4 border-l-amber-600">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Digestive & Gastrointestinal Health</h3>
              <p className="text-slate-700 mb-4">
                Unani digestive system support:
              </p>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li>• Herbal digestive aids and carminatives</li>
                <li>• Dietary adjustments for digestive balance</li>
                <li>• Humoral correction for GI disorders</li>
                <li>• Prevention of chronic digestive issues</li>
              </ul>
            </Card>
          </div>

          <Card className="p-8 bg-amber-50 border-amber-200">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Recent Research & Integration</h3>
            <div className="space-y-4 text-slate-700">
              <p>
                <strong>Scientific Validation:</strong> Modern research is increasingly validating traditional Unani formulations, with WHO collaborations standardizing Unani medicine terminologies and benchmarks for global integration.
              </p>
              <p>
                <strong>Chronic Disease Management:</strong> Unani medicine is being integrated into primary healthcare systems in India and globally, with evidence-based protocols for managing chronic metabolic, hepatic, and renal conditions.
              </p>
              <p>
                <strong>Herbal Efficacy:</strong> Clinical studies demonstrate the effectiveness of Unani herbal combinations in managing inflammation, supporting organ function, and improving quality of life in chronic disease patients.
              </p>
            </div>
          </Card>
        </div>

        <div className="mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-8">Treatment Modalities</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Herbal Remedies',
                description: 'Natural substances balancing humors and treating diseases',
                items: ['Herbal Decoctions', 'Oils', 'Powders', 'Syrups', 'Pastes']
              },
              {
                title: 'Dietary Therapy',
                description: 'Foods and dietary protocols for humoral balance',
                items: ['Temperament-Based Diet', 'Seasonal Adjustments', 'Spice Therapy', 'Herbal Teas', 'Nutritional Balance']
              },
              {
                title: 'Lifestyle Practices',
                description: 'Daily routines supporting health and prevention',
                items: ['Sleep Regulation', 'Exercise', 'Stress Management', 'Environmental Adjustment', 'Seasonal Regimens']
              }
            ].map((modality, idx) => (
              <Card key={idx} className="p-6 border-0 bg-slate-50">
                <h3 className="text-xl font-bold text-slate-900 mb-3">{modality.title}</h3>
                <p className="text-slate-600 mb-4 text-sm">{modality.description}</p>
                <div className="flex flex-wrap gap-2">
                  {modality.items.map((item, i) => (
                    <span key={i} className="text-xs bg-amber-100 text-amber-800 px-3 py-1 rounded-full">
                      {item}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-600 to-orange-700 text-white p-8 rounded-lg text-center">
          <h3 className="text-2xl font-bold mb-4">Explore Unani Medicine</h3>
          <p className="mb-6 opacity-90">
            Discover the ancient wisdom of Greek-Arabic medicine for modern chronic disease management.
          </p>
          <Button asChild className="bg-white text-amber-700 hover:bg-slate-100">
            <Link href="/">Back to All Systems</Link>
          </Button>
        </div>
      </section>

      <footer className="bg-slate-900 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-400">
          <p>&copy; 2026 7 Alternatives. Promoting holistic health through traditional medicine systems.</p>
        </div>
      </footer>
    </div>
  )
}
