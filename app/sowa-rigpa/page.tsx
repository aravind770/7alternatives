'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowLeft } from 'lucide-react'

export default function SowaRigpaPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 text-red-700 hover:text-red-800 transition">
            <ArrowLeft className="w-5 h-5" />
            <span className="font-semibold">Back to Home</span>
          </Link>
          <div className="text-2xl font-bold text-red-700">Sowa-Rigpa</div>
        </div>
      </nav>

      <section className="bg-gradient-to-r from-red-600 to-rose-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-4">Sowa-Rigpa: Tibetan Medical Science</h1>
          <p className="text-xl opacity-90 max-w-3xl">
            Ancient Tibetan medical system emphasizing prevention and balance of body energies through herbal remedies, dietary practices, and lifestyle modifications for longevity and wellness.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">Overview</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-lg text-slate-700 leading-relaxed mb-4">
                Sowa-Rigpa, meaning "science of healing"quot;science of healing"science of healing"quot; in Tibetan, is one of the world's oldest medical systems, with roots in ancient Indian, Persian, and Chinese medicine. It has been refined over more than 2,500 years in the Himalayan region.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                The system emphasizes prevention through lifestyle practices, dietary adjustments, and herbal treatments. It is particularly known for its sophisticated herbal formulations and its focus on longevity and healthy aging.
              </p>
            </div>
            <Card className="p-8 bg-red-50 border-red-200">
              <h3 className="font-bold text-xl mb-4 text-red-900">Core Principles</h3>
              <ul className="space-y-3 text-slate-700">
                <li className="flex gap-3">
                  <span className="text-red-600 font-bold">•</span>
                  <span><strong>Three Nyepa:</strong> Lung, Tripa, Beken (body energies)</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-red-600 font-bold">•</span>
                  <span><strong>Prevention Focus:</strong> Maintaining health through lifestyle</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-red-600 font-bold">•</span>
                  <span><strong>Longevity Emphasis:</strong> Healthy aging and vitality</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-red-600 font-bold">•</span>
                  <span><strong>Herbal Expertise:</strong> Sophisticated formulations</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-8">Research on Chronic Diseases</h2>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card className="p-6 border-l-4 border-l-red-600">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Cold Diseases & Metabolic Issues</h3>
              <p className="text-slate-700 mb-4">
                Sowa-Rigpa's approach to cold-type diseases:
              </p>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li>• Warming herbal formulations for cold conditions</li>
                <li>• Metabolic enhancement through specific remedies</li>
                <li>• Digestive fire (Dripa) strengthening</li>
                <li>• Treatment of cold-related chronic diseases</li>
              </ul>
            </Card>

            <Card className="p-6 border-l-4 border-l-red-600">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Metabolic & Endocrine Health</h3>
              <p className="text-slate-700 mb-4">
                Sowa-Rigpa metabolic system support:
              </p>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li>• Herbal formulations for metabolic balance</li>
                <li>• Endocrine system regulation</li>
                <li>• Diabetes and metabolic syndrome management</li>
                <li>• Weight management and metabolic optimization</li>
              </ul>
            </Card>

            <Card className="p-6 border-l-4 border-l-red-600">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Longevity & Anti-Aging</h3>
              <p className="text-slate-700 mb-4">
                Sowa-Rigpa's renowned longevity practices:
              </p>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li>• Rejuvenation therapies (Rasayana equivalent)</li>
                <li>• Anti-aging herbal formulations</li>
                <li>• Cellular regeneration support</li>
                <li>• Healthy aging and vitality enhancement</li>
              </ul>
            </Card>

            <Card className="p-6 border-l-4 border-l-red-600">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Preventive Care & Wellness</h3>
              <p className="text-slate-700 mb-4">
                Sowa-Rigpa's prevention-focused approach:
              </p>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li>• Seasonal regimens for disease prevention</li>
                <li>• Dietary protocols for optimal health</li>
                <li>• Lifestyle practices for longevity</li>
                <li>• Early disease detection and prevention</li>
              </ul>
            </Card>
          </div>

          <Card className="p-8 bg-red-50 border-red-200">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Sowa-Rigpa's Unique Contributions</h3>
            <div className="space-y-4 text-slate-700">
              <p>
                <strong>Longevity Science:</strong> Sowa-Rigpa has developed sophisticated protocols for healthy aging and longevity, with herbal formulations specifically designed to extend lifespan and maintain vitality.
              </p>
              <p>
                <strong>Prevention Excellence:</strong> The system's emphasis on prevention through seasonal adjustments, dietary protocols, and lifestyle practices makes it ideal for maintaining health and preventing chronic diseases.
              </p>
              <p>
                <strong>Herbal Sophistication:</strong> Tibetan herbal formulations are renowned for their potency and effectiveness, often combining rare Himalayan herbs with precise processing methods.
              </p>
              <p>
                <strong>Integration with Modern Research:</strong> Sowa-Rigpa is increasingly being studied in modern research institutions, validating its efficacy for metabolic health, longevity, and chronic disease prevention.
              </p>
            </div>
          </Card>
        </div>

        <div className="mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-8">Treatment Modalities</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Herbal Formulations',
                description: 'Sophisticated Tibetan herbal combinations',
                items: ['Decoctions', 'Pills', 'Powders', 'Medicated Oils', 'Precious Formulas']
              },
              {
                title: 'Dietary Therapy',
                description: 'Seasonal and constitutional dietary protocols',
                items: ['Seasonal Diet', 'Constitutional Diet', 'Therapeutic Foods', 'Herbal Teas', 'Nutritional Balance']
              },
              {
                title: 'Lifestyle Practices',
                description: 'Daily and seasonal routines for health',
                items: ['Seasonal Regimens', 'Sleep Practices', 'Exercise', 'Meditation', 'Environmental Harmony']
              }
            ].map((modality, idx) => (
              <Card key={idx} className="p-6 border-0 bg-slate-50">
                <h3 className="text-xl font-bold text-slate-900 mb-3">{modality.title}</h3>
                <p className="text-slate-600 mb-4 text-sm">{modality.description}</p>
                <div className="flex flex-wrap gap-2">
                  {modality.items.map((item, i) => (
                    <span key={i} className="text-xs bg-red-100 text-red-800 px-3 py-1 rounded-full">
                      {item}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-600 to-rose-700 text-white p-8 rounded-lg text-center">
          <h3 className="text-2xl font-bold mb-4">Discover Sowa-Rigpa</h3>
          <p className="mb-6 opacity-90">
            Experience the ancient Tibetan science of healing for longevity, vitality, and prevention of chronic diseases.
          </p>
          <Button asChild className="bg-white text-red-700 hover:bg-slate-100">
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
