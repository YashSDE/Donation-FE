import { ExternalLink, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const PortfolioSection = () => {
  const projects = [
    {
      title: "Maya Realtors",
      category: "Real Estate",
      description: "Complete digital transformation for a leading real estate company.",
      tags: ["Web Design", "SEO", "Branding"],
    },
    {
      title: "FitLife App",
      category: "Health & Fitness",
      description: "Mobile application for fitness tracking and workout planning.",
      tags: ["Mobile App", "UI/UX", "Development"],
    },
    {
      title: "TechStart Hub",
      category: "Technology",
      description: "Startup incubator platform with member management system.",
      tags: ["Web App", "Dashboard", "Analytics"],
    },
    {
      title: "GreenEats",
      category: "Food & Beverage",
      description: "E-commerce platform for organic food delivery service.",
      tags: ["E-Commerce", "Payments", "Mobile"],
    },
  ];

  return (
    <section id="portfolio" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-accent/15 rounded-full blur-[150px]" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-medium mb-4 block">Our Work</span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Unleashing the Power of{" "}
            <span className="gradient-text">Innovation and Creativity</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our portfolio of successful projects that have helped businesses 
            achieve their digital goals.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative rounded-2xl card-surface card-hover overflow-hidden"
            >
              {/* Project Preview */}
              <div className="aspect-video bg-gradient-to-br from-surface-light to-surface relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-full h-full bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                      <span className="text-3xl font-heading font-bold text-primary-foreground">
                        {project.title.charAt(0)}
                      </span>
                    </div>
                  </div>
                </div>
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <Button className="btn-gradient rounded-full gap-2">
                    View Project <ArrowUpRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <span className="text-xs text-primary font-medium uppercase tracking-wider">
                  {project.category}
                </span>
                <h3 className="font-heading text-xl font-bold text-foreground mt-2 mb-2">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="text-xs px-3 py-1 rounded-full bg-surface-light text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button variant="outline" className="rounded-full px-8 py-6 text-lg">
            View All Projects
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
