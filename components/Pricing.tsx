'use client';

import { Check, Star } from 'lucide-react';

export default function Pricing() {
  const plans = [
    {
      name: 'Style Consultation',
      price: '$61',
      description: 'Perfect for discovering your personal style',
      features: [
        '60-minute personal consultation',
        'Style assessment & color analysis',
        'Wardrobe audit recommendations',
        'Personalized lookbook',
        'Email support for 2 weeks',
      ],
      popular: false,
    },
    {
      name: 'Curated Experience',
      price: '$61',
      description: 'Our most popular styling package',
      features: [
        'Everything in Style Consultation',
        'Private shopping session (2 hours)',
        'Curated selection of 15+ pieces',
        'Styling for 3 complete outfits',
        'Priority access to new collections',
        'Complimentary alterations',
      ],
      popular: true,
    },
    {
      name: 'VIP Membership',
      price: '$61',
      description: 'Exclusive access and ongoing support',
      features: [
        'Everything in Curated Experience',
        'Quarterly styling sessions',
        'First access to designer pieces',
        'Exclusive member events',
        'Personal shopper on-call',
        '20% discount on all purchases',
        'Complimentary gift wrapping',
      ],
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-5xl md:text-6xl font-playfair text-gray-900 mb-6">
            Investment in Style
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Choose the perfect package to elevate your wardrobe and discover your signature style
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-white border-2 transition-all duration-300 hover:shadow-2xl ${
                plan.popular
                  ? 'border-rose-400 shadow-xl scale-105'
                  : 'border-gray-200 hover:border-rose-200'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-rose-400 text-white px-6 py-1 text-sm tracking-wider uppercase flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-current" />
                    <span>Most Popular</span>
                  </div>
                </div>
              )}

              <div className="p-8 space-y-6">
                <div>
                  <h3 className="text-2xl font-playfair text-gray-900 mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-gray-600 text-sm">{plan.description}</p>
                </div>

                <div className="py-4">
                  <div className="text-5xl font-playfair text-gray-900">
                    {plan.price}
                  </div>
                  <div className="text-gray-500 text-sm mt-1">per session</div>
                </div>

                <ul className="space-y-4">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600 text-sm leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="https://buy.stripe.com/test_5kQ7sN0IX2Pqalc8WP0VO00"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block w-full text-center px-6 py-4 text-sm tracking-widest uppercase transition-all duration-300 ${
                    plan.popular
                      ? 'bg-rose-400 text-white hover:bg-rose-500'
                      : 'bg-gray-900 text-white hover:bg-rose-400'
                  }`}
                >
                  Book Now
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-20 text-center space-y-6">
          <div className="flex items-center justify-center space-x-8 text-gray-400">
            <div className="flex items-center space-x-2">
              <Check className="w-5 h-5" />
              <span className="text-sm">Secure Payment</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check className="w-5 h-5" />
              <span className="text-sm">Satisfaction Guaranteed</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check className="w-5 h-5" />
              <span className="text-sm">Flexible Scheduling</span>
            </div>
          </div>
          <p className="text-gray-500 text-sm max-w-2xl mx-auto">
            All packages include complimentary refreshments and a welcoming boutique atmosphere. 
            Gift certificates available for all services.
          </p>
        </div>
      </div>
    </section>
  );
}