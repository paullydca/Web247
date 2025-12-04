import { useRoute, Link } from "wouter";
import { PILLARS } from "@/lib/content";
import SEO from "@/components/seo";
import NotFound from "@/pages/not-found";
import { ArrowRight, Check, Award } from "lucide-react";

export default function PillarPage() {
  const [match, params] = useRoute("/pillars/:slug");
  
  if (!match) return <NotFound />;

  const pillar = PILLARS.find(p => p.slug === params.slug);
  
  if (!pillar) return <NotFound />;

  const otherPillars = PILLARS.filter(p => p.slug !== params.slug);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [{
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://web247.ca"
    }, {
      "@type": "ListItem",
      "position": 2,
      "name": pillar.shortTitle,
      "item": `https://web247.ca/pillars/${pillar.slug}`
    }]
  };

  return (
    <>
      <SEO 
        title={pillar.title}
        description={pillar.description}
        schema={breadcrumbSchema}
      />

      <div className="pt-12 pb-24">
        {/* Header */}
        <div className="container mx-auto px-6 mb-16 text-center max-w-4xl">
          <div className="text-xs font-bold uppercase tracking-widest text-primary mb-4">
             <Link href="/"><a className="hover:underline">Home</a></Link> / {pillar.shortTitle}
          </div>
          <h1 className="text-5xl md:text-6xl font-serif mb-8 leading-tight">{pillar.title}</h1>
          <div className="prose prose-lg prose-neutral mx-auto text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: pillar.content }} />
          
          <div className="mt-10">
            <a href="/#contact" className="inline-block px-8 py-4 bg-foreground text-background hover:bg-primary hover:text-foreground transition-all duration-300 font-medium text-sm uppercase tracking-widest">
              Get Started Today
            </a>
          </div>
        </div>

        {/* Case Studies - Only show for Web Design pillar */}
        {pillar.slug === "affordable-web-design-halifax" && pillar.caseStudies && (
          <div className="bg-black text-white py-20">
            <div className="container mx-auto px-6">
              <h2 className="text-4xl font-serif mb-4 text-center">Success Stories</h2>
              <p className="text-center text-white/60 mb-16 max-w-2xl mx-auto">Real Halifax businesses getting real results with Web 247 websites.</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {pillar.caseStudies.map((study, idx) => (
                  <div key={idx} className="bg-white/5 border border-white/10 p-8 hover:border-primary transition-all duration-300 group">
                    <div className="flex items-center mb-4">
                      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center mr-3">
                        <Award size={20} className="text-primary" />
                      </div>
                      <span className="text-xs uppercase tracking-widest font-bold text-primary">Case Study</span>
                    </div>
                    <h3 className="text-xl font-serif mb-3 group-hover:text-primary transition-colors">{study.title}</h3>
                    <p className="text-white/70 text-sm mb-4">{study.description}</p>
                    <div className="text-xs space-y-2 text-white/60">
                      <p><span className="text-primary font-bold">Challenge:</span> {study.challenge}</p>
                      <p><span className="text-primary font-bold">Solution:</span> {study.solution}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Pricing Tiers - Only show for Web Design pillar */}
        {pillar.slug === "affordable-web-design-halifax" && pillar.pricingTiers && (
          <div className="py-20 bg-white">
            <div className="container mx-auto px-6">
              <h2 className="text-4xl font-serif mb-4 text-center">Simple, Transparent Pricing</h2>
              <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">Everything you see is what you pay. No hidden fees. No surprise costs.</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                {pillar.pricingTiers.map((tier, idx) => (
                  <div 
                    key={idx} 
                    className={`border transition-all duration-300 p-8 flex flex-col h-full ${
                      tier.highlighted 
                        ? "border-primary bg-primary/5 shadow-2xl shadow-primary/20 scale-105" 
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    {tier.highlighted && (
                      <div className="text-xs font-bold uppercase tracking-widest text-primary mb-4 bg-primary/10 w-fit px-3 py-1">
                        Most Popular
                      </div>
                    )}
                    <h3 className="text-2xl font-serif mb-2">{tier.name}</h3>
                    <div className="text-4xl font-serif text-primary mb-2">{tier.price}</div>
                    <p className="text-sm text-muted-foreground mb-6 flex-grow">{tier.description}</p>
                    <ul className="space-y-3 mb-8">
                      {tier.features.map((feature, fidx) => (
                        <li key={fidx} className="text-sm flex items-start">
                          <Check size={16} className="text-primary mr-3 mt-0.5 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <a 
                      href="/#contact" 
                      className={`py-3 px-6 text-center font-bold uppercase tracking-widest text-sm transition-all duration-300 ${
                        tier.highlighted 
                          ? "bg-primary text-black hover:bg-primary/80" 
                          : "border border-foreground text-foreground hover:bg-foreground hover:text-background"
                      }`}
                    >
                      Get Started
                    </a>
                  </div>
                ))}
              </div>
              <p className="text-center text-xs text-muted-foreground mt-8 uppercase tracking-widest">All packages include 30 days of free support & unlimited revisions until you're thrilled</p>
            </div>
          </div>
        )}

        {/* Blog Posts Grid */}
        <div className="bg-secondary/30 py-20">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-serif mb-12 text-center">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {pillar.posts.map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`}>
                  <a className="bg-white p-8 border border-border hover:border-primary transition-all duration-300 shadow-sm hover:shadow-md group h-full flex flex-col">
                    <h3 className="font-serif text-xl mb-4 group-hover:text-primary transition-colors">{post.title}</h3>
                    <p className="text-sm text-muted-foreground mb-6 flex-grow leading-relaxed">{post.excerpt}</p>
                    <div className="text-xs font-bold uppercase tracking-widest text-primary flex items-center mt-auto">
                      Read Article <ArrowRight size={12} className="ml-2" />
                    </div>
                  </a>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Cross Linking */}
        <div className="container mx-auto px-6 py-20 border-t border-border">
          <h2 className="text-2xl font-serif mb-8 text-center">Explore Other Services</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-8">
            {otherPillars.map(p => (
              <Link key={p.slug} href={`/pillars/${p.slug}`}>
                <a className="text-center group">
                  <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                    <ArrowRight size={24} />
                  </div>
                  <h4 className="font-serif text-lg">{p.shortTitle}</h4>
                </a>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}