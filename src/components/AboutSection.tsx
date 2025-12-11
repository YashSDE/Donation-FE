import { CheckCircle, Award, Users, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";

const AboutSection = () => {
  const highlights = [
    "Expert team of developers & designers",
    "Cutting-edge technology solutions",
    "Client-focused approach",
    "24/7 Support & maintenance",
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background Effect */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[150px]" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="relative z-10 rounded-2xl overflow-hidden glow-box">
              <div className="aspect-[4/5] bg-gradient-to-br from-surface to-surface-light rounded-2xl p-8 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <span className="text-5xl font-heading font-bold text-primary-foreground">SG</span>
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-foreground mb-2">Sujeet Govindani</h3>
                  <p className="text-primary font-medium">Founder & CEO</p>
                </div>
              </div>
            </div>
            
            {/* Floating Cards */}
            <div className="absolute -top-4 -left-4 p-4 rounded-xl card-surface card-hover animate-float">
              <Award className="w-8 h-8 text-primary" />
            </div>
            <div className="absolute -bottom-4 -right-4 p-4 rounded-xl card-surface card-hover animate-float" style={{ animationDelay: '2s' }}>
              <Rocket className="w-8 h-8 text-accent" />
            </div>
          </div>

          {/* Content Side */}
          <div>
            <span className="text-primary font-medium mb-4 block">About Us</span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              We Build Digital{" "}
              <span className="gradient-text">Experiences</span> That Matter
            </h2>
            
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              Codeology Solutions is a premier digital agency dedicated to transforming businesses 
              through innovative technology solutions. With years of experience in web development, 
              mobile apps, and digital marketing, we help brands establish a powerful online presence.
            </p>
            
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Our team of passionate developers, designers, and strategists work collaboratively 
              to deliver exceptional results that exceed client expectations and drive measurable growth.
            </p>

            {/* Highlights */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">{item}</span>
                </div>
              ))}
            </div>

            <Button className="btn-gradient rounded-full px-8 py-6">
              Learn More About Us
            </Button>
          </div>
        </div>

        {/* Quote Section */}
        <div className="mt-24 p-8 md:p-12 rounded-2xl card-surface gradient-border relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5" />
          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <h3 className="font-heading text-2xl md:text-3xl font-bold mb-4">
              Innovate. Captivate. <span className="gradient-text">Dominate.</span>
            </h3>
            <p className="text-muted-foreground text-lg">
              We don't just build websites and apps – we craft digital experiences that 
              captivate audiences and drive business success in an ever-evolving digital landscape.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
