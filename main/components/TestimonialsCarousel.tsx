"use client";
import { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import testimonialImage from "../public/77629a73f62539e26283aaa6fb74d07eb31d87ac.png";

const testimonials = [
  {
    id: 1,
    rating: 5,
    title: "Modern app I've been waiting for my entire sales career!",
    content:
      "My teams have been using LeadDelta for +1yr to get a foot in the door. With workspaces, we can manage low-hanging fruits and build a far more powerful internal network of supporters than competitors.",
    author: "Shane Starr",
    position: "Head of Revenue, Fletch",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
  },
  {
    id: 2,
    rating: 5,
    title: "LeadDelta listens to its customers",
    content:
      "From my experience, their support investigates issues and tries to provide solutions. So many SaaS companies treat paying customers as a line item on their PnL. Treat them like family, and watch your startup grow.",
    author: "Jordan Wilson",
    position: "Top AI Voice & Founder, Accelerant Agency",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
  },
  {
    id: 3,
    rating: 5,
    title: "A game-changer!",
    content:
      "Gives me a new way to keep in touch and sort my connections with a cleaner inbox, tags, notes, filtering, and dashboard with connected analytics. If you work in sales, marketing, or HR and use LinkedIn daily, it's a game-changer!",
    author: "Chad Fife",
    position: "Author & Speaker, Racers Model",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
  },
];

const professionalAvatars = [
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop",
  "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=80&h=80&fit=crop",
  "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=80&h=80&fit=crop",
  "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=80&h=80&fit=crop",
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80&h=80&fit=crop",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&h=80&fit=crop",
];

export function TestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const visibleTestimonials = 3;
  const maxIndex = testimonials.length - visibleTestimonials;

  const handlePrevious = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  return (
    <section className="py-20 px-4" id="testimonials">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-gray-900 mb-6">Loved by many professionals</h2>

          {/* Avatar Row */}
          <div className="flex justify-center items-center gap-2 mb-8">
            {professionalAvatars.map((avatar, index) => (
              <div
                key={index}
                className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm"
              >
                <img
                  src={avatar}
                  alt={`Professional ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                {/* Title */}
                <h3 className="text-gray-900 mb-4">{testimonial.title}</h3>

                {/* Content */}
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {testimonial.content}
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.author}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="text-gray-900">{testimonial.author}</div>
                    <div className="text-gray-500 text-sm">
                      {testimonial.position}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Carousel Dots */}
          <div className="flex justify-center items-center gap-2">
            {[...Array(testimonials.length)].map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentIndex ? "bg-indigo-600" : "bg-gray-300"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
