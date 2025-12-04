export const SITE_NAME = "Web 247";
export const SITE_URL = "https://web247.ca"; // Placeholder
export const CONTACT_EMAIL = "hello@web247.ca";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/pillars/affordable-web-design-halifax", label: "Web Design" },
  { href: "/pillars/website-hosting-care-plans", label: "Hosting & Care" },
  { href: "/pillars/small-business-seo-basics", label: "SEO Basics" },
];

export const PILLARS = [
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
          <p>Platforms like Wix or Squarespace promise ease of use. While the upfront cost is low, the time investment is massive. More importantly, without a background in design and <a href="/pillars/small-business-seo-basics">SEO basics</a>, you often end up with a site that looks "homemade" and fails to rank on Google.</p>

          <h3>2. The Freelancer / Web 247 Tier ($1,500 - $4,000)</h3>
          <p>This is the sweet spot for most small businesses. You get a professional, custom design that separates you from competitors. At Web 247, we specialize in this tier—delivering <a href="/pillars/affordable-web-design-halifax">affordable web design in Halifax</a> that looks like it cost three times as much. We focus on clean code, fast loading speeds, and luxury aesthetics that build trust.</p>

          <h3>3. The Full-Service Agency ($5,000 - $20,000+)</h3>
          <p>Agencies have high overheads (offices, large teams) that get passed on to you. If you need complex custom software or a massive e-commerce platform, they are worth it. But for a standard service-based business website, you are often paying for their rent rather than the value of the site itself.</p>

          <h2>Hidden Costs to Watch Out For</h2>
          <p>When comparing quotes, make sure you ask about ongoing fees. Some "cheap" websites come with expensive strings attached:</p>
          <ul>
            <li><strong>Hosting Fees:</strong> Are they charging $50/month for slow shared hosting? (Check out our transparent <a href="/pillars/website-hosting-care-plans">hosting and care plans</a> instead).</li>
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
          <p>Multi-page sites are the traditional standard. They allow for dedicated pages for each service, an "About Us" page, and a blog. This structure is superior for <a href="/pillars/small-business-seo-basics">SEO purposes</a> because it allows you to target specific keywords on specific pages.</p>

          <h3>Who is it for?</h3>
          <ul>
            <li><strong>Professional Services:</strong> Lawyers, accountants, and clinics need to build deep trust and authority.</li>
            <li><strong>Content-Heavy Businesses:</strong> If you plan to use <a href="/blog/how-to-write-website-copy-that-gets-more-local-customers">content marketing</a> to grow, you need a blog structure.</li>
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
          <p>Nova Scotians are patient people, but not online. If your site takes more than 3 seconds to load, 40% of visitors will bounce. This is often caused by cheap hosting or unoptimized images. (Read more about <a href="/blog/how-fast-websites-help-you-get-more-leads">how speed affects leads here</a>).</p>

          <h2>3. Not Being Mobile-Friendly</h2>
          <p>It's 2025. Over 60% of searches for local businesses happen on smartphones. If your site requires "pinching and zooming" to read, Google will penalize you, and customers will leave. All <a href="/pillars/affordable-web-design-halifax">Web 247 designs</a> are mobile-first by default.</p>

          <h2>4. Generic Stock Photos</h2>
          <p>Nothing says "impersonal" like a stock photo of a smiling call center agent who clearly doesn't live in Halifax. Use real photos of your team, your trucks, or your storefront. Authenticity builds trust.</p>

          <h2>5. Ignoring SEO Basics</h2>
          <p>Having a beautiful site is useless if no one can find it. Many businesses launch a site without setting up basic title tags, meta descriptions, or Google My Business profiles. Check out our <a href="/blog/local-seo-checklist-for-halifax-business-owners">Local SEO Checklist</a> to fix this today.</p>

          <h2>Fixing These Issues</h2>
          <p>The good news? All of these mistakes are fixable. Often, a simple refresh or a migration to better <a href="/pillars/website-hosting-care-plans">hosting</a> can solve the biggest issues overnight. Don't let a bad website hold your great business back.</p>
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
          <p>When evaluating <a href="/pillars/website-hosting-care-plans">hosting plans</a>, look for these non-negotiables:</p>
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
          <p>If your website goes down, how much business do you lose? For a restaurant, it could be five reservations. For a contractor, it could be a $10,000 job. Our <a href="/pillars/website-hosting-care-plans">Care Plans</a> include 24/7 uptime monitoring. If your site goes down, we know about it instantly and start fixing it before you even realize there's a problem.</p>

          <h2>Protect Your Investment</h2>
          <p>You spent money building a beautiful, <a href="/pillars/affordable-web-design-halifax">custom website</a>. Don't let it rot. A small monthly investment in maintenance ensures your site stays fast, secure, and profitable for years to come.</p>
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
          <p>Google's algorithm explicitly uses page speed as a ranking factor. This is part of their "Core Web Vitals" update. If your site is slower than your competitors, Google will rank them higher than you. It's that simple. This is a crucial part of our <a href="/pillars/small-business-seo-basics">SEO strategy</a>.</p>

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
          <p>Don't just optimize for "Plumber". Optimize for "Plumber in Halifax", "Emergency Plumber Dartmouth", or "Hot Water Tank Repair Bedford". Be specific to the neighborhoods you serve. (See our guide on <a href="/blog/how-to-write-website-copy-that-gets-more-local-customers">writing local copy</a>).</p>

          <h2>4. Mobile Optimization</h2>
          <p>Local searches happen on phones. "Coffee shop near me", "Tow truck near me". If your site isn't mobile-friendly, you won't rank for these high-intent searches. This is why all <a href="/pillars/affordable-web-design-halifax">Web 247 websites</a> are mobile-first.</p>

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

          <p>Writing great copy is part of our <a href="/pillars/affordable-web-design-halifax">web design process</a>. We help interview you to find your unique voice and translate it into words that sell.</p>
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
          <p>Link your pages together! If you mention "hosting" in a blog post, link it to your <a href="/pillars/website-hosting-care-plans">Hosting Services page</a>. This helps Google crawl your site and understand which pages are most important.</p>

          <p>Mastering these basics puts you ahead of 90% of local competitors who just throw a website up and hope for the best. At Web 247, we build every site with these <a href="/pillars/small-business-seo-basics">SEO fundamentals</a> baked in.</p>
        `
      }
    ]
  }
];

export const FEATURES = [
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

export const FAQS = [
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
