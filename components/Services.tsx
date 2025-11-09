'use client';

import { Sparkles, Users, Shirt, Award } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Sparkles,
      title: 'Personal Styling',
      description: 'One-on-one consultations with our expert stylists to curate the perfect wardrobe that reflects your personality and lifestyle.',
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80',
    },
    {
      icon: Shirt,
      title: 'Curated Collections',
      description: 'Handpicked pieces from emerging and established designers, carefully selected for quality, style, and timeless appeal.',
      image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80',
    },
    {
      icon: Users,
      title: 'Private Shopping',
      description: 'Exclusive shopping experiences in our boutique, complete with champagne, personalized attention, and styling advice.',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80',
    },
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-5xl md:text-6xl font-playfair text-gray-900 mb-6">
            Our Services
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Experience luxury fashion with personalized service tailored to your unique style and preferences
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group relative overflow-hidden bg-white transition-all duration-300 hover:shadow-2xl"
              >
                {/* Image */}
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                </div>

                {/* Content */}
                <div className="p-8 space-y-4">
                  <div className="w-12 h-12 bg-rose-50 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-rose-400" />
                  </div>
                  <h3 className="text-2xl font-playfair text-gray-900">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Info */}
        <div className="mt-20 grid md:grid-cols-4 gap-8 text-center">
          <div className="space-y-2">
            <div className="text-4xl font-playfair text-rose-400">500+</div>
            <div className="text-sm tracking-wider uppercase text-gray-600">Designer Pieces</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl font-playfair text-rose-400">1000+</div>
            <div className="text-sm tracking-wider uppercase text-gray-600">Happy Clients</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl font-playfair text-rose-400">15+</div>
            <div className="text-sm tracking-wider uppercase text-gray-600">Years Experience</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl font-playfair text-rose-400">50+</div>
            <div className="text-sm tracking-wider uppercase text-gray-600">Luxury Brands</div>
          </div>
        </div>
      </div>
    </section>
  );
}