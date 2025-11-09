'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sophia Laurent',
      role: 'Fashion Editor',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
      quote: 'Maison Élégante has completely transformed my wardrobe. The personal styling service is exceptional, and every piece I\'ve purchased has become a staple in my collection.',
    },
    {
      name: 'Isabella Chen',
      role: 'Creative Director',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
      quote: 'The curated collections are absolutely stunning. I love that I can find unique pieces that no one else has. The quality and attention to detail are unmatched.',
    },
    {
      name: 'Emma Richardson',
      role: 'Entrepreneur',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
      quote: 'Shopping here is an experience, not just a transaction. The staff truly understands style and helped me discover looks I never would have tried on my own.',
    },
    {
      name: 'Olivia Martinez',
      role: 'Interior Designer',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80',
      quote: 'I appreciate the timeless elegance of every piece. These aren\'t just trendy items – they\'re investments that will remain stylish for years to come.',
    },
    {
      name: 'Ava Thompson',
      role: 'Marketing Executive',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&q=80',
      quote: 'The private shopping experience is worth every penny. It\'s like having a fashion fairy godmother who knows exactly what works for you.',
    },
    {
      name: 'Charlotte Davis',
      role: 'Architect',
      image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=80',
      quote: 'From the moment you walk in, you feel special. The boutique atmosphere is sophisticated yet welcoming, and the selection is impeccable.',
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const getVisibleTestimonials = () => {
    const visible = [];
    for (let i = 0; i < 3; i++) {
      visible.push(testimonials[(currentIndex + i) % testimonials.length]);
    }
    return visible;
  };

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-5xl md:text-6xl font-playfair text-gray-900 mb-6">
            Client Stories
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Hear from our valued clients about their experiences with Maison Élégante
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative">
          <div className="grid md:grid-cols-3 gap-8">
            {getVisibleTestimonials().map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <Quote className="w-10 h-10 text-rose-200 mb-6" />
                <p className="text-gray-700 leading-relaxed mb-8 italic">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center space-x-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-center space-x-4 mt-12">
            <button
              onClick={prevSlide}
              className="w-12 h-12 bg-white border border-gray-200 flex items-center justify-center hover:bg-rose-400 hover:text-white hover:border-rose-400 transition-all duration-300"
              aria-label="Previous testimonials"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex ? 'bg-rose-400 w-8' : 'bg-gray-300'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
            <button
              onClick={nextSlide}
              className="w-12 h-12 bg-white border border-gray-200 flex items-center justify-center hover:bg-rose-400 hover:text-white hover:border-rose-400 transition-all duration-300"
              aria-label="Next testimonials"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}