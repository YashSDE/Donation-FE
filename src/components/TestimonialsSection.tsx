import { Star, Quote } from "lucide-react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Rajesh Kumar",
      role: "CEO, TechVentures",
      content: "Codeology Solutions transformed our digital presence completely. Their team's expertise and dedication to our project exceeded all expectations.",
      rating: 5,
    },
    {
      name: "Priya Sharma",
      role: "Founder, StyleHub",
      content: "Working with Codeology was an incredible experience. They delivered a stunning e-commerce platform that boosted our sales by 200%.",
      rating: 5,
    },
    {
      name: "Amit Patel",
      role: "Director, FinServe",
      content: "Professional, innovative, and results-driven. Codeology delivered our fintech app on time with exceptional quality.",
      rating: 5,
    },
  ];

  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-surface/50 via-transparent to-surface/50" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-medium mb-4 block">Testimonials</span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Hear It From Our <span className="gradient-text">Clients</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Don't just take our word for it – hear what our satisfied clients have to say 
            about their experience working with us.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative p-8 rounded-2xl card-surface card-hover"
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 left-8">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <Quote className="w-5 h-5 text-primary-foreground" />
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4 pt-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>

              {/* Content */}
              <p className="text-foreground leading-relaxed mb-6">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <span className="font-heading font-bold text-primary">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Social Links */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-4">Follow us on social media</p>
          <div className="flex items-center justify-center gap-4">
            {["facebook", "twitter", "instagram", "linkedin"].map((social, index) => (
              <a
                key={index}
                href="#"
                className="w-10 h-10 rounded-full bg-surface border border-border/50 flex items-center justify-center hover:border-primary/50 hover:bg-surface-light transition-all"
              >
                <span className="text-xs font-medium text-muted-foreground hover:text-primary">
                  {social.charAt(0).toUpperCase()}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
