import { useRoute, Link } from "wouter";
import { PILLARS } from "@/lib/content";
import SEO from "@/components/seo";
import NotFound from "@/pages/not-found";
import { ArrowRight } from "lucide-react";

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