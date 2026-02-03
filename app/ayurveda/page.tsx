'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowLeft } from 'lucide-react'

export default function AyurvediaPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 text-green-700 hover:text-green-800 transition">
            <ArrowLeft className="w-5 h-5" />
            <span className="font-semibold">Back to Home</span>
          </Link>
          <div className="text-2xl font-bold text-green-700">Ayurveda</div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-emerald-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-4">Ayurveda: The Science of Life</h1>
          <p className="text-xl opacity-90 max-w-3xl">
            Ancient Indian system of medicine emphasizing balance of three doshas (Vata, Pitta, Kapha) through personalized diet, herbal remedies, and lifestyle modifications.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Overview */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">Overview</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-lg text-slate-700 leading-relaxed mb-4">
                Ayurveda, meaning "science of life" in Sanskrit, is one of the world's oldest holistic healing systems, originating in India over 5,000 years ago. It is based on the principle that health results from a harmonious balance of three fundamental energies or doshas: Vata (movement), Pitta (transformation), and Kapha (structure).
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                The system emphasizes prevention through lifestyle modifications, dietary adjustments, herbal treatments, and therapeutic procedures tailored to individual constitution and imbalances.
              </p>
            </div>
            <Card className="p-8 bg-green-50 border-green-200">
              <h3 className="font-bold text-xl mb-4 text-green-900">Key Principles</h3>
              <ul className="space-y-3 text-slate-700">
                <li className="flex gap-3">
                  <span className="text-green-600 font-bold">•</span>
                  <span><strong>Tridosha Theory:</strong> Balance of Vata, Pitta, Kapha</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-green-600 font-bold">•</span>
                  <span><strong>Prakriti:</strong> Individual constitution assessment</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-green-600 font-bold">•</span>
                  <span><strong>Prevention First:</strong> Lifestyle and diet optimization</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-green-600 font-bold">•</span>
                  <span><strong>Personalization:</strong> Treatments tailored to individual needs</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>

        {/* Chronic Diseases Research */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-8">Research on Chronic Diseases</h2>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card className="p-6 border-l-4 border-l-green-600">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Arthritis & Joint Disorders</h3>
              <p className="text-slate-700 mb-4">
                Ayurveda addresses arthritis through balancing Vata dosha, which governs movement and joint health. Treatment includes:
              </p>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li>• Herbal formulations with anti-inflammatory properties (Ashwagandha, Turmeric)</li>
                <li>• Abhyanga (therapeutic oil massage) for joint lubrication</li>
                <li>• Dietary modifications reducing inflammatory foods</li>
                <li>• Specific yoga asanas for joint mobility</li>
              </ul>
            </Card>

            <Card className="p-6 border-l-4 border-l-green-600">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Digestive & Metabolic Disorders</h3>
              <p className="text-slate-700 mb-4">
                Ayurveda emphasizes digestive health (Agni) as foundation for overall wellness:
              </p>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li>• Herbal digestive aids (Triphala, Ginger preparations)</li>
                <li>• Panchakarma detoxification therapies</li>
                <li>• Personalized dietary protocols</li>
                <li>• Lifestyle routines (Dinacharya) for metabolic balance</li>
              </ul>
            </Card>

            <Card className="p-6 border-l-4 border-l-green-600">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Skin Diseases</h3>
              <p className="text-slate-700 mb-4">
                Skin conditions are treated by addressing underlying dosha imbalances:
              </p>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li>• Herbal pastes and oils (Neem, Turmeric, Sandalwood)</li>
                <li>• Internal purification through Panchakarma</li>
                <li>• Dietary modifications eliminating aggravating foods</li>
                <li>• Stress management through meditation and yoga</li>
              </ul>
            </Card>

            <Card className="p-6 border-l-4 border-l-green-600">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Chronic Pain & Inflammation</h3>
              <p className="text-slate-700 mb-4">
                Comprehensive pain management approach:
              </p>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li>• Anti-inflammatory herbal combinations</li>
                <li>• Therapeutic massage and oil treatments</li>
                <li>• Heat therapies (Swedana) for pain relief</li>
                <li>• Yoga and breathing exercises for pain management</li>
              </ul>
            </Card>
          </div>

          {/* Research Evidence */}
          <Card className="p-8 bg-blue-50 border-blue-200">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Recent Research Evidence</h3>
            <div className="space-y-4 text-slate-700">
              <p>
                <strong>Arthritis Management:</strong> Multiple studies demonstrate Ayurvedic herbal formulations containing Ashwagandha, Boswellia, and Turmeric show significant anti-inflammatory effects comparable to conventional NSAIDs, with fewer side effects.
              </p>
              <p>
                <strong>Metabolic Health:</strong> Research on Ayurvedic dietary protocols shows improved insulin sensitivity and metabolic markers in patients with metabolic syndrome and type 2 diabetes.
              </p>
              <p>
                <strong>Skin Health:</strong> Clinical trials on Ayurvedic herbal preparations demonstrate efficacy in treating psoriasis, eczema, and other chronic dermatological conditions through immune modulation.
              </p>
              <p>
                <strong>Chronic Pain:</strong> Studies on Ayurvedic massage therapy (Abhyanga) combined with herbal treatments show significant pain reduction and improved quality of life in chronic pain patients.
              </p>
            </div>
          </Card>
        </div>

        {/* Treatment Modalities */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-8">Treatment Modalities</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Herbal Remedies',
                description: 'Customized herbal formulations based on individual constitution and disease condition',
                items: ['Ashwagandha', 'Turmeric', 'Triphala', 'Brahmi', 'Neem']
              },
              {
                title: 'Panchakarma',
                description: 'Five therapeutic procedures for deep detoxification and rejuvenation',
                items: ['Vamana', 'Virechana', 'Basti', 'Nasya', 'Raktamokshana']
              },
              {
                title: 'Lifestyle Therapies',
                description: 'Daily routines and seasonal adjustments for optimal health',
                items: ['Dinacharya', 'Ritucharya', 'Yoga', 'Meditation', 'Pranayama']
              }
            ].map((modality, idx) => (
              <Card key={idx} className="p-6 border-0 bg-slate-50">
                <h3 className="text-xl font-bold text-slate-900 mb-3">{modality.title}</h3>
                <p className="text-slate-600 mb-4 text-sm">{modality.description}</p>
                <div className="flex flex-wrap gap-2">
                  {modality.items.map((item, i) => (
                    <span key={i} className="text-xs bg-green-100 text-green-800 px-3 py-1 rounded-full">
                      {item}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-700 text-white p-8 rounded-lg text-center">
          <h3 className="text-2xl font-bold mb-4">Learn More About Ayurveda</h3>
          <p className="mb-6 opacity-90">
            Discover how Ayurvedic principles can support your journey to optimal health and wellness.
          </p>
          <Button asChild className="bg-white text-green-700 hover:bg-slate-100">
            <Link href="/">Back to All Systems</Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-400">
          <p>&copy; 2026 7 Alternatives. Promoting holistic health through traditional medicine systems.</p>
        </div>
      </footer>
    </div>
  )
}
