"use client";

import { motion } from "framer-motion";
import TestimonialCard from "@/components/TestimonialCard";

interface Testimonial {
  quote: string;
  author: string;
  eventType: string;
  rating: number;
}

interface AnimatedTestimonialsProps {
  testimonials: Testimonial[];
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
    },
  },
};

export default function AnimatedTestimonials({
  testimonials,
}: AnimatedTestimonialsProps) {
  return (
    <motion.div
      className="grid grid-cols-1 gap-8 md:grid-cols-2"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
    >
      {testimonials.map((testimonial, index) => (
        <motion.div key={index} variants={itemVariants}>
          <TestimonialCard
            quote={testimonial.quote}
            author={testimonial.author}
            eventType={testimonial.eventType}
            rating={testimonial.rating}
          />
        </motion.div>
      ))}
    </motion.div>
  );
}
