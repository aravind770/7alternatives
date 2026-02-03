'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowLeft } from 'lucide-react'

export default function HomoeopathyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 text-indigo-700 hover:text-indigo-800 transition">
            <ArrowLeft className="w-5 h-5" />
            <span className="font-semibold">Back to Home</span>
          </Link>
          <div className="text-2xl font-bold text-indigo-700">Homoeopathy</div>
        </div>
      </nav>

      <section className="bg-gradient-to-r from-indigo-600 to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-4">Homoeopathy: Healing Through Similars</h1>
          <p className="text-xl opacity-90 max-w-3xl">
            Homeopathic system using highly diluted substances to stimulate the body's natural healing mechanisms and restore vital force for treating chronic diseases.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">Overview</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-lg text-slate-700 leading-relaxed mb-4">
                Homoeopathy is a system of medicine developed by Dr. Samuel Hahnemann in the late 18th century, based on the principle of "like cures like"quot;like cures like"like cures like"quot; (Similia Similibus Curentur). It uses highly diluted and potentized substances to stimulate the body's vital force and natural healing mechanisms.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                The system treats the whole person rather than just symptoms, considering physical, mental, and emotional aspects of disease. It is particularly effective for chronic diseases and conditions that have not responded well to conventional treatments.
              </p>
            </div>
            <Card className="p-8 bg-indigo-50 border-indigo-200">
              <h3 className="font-bold text-xl mb-4 text-indigo-900">Fundamental Principles</h3>
              <ul className="space-y-3 text-slate-700">
                <li className="flex gap-3">
                  <span className="text-indigo-600 font-bold">•</span>
                  <span><strong>Law of Similars:</strong> Like cures like principle</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-indigo-600 font-bold">•</span>
                  <span><strong>Potentization:</strong> Dilution and succussion process</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-indigo-600 font-bold">•</span>
                  <span><strong>Holistic Approach:</strong> Treating the whole person</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-indigo-600 font-bold">•</span>
                  <span><strong>Vital Force:</strong> Stimulating body's healing capacity</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-8">Research on Chronic Diseases</h2>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card className="p-6 border-l-4 border-l-indigo-600">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Chronic Disease Management</h3>
              <p className="text-slate-700 mb-4">
                Homoeopathy's comprehensive approach to chronic conditions:
              </p>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li>• Constitutional treatment addressing root causes</li>
                <li>• Long-term management of chronic diseases</li>
                <li>• Reduction of disease progression and complications</li>
                <li>• Improved quality of life and symptom relief</li>
              </ul>
            </Card>

            <Card className="p-6 border-l-4 border-l-indigo-600">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Allergies & Hypersensitivity</h3>
              <p className="text-slate-700 mb-4">
                Homoeopathic management of allergic conditions:
              </p>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li>• Desensitization through constitutional treatment</li>
                <li>• Reduction of allergic reactions and symptoms</li>
                <li>• Long-term immune system rebalancing</li>
                <li>• Prevention of allergic disease progression</li>
              </ul>
            </Card>

            <Card className="p-6 border-l-4 border-l-indigo-600">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Autoimmune Disorders</h3>
              <p className="text-slate-700 mb-4">
                Homoeopathic approach to autoimmune conditions:
              </p>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li>• Immune system rebalancing and regulation</li>
                <li>• Reduction of autoimmune attacks on body tissues</li>
                <li>• Symptom management without immunosuppression</li>
                <li>• Constitutional strengthening for disease remission</li>
              </ul>
            </Card>

            <Card className="p-6 border-l-4 border-l-indigo-600">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Pain Management & Arthritis</h3>
              <p className="text-slate-700 mb-4">
                Homoeopathic pain and arthritis treatment:
              </p>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li>• Effective pain relief without side effects</li>
                <li>• Reduction of joint inflammation and stiffness</li>
                <li>• Improved mobility and functional capacity</li>
                <li>• Long-term disease modification</li>
              </ul>
            </Card>
          </div>

          <Card className="p-8 bg-indigo-50 border-indigo-200">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Homoeopathy's Unique Advantages</h3>
            <div className="space-y-4 text-slate-700">
              <p>
                <strong>No Side Effects:</strong> Highly diluted remedies are safe with minimal to no adverse effects, making them ideal for long-term chronic disease management and vulnerable populations.
              </p>
              <p>
                <strong>Holistic Treatment:</strong> Addresses the whole person including physical symptoms, mental state, and emotional patterns, leading to comprehensive healing rather than symptom suppression.
              </p>
              <p>
                <strong>Chronic Disease Expertise:</strong> Particularly effective for chronic diseases that have become resistant to conventional treatments or where conventional medicine offers limited options.
              </p>
              <p>
                <strong>Preventive Potential:</strong> Constitutional treatment can prevent disease progression and reduce the need for conventional medications in many chronic conditions.
              </p>
            </div>
          </Card>
        </div>

        <div className="mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-8">Treatment Modalities</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Constitutional Treatment',
                description: 'Individualized remedies based on complete symptom picture',
                items: ['Case Taking', 'Remedy Selection', 'Potency Determination', 'Follow-up', 'Adjustment']
              },
              {
                title: 'Remedy Forms',
                description: 'Various potencies and preparations for treatment',
                items: ['Pellets', 'Liquids', 'Tablets', 'Powders', 'Creams']
              },
              {
                title: 'Treatment Protocols',
                description: 'Systematic approaches for chronic disease management',
                items: ['Single Remedy', 'Combination Therapy', 'Drainage Remedies', 'Nosodes', 'Isopathy']
              }
            ].map((modality, idx) => (
              <Card key={idx} className="p-6 border-0 bg-slate-50">
                <h3 className="text-xl font-bold text-slate-900 mb-3">{modality.title}</h3>
                <p className="text-slate-600 mb-4 text-sm">{modality.description}</p>
                <div className="flex flex-wrap gap-2">
                  {modality.items.map((item, i) => (
                    <span key={i} className="text-xs bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full">
                      {item}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-600 to-blue-700 text-white p-8 rounded-lg text-center">
          <h3 className="text-2xl font-bold mb-4">Explore Homoeopathy</h3>
          <p className="mb-6 opacity-90">
            Discover the gentle yet powerful healing system that stimulates your body's natural ability to heal chronic diseases.
          </p>
          <Button asChild className="bg-white text-indigo-700 hover:bg-slate-100">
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
