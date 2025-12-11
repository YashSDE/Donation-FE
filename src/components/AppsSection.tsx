import { ExternalLink, Apple, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

const AppsSection = () => {
  const apps = [
    {
      name: "TaskFlow Pro",
      description: "Productivity app for seamless task management",
      category: "Productivity",
      platforms: ["ios", "android"],
    },
    {
      name: "HealthTrack",
      description: "Comprehensive fitness and health monitoring",
      category: "Health & Fitness",
      platforms: ["ios", "android"],
    },
    {
      name: "PayEase",
      description: "Secure digital wallet and payment solution",
      category: "Finance",
      platforms: ["ios", "android"],
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-accent/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-primary/20 rounded-full blur-[120px]" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-medium mb-4 block">Our Products</span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Our <span className="gradient-text">Apps</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our portfolio of mobile applications designed to solve real-world problems 
            and enhance user experiences.
          </p>
        </div>

        {/* Apps Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {apps.map((app, index) => (
            <div
              key={index}
              className="group relative rounded-2xl card-surface card-hover overflow-hidden"
            >
              {/* App Preview */}
              <div className="aspect-[3/4] bg-gradient-to-br from-surface-light to-surface flex items-center justify-center p-8">
                <div className="w-48 h-96 rounded-[40px] bg-background border-4 border-border/50 relative overflow-hidden shadow-2xl">
                  {/* Phone Screen */}
                  <div className="absolute inset-2 rounded-[32px] bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <div className="text-center p-4">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent mx-auto mb-4 flex items-center justify-center">
                        <span className="text-2xl font-heading font-bold text-primary-foreground">
                          {app.name.charAt(0)}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-foreground">{app.name}</p>
                    </div>
                  </div>
                  {/* Notch */}
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-6 bg-background rounded-full" />
                </div>
              </div>

              {/* App Info */}
              <div className="p-6">
                <span className="text-xs text-primary font-medium uppercase tracking-wider">
                  {app.category}
                </span>
                <h3 className="font-heading text-xl font-bold text-foreground mt-2 mb-2">
                  {app.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {app.description}
                </p>
                
                {/* Platform Icons */}
                <div className="flex items-center gap-3">
                  {app.platforms.includes("ios") && (
                    <Button variant="outline" size="sm" className="rounded-full gap-2">
                      <Apple className="w-4 h-4" />
                      iOS
                    </Button>
                  )}
                  {app.platforms.includes("android") && (
                    <Button variant="outline" size="sm" className="rounded-full gap-2">
                      <Play className="w-4 h-4" />
                      Android
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AppsSection;
