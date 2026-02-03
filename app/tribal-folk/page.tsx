'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowLeft } from 'lucide-react'

export default function TribalFolkPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 text-teal-700 hover:text-teal-800 transition">
            <ArrowLeft className="w-5 h-5" />
            <span className="font-semibold">Back to Home</span>
          </Link>
          <div className="text-2xl font-bold text-teal-700">Tribal & Folk Medicines</div>
        </div>
      </nav>

      <section className="bg-gradient-to-r from-teal-600 to-green-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-4">Tribal & Folk Medicines: Indigenous Healing</h1>
          <p className="text-xl opacity-90 max-w-3xl">
            Indigenous healing traditions using local plants and traditional knowledge passed through generations for community wellness, disease prevention, and treatment of chronic conditions.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">Overview</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-lg text-slate-700 leading-relaxed mb-4">
                Tribal and folk medicines represent the accumulated wisdom of indigenous communities across India and the world. These systems are based on centuries of observation, experimentation, and knowledge transmission within communities, utilizing local plants and natural resources.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                These healing traditions are deeply connected to local ecosystems, biodiversity, and cultural practices. They offer practical, accessible, and often highly effective solutions for health maintenance and disease treatment using readily available natural resources.
              </p>
            </div>
            <Card className="p-8 bg-teal-50 border-teal-200">
              <h3 className="font-bold text-xl mb-4 text-teal-900">Core Characteristics</h3>
              <ul className="space-y-3 text-slate-700">
                <li className="flex gap-3">
                  <span className="text-teal-600 font-bold">•</span>
                  <span><strong>Community-Based:</strong> Knowledge passed through generations</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-teal-600 font-bold">•</span>
                  <span><strong>Biodiversity-Focused:</strong> Using local plants and resources</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-teal-600 font-bold">•</span>
                  <span><strong>Practical & Accessible:</strong> Simple, affordable treatments</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-teal-600 font-bold">•</span>
                  <span><strong>Culturally Integrated:</strong> Part of community life and practices</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-8">Research on Chronic Diseases</h2>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card className="p-6 border-l-4 border-l-teal-600">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Plant-Based Remedies for Chronic Conditions</h3>
              <p className="text-slate-700 mb-4">
                Tribal and folk plant-based treatments:
              </p>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li>• Local medicinal plants with proven efficacy</li>
                <li>• Traditional preparation methods optimizing potency</li>
                <li>• Treatment of arthritis, pain, and inflammation</li>
                <li>• Management of digestive and metabolic disorders</li>
              </ul>
            </Card>

            <Card className="p-6 border-l-4 border-l-teal-600">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Community Health & Prevention</h3>
              <p className="text-slate-700 mb-4">
                Folk medicine's preventive approach:
              </p>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li>• Community-based health maintenance practices</li>
                <li>• Seasonal health protocols and adjustments</li>
                <li>• Prevention of epidemic and endemic diseases</li>
                <li>• Accessible healthcare for remote communities</li>
              </ul>
            </Card>

            <Card className="p-6 border-l-4 border-l-teal-600">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Skin & Dermatological Health</h3>
              <p className="text-slate-700 mb-4">
                Traditional skin disease treatments:
              </p>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li>• Local plant-based skin remedies</li>
                <li>• Treatment of eczema, psoriasis, and infections</li>
                <li>• Wound healing and skin regeneration</li>
                <li>• Prevention of skin disease complications</li>
              </ul>
            </Card>

            <Card className="p-6 border-l-4 border-l-teal-600">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Respiratory & Immune Health</h3>
              <p className="text-slate-700 mb-4">
                Folk remedies for respiratory conditions:
              </p>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li>• Traditional cough and respiratory remedies</li>
                <li>• Immune system strengthening practices</li>
                <li>• Treatment of chronic respiratory diseases</li>
                <li>• Prevention of respiratory infections</li>
              </ul>
            </Card>
          </div>

          <Card className="p-8 bg-teal-50 border-teal-200">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Tribal & Folk Medicine's Unique Value</h3>
            <div className="space-y-4 text-slate-700">
              <p>
                <strong>Biodiversity Conservation:</strong> Tribal and folk medicines promote the sustainable use of local biodiversity, supporting conservation efforts and preventing bio-piracy through documentation of traditional knowledge.
              </p>
              <p>
                <strong>Accessibility & Affordability:</strong> These systems provide healthcare solutions using locally available, affordable resources, making them ideal for underserved and remote communities.
              </p>
              <p>
                <strong>Proven Efficacy:</strong> Many tribal and folk remedies have been validated by modern research, confirming their effectiveness for treating chronic diseases and supporting health maintenance.
              </p>
              <p>
                <strong>Cultural Integration:</strong> These healing traditions are deeply integrated into community life, making them culturally appropriate and easily adopted by communities for health maintenance.
              </p>
              <p>
                <strong>Government Support:</strong> India's Ministry of AYUSH supports tribal and folk medicine research and integration into primary healthcare through initiatives like the Traditional Knowledge Digital Library.
              </p>
            </div>
          </Card>
        </div>

        <div className="mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-8">Treatment Modalities</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Plant-Based Remedies',
                description: 'Local medicinal plants and traditional preparations',
                items: ['Herbal Decoctions', 'Poultices', 'Oils', 'Pastes', 'Infusions']
              },
              {
                title: 'Traditional Practices',
                description: 'Community health practices and rituals',
                items: ['Seasonal Practices', 'Ritual Healing', 'Community Care', 'Preventive Rituals', 'Celebration Practices']
              },
              {
                title: 'Knowledge Systems',
                description: 'Traditional knowledge and wisdom',
                items: ['Oral Traditions', 'Experiential Learning', 'Community Sharing', 'Generational Transfer', 'Adaptive Practices']
              }
            ].map((modality, idx) => (
              <Card key={idx} className="p-6 border-0 bg-slate-50">
                <h3 className="text-xl font-bold text-slate-900 mb-3">{modality.title}</h3>
                <p className="text-slate-600 mb-4 text-sm">{modality.description}</p>
                <div className="flex flex-wrap gap-2">
                  {modality.items.map((item, i) => (
                    <span key={i} className="text-xs bg-teal-100 text-teal-800 px-3 py-1 rounded-full">
                      {item}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Key Benefits */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-8">Key Benefits for Community Health</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'Accessibility',
                description: 'Healthcare solutions using locally available resources'
              },
              {
                title: 'Affordability',
                description: 'Low-cost treatments accessible to all community members'
              },
              {
                title: 'Cultural Appropriateness',
                description: 'Healing practices aligned with community values and beliefs'
              },
              {
                title: 'Sustainability',
                description: 'Environmentally sustainable use of local biodiversity'
              },
              {
                title: 'Proven Efficacy',
                description: 'Traditional remedies validated by modern scientific research'
              },
              {
                title: 'Community Empowerment',
                description: 'Knowledge transfer and community health self-sufficiency'
              }
            ].map((benefit, idx) => (
              <Card key={idx} className="p-6 border-l-4 border-l-teal-600 bg-white">
                <h3 className="font-bold text-lg text-slate-900 mb-2">{benefit.title}</h3>
                <p className="text-slate-600">{benefit.description}</p>
              </Card>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-teal-600 to-green-700 text-white p-8 rounded-lg text-center">
          <h3 className="text-2xl font-bold mb-4">Explore Tribal & Folk Medicines</h3>
          <p className="mb-6 opacity-90">
            Discover the wisdom of indigenous healing traditions and their role in community health and chronic disease management.
          </p>
          <Button asChild className="bg-white text-teal-700 hover:bg-slate-100">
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
