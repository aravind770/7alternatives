'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowLeft } from 'lucide-react'

export default function YogaNaturopathyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 text-blue-700 hover:text-blue-800 transition">
            <ArrowLeft className="w-5 h-5" />
            <span className="font-semibold">Back to Home</span>
          </Link>
          <div className="text-2xl font-bold text-blue-700">Yoga & Naturopathy</div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-cyan-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-4">Yoga & Naturopathy: Natural Healing</h1>
          <p className="text-xl opacity-90 max-w-3xl">
            Combines physical postures (Asanas), breathing techniques (Pranayama), meditation, and natural healing methods to restore body-mind balance and enhance vitality.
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
                Yoga and Naturopathy represent complementary systems that harness the body's natural healing capacity. Yoga, originating from ancient India, integrates physical postures, breathing exercises, and meditation to achieve physical, mental, and spiritual wellness.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                Naturopathy emphasizes the body's inherent ability to heal itself through natural methods including dietary modifications, hydrotherapy, herbal treatments, and lifestyle adjustments, avoiding synthetic drugs and invasive procedures.
              </p>
            </div>
            <Card className="p-8 bg-blue-50 border-blue-200">
              <h3 className="font-bold text-xl mb-4 text-blue-900">Core Components</h3>
              <ul className="space-y-3 text-slate-700">
                <li className="flex gap-3">
                  <span className="text-blue-600 font-bold">•</span>
                  <span><strong>Asanas:</strong> Physical postures for flexibility and strength</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-600 font-bold">•</span>
                  <span><strong>Pranayama:</strong> Breathing techniques for energy control</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-600 font-bold">•</span>
                  <span><strong>Meditation:</strong> Mental clarity and emotional balance</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-600 font-bold">•</span>
                  <span><strong>Natural Therapies:</strong> Hydrotherapy, fasting, dietary healing</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>

        {/* Chronic Diseases Research */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-8">Research on Chronic Diseases</h2>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card className="p-6 border-l-4 border-l-blue-600">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Cardiovascular Health</h3>
              <p className="text-slate-700 mb-4">
                Recent 2025 research demonstrates significant cardiovascular benefits:
              </p>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li>• Improved Heart Rate Variability (HRV) through regular yoga practice</li>
                <li>• Reduced stress index and balanced autonomic nervous system</li>
                <li>• Enhanced parasympathetic activity (RMSSD improvements)</li>
                <li>• Beneficial for Coronary Artery Disease (CAD) management</li>
              </ul>
            </Card>

            <Card className="p-6 border-l-4 border-l-blue-600">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Anxiety & Neurological Disorders</h3>
              <p className="text-slate-700 mb-4">
                2024 case reports show remarkable improvements in anxiety disorders:
              </p>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li>• 69.60-point reduction on Liebowitz Social Anxiety Scale (LSAS)</li>
                <li>• 46% reduction on Social Phobia Inventory (SPIN)</li>
                <li>• Improved quality of life across physical, psychological, social domains</li>
                <li>• Sustained benefits at 6-month follow-up</li>
              </ul>
            </Card>

            <Card className="p-6 border-l-4 border-l-blue-600">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Respiratory System</h3>
              <p className="text-slate-700 mb-4">
                Pranayama and yoga asanas support respiratory health:
              </p>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li>• Improved lung capacity and oxygen utilization</li>
                <li>• Beneficial for asthma and COPD management</li>
                <li>• Enhanced breathing efficiency through diaphragmatic techniques</li>
                <li>• Reduced respiratory stress and improved oxygen saturation</li>
              </ul>
            </Card>

            <Card className="p-6 border-l-4 border-l-blue-600">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Chronic Kidney Disease (CKD)</h3>
              <p className="text-slate-700 mb-4">
                2025 case series demonstrates kidney health improvements:
              </p>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li>• Improved autonomic function in CKD patients</li>
                <li>• Reduced stress markers and improved HRV</li>
                <li>• Enhanced kidney function through improved circulation</li>
                <li>• Complementary support to conventional kidney disease management</li>
              </ul>
            </Card>
          </div>

          {/* Research Evidence */}
          <Card className="p-8 bg-blue-50 border-blue-200">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Recent Research Evidence (2024-2025)</h3>
            <div className="space-y-4 text-slate-700">
              <p>
                <strong>Cardiovascular Benefits:</strong> A 2025 case series published in peer-reviewed journals demonstrated that 15-day intensive yoga programs (60-75 minutes daily) combined with naturopathic interventions significantly improved heart rate variability markers in patients with coronary artery disease and chronic kidney disease.
              </p>
              <p>
                <strong>Anxiety Management:</strong> A 2024 case report in the Journal of Ayurveda and Integrative Medicine showed that integrated yoga (Yogasana, Pranayama, Omkara chanting, meditation) combined with naturopathic thought replacement therapy produced sustained improvements in social anxiety disorder with 69.60-point reduction on standardized anxiety scales.
              </p>
              <p>
                <strong>Autonomic Nervous System:</strong> Research demonstrates yoga's ability to shift autonomic balance from sympathetic (stress) to parasympathetic (relaxation) dominance, with measurable improvements in HRV parameters and stress indices.
              </p>
              <p>
                <strong>Quality of Life:</strong> Studies show comprehensive improvements across physical (43.49%), psychological (34%), social (11.53%), and environmental (27.90%) domains of quality of life in patients practicing integrated yoga and naturopathy.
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
                title: 'Yoga Practices',
                description: 'Physical and mental disciplines for holistic wellness',
                items: ['Asanas', 'Pranayama', 'Meditation', 'Chanting', 'Relaxation']
              },
              {
                title: 'Naturopathic Therapies',
                description: 'Natural healing methods supporting body\'s self-healing',
                items: ['Hydrotherapy', 'Fasting', 'Herbal Remedies', 'Dietary Therapy', 'Mud Therapy']
              },
              {
                title: 'Lifestyle Modifications',
                description: 'Daily practices for sustained health and wellness',
                items: ['Sleep Hygiene', 'Stress Management', 'Exercise', 'Nutrition', 'Mindfulness']
              }
            ].map((modality, idx) => (
              <Card key={idx} className="p-6 border-0 bg-slate-50">
                <h3 className="text-xl font-bold text-slate-900 mb-3">{modality.title}</h3>
                <p className="text-slate-600 mb-4 text-sm">{modality.description}</p>
                <div className="flex flex-wrap gap-2">
                  {modality.items.map((item, i) => (
                    <span key={i} className="text-xs bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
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
          <h2 className="text-4xl font-bold text-slate-900 mb-8">Key Benefits for Chronic Disease Management</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'Stress Reduction',
                description: 'Meditation and pranayama reduce cortisol levels and activate parasympathetic nervous system'
              },
              {
                title: 'Improved Circulation',
                description: 'Yoga asanas enhance blood flow and oxygen delivery to organs and tissues'
              },
              {
                title: 'Pain Management',
                description: 'Physical practices reduce chronic pain through improved flexibility and muscle strength'
              },
              {
                title: 'Immune Enhancement',
                description: 'Regular practice strengthens immune function and reduces inflammation'
              },
              {
                title: 'Mental Clarity',
                description: 'Meditation improves cognitive function and emotional resilience'
              },
              {
                title: 'Natural Healing',
                description: 'Naturopathic methods support body\'s inherent healing mechanisms without side effects'
              }
            ].map((benefit, idx) => (
              <Card key={idx} className="p-6 border-l-4 border-l-blue-600 bg-white">
                <h3 className="font-bold text-lg text-slate-900 mb-2">{benefit.title}</h3>
                <p className="text-slate-600">{benefit.description}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-700 text-white p-8 rounded-lg text-center">
          <h3 className="text-2xl font-bold mb-4">Discover Yoga & Naturopathy</h3>
          <p className="mb-6 opacity-90">
            Experience the transformative power of natural healing and mind-body integration for chronic disease management.
          </p>
          <Button asChild className="bg-white text-blue-700 hover:bg-slate-100">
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
