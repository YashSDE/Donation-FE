import { 
  Globe, 
  Smartphone, 
  Palette, 
  Search, 
  Share2, 
  TrendingUp,
  Video,
  ShoppingCart,
  Code,
  Megaphone,
  PenTool,
  Database
} from "lucide-react";
import { Button } from "@/components/ui/button";

const ServicesSection = () => {
  const services = [
    {
      icon: Globe,
      title: "Web Development",
      description: "Custom websites built with modern technologies for optimal performance and user experience.",
    },
    {
      icon: Smartphone,
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications for iOS and Android devices.",
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "Beautiful, intuitive designs that enhance user engagement and brand identity.",
    },
    {
      icon: Search,
      title: "SEO Optimization",
      description: "Search engine optimization strategies to improve visibility and organic traffic.",
    },
    {
      icon: Share2,
      title: "Social Media Marketing",
      description: "Strategic social media campaigns to build brand awareness and engagement.",
    },
    {
      icon: TrendingUp,
      title: "Digital Marketing",
      description: "Comprehensive digital marketing solutions to grow your online presence.",
    },
    {
      icon: Video,
      title: "Video Production",
      description: "High-quality video content creation for marketing and brand storytelling.",
    },
    {
      icon: ShoppingCart,
      title: "E-Commerce Solutions",
      description: "Complete e-commerce platforms with secure payment integration.",
    },
    {
      icon: Code,
      title: "Custom Software",
      description: "Tailored software solutions to automate and streamline business processes.",
    },
    {
      icon: Megaphone,
      title: "PPC Advertising",
      description: "Pay-per-click campaigns that drive targeted traffic and conversions.",
    },
    {
      icon: PenTool,
      title: "Graphic Design",
      description: "Creative graphic design services for logos, branding, and marketing materials.",
    },
    {
      icon: Database,
      title: "Data Analytics",
      description: "Data-driven insights to optimize performance and business decisions.",
    },
  ];

  return (
    <section id="services" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/50 to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-medium mb-4 block">What We Offer</span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Any <span className="gradient-text">Digital Solution</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From web development to digital marketing, we provide comprehensive solutions 
            to help your business thrive in the digital world.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-6 rounded-xl card-surface card-hover"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-5 group-hover:from-primary/30 group-hover:to-accent/30 transition-all">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {service.description}
              </p>
              <Button 
                variant="ghost" 
                className="p-0 h-auto text-primary hover:text-primary/80 hover:bg-transparent font-medium"
              >
                Learn More →
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
