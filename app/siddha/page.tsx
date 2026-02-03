'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowLeft } from 'lucide-react'

export default function SiddhaPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 text-purple-700 hover:text-purple-800 transition">
            <ArrowLeft className="w-5 h-5" />
            <span className="font-semibold">Back to Home</span>
          </Link>
          <div className="text-2xl font-bold text-purple-700">Siddha Medicine</div>
        </div>
      </nav>

      <section className="bg-gradient-to-r from-purple-600 to-pink-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-4">Siddha Medicine: Tamil Healing Tradition</h1>
          <p className="text-xl opacity-90 max-w-3xl">
            Ancient Tamil medical system focusing on mineral and herbal preparations to balance body elements and treat chronic conditions through precise formulations and therapeutic practices.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">Overview</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-lg text-slate-700 leading-relaxed mb-4">
                Siddha medicine is one of the oldest medical systems in the world, originating in South India (Tamil Nadu). It is based on the principle of balancing three doshas (Vatham, Pittham, Kapham) and five elements (Earth, Water, Fire, Air, Space).
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                The system is renowned for its sophisticated use of mineral preparations (Rasendra Shastra), herbal formulations, and precise therapeutic protocols for treating chronic and complex diseases.
              </p>
            </div>
            <Card className="p-8 bg-purple-50 border-purple-200">
              <h3 className="font-bold text-xl mb-4 text-purple-900">Core Principles</h3>
              <ul className="space-y-3 text-slate-700">
                <li className="flex gap-3">
                  <span className="text-purple-600 font-bold">•</span>
                  <span><strong>Tridosha Balance:</strong> Vatham, Pittham, Kapham equilibrium</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-600 font-bold">•</span>
                  <span><strong>Five Elements:</strong> Earth, Water, Fire, Air, Space</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-600 font-bold">•</span>
                  <span><strong>Mineral Preparations:</strong> Rasendra Shastra expertise</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-600 font-bold">•</span>
                  <span><strong>Precision Formulations:</strong> Exact therapeutic protocols</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-8">Research on Chronic Diseases</h2>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card className="p-6 border-l-4 border-l-purple-600">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Neurological Disorders</h3>
              <p className="text-slate-700 mb-4">
                Siddha approaches to neurological health:
              </p>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li>• Specialized herbal formulations for nerve health</li>
                <li>• Mineral preparations supporting neurological function</li>
                <li>• Treatment protocols for degenerative conditions</li>
                <li>• Cognitive enhancement through specific remedies</li>
              </ul>
            </Card>

            <Card className="p-6 border-l-4 border-l-purple-600">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Cancer Support & Immune Health</h3>
              <p className="text-slate-700 mb-4">
                Siddha complementary cancer care:
              </p>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li>• Immune-modulating herbal combinations</li>
                <li>• Supportive care during conventional treatment</li>
                <li>• Detoxification and rejuvenation protocols</li>
                <li>• Quality of life improvement formulations</li>
              </ul>
            </Card>

            <Card className="p-6 border-l-4 border-l-purple-600">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Skin Diseases & Dermatological Conditions</h3>
              <p className="text-slate-700 mb-4">
                Siddha dermatological treatments:
              </p>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li>• Herbal pastes and oils for skin conditions</li>
                <li>• Internal purification for skin health</li>
                <li>• Mineral preparations for chronic skin issues</li>
                <li>• Treatment of psoriasis, eczema, and other conditions</li>
              </ul>
            </Card>

            <Card className="p-6 border-l-4 border-l-purple-600">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Autoimmune & Immune Disorders</h3>
              <p className="text-slate-700 mb-4">
                Immune system regulation through Siddha:
              </p>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li>• Immune-balancing herbal formulations</li>
                <li>• Dosha correction for immune health</li>
                <li>• Anti-inflammatory mineral preparations</li>
                <li>• Long-term immune system strengthening</li>
              </ul>
            </Card>
          </div>

          <Card className="p-8 bg-purple-50 border-purple-200">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Siddha's Unique Contributions</h3>
            <div className="space-y-4 text-slate-700">
              <p>
                <strong>Mineral Preparations (Rasendra Shastra):</strong> Siddha medicine's sophisticated use of purified minerals and metals creates highly potent therapeutic agents for treating chronic and complex diseases.
              </p>
              <p>
                <strong>Precision Formulations:</strong> Siddha practitioners develop exact formulations with specific ratios of ingredients, processing methods, and administration protocols for maximum therapeutic benefit.
              </p>
              <p>
                <strong>Chronic Disease Expertise:</strong> The system has developed specialized protocols for managing long-standing, complex diseases that may not respond well to conventional treatments.
              </p>
              <p>
                <strong>Integration with Modern Research:</strong> Siddha formulations are increasingly being studied in modern laboratories, validating their efficacy and safety for chronic disease management.
              </p>
            </div>
          </Card>
        </div>

        <div className="mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-8">Treatment Modalities</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Herbal Preparations',
                description: 'Potent herbal formulations for disease treatment',
                items: ['Decoctions', 'Powders', 'Oils', 'Pastes', 'Medicated Ghee']
              },
              {
                title: 'Mineral Preparations',
                description: 'Purified minerals and metals for therapeutic use',
                items: ['Calcined Minerals', 'Metal Oxides', 'Ash Preparations', 'Bhasmas', 'Rasas']
              },
              {
                title: 'Therapeutic Procedures',
                description: 'Specialized treatments for disease management',
                items: ['Purgation', 'Enema', 'Oil Massage', 'Sweating', 'Bloodletting']
              }
            ].map((modality, idx) => (
              <Card key={idx} className="p-6 border-0 bg-slate-50">
                <h3 className="text-xl font-bold text-slate-900 mb-3">{modality.title}</h3>
                <p className="text-slate-600 mb-4 text-sm">{modality.description}</p>
                <div className="flex flex-wrap gap-2">
                  {modality.items.map((item, i) => (
                    <span key={i} className="text-xs bg-purple-100 text-purple-800 px-3 py-1 rounded-full">
                      {item}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-600 to-pink-700 text-white p-8 rounded-lg text-center">
          <h3 className="text-2xl font-bold mb-4">Discover Siddha Medicine</h3>
          <p className="mb-6 opacity-90">
            Experience the ancient Tamil healing tradition with its sophisticated mineral and herbal preparations for chronic disease management.
          </p>
          <Button asChild className="bg-white text-purple-700 hover:bg-slate-100">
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
