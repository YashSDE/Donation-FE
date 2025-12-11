import { MessageSquare, Lightbulb, Code2, Rocket, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const ProcessSection = () => {
  const steps = [
    {
      icon: MessageSquare,
      title: "Discovery & Consultation",
      description: "We begin by understanding your business, goals, and challenges through in-depth discussions.",
    },
    {
      icon: Lightbulb,
      title: "Strategy & Planning",
      description: "Our team develops a comprehensive strategy and roadmap tailored to your objectives.",
    },
    {
      icon: Code2,
      title: "Design & Development",
      description: "We bring your vision to life with cutting-edge design and development practices.",
    },
    {
      icon: Rocket,
      title: "Launch & Support",
      description: "After rigorous testing, we launch your project and provide ongoing support.",
    },
  ];

  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4">
        {/* Excellence Section */}
        <div className="text-center mb-20">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            How can you achieve <span className="gradient-text">excellence</span>
            <br />for your business?
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto mb-8">
            In today's digital age, having a strong online presence is crucial. Our comprehensive 
            approach ensures your business stands out and connects with your target audience effectively.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            {["Web Presence", "Brand Identity", "Digital Marketing", "Customer Engagement"].map((item, index) => (
              <div 
                key={index}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-border/50"
              >
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Process Section */}
        <div className="mt-24">
          <div className="text-center mb-16">
            <span className="text-primary font-medium mb-4 block">Our Process</span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold">
              Streamlined Process for{" "}
              <span className="gradient-text">Optimal Results</span>
            </h2>
          </div>

          {/* Process Steps */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <div key={index} className="relative group">
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent z-0" />
                )}
                
                <div className="relative z-10 p-6 rounded-xl card-surface card-hover text-center">
                  {/* Step Number */}
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-sm font-bold text-primary-foreground">
                    {index + 1}
                  </div>
                  
                  <div className="w-16 h-16 mx-auto rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-5 group-hover:from-primary/30 group-hover:to-accent/30 transition-all">
                    <step.icon className="w-8 h-8 text-primary" />
                  </div>
                  
                  <h3 className="font-heading text-lg font-semibold text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Banner */}
        <div className="mt-24 p-8 md:p-12 rounded-2xl stats-card relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-50" />
          
          <div className="relative z-10 text-center">
            <h3 className="font-heading text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
              But before these 4 steps, you need to Connect With Us.
            </h3>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
              Ready to transform your digital presence? Let's start a conversation about 
              how we can help your business grow.
            </p>
            <Button 
              variant="secondary"
              className="bg-white text-primary hover:bg-white/90 rounded-full px-8 py-6 text-lg font-semibold"
            >
              Get In Touch
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
