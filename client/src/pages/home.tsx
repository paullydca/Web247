import { Link } from "wouter";
import { PILLARS, FAQS, FEATURES } from "@/lib/content";
import SEO from "@/components/seo";
import { ArrowRight, Check, Star } from "lucide-react";
import marbleTexture from "@assets/generated_images/white_and_gold_marble_texture_background.png";
import deskImage from "@assets/generated_images/modern_minimalist_office_desk_web_design.png";
import pricingImage from "@assets/generated_images/affordable_luxury_pricing_display.png";
import structureImage from "@assets/generated_images/website_structure_layouts_visualization.png";
import mistakesImage from "@assets/generated_images/common_web_design_mistakes_illustration.png";

export default function Home() {
  const featuredPosts = PILLARS.flatMap(p => p.posts.map(post => ({...post, pillarSlug: p.slug}))).slice(0, 3);
  const postImages = [pricingImage, structureImage, mistakesImage];

  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Web 247",
    "image": "https://web247.ca/logo.png",
    "@id": "https://web247.ca",
    "url": "https://web247.ca",
    "telephone": "+19025550123",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Barrington St",
      "addressLocality": "Halifax",
      "addressRegion": "NS",
      "postalCode": "B3J 1Z1",
      "addressCountry": "CA"
    },
    "priceRange": "$$",
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "09:00",
      "closes": "17:00"
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQS.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <>
      <SEO 
        title="Premium Web Design Halifax | Small Business Friendly"
        description="Web 247 offers affordable luxury websites, hosting, and SEO for Halifax small businesses. Premium look, small business price."
        schema={[schema, faqSchema]}
      />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div 
          className="absolute inset-0 z-0 opacity-30"
          style={{
            backgroundImage: `url(${marbleTexture})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white z-0" />

        <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
          <span className="inline-block py-1 px-3 border border-primary/30 rounded-full text-xs uppercase tracking-[0.2em] text-primary mb-6 font-medium bg-white/50 backdrop-blur-sm">
            Halifax, Nova Scotia
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium text-foreground mb-8 leading-[1.1]">
            Premium Looking Websites. <br/>
            <span className="italic text-4xl md:text-6xl lg:text-7xl text-foreground/80 font-normal">Small-Business Friendly Prices.</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            We build affordable, luxury-style websites for Halifax businesses that want to look expensive without paying agency prices.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="#contact" className="px-8 py-4 bg-foreground text-background hover:bg-primary hover:text-foreground transition-all duration-300 font-medium text-sm uppercase tracking-widest min-w-[200px]">
              Get a Free Quote
            </a>
            <a href="#services" className="px-8 py-4 bg-white border border-foreground/10 hover:border-primary text-foreground hover:text-primary transition-all duration-300 font-medium text-sm uppercase tracking-widest min-w-[200px]">
              View Packages
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif mb-4">Our Expertise</h2>
            <div className="w-24 h-1 bg-primary mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PILLARS.map((pillar, index) => (
              <div key={pillar.id} className="group p-8 md:p-10 border border-border hover:border-primary transition-all duration-500 bg-card hover:shadow-2xl hover:shadow-primary/5 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-primary transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                <span className="text-6xl font-serif text-primary/10 absolute top-4 right-6 font-bold -z-0">0{index + 1}</span>
                <h3 className="text-2xl font-serif mb-4 relative z-10">{pillar.shortTitle}</h3>
                <p className="text-muted-foreground mb-8 relative z-10 leading-relaxed">
                  {pillar.description}
                </p>
                <Link href={`/pillars/${pillar.slug}`}>
                  <a className="inline-flex items-center text-xs uppercase tracking-widest font-bold border-b border-primary pb-1 hover:text-primary transition-colors relative z-10">
                    Learn More <ArrowRight size={14} className="ml-2" />
                  </a>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-secondary relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-primary" />
                <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-primary" />
                <img 
                  src={deskImage} 
                  alt="Web Design Halifax Office" 
                  className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-4xl md:text-5xl font-serif mb-8">Why Choose Web 247?</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {FEATURES.map((feature, idx) => (
                  <div key={idx}>
                    <h4 className="font-serif text-lg mb-2 flex items-center">
                      <Star className="text-primary mr-2" size={16} fill="currentColor" />
                      {feature.title}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif mb-4">Latest Insights</h2>
              <p className="text-muted-foreground max-w-md">Tips and strategies for Halifax business owners to grow online.</p>
            </div>
            <Link href="/pillars/affordable-web-design-halifax">
              <a className="hidden md:inline-flex items-center text-xs uppercase tracking-widest font-bold border-b border-primary pb-1 hover:text-primary transition-colors">
                View All Articles <ArrowRight size={14} className="ml-2" />
              </a>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredPosts.map((post, idx) => (
              <article key={post.slug} className="group cursor-pointer">
                <Link href={`/blog/${post.slug}`}>
                  <a className="block">
                    <div className="aspect-[4/3] bg-secondary mb-6 relative overflow-hidden shadow-lg">
                      <img 
                        src={postImages[idx]} 
                        alt={post.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                    </div>
                    <div className="flex items-center space-x-2 text-xs text-primary font-bold uppercase tracking-widest mb-3">
                      <span>Blog</span>
                      <span className="w-1 h-1 bg-primary rounded-full" />
                      <span>Read Now</span>
                    </div>
                    <h3 className="text-xl font-serif leading-tight mb-3 group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </a>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-4xl font-serif text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {FAQS.map((faq, i) => (
              <div key={i} className="bg-white p-8 shadow-sm border border-border">
                <h3 className="font-serif text-lg mb-3">{faq.question}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section id="contact" className="py-24 bg-black text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-serif mb-6">Ready to Elevate Your Brand?</h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto mb-10">
            Get a premium website that builds trust and gets you more local customers.
          </p>
          
          <div className="max-w-md mx-auto bg-white/5 backdrop-blur-sm border border-white/10 p-8">
             <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
               <div>
                 <label className="sr-only">Name</label>
                 <input type="text" placeholder="Your Name" className="w-full bg-transparent border-b border-white/20 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-gold transition-colors" />
               </div>
               <div>
                 <label className="sr-only">Email</label>
                 <input type="email" placeholder="Email Address" className="w-full bg-transparent border-b border-white/20 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-gold transition-colors" />
               </div>
               <div>
                 <label className="sr-only">Message</label>
                 <textarea placeholder="Tell us about your project..." rows={3} className="w-full bg-transparent border-b border-white/20 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-gold transition-colors resize-none"></textarea>
               </div>
               <button type="submit" className="w-full py-4 bg-gold text-black font-bold uppercase tracking-widest hover:bg-white transition-colors mt-4">
                 Request Quote
               </button>
             </form>
          </div>
        </div>
      </section>
    </>
  );
}