
import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// --- DATA (Copied from content.ts to ensure standalone execution) ---
const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/pillars/affordable-web-design-halifax.html", label: "Web Design" }, // Added .html extension
  { href: "/pillars/website-hosting-care-plans.html", label: "Hosting & Care" },
  { href: "/pillars/small-business-seo-basics.html", label: "SEO Basics" },
];

const PILLARS = [
  {
    id: "affordable-web-design-halifax",
    slug: "affordable-web-design-halifax",
    title: "Affordable Web Design Halifax",
    shortTitle: "Web Design",
    description: "Custom, premium-looking websites built for Halifax small businesses without the agency price tag.",
    content: `
      <p>As a small business owner in Halifax, you face a tough choice: pay thousands for a custom agency website or struggle with a DIY builder that never quite looks right. Web 247 offers a third option: premium, custom web design at a price point that makes sense for your business.</p>
      <p>We believe that affordability shouldn't mean sacrificing quality. Our "Gucci-grade" design philosophy means we use the same design principles as luxury brands—clean grids, elegant typography, and generous whitespace—to make your local business look world-class.</p>
      <p>Whether you're a cafe in the North End, a contractor in Dartmouth, or a professional service in downtown Halifax, your website is often the first interaction a customer has with your brand. Make it count with a site that builds trust instantly.</p>
    `,
    caseStudies: [
      {
        title: "North End Bakery - 45% More Orders",
        description: "A family-owned bakery struggled with a dated WordPress site. We redesigned it with a clean menu showcase, integrated online ordering, and local SEO optimization. Result: 45% increase in monthly orders within 3 months.",
        challenge: "Old website that wasn't mobile-friendly, poor visibility in Google searches for 'bakery near me'.",
        solution: "Custom luxury design, fast hosting, mobile optimization, and local SEO implementation.",
        result: "Doubled website traffic, 45% more orders, consistently ranking in Google's local map pack."
      },
      {
        title: "Halifax Electrical Contractor - $50K+ in New Revenue",
        description: "A licensed electrician relied on word-of-mouth but wanted to capture more emergency calls. We built a site that ranks for 'emergency electrician Halifax' and 'furnace repair Dartmouth'.",
        challenge: "No online presence, losing jobs to competitors with better websites.",
        solution: "SEO-optimized site targeting local keywords, service area pages, instant quote form.",
        result: "$50K+ in new project revenue in year one, now books 2+ weeks out."
      },
      {
        title: "Downtown Salon - 60% Booking Increase",
        description: "A downtown hair salon was losing appointments to online competitors. We created an elegant booking interface and updated their Google Business profile.",
        challenge: "No online booking system, missing out on customers who searched for 'hair salon near me'.",
        solution: "Modern website with integrated booking calendar, reviews showcase, staff profiles.",
        result: "60% increase in bookings, reduced no-shows, became a top-rated salon on Google."
      }
    ],
    pricingTiers: [
      {
        name: "Starter",
        price: "$1,499",
        description: "Perfect for service-based businesses getting online for the first time.",
        features: [
          "Up to 5 pages",
          "Mobile responsive design",
          "Google optimized",
          "Contact form & CTA buttons",
          "SSL certificate",
          "30 days of revisions",
          "Deployment & setup"
        ]
      },
      {
        name: "Professional",
        price: "$2,499",
        description: "Ideal for growing businesses that want to rank locally and convert more leads.",
        features: [
          "Up to 10 pages",
          "Premium luxury design",
          "Local SEO setup (Google My Business, schema)",
          "Blog functionality",
          "Advanced contact forms",
          "Performance optimization",
          "60 days of revisions",
          "3 months of free hosting"
        ],
        highlighted: true
      },
      {
        name: "Enterprise",
        price: "$3,999+",
        description: "For established businesses needing custom features, integrations, or e-commerce.",
        features: [
          "Unlimited pages",
          "Custom design & branding",
          "E-commerce functionality",
          "Advanced integrations",
          "Video & media optimization",
          "Advanced analytics setup",
          "90 days of revisions",
          "6 months free hosting",
          "Priority support"
        ]
      }
    ],
    posts: [
      {
        slug: "how-much-should-a-small-business-website-cost-halifax",
        title: "How Much Should a Small Business Website Cost in Halifax?",
        excerpt: "Stop guessing. We break down the real costs of web design in Nova Scotia for 2025.",
        content: `
          <p>Pricing a website can feel like buying a car without a sticker price. You walk into a dealership (or in this case, email an agency), and the quote comes back anywhere from $500 to $15,000. For a small business owner in Halifax, this disparity is confusing and frustrating.</p>
          
          <h2>The Real Cost of Web Design in 2025</h2>
          <p>In Nova Scotia, web design pricing generally falls into three tiers. Understanding these tiers is crucial to making a smart investment for your business.</p>
          
          <h3>1. The DIY Route ($0 - $30/month)</h3>
          <p>Platforms like Wix or Squarespace promise ease of use. While the upfront cost is low, the time investment is massive. More importantly, without a background in design and <a href="/pillars/small-business-seo-basics.html">SEO basics</a>, you often end up with a site that looks "homemade" and fails to rank on Google.</p>

          <h3>2. The Freelancer / Web 247 Tier ($1,500 - $4,000)</h3>
          <p>This is the sweet spot for most small businesses. You get a professional, custom design that separates you from competitors. At Web 247, we specialize in this tier—delivering <a href="/pillars/affordable-web-design-halifax.html">affordable web design in Halifax</a> that looks like it cost three times as much. We focus on clean code, fast loading speeds, and luxury aesthetics that build trust.</p>

          <h3>3. The Full-Service Agency ($5,000 - $20,000+)</h3>
          <p>Agencies have high overheads (offices, large teams) that get passed on to you. If you need complex custom software or a massive e-commerce platform, they are worth it. But for a standard service-based business website, you are often paying for their rent rather than the value of the site itself.</p>

          <h2>Hidden Costs to Watch Out For</h2>
          <p>When comparing quotes, make sure you ask about ongoing fees. Some "cheap" websites come with expensive strings attached:</p>
          <ul>
            <li><strong>Hosting Fees:</strong> Are they charging $50/month for slow shared hosting? (Check out our transparent <a href="/pillars/website-hosting-care-plans.html">hosting and care plans</a> instead).</li>
            <li><strong>Maintenance:</strong> Who fixes the site if it breaks?</li>
            <li><strong>Content Updates:</strong> Will you be charged every time you want to change a photo?</li>
          </ul>

          <h2>Conclusion</h2>
          <p>A professional website is an investment, not an expense. It works for you 24/7, answering customer questions and generating leads. If you're ready to get a premium look without the agency price tag, <a href="/#contact">contact Web 247 today</a> for a transparent quote.</p>
        `
      },
      {
        slug: "one-page-vs-multi-page-website-for-small-business",
        title: "One-Page vs Multi-Page Websites: What's Right for You?",
        excerpt: "Simple landing page or full site? Find out which structure converts better for your specific industry.",
        content: `
          <p>One of the first questions we ask new clients is: "Do you really need a 10-page website?" In the world of modern web design, bigger isn't always better. In fact, for many Halifax small businesses, a single-page "scrolling" site might actually convert better.</p>

          <h2>The One-Page Advantage</h2>
          <p>A one-page website (or landing page) puts all your essential information on a single, long-scrolling page. The user experience is linear: they scroll down, read your story, see your services, read reviews, and finally hit the contact form.</p>
          
          <h3>Who is it for?</h3>
          <ul>
            <li><strong>Trades & Contractors:</strong> Plumbers, electricians, and landscapers often just need a digital business card that drives phone calls.</li>
            <li><strong>Restaurants:</strong> A menu, location, and hours are often all that's needed.</li>
            <li><strong>Personal Brands:</strong> Consultants or speakers can tell a powerful story in a single narrative flow.</li>
          </ul>

          <h2>The Multi-Page Authority</h2>
          <p>Multi-page sites are the traditional standard. They allow for dedicated pages for each service, an "About Us" page, and a blog. This structure is superior for <a href="/pillars/small-business-seo-basics.html">SEO purposes</a> because it allows you to target specific keywords on specific pages.</p>

          <h3>Who is it for?</h3>
          <ul>
            <li><strong>Professional Services:</strong> Lawyers, accountants, and clinics need to build deep trust and authority.</li>
            <li><strong>Content-Heavy Businesses:</strong> If you plan to use <a href="/blog/how-to-write-website-copy-that-gets-more-local-customers.html">content marketing</a> to grow, you need a blog structure.</li>
            <li><strong>Complex Offerings:</strong> If you offer distinct services (e.g., "Commercial Cleaning" vs "Residential Maid Service"), they deserve separate pages.</li>
          </ul>

          <h2>Making the Choice</h2>
          <p>At Web 247, we don't upsell you on pages you don't need. We look at your business goals. If you want to rank for multiple specific search terms (like "emergency plumber Halifax" AND "bathroom renovation Dartmouth"), a multi-page site is necessary. If you just need a stunning brochure to send people to from social media, a one-page site is perfect.</p>
          
          <p>Unsure which is right for you? <a href="/#contact">Book a free consultation</a> and we will map out the perfect structure for your budget.</p>
        `
      },
      {
        slug: "website-mistakes-halifax-businesses-make",
        title: "5 Common Website Mistakes Halifax Businesses Make",
        excerpt: "Are you driving customers away with these simple design errors? Learn how to fix them fast.",
        content: `
          <p>Living in Halifax, we love supporting local. But nothing is more frustrating than trying to support a local business and struggling to use their website. We've audited hundreds of local sites, and we see the same five mistakes killing conversions over and over again.</p>

          <h2>1. Hidden Contact Information</h2>
          <p>If a customer has to click three times to find your phone number, you've already lost them. Your phone number and a "Get a Quote" button should be visible in the header of every single page. Don't make people hunt to give you money.</p>

          <h2>2. Slow Loading Speeds</h2>
          <p>Nova Scotians are patient people, but not online. If your site takes more than 3 seconds to load, 40% of visitors will bounce. This is often caused by cheap hosting or unoptimized images. (Read more about <a href="/blog/how-fast-websites-help-you-get-more-leads.html">how speed affects leads here</a>).</p>

          <h2>3. Not Being Mobile-Friendly</h2>
          <p>It's 2025. Over 60% of searches for local businesses happen on smartphones. If your site requires "pinching and zooming" to read, Google will penalize you, and customers will leave. All <a href="/pillars/affordable-web-design-halifax.html">Web 247 designs</a> are mobile-first by default.</p>

          <h2>4. Generic Stock Photos</h2>
          <p>Nothing says "impersonal" like a stock photo of a smiling call center agent who clearly doesn't live in Halifax. Use real photos of your team, your trucks, or your storefront. Authenticity builds trust.</p>

          <h2>5. Ignoring SEO Basics</h2>
          <p>Having a beautiful site is useless if no one can find it. Many businesses launch a site without setting up basic title tags, meta descriptions, or Google My Business profiles. Check out our <a href="/blog/local-seo-checklist-for-halifax-business-owners.html">Local SEO Checklist</a> to fix this today.</p>

          <h2>Fixing These Issues</h2>
          <p>The good news? All of these mistakes are fixable. Often, a simple refresh or a migration to better <a href="/pillars/website-hosting-care-plans.html">hosting</a> can solve the biggest issues overnight. Don't let a bad website hold your great business back.</p>
        `
      }
    ]
  },
  {
    id: "website-hosting-care-plans",
    slug: "website-hosting-care-plans",
    title: "Website Hosting & Care Plans",
    shortTitle: "Hosting & Care",
    description: "Fast, secure hosting with daily backups and monthly maintenance. We handle the tech so you can handle your business.",
    content: `
      <p>A website isn't a "set it and forget it" asset. It needs software updates, security patches, and regular backups to stay safe and fast. For many small business owners, this maintenance is a headache they don't have time for.</p>
      <p>Web 247 provides managed hosting and care plans specifically designed for Halifax small businesses. We host your site on lightning-fast servers optimized for Canadian traffic, ensuring your customers never wait for a page to load.</p>
      <p>Our care plans include monthly reporting, uptime monitoring, and small content updates. Think of us as your in-house web team, available 24/7, for a fraction of the cost of hiring an employee.</p>
    `,
    posts: [
      {
        slug: "what-to-look-for-in-small-business-web-hosting",
        title: "What to Look for in Small Business Web Hosting",
        excerpt: "Why cheap shared hosting might be costing you customers (and how to choose better).",
        content: `
          <p>When building a new website, hosting is often an afterthought. Many business owners simply pick the cheapest option they see on TV, paying $2.99/month and thinking they got a deal. But in the world of web hosting, you truly get what you pay for.</p>

          <h2>The Problem with "Cheap" Shared Hosting</h2>
          <p>Budget hosts cram thousands of websites onto a single server. It's like living in a crowded apartment building with thin walls. If your neighbor gets a spike in traffic (or gets hacked), your website slows down or crashes. For a business, this unreliability is unacceptable.</p>

          <h2>Why Location Matters</h2>
          <p>Did you know the physical location of your server affects speed? If your customers are in Halifax, but your website is hosted on a server in Texas or Germany, the data has to travel further. Web 247 uses Canadian servers to ensure the fastest possible connection for your local customers.</p>

          <h2>Key Features of Premium Hosting</h2>
          <p>When evaluating <a href="/pillars/website-hosting-care-plans.html">hosting plans</a>, look for these non-negotiables:</p>
          <ul>
            <li><strong>SSL Certificates:</strong> That little padlock in the browser bar is mandatory for security and trust.</li>
            <li><strong>Daily Backups:</strong> If your site breaks, can you restore it to how it looked yesterday with one click?</li>
            <li><strong>Uptime Guarantees:</strong> Ensure the host promises at least 99.9% uptime.</li>
            <li><strong>Support:</strong> Can you call someone if your email stops working?</li>
          </ul>

          <h2>Managed Hosting vs. DIY</h2>
          <p>The biggest difference with Web 247 is that we offer <em>managed</em> hosting. This means we handle the technical side. You don't need to know what cPanel or FTP is. You just send us an email, and we take care of it. It's peace of mind for business owners who want to focus on running their business, not debugging server errors.</p>
        `
      },
      {
        slug: "why-website-maintenance-matters-more-than-you-think",
        title: "Why Website Maintenance Matters More Than You Think",
        excerpt: "Security breaches and broken plugins happen. Here is how a care plan protects your investment.",
        content: `
          <p>Imagine buying a new car and never changing the oil. It might run fine for a year, but eventually, the engine will seize. Websites are exactly the same. They are built on software (like WordPress or React libraries) that is constantly being updated to fix security holes and improve performance.</p>

          <h2>The Security Risk</h2>
          <p>Small business websites are the #1 target for automated bots. Hackers don't care that you're a local bakery; they want to use your server to send spam emails. Without regular security patches, your site becomes vulnerable. A hacked site can destroy your reputation instantly.</p>

          <h2>Plugin Conflicts and Broken Forms</h2>
          <p>Have you ever visited a website and found the contact form didn't work? That's usually caused by an outdated plugin. Regular maintenance involves testing these forms and features to ensure they actually work when a customer tries to contact you.</p>

          <h2>The Cost of Downtime</h2>
          <p>If your website goes down, how much business do you lose? For a restaurant, it could be five reservations. For a contractor, it could be a $10,000 job. Our <a href="/pillars/website-hosting-care-plans.html">Care Plans</a> include 24/7 uptime monitoring. If your site goes down, we know about it instantly and start fixing it before you even realize there's a problem.</p>

          <h2>Protect Your Investment</h2>
          <p>You spent money building a beautiful, <a href="/pillars/affordable-web-design-halifax.html">custom website</a>. Don't let a bad website hold your great business back.</p>
        `
      },
      {
        slug: "how-fast-websites-help-you-get-more-leads",
        title: "How Fast Websites Help You Get More Leads",
        excerpt: "Speed kills... your competition. See how page load time directly impacts your bottom line.",
        content: `
          <p>In the digital age, attention spans are shorter than ever. Studies show that 53% of mobile users abandon a site if it takes longer than 3 seconds to load. Speed isn't just a technical metric; it's a business metric.</p>

          <h2>Speed and First Impressions</h2>
          <p>A slow website feels unprofessional. It makes users wonder, "If their website is this slow, is their service slow too?" A lightning-fast website, on the other hand, feels efficient, modern, and trustworthy. It sets a positive tone before the customer even reads a word of your copy.</p>

          <h2>Google Loves Speed</h2>
          <p>Google's algorithm explicitly uses page speed as a ranking factor. This is part of their "Core Web Vitals" update. If your site is slower than your competitors, Google will rank them higher than you. It's that simple. This is a crucial part of our <a href="/pillars/small-business-seo-basics.html">SEO strategy</a>.</p>

          <h2>Conversion Rate Impact</h2>
          <p>Amazon found that every 100ms of latency cost them 1% in sales. While you aren't Amazon, the principle holds true. Faster websites convert better. If you make the user wait, you give them time to reconsider their decision to contact you.</p>

          <h2>How We optimize for Speed</h2>
          <p>At Web 247, we obsess over performance. We use:</p>
          <ul>
            <li><strong>Next-Gen Image Formats:</strong> Compressing images without losing quality.</li>
            <li><strong>Code Minification:</strong> Stripping unnecessary characters from code files.</li>
            <li><strong>Premium Hosting:</strong> Using high-performance servers.</li>
            <li><strong>Caching:</strong> Storing parts of your site in the user's browser for instant loading on return visits.</li>
          </ul>
          
          <p>Don't let a slow site kill your leads. <a href="/#contact">Get a free speed audit</a> from us today.</p>
        `
      }
    ]
  },
  {
    id: "small-business-seo-basics",
    slug: "small-business-seo-basics",
    title: "Small Business SEO Basics",
    shortTitle: "SEO Basics",
    description: "Get found by local customers in Halifax. Simple, effective SEO strategies that actually move the needle.",
    content: `
      <p>Search Engine Optimization (SEO) creates a lot of confusion. "Gurus" promise the world but often deliver nothing. At Web 247, we focus on what actually matters for local Halifax businesses: showing up when your neighbors search for your services.</p>
      <p>Our approach to SEO is foundational. We build websites that Google understands, with clear structure, fast load times, and locally relevant content. We help you claim your digital territory in the HRM area.</p>
      <p>You don't need to know how algorithms work—you just need to know that your website is working for you, bringing in qualified leads from search results day after day.</p>
    `,
    posts: [
      {
        slug: "local-seo-checklist-for-halifax-business-owners",
        title: "Local SEO Checklist for Halifax Business Owners",
        excerpt: "The essential steps to ranking in the 'Map Pack' and getting found by local customers.",
        content: `
          <p>For a local business in Halifax, "Local SEO" is the holy grail. It's the difference between showing up in that coveted "Map Pack" (the map with 3 businesses at the top of Google) or being buried on page 2. The best part? You can do a lot of it yourself.</p>

          <h2>1. Google Business Profile (formerly GMB)</h2>
          <p>This is non-negotiable. Claim your listing. Fill out every single field. Add photos of your team and your work. And most importantly, get reviews. Reply to every review, good or bad. This signals to Google that you are an active, legitimate business.</p>

          <h2>2. NAP Consistency</h2>
          <p>NAP stands for Name, Address, Phone Number. Google wants to see this match <em>exactly</em> across the internet. If your Facebook page says "123 Main St" but your website says "123 Main Street, Unit 1", Google gets confused. Audit your directory listings (YellowPages, Yelp, etc.) and make them identical.</p>

          <h2>3. Local Keywords</h2>
          <p>Don't just optimize for "Plumber". Optimize for "Plumber in Halifax", "Emergency Plumber Dartmouth", or "Hot Water Tank Repair Bedford". Be specific to the neighborhoods you serve. (See our guide on <a href="/blog/how-to-write-website-copy-that-gets-more-local-customers.html">writing local copy</a>).</p>

          <h2>4. Mobile Optimization</h2>
          <p>Local searches happen on phones. "Coffee shop near me", "Tow truck near me". If your site isn't mobile-friendly, you won't rank for these high-intent searches. This is why all <a href="/pillars/affordable-web-design-halifax.html">Web 247 websites</a> are mobile-first.</p>

          <h2>5. Local Backlinks</h2>
          <p>Getting links from other Halifax websites is huge. Sponsor a local soccer team? Ask for a link on their site. Member of the Chamber of Commerce? Make sure your profile links to your site. These local signals build immense trust with Google.</p>

          <p>SEO doesn't have to be magic. It's about proving to Google that you are the best answer for a local customer's question.</p>
        `
      },
      {
        slug: "how-to-write-website-copy-that-gets-more-local-customers",
        title: "How to Write Website Copy That Gets More Local Customers",
        excerpt: "Speak their language. How to write authentic copy that connects with the Halifax community.",
        content: `
          <p>Your website design captures attention, but your words (copy) close the sale. Too many businesses write copy that sounds robotic, corporate, or generic. To win in a local market like Halifax, you need to sound like a local.</p>

          <h2>Speak to the "Halifax" Experience</h2>
          <p>Don't just say "We serve the HRM." Mention specific landmarks or neighborhoods. "Serving customers from the Hydrostone to Clayton Park." Mention the weather ("We handle snow removal for those brutal February storms"). This signals to the reader: <em>We are one of you. We understand your reality.</em></p>

          <h2>Focus on "You" not "We"</h2>
          <p>Count how many times your homepage says "We" (We are great, We have 10 years experience) vs "You" (You will save time, You will have peace of mind). Flip the script. Your customer doesn't care about your award; they care about how you can solve their problem.</p>

          <h2>Be Clear, Not Clever</h2>
          <p>Avoid industry jargon. Don't say "We provide synergistic logistical solutions." Say "We move your furniture safely." Confusion is the enemy of conversion. If a 10-year-old can't understand what you do within 5 seconds of looking at your site, rewrite it.</p>

          <h2>Include Social Proof</h2>
          <p>Testimonials are powerful, but <em>local</em> testimonials are better. "Great service - John" is okay. "Best pizza in Dartmouth! - Sarah from Cole Harbour" is gold. It proves real people in the community trust you.</p>

          <p>Writing great copy is part of our <a href="/pillars/affordable-web-design-halifax.html">web design process</a>. We help interview you to find your unique voice and translate it into words that sell.</p>
        `
      },
      {
        slug: "what-is-on-page-seo-explained-simple",
        title: "What is On-Page SEO? Explained Simply",
        excerpt: "No jargon, just results. Understanding titles, headings, and meta tags for beginners.",
        content: `
          <p>On-Page SEO refers to the optimizations you make directly on your website pages to help Google understand what your content is about. Unlike "Off-Page SEO" (like getting backlinks), you have 100% control over this.</p>

          <h2>1. Title Tags</h2>
          <p>This is the blue link text that shows up in Google search results. It is the single most important ranking factor. It should contain your main keyword and your city. <br><em>Bad: "Home"</em><br><em>Good: "Affordable Web Design Halifax | Web 247"</em></p>

          <h2>2. Headings (H1, H2, H3)</h2>
          <p>Headings aren't just for making text big. They create a hierarchy. Your H1 is the main topic (e.g., "Halifax Landscaping Services"). Your H2s are subtopics (e.g., "Lawn Mowing", "Snow Removal"). Google reads these to understand the structure of your page.</p>

          <h2>3. Meta Descriptions</h2>
          <p>This is the short paragraph under the title in search results. It doesn't directly affect ranking, but it affects "Click Through Rate." Write it like an ad. Give people a reason to click <em>your</em> link instead of the competitor's.</p>

          <h2>4. Alt Text for Images</h2>
          <p>Google can't "see" images. You have to describe them. If you upload a photo of your bakery, name the file "halifax-bakery-croissants.jpg" and add Alt Text like "Fresh croissants at a bakery in downtown Halifax". This helps you show up in Google Image Search.</p>

          <h2>5. Internal Linking</h2>
          <p>Link your pages together! If you mention "hosting" in a blog post, link it to your <a href="/pillars/website-hosting-care-plans.html">Hosting Services page</a>. This helps Google crawl your site and understand which pages are most important.</p>

          <p>Mastering these basics puts you ahead of 90% of local competitors who just throw a website up and hope for the best. At Web 247, we build every site with these <a href="/pillars/small-business-seo-basics.html">SEO fundamentals</a> baked in.</p>
        `
      }
    ]
  }
];

const FEATURES = [
  {
    title: "Local & Fast Support",
    description: "Based right here in Halifax. No call centers, just direct support when you need it."
  },
  {
    title: "Beautiful Designs",
    description: "Luxury aesthetics optimized for conversion. We make you look more expensive than you are."
  },
  {
    title: "Google Optimized",
    description: "Built with SEO best practices from the ground up to help you rank locally."
  },
  {
    title: "Mobile First",
    description: "Over 60% of traffic is mobile. Your site will look perfect on every device."
  }
];

const FAQS = [
  {
    question: "How much does a website cost?",
    answer: "We offer transparent package pricing starting at affordable rates for small businesses. Contact us for a custom quote based on your specific needs."
  },
  {
    question: "How long does it take to build?",
    answer: "Most standard 5-page small business websites are launched within 2-3 weeks from the time we receive your content."
  },
  {
    question: "Do you offer hosting?",
    answer: "Yes! We offer premium managed hosting and care plans to keep your site secure, fast, and backed up daily."
  },
  {
    question: "Will my website work on phones?",
    answer: "Absolutely. All our designs are 'mobile-first', meaning we design for the smallest screen and scale up, ensuring a perfect experience on any device."
  }
];

// --- HTML GENERATION HELPERS ---

const HEAD_TEMPLATE = (title, description, schema = null) => `
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1" />
    
    <title>${title} | Web 247 Halifax</title>
    <meta name="description" content="${description}" />

    <meta property="og:title" content="${title} | Web 247 Halifax" />
    <meta property="og:description" content="${description}" />
    <meta property="og:type" content="website" />
    <meta property="og:image" content="https://replit.com/public/images/opengraph.png" />
    
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:site" content="@replit" />
    <meta name="twitter:title" content="${title} | Web 247 Halifax" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="https://replit.com/public/images/opengraph.png" />

    <link rel="icon" type="image/png" href="/favicon.png" />
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap" rel="stylesheet">
    
    ${schema ? `<script type="application/ld+json">${JSON.stringify(schema)}</script>` : ''}
    
    <!-- Import Main JS (which imports CSS) -->
    <script type="module" src="/main.js"></script>
  </head>
  <body class="font-sans antialiased bg-background text-foreground selection:bg-primary/20 selection:text-foreground">
`;

const HEADER_TEMPLATE = (currentPath) => `
    <header class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent bg-white/95 backdrop-blur-md border-border py-4 shadow-sm">
      <div class="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="/" class="font-serif text-2xl md:text-3xl font-bold tracking-tighter hover:opacity-80 transition-opacity">
          Web <span class="text-gold">247</span>
        </a>

        <nav class="hidden md:flex items-center space-x-8">
          ${NAV_LINKS.map(link => `
            <a href="${link.href}" class="text-sm font-medium uppercase tracking-widest hover:text-primary transition-colors ${
              currentPath === link.href ? "text-primary border-b border-primary" : "text-foreground/80"
            }">
              ${link.label}
            </a>
          `).join('')}
          <a href="/#contact" class="px-6 py-2 bg-foreground text-background hover:bg-primary hover:text-foreground transition-all duration-300 font-medium text-sm uppercase tracking-wide">
            Get a Quote
          </a>
        </nav>

        <button id="mobile-menu-toggle" class="md:hidden text-foreground" aria-label="Toggle menu">
          <!-- Menu Icon -->
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="menu-icon"><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="18" x2="20" y2="18"/></svg>
        </button>
      </div>

      <!-- Mobile Nav Overlay -->
      <div id="mobile-menu" class="hidden absolute top-full left-0 right-0 bg-background border-b border-border p-6 flex flex-col space-y-4 shadow-xl">
        ${NAV_LINKS.map(link => `
          <a href="${link.href}" class="text-lg font-medium py-2 border-b border-border/50 hover:text-primary hover:pl-2 transition-all">
            ${link.label}
          </a>
        `).join('')}
        <a href="/#contact" class="mt-4 px-6 py-3 bg-foreground text-background text-center font-medium uppercase tracking-wide hover:bg-primary hover:text-foreground transition-colors">
          Get a Quote
        </a>
      </div>
    </header>
    <main class="flex-grow pt-20">
`;

const FOOTER_TEMPLATE = `
    </main>
    <footer class="relative text-white overflow-hidden bg-black">
      <div class="absolute inset-0 z-0 opacity-100" style="background-image: url('/assets/generated_images/luxury_black_and_gold_texture_background.png'); background-size: cover; background-position: center;"></div>
      <div class="absolute inset-0 bg-black/85 z-10"></div>

      <div class="relative z-20 container mx-auto px-6 py-16 md:py-24">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div class="md:col-span-2">
            <a href="/" class="font-serif text-3xl md:text-4xl font-bold tracking-tighter text-white mb-6 inline-block">
              Web <span class="text-gold">247</span>
            </a>
            <p class="text-white/60 max-w-md text-lg leading-relaxed mb-8">
              Elevating Halifax small businesses with premium, affordable web design and managed hosting.
              <br />
              <span class="text-gold italic mt-2 block">Premium look. Small business price.</span>
            </p>
          </div>
          
          <div>
            <h4 class="font-serif text-xl mb-6 text-white">Services</h4>
            <ul class="space-y-4">
              ${NAV_LINKS.slice(1).map(link => `
                <li>
                  <a href="${link.href}" class="text-white/60 hover:text-gold transition-colors text-sm uppercase tracking-wide">
                    ${link.label}
                  </a>
                </li>
              `).join('')}
            </ul>
          </div>

          <div>
            <h4 class="font-serif text-xl mb-6 text-white">Contact</h4>
            <ul class="space-y-4 text-white/60">
              <li>Halifax, Nova Scotia</li>
              <li>Canada</li>
              <li>
                <a href="mailto:hello@web247.ca" class="hover:text-gold transition-colors">
                  hello@web247.ca
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div class="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-white/40 uppercase tracking-widest">
          <p>&copy; ${new Date().getFullYear()} Web 247. All rights reserved.</p>
          <div class="flex space-x-6 mt-4 md:mt-0">
            <a href="#" class="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" class="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  </body>
</html>
`;

// --- ICONS ---
const ICONS = {
  arrowRight: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="ml-2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  star: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-primary mr-2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  check: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-primary mr-3 mt-0.5 flex-shrink-0"><path d="M20 6 9 17l-5-5"/></svg>`,
  award: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-primary"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>`,
  arrowLeft: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mr-2"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>`
};

// --- PAGES GENERATION ---

function generateHome() {
  const featuredPosts = PILLARS.flatMap(p => p.posts.map(post => ({...post, pillarSlug: p.slug}))).slice(0, 3);
  const postImages = [
    "/assets/generated_images/affordable_luxury_pricing_display.png",
    "/assets/generated_images/website_structure_layouts_visualization.png",
    "/assets/generated_images/common_web_design_mistakes_illustration.png"
  ];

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
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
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

  const content = `
      <!-- Hero Section -->
      <section class="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div class="absolute inset-0 z-0 opacity-30" style="background-image: url('/assets/generated_images/white_and_gold_marble_texture_background.png'); background-size: cover; background-position: center;"></div>
        <div class="absolute inset-0 bg-gradient-to-b from-transparent to-white z-0"></div>

        <div class="container mx-auto px-6 relative z-10 text-center max-w-4xl">
          <span class="inline-block py-1 px-3 border border-primary/30 rounded-full text-xs uppercase tracking-[0.2em] text-primary mb-6 font-medium bg-white/50 backdrop-blur-sm">
            Halifax, Nova Scotia
          </span>
          <h1 class="text-5xl md:text-7xl lg:text-8xl font-serif font-medium text-foreground mb-8 leading-[1.1]">
            Premium Looking Websites. <br/>
            <span class="italic text-4xl md:text-6xl lg:text-7xl text-foreground/80 font-normal">Small-Business Friendly Prices.</span>
          </h1>
          <p class="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            We build affordable, luxury-style websites for Halifax businesses that want to look expensive without paying agency prices.
          </p>
          <div class="flex flex-col sm:flex-row justify-center gap-4">
            <a href="#contact" class="px-8 py-4 bg-foreground text-background hover:bg-primary hover:text-foreground transition-all duration-300 font-medium text-sm uppercase tracking-widest min-w-[200px]">
              Get a Free Quote
            </a>
            <a href="#services" class="px-8 py-4 bg-white border border-foreground/10 hover:border-primary text-foreground hover:text-primary transition-all duration-300 font-medium text-sm uppercase tracking-widest min-w-[200px]">
              View Packages
            </a>
          </div>
        </div>
      </section>

      <!-- Services Section -->
      <section id="services" class="py-24 bg-white">
        <div class="container mx-auto px-6">
          <div class="text-center mb-16">
            <h2 class="text-4xl md:text-5xl font-serif mb-4">Our Expertise</h2>
            <div class="w-24 h-1 bg-primary mx-auto"></div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            ${PILLARS.map((pillar, index) => `
              <div class="group p-8 md:p-10 border border-border hover:border-primary transition-all duration-500 bg-card hover:shadow-2xl hover:shadow-primary/5 relative overflow-hidden">
                <div class="absolute top-0 left-0 w-full h-1 bg-primary transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
                <span class="text-6xl font-serif text-primary/10 absolute top-4 right-6 font-bold -z-0">0${index + 1}</span>
                <h3 class="text-2xl font-serif mb-4 relative z-10">${pillar.shortTitle}</h3>
                <p class="text-muted-foreground mb-8 relative z-10 leading-relaxed">
                  ${pillar.description}
                </p>
                <a href="/pillars/${pillar.slug}.html" class="inline-flex items-center text-xs uppercase tracking-widest font-bold border-b border-primary pb-1 hover:text-primary transition-colors relative z-10">
                  Learn More ${ICONS.arrowRight}
                </a>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- Why Choose Us -->
      <section class="py-24 bg-secondary relative overflow-hidden">
        <div class="container mx-auto px-6 relative z-10">
          <div class="flex flex-col lg:flex-row items-center gap-16">
            <div class="lg:w-1/2">
              <div class="relative">
                <div class="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-primary"></div>
                <div class="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-primary"></div>
                <img 
                  src="/assets/generated_images/modern_minimalist_office_desk_web_design.png" 
                  alt="Web Design Halifax Office" 
                  class="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl"
                  loading="lazy"
                />
              </div>
            </div>
            <div class="lg:w-1/2">
              <h2 class="text-4xl md:text-5xl font-serif mb-8">Why Choose Web 247?</h2>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-8">
                ${FEATURES.map(feature => `
                  <div>
                    <h4 class="font-serif text-lg mb-2 flex items-center">
                      ${ICONS.star}
                      ${feature.title}
                    </h4>
                    <p class="text-sm text-muted-foreground leading-relaxed">
                      ${feature.description}
                    </p>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Featured Articles -->
      <section class="py-24 bg-white">
        <div class="container mx-auto px-6">
          <div class="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 class="text-4xl md:text-5xl font-serif mb-4">Latest Insights</h2>
              <p class="text-muted-foreground max-w-md">Tips and strategies for Halifax business owners to grow online.</p>
            </div>
            <a href="/pillars/affordable-web-design-halifax.html" class="hidden md:inline-flex items-center text-xs uppercase tracking-widest font-bold border-b border-primary pb-1 hover:text-primary transition-colors">
              View All Articles ${ICONS.arrowRight}
            </a>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            ${featuredPosts.map((post, idx) => `
              <article class="group cursor-pointer">
                <a href="/blog/${post.slug}.html" class="block">
                  <div class="aspect-[4/3] bg-secondary mb-6 relative overflow-hidden shadow-lg">
                    <img 
                      src="${postImages[idx]}" 
                      alt="${post.title}"
                      loading="lazy"
                      class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div class="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
                  </div>
                  <div class="flex items-center space-x-2 text-xs text-primary font-bold uppercase tracking-widest mb-3">
                    <span>Blog</span>
                    <span class="w-1 h-1 bg-primary rounded-full"></span>
                    <span>Read Now</span>
                  </div>
                  <h3 class="text-xl font-serif leading-tight mb-3 group-hover:text-primary transition-colors">
                    ${post.title}
                  </h3>
                  <p class="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                    ${post.excerpt}
                  </p>
                </a>
              </article>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- FAQ -->
      <section class="py-24 bg-secondary/30">
        <div class="container mx-auto px-6 max-w-3xl">
          <h2 class="text-4xl font-serif text-center mb-12">Frequently Asked Questions</h2>
          <div class="space-y-6">
            ${FAQS.map(faq => `
              <div class="bg-white p-8 shadow-sm border border-border">
                <h3 class="font-serif text-lg mb-3">${faq.question}</h3>
                <p class="text-muted-foreground text-sm leading-relaxed">${faq.answer}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- Contact CTA -->
      <section id="contact" class="py-24 bg-black text-white relative overflow-hidden">
        <div class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div class="container mx-auto px-6 text-center relative z-10">
          <h2 class="text-4xl md:text-6xl font-serif mb-6">Ready to Elevate Your Brand?</h2>
          <p class="text-white/60 text-lg max-w-2xl mx-auto mb-10">
            Get a premium website that builds trust and gets you more local customers.
          </p>
          
          <div class="max-w-md mx-auto bg-white/5 backdrop-blur-sm border border-white/10 p-8">
             <form class="space-y-4" onsubmit="event.preventDefault()">
               <div>
                 <label class="sr-only">Name</label>
                 <input type="text" placeholder="Your Name" class="w-full bg-transparent border-b border-white/20 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-gold transition-colors" />
               </div>
               <div>
                 <label class="sr-only">Email</label>
                 <input type="email" placeholder="Email Address" class="w-full bg-transparent border-b border-white/20 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-gold transition-colors" />
               </div>
               <div>
                 <label class="sr-only">Message</label>
                 <textarea placeholder="Tell us about your project..." rows="3" class="w-full bg-transparent border-b border-white/20 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-gold transition-colors resize-none"></textarea>
               </div>
               <button type="submit" class="w-full py-4 bg-gold text-black font-bold uppercase tracking-widest hover:bg-white transition-colors mt-4">
                 Request Quote
               </button>
             </form>
          </div>
        </div>
      </section>
  `;

  return HEAD_TEMPLATE("Premium Web Design Halifax", "Web 247 offers affordable luxury websites, hosting, and SEO for Halifax small businesses.", [schema, faqSchema]) + HEADER_TEMPLATE("/") + content + FOOTER_TEMPLATE;
}

function generatePillar(pillar) {
  const otherPillars = PILLARS.filter(p => p.slug !== pillar.slug);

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

  let pricingHtml = '';
  if (pillar.pricingTiers) {
    pricingHtml = `
      <div class="py-20 bg-white">
        <div class="container mx-auto px-6">
          <h2 class="text-4xl font-serif mb-4 text-center">Simple, Transparent Pricing</h2>
          <p class="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">Everything you see is what you pay. No hidden fees. No surprise costs.</p>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            ${pillar.pricingTiers.map(tier => `
              <div class="border transition-all duration-300 p-8 flex flex-col h-full ${tier.highlighted ? "border-primary bg-primary/5 shadow-2xl shadow-primary/20 scale-105" : "border-border hover:border-primary/50"}">
                ${tier.highlighted ? `<div class="text-xs font-bold uppercase tracking-widest text-primary mb-4 bg-primary/10 w-fit px-3 py-1">Most Popular</div>` : ''}
                <h3 class="text-2xl font-serif mb-2">${tier.name}</h3>
                <div class="text-4xl font-serif text-primary mb-2">${tier.price}</div>
                <p class="text-sm text-muted-foreground mb-6 flex-grow">${tier.description}</p>
                <ul class="space-y-3 mb-8">
                  ${tier.features.map(feature => `
                    <li class="text-sm flex items-start">
                      ${ICONS.check}
                      <span>${feature}</span>
                    </li>
                  `).join('')}
                </ul>
                <a href="/#contact" class="py-3 px-6 text-center font-bold uppercase tracking-widest text-sm transition-all duration-300 ${tier.highlighted ? "bg-primary text-black hover:bg-primary/80" : "border border-foreground text-foreground hover:bg-foreground hover:text-background"}">
                  Get Started
                </a>
              </div>
            `).join('')}
          </div>
          <p class="text-center text-xs text-muted-foreground mt-8 uppercase tracking-widest">All packages include 30 days of free support & unlimited revisions until you're thrilled</p>
        </div>
      </div>
    `;
  }

  let caseStudiesHtml = '';
  if (pillar.caseStudies) {
    caseStudiesHtml = `
      <div class="bg-black text-white py-20">
        <div class="container mx-auto px-6">
          <h2 class="text-4xl font-serif mb-4 text-center">Success Stories</h2>
          <p class="text-center text-white/60 mb-16 max-w-2xl mx-auto">Real Halifax businesses getting real results with Web 247 websites.</p>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            ${pillar.caseStudies.map(study => `
              <div class="bg-white/5 border border-white/10 p-8 hover:border-primary transition-all duration-300 group">
                <div class="flex items-center mb-4">
                  <div class="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center mr-3">
                    ${ICONS.award}
                  </div>
                  <span class="text-xs uppercase tracking-widest font-bold text-primary">Case Study</span>
                </div>
                <h3 class="text-xl font-serif mb-3 group-hover:text-primary transition-colors">${study.title}</h3>
                <p class="text-white/70 text-sm mb-4">${study.description}</p>
                <div class="text-xs space-y-2 text-white/60">
                  <p><span class="text-primary font-bold">Challenge:</span> ${study.challenge}</p>
                  <p><span class="text-primary font-bold">Solution:</span> ${study.solution}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  const content = `
      <div class="pt-12 pb-24">
        <!-- Header -->
        <div class="container mx-auto px-6 mb-16 text-center max-w-4xl">
          <div class="text-xs font-bold uppercase tracking-widest text-primary mb-4">
             <a href="/" class="hover:underline">Home</a> / ${pillar.shortTitle}
          </div>
          <h1 class="text-5xl md:text-6xl font-serif mb-8 leading-tight">${pillar.title}</h1>
          <div class="prose prose-lg prose-neutral mx-auto text-muted-foreground leading-relaxed">
            ${pillar.content}
          </div>
          
          <div class="mt-10">
            <a href="/#contact" class="inline-block px-8 py-4 bg-foreground text-background hover:bg-primary hover:text-foreground transition-all duration-300 font-medium text-sm uppercase tracking-widest">
              Get Started Today
            </a>
          </div>
        </div>

        ${caseStudiesHtml}
        ${pricingHtml}

        <!-- Blog Posts Grid -->
        <div class="bg-secondary/30 py-20">
          <div class="container mx-auto px-6">
            <h2 class="text-3xl font-serif mb-12 text-center">Related Articles</h2>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              ${pillar.posts.map(post => `
                <a href="/blog/${post.slug}.html" class="bg-white p-8 border border-border hover:border-primary transition-all duration-300 shadow-sm hover:shadow-md group h-full flex flex-col">
                  <h3 class="font-serif text-xl mb-4 group-hover:text-primary transition-colors">${post.title}</h3>
                  <p class="text-sm text-muted-foreground mb-6 flex-grow leading-relaxed">${post.excerpt}</p>
                  <div class="text-xs font-bold uppercase tracking-widest text-primary flex items-center mt-auto">
                    Read Article ${ICONS.arrowRight}
                  </div>
                </a>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- Cross Linking -->
        <div class="container mx-auto px-6 py-20 border-t border-border">
          <h2 class="text-2xl font-serif mb-8 text-center">Explore Other Services</h2>
          <div class="flex flex-col sm:flex-row justify-center gap-8">
            ${otherPillars.map(p => `
              <a href="/pillars/${p.slug}.html" class="text-center group">
                <div class="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                  ${ICONS.arrowRight}
                </div>
                <h4 class="font-serif text-lg">${p.shortTitle}</h4>
              </a>
            `).join('')}
          </div>
        </div>
      </div>
  `;

  return HEAD_TEMPLATE(pillar.title, pillar.description, breadcrumbSchema) + HEADER_TEMPLATE(`/pillars/${pillar.slug}.html`) + content + FOOTER_TEMPLATE;
}

function generateBlogPost(post, parentPillar) {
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

  const content = `
      <article class="pt-12 pb-24">
        <!-- Minimalist Header -->
        <div class="container mx-auto px-6 max-w-3xl text-center mb-16">
           <div class="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-6 flex justify-center items-center gap-2">
             <a href="/" class="hover:text-primary">Home</a> / 
             <a href="/pillars/${parentPillar.slug}.html" class="hover:text-primary">${parentPillar.shortTitle}</a>
          </div>
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-serif mb-8 leading-tight text-foreground">${post.title}</h1>
          <div class="w-24 h-1 bg-primary mx-auto mb-8"></div>
          <p class="text-xl text-muted-foreground italic font-serif">${post.excerpt}</p>
        </div>

        <!-- Content Body -->
        <div class="container mx-auto px-6 max-w-3xl">
          <div class="prose prose-xl prose-neutral font-light leading-loose text-foreground/80 drop-cap">
            ${post.content.replace(/href="\/pillars\//g, 'href="/pillars/').replace(/href="\/blog\//g, 'href="/blog/').replace(/.html"/g, '"').replace(/\/pillars\/([^"]+)"/g, '/pillars/$1.html"').replace(/\/blog\/([^"]+)"/g, '/blog/$1.html"')} 
            <!-- Hacky regex to ensure internal links in content point to .html files if they don't already -->
          </div>
          
          <!-- CTA Box -->
          <div class="mt-16 p-8 md:p-12 bg-black text-white text-center relative overflow-hidden">
             <div class="relative z-10">
               <h3 class="font-serif text-3xl mb-4">Need a Professional Website?</h3>
               <p class="text-white/60 mb-8 max-w-lg mx-auto">Get an affordable website built by Web 247. Premium design for Halifax small businesses.</p>
               <a href="/#contact" class="inline-block px-8 py-3 bg-gold text-black font-bold uppercase tracking-widest hover:bg-white transition-colors">
                 Get a Quote
               </a>
             </div>
             <div class="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
             <div class="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -ml-32 -mb-32"></div>
          </div>

          <!-- Navigation Footer -->
          <div class="mt-12 pt-12 border-t border-border flex justify-between items-center">
            <a href="/pillars/${parentPillar.slug}.html" class="flex items-center text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors">
              ${ICONS.arrowLeft} Back to ${parentPillar.shortTitle}
            </a>
            <a href="/" class="flex items-center text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors">
              Home 
            </a>
          </div>
        </div>
      </article>
  `;

  // Fix internal links in content to point to .html
  const processedContent = content.replace(/href="\/pillars\/([^"]+)"/g, 'href="/pillars/$1.html"').replace(/href="\/blog\/([^"]+)"/g, 'href="/blog/$1.html"').replace(/.html.html/g, '.html');

  return HEAD_TEMPLATE(post.title, post.excerpt, articleSchema) + HEADER_TEMPLATE(`/blog/${post.slug}.html`) + processedContent + FOOTER_TEMPLATE;
}


// --- MAIN EXECUTION ---

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function writeFile(filePath, content) {
  fs.writeFileSync(filePath, content);
  console.log(`Generated: ${filePath}`);
}

const OUT_DIR = path.join(__dirname, '../client');
ensureDir(path.join(OUT_DIR, 'pillars'));
ensureDir(path.join(OUT_DIR, 'blog'));

// 1. Generate Home
writeFile(path.join(OUT_DIR, 'index.html'), generateHome());

// 2. Generate Pillars
PILLARS.forEach(pillar => {
  writeFile(path.join(OUT_DIR, `pillars/${pillar.slug}.html`), generatePillar(pillar));
});

// 3. Generate Blog Posts
PILLARS.forEach(pillar => {
  pillar.posts.forEach(post => {
    writeFile(path.join(OUT_DIR, `blog/${post.slug}.html`), generateBlogPost(post, pillar));
  });
});

console.log('Static site generation complete!');
