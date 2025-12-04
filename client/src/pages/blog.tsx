import { useRoute, Link } from "wouter";
import { PILLARS } from "@/lib/content";
import SEO from "@/components/seo";
import NotFound from "@/pages/not-found";
import { ArrowLeft } from "lucide-react";

export default function BlogPost() {
  const [match, params] = useRoute("/blog/:slug");
  
  if (!match) return <NotFound />;

  // Find the post and its parent pillar
  let post = null;
  let parentPillar = null;

  for (const pillar of PILLARS) {
    const found = pillar.posts.find(p => p.slug === params.slug);
    if (found) {
      post = found;
      parentPillar = pillar;
      break;
    }
  }
  
  if (!post || !parentPillar) return <NotFound />;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "description": post.excerpt,
    "author": {
      "@type": "Organization",
      "name": "Web 247"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Web 247",
      "logo": {
        "@type": "ImageObject",
        "url": "https://web247.ca/logo.png"
      }
    },
    "datePublished": "2025-12-04",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://web247.ca/blog/${post.slug}`
    }
  };

  return (
    <>
      <SEO 
        title={post.title}
        description={post.excerpt}
        schema={articleSchema}
      />

      <article className="pt-12 pb-24">
        {/* Minimalist Header */}
        <div className="container mx-auto px-6 max-w-3xl text-center mb-16">
           <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-6 flex justify-center items-center gap-2">
             <Link href="/"><a className="hover:text-primary">Home</a></Link> / 
             <Link href={`/pillars/${parentPillar.slug}`}><a className="hover:text-primary">{parentPillar.shortTitle}</a></Link>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-8 leading-tight text-foreground">{post.title}</h1>
          <div className="w-24 h-1 bg-primary mx-auto mb-8" />
          <p className="text-xl text-muted-foreground italic font-serif">{post.excerpt}</p>
        </div>

        {/* Content Body */}
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="prose prose-xl prose-neutral font-light leading-loose text-foreground/80 drop-cap" dangerouslySetInnerHTML={{ __html: post.content }} />

          {/* CTA Box */}
          <div className="mt-16 p-8 md:p-12 bg-black text-white text-center relative overflow-hidden">
             <div className="relative z-10">
               <h3 className="font-serif text-3xl mb-4">Need a Professional Website?</h3>
               <p className="text-white/60 mb-8 max-w-lg mx-auto">Get an affordable website built by Web 247. Premium design for Halifax small businesses.</p>
               <a href="/#contact" className="inline-block px-8 py-3 bg-gold text-black font-bold uppercase tracking-widest hover:bg-white transition-colors">
                 Get a Quote
               </a>
             </div>
             <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
             <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -ml-32 -mb-32"></div>
          </div>

          {/* Navigation Footer */}
          <div className="mt-12 pt-12 border-t border-border flex justify-between items-center">
            <Link href={`/pillars/${parentPillar.slug}`}>
               <a className="flex items-center text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors">
                 <ArrowLeft size={16} className="mr-2" /> Back to {parentPillar.shortTitle}
               </a>
            </Link>
            <Link href="/">
               <a className="flex items-center text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors">
                 Home 
               </a>
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}