'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Heart, Leaf, Droplet, Flower, BookOpen, Mountain, Users } from 'lucide-react'

export default function Home() {
  // Array of 7 holistic health systems with their details
  const systems = [
    {
      id: 1,
      name: 'Ayurveda',
      icon: Leaf,
      description: 'Ancient Indian system emphasizing balance of three doshas (Vata, Pitta, Kapha) through diet, herbs, and lifestyle modifications.',
      href: '/ayurveda',
      color: 'from-green-500 to-emerald-600',
      conditions: ['Arthritis', 'Digestive Issues', 'Skin Diseases', 'Chronic Pain']
    },
    {
      id: 2,
      name: 'Yoga & Naturopathy',
      icon: Heart,
      description: 'Combines physical postures, breathing techniques, and natural healing methods to restore body-mind balance and vitality.',
      href: '/yoga-naturopathy',
      color: 'from-blue-500 to-cyan-600',
      conditions: ['Heart Disease', 'Anxiety', 'Respiratory Issues', 'Stress']
    },
    {
      id: 3,
      name: 'Unani Medicine',
      icon: Droplet,
      description: 'Greek-Arabic system based on four humors, using herbal remedies and dietary adjustments for holistic wellness.',
      href: '/unani',
      color: 'from-amber-500 to-orange-600',
      conditions: ['Chronic Inflammation', 'Metabolic Disorders', 'Liver Issues', 'Kidney Disease']
    },
    {
      id: 4,
      name: 'Siddha Medicine',
      icon: Flower,
      description: 'Tamil traditional system focusing on mineral and herbal preparations to balance body elements and treat chronic conditions.',
      href: '/siddha',
      color: 'from-purple-500 to-pink-600',
      conditions: ['Neurological Disorders', 'Cancer Support', 'Immune Issues', 'Skin Conditions']
    },
    {
      id: 5,
      name: 'Homoeopathy',
      icon: BookOpen,
      description: 'Homeopathic system using highly diluted substances to stimulate body\'s natural healing mechanisms.',
      href: '/homoeopathy',
      color: 'from-indigo-500 to-blue-600',
      conditions: ['Chronic Diseases', 'Allergies', 'Autoimmune Disorders', 'Pain Management']
    },
    {
      id: 6,
      name: 'Sowa-Rigpa',
      icon: Mountain,
      description: 'Tibetan medical system emphasizing prevention and balance of body energies through herbs and lifestyle practices.',
      href: '/sowa-rigpa',
      color: 'from-red-500 to-rose-600',
      conditions: ['Cold Diseases', 'Metabolic Issues', 'Longevity', 'Preventive Care']
    },
    {
      id: 7,
      name: 'Tribal & Folk Medicines',
      icon: Users,
      description: 'Indigenous healing traditions using local plants and traditional knowledge passed through generations for wellness.',
      href: '/tribal-folk',
      color: 'from-teal-500 to-green-600',
      conditions: ['Local Remedies', 'Plant-Based Healing', 'Community Health', 'Biodiversity']
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-green-700">7 Alternatives</div>
          <div className="hidden md:flex gap-8">
            <Link href="#systems" className="text-slate-600 hover:text-green-700 transition">Systems</Link>
            <Link href="#research" className="text-slate-600 hover:text-green-700 transition">Research</Link>
            <Link href="#contact" className="text-slate-600 hover:text-green-700 transition">Contact</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
          Seven Paths to Holistic Health
        </h1>
        <p className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed">
          Explore ancient wisdom and modern research on traditional medicine systems. Discover evidence-based approaches to managing chronic diseases through Ayurveda, Yoga, Naturopathy, Unani, Siddha, Homoeopathy, Sowa-Rigpa, and Tribal/Folk medicines.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Button asChild size="lg" className="bg-green-700 hover:bg-green-800">
            <Link href="#systems">Explore Systems</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="#research">View Research</Link>
          </Button>
        </div>
      </section>

      {/* Systems Grid */}
      <section id="systems" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center">Seven Holistic Health Systems</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {systems.map((system) => {
            const Icon = system.icon
            return (
              <Link key={system.id} href={system.href}>
                <Card className="h-full p-6 hover:shadow-lg transition-all duration-300 cursor-pointer border-0 bg-white">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${system.color} flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">{system.name}</h3>
                  <p className="text-slate-600 mb-4 leading-relaxed">{system.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {system.conditions.map((condition, idx) => (
                      <span key={idx} className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded-full">
                        {condition}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 text-green-700 font-semibold text-sm">Learn More →</div>
                </Card>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Research Section */}
      <section id="research" className="bg-white py-20 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center">Research Focus Areas</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Neurological Diseases', icon: '🧠', description: 'Anxiety, stress, cognitive disorders' },
              { title: 'Heart & Cardiovascular', icon: '❤️', description: 'CAD, hypertension, arrhythmias' },
              { title: 'Respiratory System', icon: '💨', description: 'Asthma, COPD, lung health' },
              { title: 'Liver & Kidney', icon: '🫘', description: 'Chronic kidney disease, liver disorders' },
              { title: 'Arthritis & Joints', icon: '🦴', description: 'Rheumatoid arthritis, osteoarthritis' },
              { title: 'Cancer Support', icon: '🛡️', description: 'Complementary cancer care' },
              { title: 'Skin Diseases', icon: '✨', description: 'Dermatological conditions' },
              { title: 'Metabolic Health', icon: '⚖️', description: 'Diabetes, obesity, metabolism' }
            ].map((area, idx) => (
              <Card key={idx} className="p-6 border-0 bg-slate-50 hover:bg-slate-100 transition">
                <div className="text-4xl mb-3">{area.icon}</div>
                <h3 className="font-bold text-slate-900 mb-2">{area.title}</h3>
                <p className="text-sm text-slate-600">{area.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-green-700 to-emerald-600 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Discover Your Path to Wellness</h2>
          <p className="text-lg mb-8 opacity-90">
            Each system offers unique approaches to chronic disease management backed by traditional wisdom and modern research.
          </p>
          <Button asChild size="lg" className="bg-white text-green-700 hover:bg-slate-100">
            <Link href="#systems">Explore All Systems</Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4">7 Alternatives</h3>
              <p className="text-slate-400">Promoting holistic health through seven traditional medicine systems.</p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Quick Links</h3>
              <ul className="space-y-2 text-slate-400">
                <li><Link href="#systems" className="hover:text-white transition">Systems</Link></li>
                <li><Link href="#research" className="hover:text-white transition">Research</Link></li>
                <li><Link href="/ayurveda" className="hover:text-white transition">Ayurveda</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Contact</h3>
              <p className="text-slate-400">Email: info@7alternatives.com</p>
              <p className="text-slate-400">Phone: +91 (0) XXX-XXX-XXXX</p>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
            <p>&copy; 2026 7 Alternatives. All rights reserved. Promoting holistic health and traditional medicine systems.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
