/*
 * AI Business Course — Course Data
 * 8 modules (4 beginner + 4 pro), 32 lessons, 96 quiz questions
 * Covers: AI Prompts, Digital Products, SEO, SaaS, Automation, Memberships, Scaling
 */

export type Difficulty = "beginner" | "pro";

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  slug: string;
  moduleId: string;
  difficulty: Difficulty;
  title: string;
  duration: string;
  content: string;
  quiz: QuizQuestion[];
}

export interface Module {
  id: string;
  slug: string;
  difficulty: Difficulty;
  title: string;
  description: string;
  icon: string;
  color: string;
  lessonIds: string[];
}

// ─── MODULES ─────────────────────────────────────────────────────────────────

export const modules: Module[] = [
  {
    id: "m1",
    slug: "ai-fundamentals",
    difficulty: "beginner",
    title: "AI Business Fundamentals",
    description: "Understand the AI digital economy and identify your first profitable niche.",
    icon: "🤖",
    color: "emerald",
    lessonIds: ["l1-1", "l1-2", "l1-3", "l1-4"],
  },
  {
    id: "m2",
    slug: "digital-products",
    difficulty: "beginner",
    title: "Creating Digital Products",
    description: "Build and package AI prompt packs, e-books, templates, and Notion systems.",
    icon: "📦",
    color: "blue",
    lessonIds: ["l2-1", "l2-2", "l2-3", "l2-4"],
  },
  {
    id: "m3",
    slug: "selling-online",
    difficulty: "beginner",
    title: "Selling Online",
    description: "Launch your store, price your products, and make your first sales.",
    icon: "🛒",
    color: "violet",
    lessonIds: ["l3-1", "l3-2", "l3-3", "l3-4"],
  },
  {
    id: "m4",
    slug: "content-traffic",
    difficulty: "beginner",
    title: "Content & Traffic",
    description: "Drive free traffic with social media, SEO basics, and email list building.",
    icon: "📣",
    color: "cyan",
    lessonIds: ["l4-1", "l4-2", "l4-3", "l4-4"],
  },
  {
    id: "m5",
    slug: "advanced-seo",
    difficulty: "pro",
    title: "Advanced SEO & Content",
    description: "Rank on Google, build topical authority, and create SEO toolkits that sell.",
    icon: "🔍",
    color: "amber",
    lessonIds: ["l5-1", "l5-2", "l5-3", "l5-4"],
  },
  {
    id: "m6",
    slug: "saas-memberships",
    difficulty: "pro",
    title: "SaaS Tools & Memberships",
    description: "Build recurring revenue with SaaS products and paid membership communities.",
    icon: "⚡",
    color: "rose",
    lessonIds: ["l6-1", "l6-2", "l6-3", "l6-4"],
  },
  {
    id: "m7",
    slug: "automation-systems",
    difficulty: "pro",
    title: "Automation & Systems",
    description: "Automate your business with AI workflows, email funnels, and CRM systems.",
    icon: "⚙️",
    color: "orange",
    lessonIds: ["l7-1", "l7-2", "l7-3", "l7-4"],
  },
  {
    id: "m8",
    slug: "scaling-empire",
    difficulty: "pro",
    title: "Scaling to $10K+/Month",
    description: "Build a team, diversify revenue streams, and create a digital empire.",
    icon: "🚀",
    color: "indigo",
    lessonIds: ["l8-1", "l8-2", "l8-3", "l8-4"],
  },
];

// ─── LESSONS ──────────────────────────────────────────────────────────────────

export const lessons: Lesson[] = [

  // ── MODULE 1: AI Business Fundamentals (Beginner) ──────────────────────────

  {
    id: "l1-1",
    slug: "what-is-ai-business",
    moduleId: "m1",
    difficulty: "beginner",
    title: "What Is the AI Digital Economy?",
    duration: "8 min",
    content: `## What Is the AI Digital Economy?

The AI digital economy represents a fundamental shift in how value is created and exchanged online. Unlike traditional businesses that require physical inventory, storefronts, or large teams, the AI digital economy allows a single person to create, package, and sell knowledge, tools, and systems at near-zero marginal cost.

### The Three Pillars of AI Business

**1. Creation at Scale**
AI tools like ChatGPT, Midjourney, and Claude allow individuals to produce content, designs, code, and systems that previously required entire teams. A single person can now create 50 social media templates in an afternoon or write a 10,000-word e-book in a day.

**2. Distribution Without Friction**
Digital marketplaces like Gumroad, Etsy, and your own website allow you to sell to anyone on the planet, 24/7, without shipping, inventory, or customer service overhead.

**3. Recurring Revenue Models**
The most profitable digital businesses generate recurring income through subscriptions, memberships, and SaaS tools — income that compounds over time without proportional effort increases.

### Why 2026 Is the Best Time to Start

The barriers to entry have never been lower:
- AI tools handle the heavy lifting of content creation
- No-code platforms allow anyone to build software
- Social media provides free distribution to millions
- Digital payment infrastructure is mature and global

### The Digital Product Hierarchy

\`\`\`
Free Content (builds audience)
     ↓
Low-ticket products ($7–$47)
     ↓
Mid-ticket products ($97-$297)
     ↓
High-ticket products ($497–$2,000+)
     ↓
Recurring subscriptions ($19–$197/month)
\`\`\`

> **Key Insight**: The goal is not to sell one expensive thing — it's to build a product ecosystem where each product leads naturally to the next, increasing customer lifetime value.`,
    quiz: [
      {
        id: "q1-1-1",
        question: "What is the primary advantage of the AI digital economy over traditional businesses?",
        options: [
          "Higher profit margins from physical products",
          "Near-zero marginal cost to create and distribute digital products",
          "Access to government grants for technology",
          "Guaranteed income from day one",
        ],
        correctIndex: 1,
        explanation: "The AI digital economy allows creation and distribution at near-zero marginal cost — once a digital product is created, it can be sold thousands of times with no additional production cost.",
      },
      {
        id: "q1-1-2",
        question: "Which of the following is NOT one of the three pillars of AI business?",
        options: ["Creation at Scale", "Distribution Without Friction", "Physical Retail Expansion", "Recurring Revenue Models"],
        correctIndex: 2,
        explanation: "The three pillars are Creation at Scale, Distribution Without Friction, and Recurring Revenue Models. Physical retail expansion is the opposite of the digital economy model.",
      },
      {
        id: "q1-1-3",
        question: "In the Digital Product Hierarchy, what comes directly after low-ticket products ($7–$47)?",
        options: ["Free content", "Recurring subscriptions", "Mid-ticket products ($97-$297)", "High-ticket products ($497–$2,000+)"],
        correctIndex: 2,
        explanation: "The hierarchy progresses from free content → low-ticket → mid-ticket → high-ticket → recurring subscriptions. Each step increases customer relationship depth and price point.",
      },
    ],
  },

  {
    id: "l1-2",
    slug: "finding-your-niche",
    moduleId: "m1",
    difficulty: "beginner",
    title: "Finding Your Profitable Niche",
    duration: "10 min",
    content: `## Finding Your Profitable Niche

The most common mistake new digital entrepreneurs make is trying to sell to everyone. The riches are in the niches. A focused niche allows you to become the go-to expert, charge premium prices, and build a loyal audience faster.

### The Niche Selection Framework

A profitable niche sits at the intersection of three factors:

\`\`\`
Your Knowledge/Skills
        ↓
  Market Demand
        ↓
  Willingness to Pay
\`\`\`

All three must be present. A niche with demand but no willingness to pay (e.g., free information seekers) will not generate revenue.

### The Top 5 Highest-Profit Digital Niches in 2026

| Niche | Avg. Product Price | Market Size |
|-------|-------------------|-------------|
| AI Automation & Tools | $47–$297 | $180B+ |
| Digital Marketing | $97–$497 | $640B+ |
| Personal Finance | $27–$197 | $1.2T+ |
| Web Development Templates | $27–$197 | $56B+ |
| Health & Productivity | $17–$97 | $4.5T+ |

### The Niche Validation Process

Before creating any product, validate your niche with these three checks:

**Check 1: Search Volume**
Use Google Trends or Ubersuggest to confirm people are actively searching for your topic. A niche with no search traffic is a niche with no buyers.

**Check 2: Competitor Products**
Search Gumroad, Etsy, and Amazon for similar products. If competitors exist and have reviews, the market is validated. No competition often means no market.

**Check 3: Community Activity**
Find Reddit communities, Facebook groups, or Discord servers in your niche. Active communities with questions and pain points = buyers.

### Niche Down Formula

Start broad, then narrow:
- Broad: "Marketing"
- Narrower: "Social media marketing"
- Specific: "Instagram marketing for fitness coaches"
- Hyper-specific: "ChatGPT prompts for Instagram captions for fitness coaches"

The hyper-specific niche has less competition, higher conversion rates, and buyers who feel the product was made specifically for them.

> **Action Step**: Write down 3 topics you know well, then apply the Niche Down Formula to each. Pick the one with the most active online community.`,
    quiz: [
      {
        id: "q1-2-1",
        question: "What are the three factors in the Niche Selection Framework?",
        options: [
          "Price, Platform, and Promotion",
          "Your Knowledge/Skills, Market Demand, and Willingness to Pay",
          "Content, Community, and Conversion",
          "Research, Create, and Sell",
        ],
        correctIndex: 1,
        explanation: "A profitable niche requires all three: your knowledge/skills (so you can create quality products), market demand (so people are searching for solutions), and willingness to pay (so they'll actually buy).",
      },
      {
        id: "q1-2-2",
        question: "According to the lesson, what does it mean if there are NO competitors in your niche?",
        options: [
          "You've found a blue ocean opportunity",
          "You should immediately launch products",
          "There is likely no market for that niche",
          "You can charge premium prices",
        ],
        correctIndex: 2,
        explanation: "No competition often means no market. Competitors with reviews validate that real buyers exist. A completely empty niche usually means people aren't willing to pay for solutions in that space.",
      },
      {
        id: "q1-2-3",
        question: "Which is the most specific niche according to the Niche Down Formula example?",
        options: [
          "Marketing",
          "Social media marketing",
          "Instagram marketing for fitness coaches",
          "ChatGPT prompts for Instagram captions for fitness coaches",
        ],
        correctIndex: 3,
        explanation: "The hyper-specific niche — 'ChatGPT prompts for Instagram captions for fitness coaches' — has less competition, higher conversion rates, and buyers who feel the product was made specifically for them.",
      },
    ],
  },

  {
    id: "l1-3",
    slug: "ai-tools-overview",
    moduleId: "m1",
    difficulty: "beginner",
    title: "Essential AI Tools for Digital Business",
    duration: "9 min",
    content: `## Essential AI Tools for Digital Business

The right AI tools can 10x your productivity and dramatically reduce the time it takes to create, market, and sell digital products. This lesson covers the essential toolkit every digital entrepreneur needs in 2026.

### The AI Business Stack

**Content Creation**
- **ChatGPT / Claude** — Writing, brainstorming, email copy, product descriptions
- **Midjourney / DALL-E 3** — Product mockups, social media graphics, e-book covers
- **ElevenLabs** — Voiceovers for course content and video ads

**Design & Templates**
- **Canva** — Social media graphics, e-book layouts, presentation templates
- **Figma** — Professional UI/UX designs and website mockups

**Automation**
- **Make (formerly Integromat)** — Connect apps and automate workflows
- **Zapier** — No-code automation for business processes
- **n8n** — Open-source automation for advanced users

**Sales & Marketing**
- **ConvertKit / Beehiiv** — Email marketing and newsletter platforms
- **Gumroad / Lemon Squeezy** — Digital product storefronts
- **ThriveCart** — Advanced checkout and funnel builder

### The Prompt Engineering Advantage

The difference between a beginner and an expert AI user is prompt quality. A well-crafted prompt can produce professional-grade output in seconds.

**Basic prompt**: "Write a product description for my Notion template."

**Expert prompt**: "Write a compelling 150-word product description for a Notion business CRM template targeting freelance designers. Emphasize time-saving benefits, include a specific pain point (losing track of client follow-ups), and end with a clear call-to-action. Use conversational but professional tone."

The expert prompt produces copy that could be used immediately; the basic prompt requires significant editing.

### Cost Optimization

| Tool | Free Tier | Paid Tier |
|------|-----------|-----------|
| ChatGPT | GPT-3.5 | $20/mo (GPT-4) |
| Canva | Basic features | $15/mo (Pro) |
| Midjourney | None | $10/mo |
| ConvertKit | 1,000 subscribers | $29/mo |
| Gumroad | Unlimited | 10% fee |

Start with free tiers and upgrade only when revenue justifies the cost.

> **The 80/20 Rule of AI Tools**: 80% of your revenue will come from using just 2–3 tools well. Master ChatGPT + Canva + one email platform before adding complexity.`,
    quiz: [
      {
        id: "q1-3-1",
        question: "Which AI tool is best suited for creating product mockups and social media graphics?",
        options: ["ChatGPT", "ElevenLabs", "Midjourney / DALL-E 3", "Make (Integromat)"],
        correctIndex: 2,
        explanation: "Midjourney and DALL-E 3 are AI image generation tools specifically designed for creating visual content like product mockups, social media graphics, and e-book covers.",
      },
      {
        id: "q1-3-2",
        question: "What is the key difference between a basic and expert AI prompt?",
        options: [
          "Expert prompts are longer",
          "Expert prompts include specific context, target audience, tone, and desired output format",
          "Expert prompts use technical jargon",
          "Expert prompts are written in a different language",
        ],
        correctIndex: 1,
        explanation: "Expert prompts include specific context (product type), target audience (freelance designers), tone (conversational but professional), length (150 words), pain points, and a call-to-action — producing immediately usable output.",
      },
      {
        id: "q1-3-3",
        question: "According to the 80/20 Rule of AI Tools, what should you do before adding more tools?",
        options: [
          "Subscribe to all tools immediately",
          "Master 2–3 core tools (ChatGPT + Canva + email platform) first",
          "Wait until you have $10,000 in revenue",
          "Hire a virtual assistant to manage the tools",
        ],
        correctIndex: 1,
        explanation: "80% of your revenue comes from 2–3 tools used well. Mastering ChatGPT, Canva, and an email platform before adding complexity prevents overwhelm and builds a solid foundation.",
      },
    ],
  },

  {
    id: "l1-4",
    slug: "business-model-selection",
    moduleId: "m1",
    difficulty: "beginner",
    title: "Choosing Your Business Model",
    duration: "11 min",
    content: `## Choosing Your Business Model

Not all digital business models are created equal. Your choice of business model determines your income ceiling, time investment, and scalability. This lesson breaks down the top models so you can choose the right one for your situation.

### The 6 Core Digital Business Models

**1. Digital Products (One-Time Sale)**
Create once, sell forever. E-books, templates, prompt packs, Canva kits.
- Pros: Passive income, no ongoing work
- Cons: Need consistent traffic to maintain sales
- Income potential: $500–$10,000/month

**2. Online Courses**
Package your expertise into a structured learning experience.
- Pros: High perceived value, premium pricing
- Cons: Requires significant upfront creation time
- Income potential: $2,000–$50,000/month

**3. Membership Communities**
Charge monthly for access to exclusive content, community, or tools.
- Pros: Recurring revenue, compounding growth
- Cons: Requires ongoing content creation
- Income potential: $1,000–$30,000/month

**4. SaaS Tools**
Build software that solves a specific problem.
- Pros: Highest recurring revenue potential
- Cons: Requires technical knowledge or budget for developers
- Income potential: $5,000–$500,000+/month

**5. Affiliate Marketing**
Earn commissions by promoting other people's products.
- Pros: No product creation required
- Cons: No control over product quality or pricing
- Income potential: $500–$20,000/month

**6. Freelancing/Consulting**
Sell your time and expertise directly to clients.
- Pros: Fastest path to income
- Cons: Trading time for money, not scalable
- Income potential: $3,000–$30,000/month

### The Recommended Starting Path

\`\`\`
Month 1–2: Create 2–3 digital products
Month 3–4: Build email list, launch affiliate marketing
Month 5–6: Create first online course
Month 7+: Add membership or SaaS component
\`\`\`

### Choosing Based on Your Situation

| Situation | Recommended Model |
|-----------|------------------|
| No audience, no skills | Affiliate marketing first |
| Have skills, no audience | Freelancing → Digital products |
| Have audience, no product | Online course or membership |
| Technical background | SaaS tools |
| Want passive income | Digital products + Affiliate |

> **The Golden Rule**: Start with the model that generates revenue fastest, then layer in passive income streams. Don't spend 6 months building a course before making your first dollar.`,
    quiz: [
      {
        id: "q1-4-1",
        question: "Which business model has the highest recurring revenue potential?",
        options: ["Digital Products", "Affiliate Marketing", "SaaS Tools", "Freelancing"],
        correctIndex: 2,
        explanation: "SaaS Tools have the highest recurring revenue potential ($5,000–$500,000+/month) because customers pay monthly subscriptions and switching costs keep them retained. However, they require the most technical knowledge or development budget.",
      },
      {
        id: "q1-4-2",
        question: "What is the main disadvantage of freelancing/consulting as a business model?",
        options: [
          "Low income potential",
          "Difficult to find clients",
          "Trading time for money — not scalable",
          "Requires expensive tools",
        ],
        correctIndex: 2,
        explanation: "Freelancing trades time for money. There are only 24 hours in a day, so income is capped by your available hours. It's the fastest path to income but not scalable without building systems or a team.",
      },
      {
        id: "q1-4-3",
        question: "According to the Recommended Starting Path, when should you create your first online course?",
        options: ["Month 1–2", "Month 3–4", "Month 5–6", "Month 7+"],
        correctIndex: 2,
        explanation: "The recommended path starts with digital products (Month 1–2), then email list building and affiliate marketing (Month 3–4), then the first online course (Month 5–6). This ensures you have an audience and proven demand before investing in course creation.",
      },
    ],
  },

  // ── MODULE 2: Creating Digital Products (Beginner) ─────────────────────────

  {
    id: "l2-1",
    slug: "ai-prompt-packs",
    moduleId: "m2",
    difficulty: "beginner",
    title: "Creating AI Prompt Packs That Sell",
    duration: "12 min",
    content: `## Creating AI Prompt Packs That Sell

AI prompt packs are one of the highest-profit digital products in 2026. They have near-zero production cost, instant delivery, and buyers who are actively searching for them. A well-crafted prompt pack can sell for $17–$97 and generate thousands of dollars per month.

### What Makes a Prompt Pack Valuable?

Not all prompt packs are equal. The difference between a $5 pack and a $47 pack is specificity and results. Buyers pay for:

1. **Specificity** — Prompts designed for a specific use case, not generic
2. **Results** — Prompts that produce professional-grade output immediately
3. **Organization** — Well-structured, categorized, and easy to use
4. **Context** — Instructions explaining how to use each prompt effectively

### The 5 Best-Selling Prompt Pack Categories

| Category | Price Range | Buyer Profile |
|----------|-------------|---------------|
| ChatGPT Business Prompts | $27–$67 | Entrepreneurs, marketers |
| SEO Content Prompts | $37–$97 | Bloggers, agencies |
| Social Media Caption Packs | $17–$47 | Content creators |
| Midjourney Image Prompts | $27–$77 | Designers, marketers |
| Email Marketing Prompts | $37–$77 | E-commerce, coaches |

### Building a 100-Prompt Pack with ChatGPT

Use this meta-prompt to generate your prompt pack:

\`\`\`
"You are an expert [NICHE] consultant. Generate 20 high-quality 
ChatGPT prompts for [SPECIFIC USE CASE]. Each prompt should:
- Be specific and actionable
- Include placeholders in [BRACKETS] for customization
- Produce professional results without editing
- Include a brief description of what the prompt does
Format as: Prompt Title | Prompt | Expected Output"
\`\`\`

### Packaging and Pricing

**Format options:**
- PDF document (easiest to create, most common)
- Notion template (higher perceived value, $10–$20 more)
- Google Doc (easy to update, shareable)
- Airtable database (premium, $20–$40 more)

**Pricing psychology:**
- $17 — Impulse buy, no hesitation
- $37 — Sweet spot for prompt packs
- $67 — Premium positioning, needs strong sales copy
- $97+ — Bundle multiple packs or add video tutorials

> **Quick Win**: Create a "ChatGPT Business Starter Pack" with 50 prompts across 5 categories (marketing, sales, operations, content, customer service). Price at $37. This is a proven seller with broad appeal.`,
    quiz: [
      {
        id: "q2-1-1",
        question: "What are the four things buyers pay for in a premium prompt pack?",
        options: [
          "Length, design, price, and platform",
          "Specificity, results, organization, and context",
          "AI model, format, updates, and support",
          "Niche, keywords, examples, and bonuses",
        ],
        correctIndex: 1,
        explanation: "Premium prompt packs command higher prices because of specificity (designed for a specific use case), results (professional-grade output), organization (well-structured), and context (instructions on how to use each prompt).",
      },
      {
        id: "q2-1-2",
        question: "Which prompt pack format commands the highest perceived value?",
        options: ["PDF document", "Google Doc", "Notion template", "Plain text file"],
        correctIndex: 2,
        explanation: "Notion templates command $10–$20 more than PDF versions because they're interactive, organized, and feel like a premium tool rather than a static document. Buyers can use them directly in their workflow.",
      },
      {
        id: "q2-1-3",
        question: "What is the 'sweet spot' pricing for most prompt packs?",
        options: ["$7", "$17", "$37", "$97"],
        correctIndex: 2,
        explanation: "$37 is the sweet spot for prompt packs — high enough to signal quality and generate meaningful revenue, but low enough for impulse purchases without requiring extensive sales copy or trust-building.",
      },
    ],
  },

  {
    id: "l2-2",
    slug: "ebooks-and-guides",
    moduleId: "m2",
    difficulty: "beginner",
    title: "Writing E-books & Business Guides",
    duration: "11 min",
    content: `## Writing E-books & Business Guides

E-books remain one of the most versatile digital products. They establish your authority, generate passive income, and serve as lead magnets to build your email list. With AI assistance, a professional e-book can be created in 1–3 days.

### The E-book Business Model

E-books work on two levels:

**1. Direct Sales** ($17–$47)
Sell directly on Gumroad, Amazon KDP, or your own website. Lower price = higher volume.

**2. Lead Magnets** (Free)
Give away a shorter e-book (10–20 pages) in exchange for an email address. Build your list, then sell higher-ticket products to subscribers.

### The 7-Step E-book Creation Process

\`\`\`
Step 1: Choose a specific, searchable topic
Step 2: Outline 5–7 chapters with ChatGPT
Step 3: Write each chapter (500–1,000 words)
Step 4: Add actionable frameworks and templates
Step 5: Design cover with Canva
Step 6: Format in Canva or Google Docs
Step 7: Export as PDF and upload to store
\`\`\`

### Best-Selling E-book Topics in 2026

- **AI Productivity**: "The AI Productivity Playbook: 50 Ways to Work 10x Faster"
- **Make Money Online**: "Digital Income Blueprint: 7 Proven Ways to Earn Online"
- **Business Startup**: "Zero to Launch: Start a Profitable Online Business in 30 Days"
- **Personal Finance**: "The Debt-Free Decade: Pay Off Debt and Build Wealth with AI"
- **Social Media**: "The Algorithm Advantage: Grow to 10K Followers in 90 Days"

### Writing with AI Assistance

Use this workflow to write a chapter in 20 minutes:

\`\`\`
Prompt 1: "Create a detailed outline for a chapter titled 
'[CHAPTER TITLE]' in a book about [TOPIC]. Include 5 main 
sections with 3 sub-points each."

Prompt 2: "Write section 1 of this chapter in 300 words. 
Use a conversational but authoritative tone. Include one 
real-world example and one actionable tip."

Prompt 3: "Review this section and improve the opening 
hook, add a relevant statistic, and strengthen the 
call-to-action at the end."
\`\`\`

### E-book Cover Design

Your cover is your most important marketing asset. A professional cover increases conversion rates by 30–50%. Use Canva's e-book templates and follow these rules:
- Bold, readable title (visible as a thumbnail)
- High-contrast color scheme
- Author name (builds trust)
- Subtitle that states the specific benefit

> **Revenue Calculation**: A $27 e-book selling 10 copies/day = $270/day = $8,100/month. With a 3% conversion rate, you need 333 daily visitors. That's achievable with consistent SEO content.`,
    quiz: [
      {
        id: "q2-2-1",
        question: "What is the primary purpose of a 'lead magnet' e-book?",
        options: [
          "To generate direct sales revenue",
          "To exchange for an email address and build your list",
          "To establish credibility with publishers",
          "To rank on Amazon bestseller lists",
        ],
        correctIndex: 1,
        explanation: "Lead magnet e-books are given away free in exchange for an email address. The goal is list building, not direct revenue. Once subscribers are on your list, you can sell higher-ticket products to them repeatedly.",
      },
      {
        id: "q2-2-2",
        question: "According to the revenue calculation, how many daily visitors are needed to sell 10 copies/day at a 3% conversion rate?",
        options: ["100 visitors", "200 visitors", "333 visitors", "500 visitors"],
        correctIndex: 2,
        explanation: "At a 3% conversion rate, you need 333 daily visitors to generate 10 sales (333 × 0.03 = ~10). This is achievable with consistent SEO content and social media traffic.",
      },
      {
        id: "q2-2-3",
        question: "By how much can a professional e-book cover increase conversion rates?",
        options: ["5–10%", "15–25%", "30–50%", "75–100%"],
        correctIndex: 2,
        explanation: "A professional cover increases conversion rates by 30–50% because it's the first thing potential buyers see. A poor cover signals low quality and causes buyers to skip the product entirely.",
      },
    ],
  },

  {
    id: "l2-3",
    slug: "notion-canva-templates",
    moduleId: "m2",
    difficulty: "beginner",
    title: "Notion & Canva Templates",
    duration: "10 min",
    content: `## Notion & Canva Templates

Templates are the perfect digital product for beginners: fast to create, easy to understand, and in constant demand. Notion templates and Canva kits are two of the highest-converting template categories in 2026.

### Why Templates Sell So Well

Templates solve a specific, immediate problem: "I need a professional [X] but don't have time to build it from scratch." Buyers pay for the time saved and the professional result they couldn't achieve alone.

### Notion Templates: The $100M Market

Notion has over 30 million users, and a significant portion actively buy templates. The best-selling categories:

| Template Type | Price Range | Complexity |
|--------------|-------------|-----------|
| Business CRM | $27–$97 | High |
| Content Planner | $17–$47 | Medium |
| Project Management | $27–$77 | High |
| Personal Finance Dashboard | $17–$57 | Medium |
| AI Workflow System | $37–$97 | High |
| Daily Planner | $7–$27 | Low |

**Creating a Notion Template:**
1. Build the template in your own Notion workspace
2. Add sample data to demonstrate functionality
3. Create a "Duplicate" link (Share → Duplicate as template)
4. Record a 3–5 minute Loom walkthrough video
5. Package with PDF setup guide

### Canva Templates: Visual Products That Sell

Canva has 170+ million users. Template categories with highest demand:

- **Social Media Kits**: 30 Instagram post templates ($17–$47)
- **Brand Kits**: Logo + color palette + typography guide ($37–$97)
- **Presentation Templates**: 20-slide deck ($27–$67)
- **E-book Templates**: 50-page layout ($17–$47)
- **Business Flyer Pack**: 10 editable flyers ($17–$37)

**Creating Canva Templates:**
1. Design in Canva Pro (required for template sharing)
2. Use brand-neutral colors and placeholder text
3. Share as a Canva template link
4. Create a PDF preview showing all slides/pages

### Bundling for Higher Revenue

Bundle related templates for 2–3x higher average order value:

\`\`\`
Individual: Notion CRM ($47) + Content Planner ($27) = $74 separate
Bundle: "Complete Business OS" = $97 (saves $30, higher perceived value)
\`\`\`

> **Pro Tip**: Create a free "lite" version of your template with 20% of the features. Use it as a lead magnet to build your email list, then upsell the full version.`,
    quiz: [
      {
        id: "q2-3-1",
        question: "How many users does Notion have, making it a large market for templates?",
        options: ["5 million", "15 million", "30 million", "100 million"],
        correctIndex: 2,
        explanation: "Notion has over 30 million users, with a significant portion actively buying templates to save time and get professional results. This large, engaged user base makes it an excellent market for template creators.",
      },
      {
        id: "q2-3-2",
        question: "What is the bundling strategy described in the lesson?",
        options: [
          "Selling templates at a discount to increase volume",
          "Combining related templates into a bundle priced lower than buying separately",
          "Offering a free version to upsell the paid version",
          "Creating template packs with 100+ items",
        ],
        correctIndex: 1,
        explanation: "Bundling combines related templates (e.g., Notion CRM + Content Planner) into a single offer priced lower than buying separately. This increases average order value while giving buyers a perceived discount.",
      },
      {
        id: "q2-3-3",
        question: "What is the recommended use for a 'lite' free version of your template?",
        options: [
          "To compete with free alternatives",
          "As a lead magnet to build your email list, then upsell the full version",
          "To test if the template works before selling",
          "To attract negative reviews and improve the product",
        ],
        correctIndex: 1,
        explanation: "A free lite version with 20% of features serves as a lead magnet — collecting email addresses in exchange for the free template. Once subscribers experience the value, they're primed to buy the full version.",
      },
    ],
  },

  {
    id: "l2-4",
    slug: "digital-planners-stock",
    moduleId: "m2",
    difficulty: "beginner",
    title: "Digital Planners & Stock Assets",
    duration: "9 min",
    content: `## Digital Planners & Stock Assets

Digital planners and stock assets represent two distinct but highly profitable product categories that require minimal ongoing maintenance once created.

### Digital Planners: The Productivity Market

Digital planners are interactive PDF or GoodNotes files used on tablets. The market has exploded with the rise of iPad productivity culture.

**Best-Selling Planner Types:**

| Planner Type | Target Audience | Price Range |
|-------------|-----------------|-------------|
| Goal Planner | Entrepreneurs, students | $12–$37 |
| Business Planner | Small business owners | $17–$47 |
| Budget Planner | Personal finance seekers | $12–$27 |
| Fitness Tracker | Health-conscious buyers | $10–$27 |
| Content Calendar | Content creators | $17–$37 |

**Creating Digital Planners:**
- Use Canva or Adobe InDesign for design
- Export as interactive PDF with clickable tabs
- Test on GoodNotes and Notability before selling
- Include a "how to use" video for higher satisfaction

### Stock Assets: Passive Income at Scale

Stock assets are visual or audio files licensed for commercial use. Once uploaded to stock platforms, they generate passive royalties indefinitely.

**Stock Asset Categories:**

\`\`\`
Stock Photos → Shutterstock, Adobe Stock, Getty
Video Footage → Pond5, Artgrid, Storyblocks
Sound Effects → AudioJungle, Pond5
Music Tracks → AudioJungle, Musicbed
Icons & Illustrations → Creative Market, Envato
\`\`\`

**The Stock Asset Strategy:**
1. Create 100+ assets in a consistent style
2. Upload to 3–5 platforms simultaneously
3. Use keyword-rich titles and descriptions
4. Reinvest first earnings into creating more assets

### AI-Generated Stock Assets

AI image generators have created a new category: AI-generated stock photos and illustrations. Key considerations:
- Check platform policies on AI-generated content
- Disclose AI generation where required
- Focus on niches underserved by traditional photography
- Batch-create 50–100 images per session

> **Income Stacking**: Combine digital planners (active sales on Etsy/Gumroad) with stock assets (passive royalties on Shutterstock) for two complementary income streams that both grow over time.`,
    quiz: [
      {
        id: "q2-4-1",
        question: "Which apps should you test your digital planner on before selling?",
        options: ["Microsoft Word and Google Docs", "GoodNotes and Notability", "Notion and Airtable", "Adobe Acrobat and Preview"],
        correctIndex: 1,
        explanation: "GoodNotes and Notability are the most popular iPad apps for digital planners. Testing on these platforms ensures your interactive PDF works correctly with clickable tabs and annotation features that buyers expect.",
      },
      {
        id: "q2-4-2",
        question: "What is the recommended minimum number of stock assets to create before expecting meaningful passive income?",
        options: ["10 assets", "25 assets", "100+ assets", "500 assets"],
        correctIndex: 2,
        explanation: "Creating 100+ assets in a consistent style is recommended before expecting meaningful passive income. Stock platforms reward volume — more assets means more search visibility, more downloads, and more royalties.",
      },
      {
        id: "q2-4-3",
        question: "What is 'Income Stacking' as described in this lesson?",
        options: [
          "Selling the same product on multiple platforms",
          "Combining digital planners (active sales) with stock assets (passive royalties) for two complementary income streams",
          "Increasing prices on existing products",
          "Creating product bundles at higher price points",
        ],
        correctIndex: 1,
        explanation: "Income Stacking combines active income streams (digital planners sold on Etsy/Gumroad) with passive income streams (stock asset royalties) so both grow simultaneously without competing for the same time or effort.",
      },
    ],
  },

  // ── MODULE 3: Selling Online (Beginner) ────────────────────────────────────

  {
    id: "l3-1",
    slug: "choosing-your-platform",
    moduleId: "m3",
    difficulty: "beginner",
    title: "Choosing Your Selling Platform",
    duration: "10 min",
    content: `## Choosing Your Selling Platform

Where you sell is as important as what you sell. Each platform has different audiences, fee structures, and discovery mechanisms. Choosing the right platform can mean the difference between struggling to get your first sale and making sales on autopilot.

### Platform Comparison

| Platform | Best For | Fees | Built-in Traffic |
|----------|----------|------|-----------------|
| Gumroad | All digital products | 10% | Low |
| Etsy | Templates, planners, printables | 6.5% + $0.20 | High |
| Lemon Squeezy | SaaS, subscriptions | 5% + $0.50 | None |
| Payhip | E-books, courses | 5% | Low |
| Teachable | Online courses | 5–10% | None |
| Amazon KDP | E-books | 30–65% | Very High |
| Creative Market | Design assets | 40% | High |
| Your Own Website | Everything | 2.9% (Stripe) | None |

### The Platform Strategy

**Start with Etsy** if you're selling templates, planners, or printables. Etsy has 96 million active buyers actively searching for digital downloads. The built-in traffic is invaluable for beginners.

**Use Gumroad** for prompt packs, e-books, and courses. Simple setup, professional checkout, and a growing marketplace.

**Build your own store** (Shopify or WordPress + WooCommerce) once you're generating $2,000+/month. Lower fees and full control over customer data.

### The Multi-Platform Approach

Don't limit yourself to one platform. List the same product on multiple platforms to maximize exposure:

\`\`\`
Same Product Listed On:
├── Etsy (for discovery)
├── Gumroad (for direct traffic)
├── Your website (for brand building)
└── Amazon KDP (for e-books only)
\`\`\`

### Setting Up Your Gumroad Store

1. Create account at gumroad.com
2. Add your product with title, description, and cover image
3. Set price (or "pay what you want" for lead magnets)
4. Upload your file (PDF, ZIP, etc.)
5. Connect Stripe or PayPal for payouts
6. Share your product link on social media

> **The Etsy SEO Secret**: Etsy is a search engine. Use all 13 tags, include keywords in your title and description, and study what top sellers in your category are doing. Good Etsy SEO can drive 50–200 organic visitors per day to your listing.`,
    quiz: [
      {
        id: "q3-1-1",
        question: "Which platform has the highest built-in traffic for digital products?",
        options: ["Gumroad", "Lemon Squeezy", "Etsy", "Payhip"],
        correctIndex: 2,
        explanation: "Etsy has 96 million active buyers and is specifically designed for discovery. Its built-in search traffic is invaluable for beginners who don't yet have their own audience.",
      },
      {
        id: "q3-1-2",
        question: "At what monthly revenue level is it recommended to build your own store?",
        options: ["$500/month", "$1,000/month", "$2,000+/month", "$10,000/month"],
        correctIndex: 2,
        explanation: "Building your own store (Shopify or WordPress + WooCommerce) makes sense at $2,000+/month because the lower transaction fees (2.9% vs 6.5–10%) and full control over customer data justify the setup investment.",
      },
      {
        id: "q3-1-3",
        question: "How many tags should you use on Etsy listings for maximum SEO benefit?",
        options: ["5 tags", "8 tags", "All 13 tags", "20 tags"],
        correctIndex: 2,
        explanation: "Etsy allows 13 tags and you should use all of them. Each tag is a potential search term that can bring buyers to your listing. Unused tags are missed opportunities for organic discovery.",
      },
    ],
  },

  {
    id: "l3-2",
    slug: "pricing-strategy",
    moduleId: "m3",
    difficulty: "beginner",
    title: "Pricing Your Digital Products",
    duration: "9 min",
    content: `## Pricing Your Digital Products

Pricing is one of the most important and most misunderstood aspects of selling digital products. Most beginners underprice their work, which actually hurts sales by signaling low quality. This lesson covers proven pricing psychology and strategies.

### The Psychology of Digital Product Pricing

Price communicates value. A $7 prompt pack says "this is a quick, low-effort product." A $47 prompt pack says "this is a professional tool worth investing in." The higher price often converts better because it attracts serious buyers.

**Pricing Anchors:**
- Under $10: Impulse buy, no trust required
- $10–$50: Considered purchase, needs good description
- $50–$200: Requires social proof and clear ROI
- $200+: Needs testimonials, case studies, and strong positioning

### The Value-Based Pricing Formula

Don't price based on how long it took you to create the product. Price based on the value it delivers to the buyer.

\`\`\`
Value-Based Price = (Time Saved × Hourly Rate) × 0.1

Example: A Notion CRM template saves 20 hours of setup time.
If the buyer earns $50/hour: 20 × $50 × 0.1 = $100 price point
\`\`\`

### Pricing Strategies That Work

**1. Charm Pricing**
$47 converts significantly better than $50. The left digit effect is real.

**2. Tiered Pricing**
Offer 3 versions: Basic ($27), Standard ($47), Premium ($97). Most buyers choose the middle option.

**3. Bundle Discounts**
"Buy 3, save 40%" increases average order value without reducing perceived quality.

**4. Launch Pricing**
Start at 50% off for the first 48 hours to generate initial reviews and social proof.

**5. Pay What You Want**
Set a minimum price ($7) but allow buyers to pay more. Some will pay 2–5x the minimum.

### Competitive Pricing Research

Before setting your price, research competitors:
1. Search your product type on Etsy and Gumroad
2. Note the price range of top sellers (most reviews)
3. Position in the top 25% of the price range
4. Differentiate with better design, more content, or bonuses

> **The Underpricing Trap**: Charging $7 for a product worth $47 doesn't make you more competitive — it makes buyers question your quality. Raise your prices and watch your conversion rate improve.`,
    quiz: [
      {
        id: "q3-2-1",
        question: "What does the Value-Based Pricing Formula calculate?",
        options: [
          "The cost of creating the product plus a profit margin",
          "A price based on the time saved multiplied by the buyer's hourly rate",
          "The average price of competitor products",
          "The maximum price the market will bear",
        ],
        correctIndex: 1,
        explanation: "Value-Based Pricing calculates price based on value delivered: (Time Saved × Buyer's Hourly Rate) × 0.1. A template saving 20 hours for someone earning $50/hour justifies a $100 price point.",
      },
      {
        id: "q3-2-2",
        question: "In tiered pricing with three options, which option do most buyers typically choose?",
        options: ["The cheapest option", "The middle option", "The most expensive option", "They split evenly between all three"],
        correctIndex: 1,
        explanation: "Most buyers choose the middle option in a three-tier pricing structure. This is called the 'compromise effect' — the middle option feels safe and reasonable compared to the extremes.",
      },
      {
        id: "q3-2-3",
        question: "What is 'Charm Pricing' and why does it work?",
        options: [
          "Adding bonuses to increase perceived value",
          "Pricing at $47 instead of $50 due to the left digit effect",
          "Offering discounts to loyal customers",
          "Using round numbers for simplicity",
        ],
        correctIndex: 1,
        explanation: "Charm pricing uses prices like $47 instead of $50. The 'left digit effect' means our brains process $47 as significantly less than $50 because we read left-to-right and anchor on the first digit.",
      },
    ],
  },

  {
    id: "l3-3",
    slug: "product-listings-copywriting",
    moduleId: "m3",
    difficulty: "beginner",
    title: "Writing Product Listings That Convert",
    duration: "11 min",
    content: `## Writing Product Listings That Convert

Your product listing is your 24/7 salesperson. A well-written listing converts browsers into buyers without any additional effort from you. Poor listings waste traffic — good listings compound your results.

### The Anatomy of a High-Converting Listing

**1. Headline (Title)**
Your title must include: the main keyword + the primary benefit + the format.

\`\`\`
❌ "Notion Template"
✓ "Notion Business CRM Template | Client Management System for Freelancers"
\`\`\`

**2. Opening Hook (First 2 sentences)**
Address the pain point immediately. Buyers scan — they need to know in 5 seconds if this is for them.

\`\`\`
❌ "This is a comprehensive Notion template..."
✓ "Tired of losing track of client follow-ups? This CRM template 
   keeps every deal, deadline, and conversation organized in one place."
\`\`\`

**3. Feature → Benefit Translation**
Never list features alone. Always connect to the benefit.

| Feature | Benefit |
|---------|---------|
| "50 ChatGPT prompts" | "Save 10+ hours of writing per week" |
| "Notion CRM template" | "Never miss a follow-up again" |
| "30 Instagram templates" | "Post consistently without hiring a designer" |

**4. Social Proof**
Include testimonials, download numbers, or usage statistics.

**5. Clear Call-to-Action**
Tell buyers exactly what to do: "Download instantly and start saving time today."

### The AIDA Framework

Use AIDA to structure your listing:

\`\`\`
Attention → Hook that addresses the pain point
Interest  → What makes this different from alternatives
Desire    → Benefits, social proof, transformation
Action    → Clear CTA with urgency or guarantee
\`\`\`

### Writing with ChatGPT

Use this prompt to generate your listing:

\`\`\`
"Write a high-converting product listing for [PRODUCT NAME].
Target audience: [DESCRIBE BUYER]
Main pain point: [WHAT PROBLEM DOES IT SOLVE]
Key features: [LIST 3–5 FEATURES]
Price: [PRICE]
Use the AIDA framework. Include a headline, 3-paragraph 
description, 5 bullet points of benefits, and a CTA."
\`\`\`

> **The 48-Hour Test**: After publishing, if you get traffic but no sales in 48 hours, your listing is the problem. Rewrite the headline and opening hook first — these two elements account for 70% of conversion.`,
    quiz: [
      {
        id: "q3-3-1",
        question: "What three elements should a high-converting product title include?",
        options: [
          "Price, format, and platform",
          "Main keyword + primary benefit + format",
          "Niche, target audience, and use case",
          "Product name, creator name, and date",
        ],
        correctIndex: 1,
        explanation: "A high-converting title includes the main keyword (for SEO), the primary benefit (for buyers), and the format (so buyers know what they're getting). Example: 'Notion Business CRM Template | Client Management System for Freelancers'",
      },
      {
        id: "q3-3-2",
        question: "What does AIDA stand for in the copywriting framework?",
        options: [
          "Attract, Inform, Demonstrate, Achieve",
          "Attention, Interest, Desire, Action",
          "Audience, Intent, Design, Analytics",
          "Awareness, Influence, Decision, Acquisition",
        ],
        correctIndex: 1,
        explanation: "AIDA stands for Attention (hook addressing the pain), Interest (what makes it different), Desire (benefits and social proof), and Action (clear CTA). It's the most proven copywriting framework for product listings.",
      },
      {
        id: "q3-3-3",
        question: "If you get traffic but no sales in 48 hours, what should you rewrite first?",
        options: [
          "The price",
          "The product images",
          "The headline and opening hook",
          "The call-to-action",
        ],
        correctIndex: 2,
        explanation: "The headline and opening hook account for 70% of conversion. If people are visiting but not buying, they're not connecting with your message in the first 5 seconds. Rewrite these two elements before changing anything else.",
      },
    ],
  },

  {
    id: "l3-4",
    slug: "first-sale-strategy",
    moduleId: "m3",
    difficulty: "beginner",
    title: "Getting Your First 10 Sales",
    duration: "10 min",
    content: `## Getting Your First 10 Sales

The hardest part of selling digital products is getting your first 10 sales. After that, social proof, reviews, and word-of-mouth take over. This lesson gives you a proven playbook to get from zero to your first 10 sales in 7 days.

### The First 10 Sales Playbook

**Day 1–2: Launch Preparation**
- Create your product and listing
- Take 3–5 high-quality product screenshots
- Write your listing using the AIDA framework
- Set launch price at 50% off (for 48 hours only)

**Day 3: Personal Network Launch**
Share with everyone you know:
- Post in your personal Facebook/Instagram
- Message 10–20 people who might benefit directly
- Share in relevant Facebook groups (with permission)
- Post on LinkedIn if it's a business product

**Day 4–5: Community Outreach**
- Find 3 Reddit communities in your niche
- Post value-first content (not direct promotion)
- Answer questions and mention your product naturally
- Join Discord servers and Slack groups in your niche

**Day 6–7: Influencer Outreach**
- Find 5–10 micro-influencers (1K–50K followers) in your niche
- Offer a free copy in exchange for an honest review
- One mention from a trusted voice can generate 20–50 sales

### The Review Acceleration Strategy

Reviews are social proof that converts browsers to buyers. To get your first 5 reviews fast:

1. Give free copies to 10 people in your target audience
2. Follow up after 3 days asking for feedback
3. Ask satisfied users to leave a review on the platform
4. Respond to every review (shows you're active and engaged)

### Pricing for First Sales

\`\`\`
Launch price (Days 1–7): 50% off regular price
Early bird price (Days 8–30): 25% off regular price
Regular price (Day 31+): Full price
\`\`\`

This creates urgency and rewards early buyers while building toward your real price point.

### Tracking Your Results

After each sale, track:
- Where the buyer came from (traffic source)
- Which listing element they engaged with
- Time from visit to purchase
- Any questions they asked before buying

This data tells you what's working and where to focus your marketing energy.

> **Mindset Shift**: Your first 10 sales are not about profit — they're about proof. Proof that your product solves a real problem, proof that your listing converts, and proof that you can sell. Once you have that proof, scaling is straightforward.`,
    quiz: [
      {
        id: "q3-4-1",
        question: "What is the recommended launch pricing strategy for the first 48 hours?",
        options: [
          "Regular price to establish value",
          "50% off to generate initial sales and reviews",
          "Free to maximize downloads",
          "Pay what you want with no minimum",
        ],
        correctIndex: 1,
        explanation: "Launching at 50% off for 48 hours creates urgency, rewards early adopters, and generates the initial sales and reviews needed for social proof. After the launch window, you can raise to 25% off, then full price.",
      },
      {
        id: "q3-4-2",
        question: "What is the Review Acceleration Strategy?",
        options: [
          "Paying for reviews on review platforms",
          "Giving free copies to 10 people and following up to request reviews",
          "Automatically emailing all buyers for reviews",
          "Offering discounts in exchange for 5-star reviews",
        ],
        correctIndex: 1,
        explanation: "The Review Acceleration Strategy involves giving free copies to 10 people in your target audience, following up after 3 days for feedback, and asking satisfied users to leave a review. This builds social proof quickly without paying for fake reviews.",
      },
      {
        id: "q3-4-3",
        question: "What is the primary purpose of your first 10 sales according to the lesson?",
        options: [
          "To maximize profit as quickly as possible",
          "To test different price points",
          "To prove your product solves a real problem and your listing converts",
          "To build a large customer database",
        ],
        correctIndex: 2,
        explanation: "The first 10 sales are about proof — proof that your product solves a real problem, your listing converts, and you can sell. This validation is more valuable than the revenue at this stage.",
      },
    ],
  },

  // ── MODULE 4: Content & Traffic (Beginner) ─────────────────────────────────

  {
    id: "l4-1",
    slug: "social-media-strategy",
    moduleId: "m4",
    difficulty: "beginner",
    title: "Social Media Strategy for Digital Products",
    duration: "12 min",
    content: `## Social Media Strategy for Digital Products

Social media is the most accessible free traffic source for digital product sellers. The key is choosing the right platform for your niche and creating content that attracts buyers — not just followers.

### Platform Selection Guide

| Platform | Best For | Content Type | Buyer Intent |
|----------|----------|-------------|-------------|
| TikTok | Broad audiences, viral reach | Short video | Medium |
| Instagram | Visual products, templates | Reels + carousels | High |
| Pinterest | Templates, planners, e-books | Static images | Very High |
| Twitter/X | AI tools, tech products | Threads, tips | High |
| LinkedIn | B2B products, courses | Articles, posts | Very High |
| YouTube | Courses, tutorials | Long-form video | Very High |

### The Content-to-Sales Funnel

Social media content should move followers through a journey:

\`\`\`
Awareness Content (70%)
→ Educational tips, how-to posts, industry insights
→ Goal: Get discovered by new audiences

Engagement Content (20%)
→ Polls, questions, behind-the-scenes
→ Goal: Build relationship and trust

Promotional Content (10%)
→ Product features, testimonials, limited offers
→ Goal: Convert followers to buyers
\`\`\`

### The 3-2-1 Posting Formula

Post consistently without burning out:
- **3 educational posts** per week (tips, tutorials, insights)
- **2 engagement posts** per week (questions, polls, stories)
- **1 promotional post** per week (product feature or offer)

### Creating Viral Content with AI

Use ChatGPT to generate content ideas:

\`\`\`
"Generate 10 viral TikTok hook ideas for content about 
[YOUR NICHE]. Each hook should create curiosity, address 
a pain point, or make a bold claim. Format as: 
Hook | Why it works | Content idea"
\`\`\`

### Pinterest: The Underrated Traffic Machine

Pinterest drives purchase-intent traffic better than any other social platform. A single viral pin can drive traffic for years.

**Pinterest strategy for digital products:**
1. Create 5–10 pins per product (different angles)
2. Use vertical images (1000×1500px)
3. Include text overlay with the main benefit
4. Link directly to your product page
5. Pin consistently (10–15 pins per day)

> **The 90-Day Rule**: Social media results compound. The first 30 days feel slow. Days 31–60 show signs of growth. Days 61–90 is when momentum kicks in. Most people quit at day 45. Don't be most people.`,
    quiz: [
      {
        id: "q4-1-1",
        question: "Which platform has the highest buyer intent for digital products?",
        options: ["TikTok", "Instagram", "Pinterest", "Snapchat"],
        correctIndex: 2,
        explanation: "Pinterest has 'Very High' buyer intent because users actively search for products and ideas with purchase intent. A pin linking to a digital product can drive consistent sales traffic for years.",
      },
      {
        id: "q4-1-2",
        question: "In the Content-to-Sales Funnel, what percentage should be promotional content?",
        options: ["10%", "20%", "30%", "50%"],
        correctIndex: 0,
        explanation: "Only 10% of content should be promotional. 70% should be awareness content (educational) and 20% engagement content. Too much promotion causes followers to unfollow; too little means no sales.",
      },
      {
        id: "q4-1-3",
        question: "What is the recommended image size for Pinterest pins?",
        options: ["1080×1080px (square)", "1920×1080px (landscape)", "1000×1500px (vertical)", "500×500px (thumbnail)"],
        correctIndex: 2,
        explanation: "Pinterest favors vertical images at 1000×1500px (2:3 ratio). Vertical pins take up more screen space in the feed, get more impressions, and perform significantly better than square or landscape images.",
      },
    ],
  },

  {
    id: "l4-2",
    slug: "seo-basics",
    moduleId: "m4",
    difficulty: "beginner",
    title: "SEO Basics for Digital Product Sellers",
    duration: "11 min",
    content: `## SEO Basics for Digital Product Sellers

Search Engine Optimization (SEO) is the process of getting your content and products to appear at the top of Google search results. Unlike social media, SEO traffic is compounding — a well-optimized page continues to drive traffic for years with no ongoing effort.

### How Google Ranks Content

Google ranks pages based on three core factors:

**1. Relevance**
Does your page answer the searcher's query better than competitors?

**2. Authority**
Do other reputable websites link to your page? (Backlinks)

**3. User Experience**
Does your page load fast, work on mobile, and keep visitors engaged?

### Keyword Research for Beginners

Keywords are the search terms your potential buyers type into Google.

**Types of keywords:**
- **Short-tail**: "Notion template" (high volume, high competition)
- **Long-tail**: "Notion CRM template for freelancers" (lower volume, lower competition, higher intent)

**Free keyword research tools:**
- Google Search (autocomplete suggestions)
- AnswerThePublic.com (question-based keywords)
- Ubersuggest (free tier available)
- Keywords Everywhere (browser extension)

### The Blog-to-Product Funnel

Create blog posts that rank for keywords your buyers search, then direct them to your products:

\`\`\`
Blog Post: "Best Notion Templates for Freelancers 2026"
     ↓ (Ranks on Google)
Reader discovers your post
     ↓
Post includes your Notion CRM template
     ↓
Reader buys your template ($47)
\`\`\`

### On-Page SEO Checklist

For every blog post or product page:
- Include target keyword in title, first paragraph, and URL
- Write meta description (150–160 characters) with keyword
- Use H2 and H3 headings with related keywords
- Add alt text to all images
- Internal link to related content
- Target 1,500+ words for competitive keywords

### The Long-Tail Keyword Strategy

Long-tail keywords (3+ words) are easier to rank for and attract buyers with higher purchase intent.

\`\`\`
"Notion template" → 50,000 monthly searches, very competitive
"Notion CRM template for freelancers" → 500 monthly searches, low competition
"best Notion CRM template for freelance designers" → 100 searches, almost no competition
\`\`\`

100 highly targeted visitors convert better than 10,000 generic visitors.

> **The Content Compound Effect**: Each blog post you publish is a permanent asset. 50 posts each driving 10 visitors/day = 500 daily visitors = 15,000 monthly visitors. At a 2% conversion rate on a $37 product, that's $11,100/month from content alone.`,
    quiz: [
      {
        id: "q4-2-1",
        question: "What are the three core factors Google uses to rank content?",
        options: [
          "Speed, design, and social shares",
          "Relevance, authority, and user experience",
          "Keywords, backlinks, and content length",
          "Domain age, traffic, and bounce rate",
        ],
        correctIndex: 1,
        explanation: "Google ranks pages based on relevance (does it answer the query?), authority (do reputable sites link to it?), and user experience (fast, mobile-friendly, engaging). All three must be optimized for top rankings.",
      },
      {
        id: "q4-2-2",
        question: "Why do long-tail keywords convert better than short-tail keywords?",
        options: [
          "They have more search volume",
          "They are easier to rank for",
          "They attract buyers with higher purchase intent and lower competition",
          "Google gives them priority in rankings",
        ],
        correctIndex: 2,
        explanation: "Long-tail keywords attract buyers with specific, high-intent searches. Someone searching 'best Notion CRM template for freelance designers' is much closer to buying than someone searching 'Notion template'. Lower competition also makes them easier to rank for.",
      },
      {
        id: "q4-2-3",
        question: "In the Content Compound Effect example, what is the estimated monthly revenue from 50 blog posts?",
        options: ["$1,110/month", "$5,550/month", "$11,100/month", "$22,200/month"],
        correctIndex: 2,
        explanation: "50 posts × 10 visitors/day = 500 daily visitors = 15,000 monthly visitors. At 2% conversion on a $37 product: 15,000 × 0.02 × $37 = $11,100/month. This illustrates the power of compounding content assets.",
      },
    ],
  },

  {
    id: "l4-3",
    slug: "email-list-building",
    moduleId: "m4",
    difficulty: "beginner",
    title: "Building Your Email List",
    duration: "10 min",
    content: `## Building Your Email List

Your email list is the most valuable asset in your digital business. Unlike social media followers, email subscribers are yours — no algorithm can take them away. A list of 1,000 engaged subscribers can generate more revenue than 100,000 social media followers.

### Why Email Beats Social Media

| Metric | Email | Social Media |
|--------|-------|-------------|
| Average open rate | 20–40% | 2–6% (organic reach) |
| Click-through rate | 2–5% | 0.5–1% |
| Conversion rate | 1–3% | 0.1–0.5% |
| Platform risk | None | Algorithm changes |
| Data ownership | Full | None |

### The Lead Magnet System

A lead magnet is a free resource you give away in exchange for an email address. The best lead magnets:
- Solve one specific problem immediately
- Deliver value in under 10 minutes
- Relate directly to your paid products
- Are easy to consume (PDF, checklist, template)

**High-converting lead magnet ideas:**
- "5 ChatGPT Prompts That Saved Me 10 Hours This Week" (PDF)
- "The Freelancer's Client Onboarding Checklist" (PDF)
- "Free Notion Daily Planner Template" (Notion link)
- "30 Instagram Caption Templates" (Google Doc)

### Setting Up Your Email System

\`\`\`
Step 1: Choose platform (ConvertKit recommended for beginners)
Step 2: Create lead magnet (PDF or template)
Step 3: Build landing page (ConvertKit has built-in pages)
Step 4: Set up welcome email sequence (3–5 emails)
Step 5: Add opt-in forms to your website and social bios
Step 6: Drive traffic to your landing page
\`\`\`

### The Welcome Sequence

Your first 5 emails set the tone for the entire relationship:

- **Email 1** (Immediate): Deliver the lead magnet + warm welcome
- **Email 2** (Day 2): Your story and why you created this resource
- **Email 3** (Day 4): Your best free content (blog post or tutorial)
- **Email 4** (Day 6): Social proof (results, testimonials)
- **Email 5** (Day 8): Soft pitch for your entry-level product

### Growing Your List

**Free methods:**
- Add opt-in form to every blog post
- Include link in social media bios
- Mention lead magnet in social media posts
- Guest post on other blogs with link to your lead magnet

**Paid methods:**
- Facebook/Instagram ads to lead magnet landing page
- Pinterest promoted pins
- Sponsor newsletters in your niche

> **The List Math**: A healthy email list generates $1–$3 per subscriber per month. A 1,000-person list = $1,000–$3,000/month. A 10,000-person list = $10,000–$30,000/month. Growing your list is growing your income.`,
    quiz: [
      {
        id: "q4-3-1",
        question: "What is the average email open rate compared to social media organic reach?",
        options: [
          "Email: 5%, Social: 20%",
          "Email: 20–40%, Social: 2–6%",
          "Email: 10%, Social: 15%",
          "They are approximately equal",
        ],
        correctIndex: 1,
        explanation: "Email has a 20–40% average open rate versus 2–6% organic reach on social media. This means email subscribers are 5–10x more likely to see your message than social media followers.",
      },
      {
        id: "q4-3-2",
        question: "What is the purpose of Email 5 in the Welcome Sequence?",
        options: [
          "To deliver the lead magnet",
          "To share your personal story",
          "To make a soft pitch for your entry-level product",
          "To ask subscribers to follow you on social media",
        ],
        correctIndex: 2,
        explanation: "Email 5 (Day 8) is the soft pitch for your entry-level product. By this point, you've delivered value, shared your story, provided free content, and built trust with social proof — making subscribers receptive to a purchase offer.",
      },
      {
        id: "q4-3-3",
        question: "According to 'The List Math', how much monthly revenue can a 10,000-person list generate?",
        options: ["$1,000–$3,000/month", "$5,000–$10,000/month", "$10,000–$30,000/month", "$50,000–$100,000/month"],
        correctIndex: 2,
        explanation: "At $1–$3 per subscriber per month, a 10,000-person list generates $10,000–$30,000/month. This is why list building is the highest-ROI marketing activity for digital product sellers.",
      },
    ],
  },

  {
    id: "l4-4",
    slug: "affiliate-marketing-basics",
    moduleId: "m4",
    difficulty: "beginner",
    title: "Affiliate Marketing Fundamentals",
    duration: "10 min",
    content: `## Affiliate Marketing Fundamentals

Affiliate marketing allows you to earn commissions by promoting other people's products. It requires no product creation, no customer support, and no inventory. For beginners, it's often the fastest path to first income.

### How Affiliate Marketing Works

\`\`\`
You create content → Readers click your affiliate link
     ↓
They purchase the product
     ↓
You earn 20–50% commission
     ↓
Payment arrives in 30–60 days
\`\`\`

### The Best Affiliate Programs for Digital Entrepreneurs

| Program | Commission | Cookie Duration | Products |
|---------|-----------|----------------|---------|
| ConvertKit | 30% recurring | 90 days | Email marketing |
| Teachable | 30% | 90 days | Course platform |
| Canva | $36 per signup | 30 days | Design tool |
| Notion | 50% first year | 90 days | Productivity |
| ClickFunnels | 40% recurring | 30 days | Sales funnels |
| Amazon Associates | 1–10% | 24 hours | Everything |

### The Content-First Affiliate Strategy

Don't just drop affiliate links — create content that genuinely helps people, then recommend tools naturally.

**High-converting affiliate content formats:**
- "Best [Tool Type] for [Audience]" comparison posts
- "How I Use [Tool] to [Achieve Result]" tutorials
- "[Tool] Review: Is It Worth It?" honest reviews
- "My Complete [Niche] Toolkit" resource pages

### Building an Affiliate Income Stream

\`\`\`
Month 1: Join 3–5 affiliate programs in your niche
Month 2: Create 10 pieces of content featuring these tools
Month 3: Optimize top-performing content for SEO
Month 4+: Scale content creation, add email promotions
\`\`\`

### Disclosure Requirements

The FTC requires disclosure of affiliate relationships. Always include:
- "This post contains affiliate links. I earn a commission if you purchase through my links, at no extra cost to you."
- Place disclosure at the TOP of the content, not buried at the bottom

Transparency builds trust and does not significantly reduce clicks.

### Combining Affiliate + Own Products

The most profitable strategy combines both:
- Use affiliate products to fill gaps in your own product line
- Recommend your own products first (higher margin)
- Use affiliate commissions to fund paid advertising for your own products

> **The Passive Income Reality**: Affiliate income is not truly passive — it requires ongoing content creation and SEO maintenance. But well-optimized content can generate commissions for 2–5 years with minimal updates.`,
    quiz: [
      {
        id: "q4-4-1",
        question: "Which affiliate program offers 30% recurring commissions for email marketing?",
        options: ["Amazon Associates", "Canva", "ConvertKit", "Teachable"],
        correctIndex: 2,
        explanation: "ConvertKit offers 30% recurring commissions with a 90-day cookie. 'Recurring' means you earn every month the customer pays their subscription — making it one of the most valuable affiliate programs for digital entrepreneurs.",
      },
      {
        id: "q4-4-2",
        question: "Where should affiliate disclosure be placed in your content?",
        options: [
          "At the bottom of the page in small text",
          "Only in the website footer",
          "At the TOP of the content",
          "In a separate disclosure page only",
        ],
        correctIndex: 2,
        explanation: "The FTC requires affiliate disclosures to be clear and conspicuous — at the TOP of content where readers see it before clicking links. Burying disclosure at the bottom is non-compliant and can result in FTC penalties.",
      },
      {
        id: "q4-4-3",
        question: "What is the most profitable strategy combining affiliate marketing and your own products?",
        options: [
          "Only promote affiliate products to avoid product creation",
          "Recommend your own products first (higher margin), use affiliate products to fill gaps, and use affiliate commissions to fund ads",
          "Promote affiliate products exclusively in emails",
          "Create a separate website for affiliate content",
        ],
        correctIndex: 1,
        explanation: "The optimal strategy prioritizes your own products (higher margins), uses affiliate products to fill gaps in your product line, and reinvests affiliate commissions into paid advertising for your own products — creating a self-funding growth loop.",
      },
    ],
  },

  // ── MODULE 5: Advanced SEO & Content (Pro) ─────────────────────────────────

  {
    id: "l5-1",
    slug: "topical-authority",
    moduleId: "m5",
    difficulty: "pro",
    title: "Building Topical Authority",
    duration: "14 min",
    content: `## Building Topical Authority

Topical authority is Google's assessment of how comprehensively and expertly your website covers a specific topic. Sites with high topical authority rank faster, rank higher, and maintain rankings longer than sites that publish random content.

### The Topical Authority Model

Google no longer just looks at individual pages — it evaluates your entire website's coverage of a topic. A site that covers every aspect of "Notion templates" will outrank a site with one great Notion article.

\`\`\`
Topical Authority = Content Depth × Content Breadth × Internal Linking
\`\`\`

**Content Depth**: Each article thoroughly covers its specific subtopic
**Content Breadth**: Your site covers all subtopics within the main topic
**Internal Linking**: Articles link to each other, creating a content web

### The Content Cluster Strategy

Organize content into clusters:

\`\`\`
Pillar Page: "The Ultimate Guide to Notion Templates"
     ├── Cluster: "Best Notion CRM Templates"
     ├── Cluster: "Notion Templates for Project Management"
     ├── Cluster: "Free Notion Templates for Students"
     ├── Cluster: "Notion Templates for Content Creators"
     └── Cluster: "How to Create Notion Templates"
\`\`\`

The pillar page ranks for broad keywords; cluster pages rank for specific keywords and link back to the pillar.

### Building a Topical Map

Before writing any content, create a topical map:

1. Choose your main topic (e.g., "AI prompt packs")
2. List all subtopics (types, use cases, comparisons, tutorials)
3. Identify keyword for each subtopic
4. Plan 20–50 articles covering the entire topic space
5. Publish systematically, not randomly

### The SEO Toolkit Product Opportunity

Topical authority creates a product opportunity: SEO toolkits.

**What an SEO Toolkit includes:**
- Keyword research templates (Notion or Google Sheets)
- Content brief templates
- On-page SEO checklist
- Backlink outreach email templates
- Rank tracking spreadsheet
- Technical SEO audit checklist

**Pricing**: $47–$197 depending on depth
**Market**: Bloggers, agencies, small business owners

### Advanced Keyword Research

Use these advanced techniques:
- **Competitor gap analysis**: Find keywords competitors rank for that you don't
- **SERP feature targeting**: Optimize for featured snippets, People Also Ask
- **Search intent mapping**: Match content type to query intent (informational, commercial, transactional)

> **The Authority Compound**: A site with 50 articles on one topic will outrank a site with 500 articles on 50 topics. Depth beats breadth. Choose one niche and own it completely.`,
    quiz: [
      {
        id: "q5-1-1",
        question: "What is the formula for Topical Authority?",
        options: [
          "Backlinks × Domain Age × Traffic",
          "Content Depth × Content Breadth × Internal Linking",
          "Keywords × Word Count × Publishing Frequency",
          "Social Shares × Comments × Time on Page",
        ],
        correctIndex: 1,
        explanation: "Topical Authority = Content Depth × Content Breadth × Internal Linking. All three must be present: thorough coverage of each subtopic, comprehensive coverage of all subtopics, and internal links connecting them into a content web.",
      },
      {
        id: "q5-1-2",
        question: "In the Content Cluster Strategy, what is the role of the Pillar Page?",
        options: [
          "To rank for specific long-tail keywords",
          "To rank for broad keywords and link to cluster pages",
          "To generate direct product sales",
          "To collect email addresses",
        ],
        correctIndex: 1,
        explanation: "The Pillar Page ranks for broad keywords (e.g., 'Notion Templates') and links to all cluster pages. Cluster pages rank for specific keywords and link back to the pillar, creating a content web that signals comprehensive topic coverage to Google.",
      },
      {
        id: "q5-1-3",
        question: "What is the key principle of 'The Authority Compound'?",
        options: [
          "Publishing more content faster",
          "Depth beats breadth — 50 articles on one topic outranks 500 articles on 50 topics",
          "Backlinks are more important than content quality",
          "Social media shares boost SEO rankings",
        ],
        correctIndex: 1,
        explanation: "Depth beats breadth. A site with 50 articles comprehensively covering one topic will outrank a site with 500 articles spread across 50 topics. Google rewards specialization and comprehensive topic coverage.",
      },
    ],
  },

  {
    id: "l5-2",
    slug: "link-building-strategies",
    moduleId: "m5",
    difficulty: "pro",
    title: "Advanced Link Building Strategies",
    duration: "13 min",
    content: `## Advanced Link Building Strategies

Backlinks remain the single most powerful ranking factor in Google's algorithm. A single high-quality backlink from an authoritative site can move you from page 3 to page 1. This lesson covers the most effective link building strategies for digital product sellers.

### Why Backlinks Matter

Google treats backlinks as votes of confidence. When a reputable site links to yours, it signals that your content is trustworthy and valuable. The quality of backlinks matters far more than quantity.

**Link quality factors:**
- Domain Authority (DA) of the linking site
- Relevance of the linking page to your content
- Anchor text used in the link
- Whether the link is dofollow or nofollow
- Position of the link on the page (in-content vs. footer)

### The Top 5 Link Building Strategies

**1. Digital PR (HARO / Connectively)**
Help a Reporter Out connects journalists with expert sources. When your quote appears in an article, you often get a backlink from high-DA news sites.

**2. Guest Posting**
Write valuable articles for other blogs in your niche in exchange for a backlink. Target sites with DA 30+ and real audiences.

**3. Resource Page Link Building**
Find pages that list "best resources" in your niche and request inclusion. Search: "[niche] + resources" or "[niche] + useful links"

**4. Broken Link Building**
Find broken links on relevant sites, create better content on the same topic, and suggest your content as a replacement.

**5. The Skyscraper Technique**
Find the best-ranking content for your target keyword, create something 10x better, then reach out to everyone linking to the original.

### The Link Building Outreach Template

\`\`\`
Subject: Quick question about [THEIR ARTICLE TITLE]

Hi [NAME],

I was reading your article on [TOPIC] and noticed you 
mentioned [RELATED TOPIC].

I recently published a comprehensive guide on [YOUR TOPIC] 
that covers [SPECIFIC VALUE]. I thought it might be a 
useful addition to your resources section.

[YOUR LINK]

No worries if it's not a fit — keep up the great work!

[YOUR NAME]
\`\`\`

### Building Linkable Assets

Some content naturally attracts links. Create:
- **Original research**: Survey your audience, publish findings
- **Free tools**: Calculators, generators, templates
- **Comprehensive guides**: 5,000+ word definitive resources
- **Infographics**: Visual data that bloggers want to embed
- **Statistics pages**: Curated industry statistics

> **The 80/20 of Link Building**: 80% of your ranking improvement comes from 20% of your links. Focus on getting 5–10 high-quality links from DA 50+ sites rather than 100 links from low-quality directories.`,
    quiz: [
      {
        id: "q5-2-1",
        question: "What is HARO (now Connectively) used for in link building?",
        options: [
          "Automating link outreach emails",
          "Connecting with journalists to get quoted in articles and earn backlinks",
          "Finding broken links on competitor websites",
          "Tracking your backlink profile",
        ],
        correctIndex: 1,
        explanation: "HARO (Help a Reporter Out, now Connectively) connects journalists seeking expert sources with people who can provide quotes. When your quote appears in a news article, you typically earn a high-DA backlink from a reputable publication.",
      },
      {
        id: "q5-2-2",
        question: "What is the Skyscraper Technique?",
        options: [
          "Building the tallest website structure possible",
          "Finding the best-ranking content, creating something 10x better, then outreaching to sites linking to the original",
          "Publishing content on the tallest buildings' websites",
          "Creating skyscraper-themed content for architecture niches",
        ],
        correctIndex: 1,
        explanation: "The Skyscraper Technique involves finding the best content for your target keyword, creating a significantly better version, then reaching out to sites that link to the original and suggesting your superior resource as a replacement.",
      },
      {
        id: "q5-2-3",
        question: "According to the 80/20 of Link Building, what should you focus on?",
        options: [
          "Getting 100+ links from any source",
          "Only building links from .edu and .gov sites",
          "Getting 5–10 high-quality links from DA 50+ sites",
          "Buying links from link farms",
        ],
        correctIndex: 2,
        explanation: "80% of ranking improvement comes from 20% of links. Focus on 5–10 high-quality backlinks from DA 50+ authoritative sites rather than hundreds of low-quality directory links, which can actually harm your rankings.",
      },
    ],
  },

  {
    id: "l5-3",
    slug: "content-monetization",
    moduleId: "m5",
    difficulty: "pro",
    title: "Advanced Content Monetization",
    duration: "12 min",
    content: `## Advanced Content Monetization

At the pro level, content is not just a traffic source — it's a revenue engine. This lesson covers advanced strategies to extract maximum revenue from every piece of content you create.

### The Content Monetization Stack

Layer multiple monetization methods on the same content:

\`\`\`
Blog Post
├── Display Ads (Mediavine/AdThrive) → $5–$50 RPM
├── Affiliate Links → $10–$500 per sale
├── Lead Magnet → Email subscriber → $1–$3/month
├── Product Mentions → Direct product sales
└── Sponsored Content → $500–$5,000 per post
\`\`\`

### Display Advertising Thresholds

| Network | Minimum Traffic | RPM Range |
|---------|----------------|-----------|
| Google AdSense | None | $1–$5 |
| Ezoic | 10,000 sessions/mo | $5–$15 |
| Mediavine | 50,000 sessions/mo | $15–$40 |
| AdThrive | 100,000 sessions/mo | $20–$60 |

RPM = Revenue Per 1,000 page views. At Mediavine rates, 100,000 monthly views = $1,500–$4,000/month in ad revenue alone.

### The Sponsored Content Framework

Once you have an audience, brands will pay for sponsored content. Pricing formula:

\`\`\`
Sponsored Post Rate = (Monthly Unique Visitors ÷ 1,000) × $10–$30

Example: 50,000 monthly visitors
50,000 ÷ 1,000 × $20 = $1,000 per sponsored post
\`\`\`

### Creating an SEO Toolkit Product

Package your SEO knowledge into a premium product:

**SEO Toolkit Contents:**
- Keyword Research Notion Database (with 500 pre-researched keywords)
- Content Brief Template (fill-in-the-blank structure)
- On-Page SEO Checklist (25-point checklist)
- Backlink Outreach Tracker (Google Sheets)
- Technical SEO Audit Template
- Monthly Reporting Dashboard

**Pricing**: $97–$197
**Target**: Bloggers, content marketers, small agencies

### The Content Upgrade Strategy

A content upgrade is a bonus resource specific to a blog post, offered in exchange for an email address. Conversion rates are 5–10x higher than generic lead magnets.

\`\`\`
Blog Post: "10 Best ChatGPT Prompts for Marketing"
Content Upgrade: "Download all 50 prompts as a PDF"
Conversion Rate: 15–30% of readers (vs. 1–3% for generic opt-ins)
\`\`\`

> **The Monetization Hierarchy**: Build traffic first, then layer monetization. Trying to monetize before you have traffic is like opening a store before building the road. Traffic is the foundation; everything else is optimization.`,
    quiz: [
      {
        id: "q5-3-1",
        question: "What is the minimum monthly sessions required to join Mediavine?",
        options: ["10,000 sessions", "25,000 sessions", "50,000 sessions", "100,000 sessions"],
        correctIndex: 2,
        explanation: "Mediavine requires 50,000 monthly sessions minimum. At their RPM range of $15–$40, 100,000 monthly views generates $1,500–$4,000/month in display ad revenue — making it one of the highest-paying ad networks for content creators.",
      },
      {
        id: "q5-3-2",
        question: "What is a 'Content Upgrade' and why does it convert better than generic lead magnets?",
        options: [
          "An improved version of existing content published as a new post",
          "A bonus resource specific to a blog post, converting at 15–30% vs. 1–3% for generic opt-ins",
          "Updating old content with new information",
          "Upgrading your content management system",
        ],
        correctIndex: 1,
        explanation: "A content upgrade is a bonus resource directly related to a specific blog post (e.g., a PDF of all prompts mentioned in an article). Because it's hyper-relevant, it converts at 15–30% vs. 1–3% for generic lead magnets.",
      },
      {
        id: "q5-3-3",
        question: "Using the Sponsored Content pricing formula, what would you charge for a site with 50,000 monthly visitors?",
        options: ["$250 per post", "$500 per post", "$1,000 per post", "$5,000 per post"],
        correctIndex: 2,
        explanation: "Sponsored Post Rate = (50,000 ÷ 1,000) × $20 = $1,000 per sponsored post. This formula provides a baseline; you can charge more based on niche authority, engagement rates, and brand alignment.",
      },
    ],
  },

  {
    id: "l5-4",
    slug: "seo-toolkits-product",
    moduleId: "m5",
    difficulty: "pro",
    title: "Building & Selling SEO Toolkits",
    duration: "11 min",
    content: `## Building & Selling SEO Toolkits

SEO toolkits are premium digital products that package your SEO expertise into actionable systems. They sell for $97–$497 and attract high-value buyers — marketers, bloggers, and agencies who understand the value of good SEO.

### What Makes an SEO Toolkit Valuable?

The best SEO toolkits don't just provide information — they provide systems. Buyers pay for:
- **Time savings**: Pre-built templates they don't have to create
- **Clarity**: A clear process to follow, not just theory
- **Proven results**: Templates based on what actually works
- **Completeness**: Everything needed in one package

### The Complete SEO Toolkit Structure

**Tier 1 — Starter ($47–$97)**
- Keyword Research Template (Notion or Google Sheets)
- On-Page SEO Checklist (20 points)
- Content Brief Template
- Meta Description Formula Guide

**Tier 2 — Professional ($97–$197)**
Everything in Tier 1, plus:
- Content Cluster Planning Template
- Backlink Outreach Tracker
- Technical SEO Audit Checklist
- Monthly SEO Reporting Dashboard
- 500 Pre-researched Keywords (by niche)

**Tier 3 — Agency ($197–$497)**
Everything in Tier 2, plus:
- Client Reporting Templates
- SEO Proposal Template
- Competitor Analysis Framework
- Link Building Campaign Tracker
- Video walkthroughs for each template

### Marketing Your SEO Toolkit

**Target audience**: Bloggers, content marketers, small agencies, business owners

**Best marketing channels:**
- SEO blog content (rank for "SEO templates" and "SEO toolkit")
- Twitter/X threads showing SEO tips with toolkit as CTA
- LinkedIn articles for agency-focused tier
- YouTube tutorials demonstrating the templates

### Positioning Against Free Alternatives

Many SEO templates are available free. Your paid toolkit wins by:
- **Curation**: Only the best templates, not everything
- **Integration**: Templates work together as a system
- **Updates**: Regular updates as SEO evolves
- **Support**: Access to you for questions

> **The Productized Expertise Model**: Every skill you have can be packaged into a toolkit. SEO, copywriting, social media, email marketing — all can become $97–$497 products. Your expertise is the product; the templates are the delivery mechanism.`,
    quiz: [
      {
        id: "q5-4-1",
        question: "What do buyers of SEO toolkits primarily pay for?",
        options: [
          "The most comprehensive information available",
          "Time savings, clarity, proven results, and completeness as a system",
          "Access to premium SEO software tools",
          "Guaranteed first-page Google rankings",
        ],
        correctIndex: 1,
        explanation: "Buyers pay for time savings (pre-built templates), clarity (a clear process), proven results (templates that work), and completeness (everything in one package). They're buying a system, not just information.",
      },
      {
        id: "q5-4-2",
        question: "What is the price range for the Agency Tier SEO Toolkit?",
        options: ["$47–$97", "$97–$197", "$197–$497", "$497–$997"],
        correctIndex: 2,
        explanation: "The Agency Tier ($197–$497) includes everything in lower tiers plus client reporting templates, SEO proposal templates, competitor analysis frameworks, and video walkthroughs — justifying the premium price for professional agencies.",
      },
      {
        id: "q5-4-3",
        question: "What is the 'Productized Expertise Model'?",
        options: [
          "Hiring experts to create products for you",
          "Packaging any skill (SEO, copywriting, social media) into a $97–$497 toolkit product",
          "Creating software products from your expertise",
          "Selling your expertise through consulting only",
        ],
        correctIndex: 1,
        explanation: "The Productized Expertise Model turns any skill into a packaged product. Your expertise is the product; templates are the delivery mechanism. This allows you to sell your knowledge at scale without trading time for money.",
      },
    ],
  },

  // ── MODULE 6: SaaS Tools & Memberships (Pro) ───────────────────────────────

  {
    id: "l6-1",
    slug: "no-code-saas",
    moduleId: "m6",
    difficulty: "pro",
    title: "Building No-Code SaaS Tools",
    duration: "15 min",
    content: `## Building No-Code SaaS Tools

SaaS (Software as a Service) tools generate the highest recurring revenue of any digital product category. With no-code platforms, you no longer need to be a developer to build and sell software. This lesson shows you how to build a profitable SaaS tool without writing a single line of code.

### The No-Code SaaS Stack

**Building platforms:**
- **Bubble** — Full web application builder, most powerful
- **Glide** — Mobile apps from Google Sheets
- **Softr** — Web apps from Airtable
- **Webflow** — Website + CMS + membership sites
- **Notion** — Collaborative workspaces (with Memberstack for payments)

**Monetization:**
- **Stripe** — Payment processing
- **Memberstack** — Membership and subscription management
- **Lemon Squeezy** — SaaS billing and licensing

### The Micro-SaaS Opportunity

Micro-SaaS tools solve one specific problem for a specific audience. They're easier to build, easier to market, and easier to maintain than full-featured platforms.

**Profitable Micro-SaaS Ideas:**

| Tool | Problem Solved | Price | Market |
|------|---------------|-------|--------|
| AI Caption Generator | Writing social captions | $19/mo | Content creators |
| SEO Keyword Tracker | Monitoring rankings | $29/mo | Bloggers |
| Invoice Generator | Creating professional invoices | $9/mo | Freelancers |
| Content Calendar | Planning social media | $19/mo | Marketers |
| Lead Magnet Creator | Building lead magnets | $29/mo | Entrepreneurs |

### The SaaS Validation Process

Before building, validate with these steps:

\`\`\`
Step 1: Identify a specific pain point you've experienced
Step 2: Search for existing solutions (if none exist, be cautious)
Step 3: Create a landing page describing the tool
Step 4: Drive 100 visitors to the landing page
Step 5: If 5+ people pre-order, build the tool
Step 6: If fewer than 5, pivot or abandon
\`\`\`

### Building Your First Bubble App

Bubble is the most powerful no-code platform for SaaS:
1. Define your app's core workflow (what does the user do?)
2. Design the UI with Bubble's visual editor
3. Set up the database structure
4. Build the logic with Bubble's workflow system
5. Connect Stripe for payments
6. Launch with a beta group of 10–20 users

### Pricing Your SaaS Tool

\`\`\`
Free tier: Limited features (drives signups)
Starter: $9–$19/month (individual users)
Professional: $29–$49/month (power users)
Business: $79–$149/month (teams)
\`\`\`

> **The Recurring Revenue Math**: A SaaS tool at $29/month with 100 subscribers = $2,900/month. At 500 subscribers = $14,500/month. Unlike one-time products, each new subscriber adds to a compounding base.`,
    quiz: [
      {
        id: "q6-1-1",
        question: "What is a 'Micro-SaaS' tool?",
        options: [
          "A small version of a large SaaS platform",
          "A SaaS tool that solves one specific problem for a specific audience",
          "A SaaS tool priced under $10/month",
          "A mobile-only SaaS application",
        ],
        correctIndex: 1,
        explanation: "Micro-SaaS tools solve one specific problem for a specific audience. They're easier to build, market, and maintain than full-featured platforms, making them ideal for solo founders and small teams.",
      },
      {
        id: "q6-1-2",
        question: "In the SaaS Validation Process, how many pre-orders indicate you should build the tool?",
        options: ["1 pre-order", "3 pre-orders", "5+ pre-orders", "10+ pre-orders"],
        correctIndex: 2,
        explanation: "If 5+ people pre-order from a landing page with 100 visitors (5% conversion), the tool is validated. Fewer than 5 pre-orders suggests insufficient demand or poor positioning, and you should pivot or abandon.",
      },
      {
        id: "q6-1-3",
        question: "What is the monthly revenue from a $29/month SaaS tool with 500 subscribers?",
        options: ["$2,900/month", "$7,250/month", "$14,500/month", "$29,000/month"],
        correctIndex: 2,
        explanation: "$29 × 500 = $14,500/month in recurring revenue. Unlike one-time product sales, each new SaaS subscriber adds to a compounding base — making subscriber growth directly proportional to monthly revenue.",
      },
    ],
  },

  {
    id: "l6-2",
    slug: "membership-communities",
    moduleId: "m6",
    difficulty: "pro",
    title: "Building Profitable Membership Communities",
    duration: "13 min",
    content: `## Building Profitable Membership Communities

Membership communities are the most relationship-rich recurring revenue model. Members pay monthly for access to exclusive content, community, and your expertise. The best communities have 80%+ annual retention rates — meaning once someone joins, they stay for years.

### Why Memberships Beat One-Time Sales

\`\`\`
One-Time Sale: $97 product → $97 revenue (once)
Membership: $47/month → $564/year per member
                      → $5,640/year for 10 members
                      → $56,400/year for 100 members
\`\`\`

The compounding effect of retained members makes memberships exponentially more valuable over time.

### The Membership Value Stack

Members need multiple reasons to stay. Build value across four dimensions:

**1. Content Value**
- Weekly training videos or live Q&A calls
- Monthly masterclasses with guest experts
- Exclusive templates and resources
- Content library that grows over time

**2. Community Value**
- Private community (Circle, Discord, or Slack)
- Member directory for networking
- Accountability partners
- Group challenges and events

**3. Access Value**
- Direct access to you (Q&A, feedback)
- Early access to new products
- Member-only discounts
- Behind-the-scenes content

**4. Transformation Value**
- Clear outcome members achieve by staying
- Progress tracking and milestones
- Success stories from other members

### Membership Platforms

| Platform | Best For | Monthly Fee |
|----------|----------|------------|
| Circle | Community-first memberships | $89–$399/mo |
| Kajabi | Course + community bundles | $149–$399/mo |
| Skool | Gamified communities | $99/mo |
| Mighty Networks | Large communities | $33–$99/mo |
| Patreon | Creator memberships | 5–12% fee |

### The Membership Launch Strategy

\`\`\`
Phase 1 (Weeks 1–2): Build waitlist (200+ people)
Phase 2 (Week 3): Founding member launch (50% off, limited spots)
Phase 3 (Week 4): Regular launch at full price
Phase 4 (Ongoing): Monthly open enrollment windows
\`\`\`

### Reducing Churn

Churn (members canceling) is the enemy of membership growth. Reduce it by:
- Onboarding sequence (first 7 days are critical)
- Monthly "wins" celebration to show progress
- Regular new content drops (give members a reason to stay)
- Exit surveys to understand why people leave
- Win-back campaigns for canceled members

> **The 100-Member Milestone**: At 100 members paying $47/month, you have $4,700/month in predictable recurring revenue. This is the foundation that allows you to invest in growth, hire help, and build additional revenue streams.`,
    quiz: [
      {
        id: "q6-2-1",
        question: "What is the annual revenue from a $47/month membership with 100 members?",
        options: ["$4,700/year", "$47,000/year", "$56,400/year", "$94,000/year"],
        correctIndex: 2,
        explanation: "$47/month × 100 members × 12 months = $56,400/year. This predictable recurring revenue is the foundation for business stability and growth investment.",
      },
      {
        id: "q6-2-2",
        question: "What are the four dimensions of the Membership Value Stack?",
        options: [
          "Price, Content, Support, and Community",
          "Content Value, Community Value, Access Value, and Transformation Value",
          "Videos, Templates, Live Calls, and Discounts",
          "Beginner, Intermediate, Advanced, and Expert levels",
        ],
        correctIndex: 1,
        explanation: "The four dimensions are Content Value (training, templates), Community Value (networking, accountability), Access Value (direct access to you, early access), and Transformation Value (clear outcomes, progress tracking). All four keep members engaged and retained.",
      },
      {
        id: "q6-2-3",
        question: "According to the Membership Launch Strategy, what should you build first?",
        options: [
          "The full membership platform and content library",
          "A waitlist of 200+ people before launching",
          "Partnerships with other membership owners",
          "Paid advertising campaigns",
        ],
        correctIndex: 1,
        explanation: "Building a waitlist of 200+ people before launching creates launch momentum. Founding member pricing (50% off, limited spots) converts the waitlist into paying members, giving you social proof and revenue from day one.",
      },
    ],
  },

  {
    id: "l6-3",
    slug: "wordpress-templates-business",
    moduleId: "m6",
    difficulty: "pro",
    title: "WordPress & Elementor Template Business",
    duration: "12 min",
    content: `## WordPress & Elementor Template Business

WordPress powers 43% of all websites on the internet. Elementor, the leading WordPress page builder, has 12+ million active users. This massive market creates enormous demand for premium templates, kits, and themes.

### The WordPress Template Market

**Market size**: $1.5B+ annually
**Average template price**: $47–$197
**Top marketplaces**: ThemeForest, Creative Market, Envato Elements

**Best-selling template categories:**

| Category | Price Range | Demand Level |
|----------|-------------|-------------|
| SaaS Landing Pages | $47–$97 | Very High |
| E-commerce Stores | $67–$197 | Very High |
| Agency Websites | $47–$97 | High |
| Portfolio Sites | $27–$67 | High |
| Course/Membership Sites | $67–$147 | High |
| Restaurant/Local Business | $27–$67 | Medium |

### Building Elementor Kits

Elementor kits are complete website designs that users can import with one click. They're the highest-value WordPress template format.

**Kit components:**
- Homepage
- About page
- Services/Products page
- Blog template
- Contact page
- Thank you page
- 404 page
- Global styles (colors, typography, spacing)

**Tools needed:**
- WordPress + Elementor Pro ($59/year)
- Elementor Kit export feature
- Demo content (Lorem Ipsum + placeholder images)

### Selling WordPress Templates

**Platform options:**
- **ThemeForest** (Envato): Largest marketplace, 50% commission, high traffic
- **Creative Market**: 70% commission, design-focused audience
- **Your own store**: 97% revenue, requires your own traffic
- **Gumroad**: Simple setup, 10% fee

### The Template Business Model

\`\`\`
Create 1 template/week → 52 templates/year
Average price: $67
Average monthly sales per template: 5
Monthly revenue: 52 × 5 × $67 = $17,420/month
\`\`\`

### Standing Out in a Crowded Market

With thousands of templates available, differentiation is critical:
- **Niche specificity**: "Elementor kit for fitness coaches" beats "generic business template"
- **Conversion optimization**: Include copy frameworks and CTA placement guides
- **Documentation**: Video walkthroughs increase perceived value and reduce support requests
- **Ongoing updates**: Commit to updating templates as Elementor evolves

> **The Niche Template Advantage**: A generic business template competes with thousands of others. A "Notion-style SaaS landing page for AI tools" has almost no competition and attracts buyers willing to pay premium prices for the perfect fit.`,
    quiz: [
      {
        id: "q6-3-1",
        question: "What percentage of all websites does WordPress power?",
        options: ["15%", "28%", "43%", "67%"],
        correctIndex: 2,
        explanation: "WordPress powers 43% of all websites on the internet, making it the dominant CMS platform. Combined with Elementor's 12+ million active users, this creates an enormous market for premium templates and kits.",
      },
      {
        id: "q6-3-2",
        question: "What is the monthly revenue projection from the Template Business Model example?",
        options: ["$3,484/month", "$8,710/month", "$17,420/month", "$34,840/month"],
        correctIndex: 2,
        explanation: "52 templates × 5 sales/month × $67 = $17,420/month. This illustrates how building a template library compounds over time — each new template adds to the total monthly revenue without replacing previous ones.",
      },
      {
        id: "q6-3-3",
        question: "Why does niche specificity give templates a competitive advantage?",
        options: [
          "Niche templates are easier to create",
          "Google ranks niche templates higher",
          "Niche templates have less competition and attract buyers willing to pay premium prices",
          "Niche templates require less documentation",
        ],
        correctIndex: 2,
        explanation: "A niche template (e.g., 'Notion-style SaaS landing page for AI tools') has almost no competition compared to generic business templates. Buyers searching for a specific solution are willing to pay premium prices for the perfect fit.",
      },
    ],
  },

  {
    id: "l6-4",
    slug: "recurring-revenue-systems",
    moduleId: "m6",
    difficulty: "pro",
    title: "Building Recurring Revenue Systems",
    duration: "11 min",
    content: `## Building Recurring Revenue Systems

Recurring revenue is the holy grail of digital business. Unlike one-time sales that require constant new customers, recurring revenue compounds — each month's base is higher than the last. This lesson covers how to build systems that generate reliable monthly income.

### The Recurring Revenue Spectrum

\`\`\`
Low Commitment → High Commitment
$9/mo newsletter → $47/mo membership → $197/mo mastermind → $997/mo coaching
\`\`\`

Each price point requires a different value proposition and retention strategy.

### The 5 Recurring Revenue Models

**1. Newsletter Subscriptions ($9–$29/month)**
Paid newsletters on Substack or Beehiiv. Works best with a large free audience and highly specialized content.

**2. Template/Resource Libraries ($19–$47/month)**
Monthly delivery of new templates, prompts, or resources. Low churn because members always want the latest content.

**3. Membership Communities ($47–$197/month)**
Access to community + content + live calls. Retention driven by relationships formed in the community.

**4. Software Subscriptions ($19–$97/month)**
SaaS tools with monthly billing. Highest retention because switching costs are high.

**5. Coaching/Mastermind Groups ($197–$997/month)**
High-touch, high-price recurring programs. Requires significant time investment but generates the highest per-member revenue.

### The Retention Optimization Framework

Retention is more valuable than acquisition. Improving retention from 80% to 90% doubles the lifetime value of each member.

**Retention levers:**
- **Onboarding**: First 7 days determine long-term retention
- **Quick wins**: Help members achieve a result in week 1
- **Community**: Members who make friends don't cancel
- **Progress tracking**: Show members how far they've come
- **New content**: Regular drops give members a reason to stay

### Building Your Recurring Revenue Stack

\`\`\`
Month 1: Launch paid newsletter ($9/mo, 100 subscribers = $900/mo)
Month 3: Add template library ($29/mo, 50 subscribers = $1,450/mo)
Month 6: Launch membership community ($47/mo, 50 members = $2,350/mo)
Month 9: Add SaaS tool ($29/mo, 100 users = $2,900/mo)
Total at Month 12: $7,600/month recurring
\`\`\`

> **The Compounding Effect**: If you add 10 new members per month and retain 90% of existing members, your recurring revenue grows exponentially. At month 12, you have far more than 120 members because of compounding retention.`,
    quiz: [
      {
        id: "q6-4-1",
        question: "Which recurring revenue model has the highest retention due to switching costs?",
        options: ["Newsletter subscriptions", "Template libraries", "Membership communities", "Software subscriptions"],
        correctIndex: 3,
        explanation: "Software subscriptions have the highest retention because switching costs are high — users have stored data, learned the interface, and integrated the tool into their workflow. Canceling means losing all of that, which creates powerful retention.",
      },
      {
        id: "q6-4-2",
        question: "What is the total monthly recurring revenue in the Recurring Revenue Stack example at Month 12?",
        options: ["$2,900/month", "$5,250/month", "$7,600/month", "$10,000/month"],
        correctIndex: 2,
        explanation: "Newsletter ($900) + Template Library ($1,450) + Membership ($2,350) + SaaS ($2,900) = $7,600/month in total recurring revenue. This diversified stack provides stability — if one stream dips, others compensate.",
      },
      {
        id: "q6-4-3",
        question: "Why is improving retention from 80% to 90% so valuable?",
        options: [
          "It reduces customer support costs",
          "It doubles the lifetime value of each member",
          "It improves your platform's algorithm ranking",
          "It reduces payment processing fees",
        ],
        correctIndex: 1,
        explanation: "Improving retention from 80% to 90% doubles member lifetime value. At 80% annual retention, the average member stays 5 months. At 90%, they stay 10 months — generating twice the revenue per member acquired.",
      },
    ],
  },

  // ── MODULE 7: Automation & Systems (Pro) ───────────────────────────────────

  {
    id: "l7-1",
    slug: "business-automation",
    moduleId: "m7",
    difficulty: "pro",
    title: "Automating Your Digital Business",
    duration: "14 min",
    content: `## Automating Your Digital Business

Automation is the difference between a job and a business. A job requires your presence to generate income. A business generates income whether you're working or not. This lesson covers how to automate the core functions of your digital business.

### The Automation Mindset

Before automating, ask: "If I had to do this task 1,000 times, how would I systematize it?" Automation is systematization at scale.

**The 4 automation priorities:**
1. Revenue-generating processes (highest ROI)
2. Customer communication (highest volume)
3. Content distribution (highest frequency)
4. Data collection and reporting (highest insight value)

### The Core Business Automation Stack

**Email Marketing Automation**
- Welcome sequences (trigger: new subscriber)
- Purchase confirmation + delivery (trigger: purchase)
- Abandoned cart recovery (trigger: no purchase after 24h)
- Re-engagement campaigns (trigger: 30 days inactive)
- Upsell sequences (trigger: product purchase)

**Content Distribution Automation**
- Buffer/Hootsuite: Schedule social posts 2 weeks ahead
- Zapier: Auto-post new blog content to social platforms
- Make: Repurpose long-form content into short clips

**Customer Support Automation**
- FAQ page (reduces 60–70% of support emails)
- Chatbot (Intercom or Tidio) for common questions
- Auto-reply with FAQ link for email inquiries
- Help desk software (Freshdesk) for ticket management

### Building an Automation Workflow with Make

\`\`\`
Trigger: New purchase on Gumroad
     ↓
Action 1: Add customer to ConvertKit email list
     ↓
Action 2: Send welcome email with download link
     ↓
Action 3: Add to Google Sheet (customer database)
     ↓
Action 4: Send Slack notification (for tracking)
     ↓
Action 5: After 3 days, send follow-up email
\`\`\`

### The 10 Most Valuable Business Automations

| Automation | Time Saved/Month | Setup Time |
|-----------|-----------------|-----------|
| Email welcome sequence | 10 hours | 3 hours |
| Social media scheduling | 8 hours | 2 hours |
| Customer onboarding | 6 hours | 4 hours |
| Invoice generation | 4 hours | 1 hour |
| Content repurposing | 8 hours | 3 hours |
| Lead scoring | 5 hours | 2 hours |
| Abandoned cart emails | 3 hours | 1 hour |
| Review request emails | 3 hours | 1 hour |
| Reporting dashboards | 4 hours | 2 hours |
| Affiliate tracking | 3 hours | 2 hours |

### Selling Automation Systems as Products

Your automation expertise is a product. Package your workflows into:
- **Automation Templates**: Pre-built Make/Zapier workflows ($47–$197)
- **Business Operating Systems**: Complete automation setups ($297–$997)
- **Done-For-You Services**: Build automations for clients ($500–$5,000)

> **The Automation ROI**: Every hour you spend building an automation saves 10–100 hours over the next year. A 3-hour automation that saves 8 hours/month pays back in 2.25 weeks and generates 93 hours of saved time in year one.`,
    quiz: [
      {
        id: "q7-1-1",
        question: "What is the first automation priority according to the lesson?",
        options: [
          "Customer communication",
          "Revenue-generating processes",
          "Content distribution",
          "Data collection and reporting",
        ],
        correctIndex: 1,
        explanation: "Revenue-generating processes have the highest ROI and should be automated first. This includes purchase confirmations, product delivery, upsell sequences, and abandoned cart recovery — directly impacting income.",
      },
      {
        id: "q7-1-2",
        question: "What percentage of support emails does a well-built FAQ page typically reduce?",
        options: ["20–30%", "40–50%", "60–70%", "80–90%"],
        correctIndex: 2,
        explanation: "A well-built FAQ page reduces 60–70% of support emails by answering the most common questions before customers need to ask. This is one of the highest-ROI customer support automations.",
      },
      {
        id: "q7-1-3",
        question: "How quickly does a 3-hour automation that saves 8 hours/month pay back its investment?",
        options: ["1 week", "2.25 weeks", "1 month", "3 months"],
        correctIndex: 1,
        explanation: "3 hours invested ÷ 8 hours saved per month = 0.375 months = ~2.25 weeks to break even. After that, every month generates 8 hours of free time — 93 hours saved in year one from a single 3-hour investment.",
      },
    ],
  },

  {
    id: "l7-2",
    slug: "email-marketing-automation",
    moduleId: "m7",
    difficulty: "pro",
    title: "Advanced Email Marketing Automation",
    duration: "13 min",
    content: `## Advanced Email Marketing Automation

At the pro level, email marketing becomes a sophisticated revenue engine. Advanced funnels use behavioral triggers, segmentation, and personalization to deliver the right message to the right person at exactly the right time.

### Behavioral Email Triggers

Unlike time-based sequences, behavioral triggers fire based on what subscribers DO:

| Trigger | Email Sent |
|---------|-----------|
| Opened email but didn't click | Re-send with different subject line |
| Clicked link but didn't buy | Send cart abandonment email |
| Bought product A | Upsell to product B |
| Hasn't opened in 30 days | Re-engagement campaign |
| Visited pricing page 3 times | High-intent follow-up |

### The Advanced Segmentation Strategy

Segment your list based on:
- **Engagement level**: Active (opened in 30 days), Warm (31–90 days), Cold (90+ days)
- **Purchase history**: Non-buyers, one-time buyers, repeat buyers
- **Interest tags**: Based on links clicked and content consumed
- **Lead source**: Where they came from (SEO, social, paid ads)

Send different messages to each segment for dramatically higher conversion rates.

### The Automated Revenue Machine

\`\`\`
New Subscriber
     ↓
Welcome Sequence (7 days) → First Purchase
     ↓
Post-Purchase Sequence (3 days) → Upsell
     ↓
Nurture Sequence (ongoing, weekly) → Repeat Purchase
     ↓
VIP Sequence (top 10% of buyers) → High-Ticket Offer
\`\`\`

### Advanced Subject Line Formulas

| Formula | Example |
|---------|---------|
| Curiosity gap | "I almost didn't share this..." |
| Specific number | "The 3 emails that made me $47,000" |
| Direct benefit | "Double your open rates in 7 days" |
| Social proof | "How [Name] made $5,000 with this template" |
| Urgency | "This offer expires at midnight" |
| Question | "Are you making this email mistake?" |

### Email Deliverability at Scale

As your list grows, deliverability becomes critical:
- **Warm up new sending domains** gradually (start with 50 emails/day)
- **Clean your list** every 90 days (remove unengaged subscribers)
- **Maintain below 0.1% spam complaint rate**
- **Use double opt-in** for higher quality subscribers
- **Authenticate your domain** (SPF, DKIM, DMARC records)

> **The Revenue Per Subscriber Benchmark**: A healthy email list generates $1–$3 per subscriber per month. If your 1,000-subscriber list generates less than $1,000/month, your funnel needs optimization — not more subscribers.`,
    quiz: [
      {
        id: "q7-2-1",
        question: "What is a 'behavioral email trigger'?",
        options: [
          "An email sent at a specific time regardless of subscriber actions",
          "An email that fires based on what a subscriber does (or doesn't do)",
          "A trigger that sends emails to all subscribers simultaneously",
          "An email triggered by the subscriber's birthday",
        ],
        correctIndex: 1,
        explanation: "Behavioral triggers fire based on subscriber actions — clicking a link, visiting a page, making a purchase, or NOT opening emails. This allows highly personalized, relevant messaging that dramatically improves conversion rates.",
      },
      {
        id: "q7-2-2",
        question: "What is the Revenue Per Subscriber benchmark for a healthy email list?",
        options: ["$0.10–$0.50 per subscriber per month", "$1–$3 per subscriber per month", "$10–$30 per subscriber per month", "$100+ per subscriber per month"],
        correctIndex: 1,
        explanation: "A healthy email list generates $1–$3 per subscriber per month. If a 1,000-subscriber list generates less than $1,000/month, the funnel needs optimization. This benchmark helps identify underperforming email strategies.",
      },
      {
        id: "q7-2-3",
        question: "What should you do with unengaged email subscribers every 90 days?",
        options: [
          "Send them more emails to re-engage",
          "Move them to a paid list",
          "Clean them from your list to maintain deliverability",
          "Downgrade them to a free plan",
        ],
        correctIndex: 2,
        explanation: "Cleaning unengaged subscribers every 90 days maintains list health and deliverability. Keeping inactive subscribers hurts your open rates, sender reputation, and can trigger spam filters — reducing deliverability for your entire list.",
      },
    ],
  },

  {
    id: "l7-3",
    slug: "crm-lead-generation",
    moduleId: "m7",
    difficulty: "pro",
    title: "CRM & Lead Generation Systems",
    duration: "12 min",
    content: `## CRM & Lead Generation Systems

A Customer Relationship Management (CRM) system is the backbone of a scalable digital business. It tracks every customer interaction, automates follow-ups, and ensures no lead falls through the cracks. This lesson covers building a CRM system that generates and converts leads on autopilot.

### Why Most Digital Businesses Need a CRM

Without a CRM:
- Leads are tracked in spreadsheets (or not at all)
- Follow-ups happen inconsistently
- Customer history is lost when you're busy
- Revenue opportunities are missed

With a CRM:
- Every lead is tracked from first touch to purchase
- Follow-ups are automated and consistent
- Customer history is instantly accessible
- Revenue is predictable and growing

### CRM Options for Digital Entrepreneurs

| CRM | Best For | Price |
|-----|----------|-------|
| HubSpot Free | Beginners, small lists | Free |
| ConvertKit | Email-centric businesses | $29/mo |
| Notion CRM | Flexible, customizable | $16/mo |
| Airtable CRM | Data-heavy businesses | $20/mo |
| GoHighLevel | Agencies, advanced users | $97/mo |

### Building a Notion CRM

A Notion CRM is the most flexible and cost-effective option for digital entrepreneurs:

\`\`\`
Database Structure:
├── Contacts (name, email, source, status)
├── Deals (product, stage, value, close date)
├── Activities (emails sent, calls, meetings)
└── Products (what each contact has purchased)
\`\`\`

### The Lead Generation Funnel

\`\`\`
Traffic Source (SEO/Social/Paid)
     ↓
Lead Magnet Landing Page
     ↓
Email Opt-in (CRM entry point)
     ↓
Welcome Sequence (7 days)
     ↓
Lead Scoring (based on engagement)
     ↓
Segmented Offer (based on score)
     ↓
Purchase → Customer CRM record
\`\`\`

### Lead Scoring System

Assign points to subscriber actions to identify hot leads:

| Action | Points |
|--------|--------|
| Opens email | +1 |
| Clicks link | +3 |
| Visits pricing page | +10 |
| Watches demo video | +15 |
| Abandons cart | +20 |
| Replies to email | +25 |

Subscribers with 50+ points receive high-priority follow-up sequences.

> **The CRM Product Opportunity**: Your CRM setup is a sellable product. A "Done-For-You Notion CRM for [Niche]" can sell for $97-$297. Document your system, clean it up, and package it for your audience.`,
    quiz: [
      {
        id: "q7-3-1",
        question: "What is the primary benefit of a CRM system for digital businesses?",
        options: [
          "Reducing email marketing costs",
          "Tracking every customer interaction and automating follow-ups so no lead falls through the cracks",
          "Creating better product designs",
          "Improving social media engagement",
        ],
        correctIndex: 1,
        explanation: "A CRM tracks every lead from first touch to purchase, automates follow-ups, maintains customer history, and makes revenue predictable. Without it, leads are lost, follow-ups are inconsistent, and revenue opportunities are missed.",
      },
      {
        id: "q7-3-2",
        question: "In the Lead Scoring System, which action earns the most points?",
        options: ["Opens email (+1)", "Visits pricing page (+10)", "Watches demo video (+15)", "Replies to email (+25)"],
        correctIndex: 3,
        explanation: "Replying to an email earns +25 points — the highest score — because it signals the strongest buying intent. A subscriber who takes the effort to reply is highly engaged and should receive immediate high-priority follow-up.",
      },
      {
        id: "q7-3-3",
        question: "What is 'The CRM Product Opportunity'?",
        options: [
          "Selling CRM software you've built",
          "Packaging your CRM setup as a Done-For-You Notion CRM product selling for $97-$297",
          "Reselling other companies' CRM software",
          "Offering free CRM consultations",
        ],
        correctIndex: 1,
        explanation: "Your CRM setup is a sellable product. Document your Notion CRM system, clean it up, and package it as a 'Done-For-You Notion CRM for [Niche]' selling for $97-$297. Your audience faces the same organizational challenges you solved.",
      },
    ],
  },

  {
    id: "l7-4",
    slug: "automation-products",
    moduleId: "m7",
    difficulty: "pro",
    title: "Selling Automation Systems as Products",
    duration: "11 min",
    content: `## Selling Automation Systems as Products

Your automation expertise is one of the most valuable things you can sell. Businesses and entrepreneurs desperately need automation but lack the technical knowledge to build it. This lesson shows you how to package and sell automation systems at premium prices.

### The Automation Product Market

Automation products are in the highest-profit digital product category because:
- They solve expensive problems (wasted time, missed revenue)
- Buyers have clear ROI calculations
- Technical complexity justifies premium pricing
- Ongoing updates create recurring revenue opportunities

### Automation Product Types

**1. Workflow Templates ($47–$197)**
Pre-built Make or Zapier workflows that buyers import and customize. Include:
- Workflow file (exportable)
- Setup guide (PDF or video)
- Customization instructions
- Troubleshooting FAQ

**2. Business Operating Systems ($297–$997)**
Complete automation setups covering multiple business functions:
- Email marketing automation
- Social media scheduling
- Customer onboarding
- Sales pipeline management
- Reporting dashboards

**3. Done-For-You Services ($500–$5,000)**
Build custom automation systems for clients. Higher income but requires your time.

**4. Automation Courses ($197–$497)**
Teach others to build automations. Scales infinitely once created.

### The Automation Sales Page Formula

\`\`\`
Headline: "Automate [SPECIFIC TASK] in [TIME FRAME]"
Subheadline: "The exact [TOOL] workflow I use to [RESULT]"
Pain: Describe the manual process and time wasted
Solution: Show the automated workflow
Proof: Before/after time comparison
Features: What's included in the package
Price: Anchor high, then reveal actual price
CTA: "Get Instant Access"
\`\`\`

### Pricing Automation Products

Use the ROI-based pricing model:

\`\`\`
Time saved per month: 10 hours
Client's hourly rate: $50/hour
Monthly value: $500
Annual value: $6,000
Product price: $297 (pays back in 18 days)
\`\`\`

When buyers can calculate clear ROI, price resistance drops dramatically.

> **The Automation Agency Model**: Once you've built 10+ automation systems for your own business, you have a portfolio. Offer Done-For-You automation services to businesses at $1,000–$5,000 per project. Your digital products fund the agency; the agency funds more product creation.`,
    quiz: [
      {
        id: "q7-4-1",
        question: "Why do automation products command premium prices?",
        options: [
          "They are difficult to create",
          "They solve expensive problems with clear ROI, and technical complexity justifies premium pricing",
          "They require ongoing subscription fees",
          "They are sold on premium marketplaces only",
        ],
        correctIndex: 1,
        explanation: "Automation products command premium prices because they solve expensive problems (wasted time, missed revenue), buyers can calculate clear ROI, and technical complexity justifies higher pricing compared to static templates or e-books.",
      },
      {
        id: "q7-4-2",
        question: "In the ROI-based pricing example, how quickly does a $297 automation product pay back its cost?",
        options: ["3 days", "18 days", "30 days", "60 days"],
        correctIndex: 1,
        explanation: "Saving 10 hours/month at $50/hour = $500 monthly value. $297 ÷ $500 = 0.594 months = ~18 days to break even. When buyers see this calculation, price resistance drops dramatically because the ROI is obvious.",
      },
      {
        id: "q7-4-3",
        question: "What is the 'Automation Agency Model'?",
        options: [
          "Building an agency that only uses automation tools",
          "Using digital products to fund a Done-For-You automation service business",
          "Automating your agency's internal processes",
          "Hiring agents to sell your automation products",
        ],
        correctIndex: 1,
        explanation: "The Automation Agency Model uses your digital products to fund a Done-For-You automation service ($1,000–$5,000/project). Your products demonstrate expertise and attract clients; agency revenue funds more product creation — a self-reinforcing growth loop.",
      },
    ],
  },

  // ── MODULE 8: Scaling to $10K+/Month (Pro) ─────────────────────────────────

  {
    id: "l8-1",
    slug: "paid-advertising",
    moduleId: "m8",
    difficulty: "pro",
    title: "Paid Advertising for Digital Products",
    duration: "14 min",
    content: `## Paid Advertising for Digital Products

Paid advertising is the accelerator that takes a proven digital product business from $1,000/month to $10,000+/month. But advertising before product-market fit is burning money. This lesson covers when and how to use paid ads effectively.

### The Paid Advertising Readiness Checklist

Before spending on ads, confirm:
- ✅ Product converts at 2%+ from organic traffic
- ✅ Email sequence generates $1+ per subscriber
- ✅ Customer acquisition cost (CAC) is calculable
- ✅ Average order value (AOV) exceeds $47
- ✅ You have at least $500/month to test with

### The 3 Best Ad Platforms for Digital Products

**1. Facebook/Instagram Ads**
Best for: Visual products, broad audiences, retargeting
- Minimum test budget: $10/day
- Best ad format: Video (15–30 seconds) or carousel
- Targeting: Interest-based + lookalike audiences

**2. Pinterest Ads**
Best for: Templates, planners, visual products
- Minimum test budget: $5/day
- Best ad format: Standard pin (static image)
- Targeting: Keyword + interest targeting

**3. Google Ads**
Best for: Products with high search intent
- Minimum test budget: $20/day
- Best ad format: Search ads (text)
- Targeting: Keyword targeting

### The Facebook Ad Funnel

\`\`\`
Cold Audience → Lead Magnet Ad (free offer)
     ↓
Email Sequence (7 days)
     ↓
Retargeting Ad → Paid Product
     ↓
Retargeting Ad → Upsell
\`\`\`

Never send cold traffic directly to a paid product. Warm them up with a free offer first.

### Key Advertising Metrics

| Metric | Target | Action if Below |
|--------|--------|----------------|
| CTR (click-through rate) | 1–3% | Improve creative |
| CPC (cost per click) | Under $1.50 | Improve targeting |
| Landing page conversion | 20–40% (lead magnet) | Improve page |
| Email to sale conversion | 1–3% | Improve sequence |
| ROAS (return on ad spend) | 3x minimum | Pause and optimize |

### Scaling Winning Ads

Once an ad achieves 3x ROAS:
1. Increase budget by 20% every 3 days
2. Duplicate the ad set with different audiences
3. Test new creatives with the same offer
4. Expand to new platforms

> **The Advertising Rule**: Never scale a losing ad. Fix the funnel first, then scale. A 3x ROAS means for every $1 spent, you earn $3. At $100/day spend, that's $200/day profit. At $1,000/day, that's $2,000/day profit.`,
    quiz: [
      {
        id: "q8-1-1",
        question: "What is the minimum ROAS (Return on Ad Spend) before scaling an ad?",
        options: ["1x ROAS", "2x ROAS", "3x ROAS", "5x ROAS"],
        correctIndex: 2,
        explanation: "3x ROAS is the minimum before scaling. This means for every $1 spent, you earn $3 — a $2 profit per dollar. Below 3x, you may not be covering all business costs. Above 3x, scaling multiplies profits.",
      },
      {
        id: "q8-1-2",
        question: "Why should you never send cold traffic directly to a paid product?",
        options: [
          "It's against advertising platform policies",
          "Cold audiences need warming up with a free offer before they'll buy",
          "It increases your cost per click",
          "It reduces your organic search rankings",
        ],
        correctIndex: 1,
        explanation: "Cold audiences don't know, like, or trust you yet. Sending them directly to a paid product results in very low conversion rates. Warming them up with a free lead magnet first builds trust and dramatically improves paid product conversion rates.",
      },
      {
        id: "q8-1-3",
        question: "How should you increase budget when scaling a winning ad?",
        options: [
          "Double the budget immediately",
          "Increase by 20% every 3 days",
          "Increase by 50% every week",
          "Triple the budget once",
        ],
        correctIndex: 1,
        explanation: "Increasing budget by 20% every 3 days allows the algorithm to adjust gradually without disrupting performance. Doubling or tripling budget suddenly can reset the algorithm's optimization and tank your ROAS.",
      },
    ],
  },

  {
    id: "l8-2",
    slug: "product-ecosystem",
    moduleId: "m8",
    difficulty: "pro",
    title: "Building a Product Ecosystem",
    duration: "13 min",
    content: `## Building a Product Ecosystem

The most successful digital businesses don't sell one product — they build ecosystems where each product leads naturally to the next, maximizing customer lifetime value and creating multiple revenue streams that reinforce each other.

### The Product Ecosystem Model

\`\`\`
Free Content (builds audience)
     ↓
Lead Magnet (builds email list)
     ↓
Entry Product ($17–$47) — First purchase, builds trust
     ↓
Core Product ($97-$297) — Main revenue driver
     ↓
Premium Product ($497–$997) — High-value buyers
     ↓
Membership/Subscription ($47–$197/mo) — Recurring revenue
     ↓
High-Ticket Offer ($1,000–$5,000) — Top 5% of buyers
\`\`\`

### Designing Your Product Ladder

Each product should:
1. Deliver complete value on its own
2. Create natural desire for the next level
3. Address a deeper problem the previous product revealed
4. Be priced at 3–5x the previous product

### The AI Business Course Product Ecosystem Example

| Product | Price | Type |
|---------|-------|------|
| "50 Free ChatGPT Prompts" | Free | Lead magnet |
| "AI Prompt Starter Pack" | $27 | Entry product |
| "Complete AI Business Toolkit" | $97 | Core product |
| "AI Business Mastery Course" | $297 | Premium product |
| "AI Entrepreneurs Community" | $47/mo | Membership |
| "1-on-1 AI Business Coaching" | $2,000 | High-ticket |

### Cross-Selling and Upselling

**Upsell**: Offer a higher-priced product immediately after purchase
- "You just bought the Starter Pack. Upgrade to the Complete Toolkit for just $70 more."
- Upsell conversion rate: 20–30% of buyers

**Cross-sell**: Offer a related product at checkout or post-purchase
- "Customers who bought this also bought..."
- Cross-sell conversion rate: 10–20% of buyers

**Order bump**: Add a small product to the checkout page
- "Add the Quick-Start Video Tutorial for just $17"
- Order bump conversion rate: 15–25% of buyers

### Calculating Customer Lifetime Value

\`\`\`
Average customer buys 2.3 products
Average product price: $67
Membership: 40% join at $47/mo, stay 8 months
High-ticket: 5% purchase at $2,000

CLV = (2.3 × $67) + (0.40 × $47 × 8) + (0.05 × $2,000)
CLV = $154 + $150 + $100 = $404 per customer
\`\`\`

With a $404 CLV, you can afford to spend up to $135 (33%) to acquire each customer.

> **The Ecosystem Flywheel**: Each product you add increases the value of all other products. A customer who buys your $27 prompt pack is 5x more likely to buy your $97 toolkit than a cold visitor. Your product ecosystem is a compounding asset.`,
    quiz: [
      {
        id: "q8-2-1",
        question: "What should each product in a product ladder do in relation to the previous product?",
        options: [
          "Replace the previous product entirely",
          "Be cheaper than the previous product",
          "Address a deeper problem the previous product revealed and be priced at 3–5x more",
          "Cover completely unrelated topics",
        ],
        correctIndex: 2,
        explanation: "Each product in the ladder should address a deeper problem revealed by the previous product and be priced at 3–5x more. This creates a natural upgrade path where satisfied customers naturally want the next level.",
      },
      {
        id: "q8-2-2",
        question: "What is an 'order bump' and what is its typical conversion rate?",
        options: [
          "A price increase after purchase; 5–10% conversion",
          "A small product added to the checkout page; 15–25% conversion",
          "A discount offered to returning customers; 30–40% conversion",
          "A free trial upgrade; 50–60% conversion",
        ],
        correctIndex: 1,
        explanation: "An order bump is a small, complementary product added to the checkout page (e.g., 'Add the Quick-Start Video Tutorial for just $17'). It converts at 15–25% of buyers because it's low-cost and directly relevant to what they're already purchasing.",
      },
      {
        id: "q8-2-3",
        question: "In the CLV calculation example, what is the Customer Lifetime Value?",
        options: ["$154", "$250", "$304", "$404"],
        correctIndex: 3,
        explanation: "CLV = (2.3 × $67) + (0.40 × $47 × 8) + (0.05 × $2,000) = $154 + $150 + $100 = $404 per customer. This means you can profitably spend up to $135 (33% of CLV) to acquire each new customer.",
      },
    ],
  },

  {
    id: "l8-3",
    slug: "team-and-outsourcing",
    moduleId: "m8",
    difficulty: "pro",
    title: "Building a Team & Outsourcing",
    duration: "12 min",
    content: `## Building a Team & Outsourcing

Scaling beyond $5,000/month typically requires help. The goal is not to hire employees — it's to build a lean, remote team of specialists who handle the tasks that don't require your unique expertise, freeing you to focus on high-value activities.

### The Outsourcing Readiness Test

Before hiring, ask:
1. Is this task documented? (If not, document it first)
2. Does it happen regularly? (At least weekly)
3. Can it be done remotely? (Almost everything can)
4. Would it cost less than your hourly rate to outsource? (Usually yes)

### The First 3 Hires for a Digital Business

**Hire 1: Virtual Assistant ($5–$15/hour)**
Tasks: Email management, scheduling, research, data entry, social media posting
Where to find: Upwork, OnlineJobs.ph, Fiverr

**Hire 2: Content Creator ($15–$50/hour)**
Tasks: Blog writing, social media content, email newsletters
Where to find: Upwork, ProBlogger, LinkedIn

**Hire 3: Graphic Designer ($10–$30/hour)**
Tasks: Product design, social media graphics, e-book layouts
Where to find: Upwork, 99designs, Dribbble

### The Delegation Framework

\`\`\`
High Value + Only You Can Do = Keep (strategy, relationships, vision)
High Value + Others Can Do = Delegate (content, design, ads)
Low Value + Only You Can Do = Systematize (processes, templates)
Low Value + Others Can Do = Eliminate or Automate
\`\`\`

### Creating Standard Operating Procedures (SOPs)

Before delegating any task, create an SOP:
1. Record yourself doing the task (Loom video)
2. Write step-by-step instructions
3. Include screenshots or examples
4. Define quality standards
5. Create a checklist for completion

### Managing Remote Teams

**Tools:**
- Notion: Project management and SOPs
- Slack: Team communication
- Loom: Video instructions and feedback
- Trello/Asana: Task tracking
- Clockify: Time tracking for hourly workers

**Management principles:**
- Weekly check-in calls (30 minutes max)
- Clear deliverables with deadlines
- Feedback within 24 hours
- Pay on time, every time

> **The Leverage Equation**: If you earn $100/hour from your business and pay a VA $10/hour to handle tasks, you create $90/hour of value. Every hour you spend on $10/hour tasks is $90 of lost leverage. Hire before you think you can afford it.`,
    quiz: [
      {
        id: "q8-3-1",
        question: "What is the first hire recommended for a digital business?",
        options: [
          "A graphic designer",
          "A content creator",
          "A virtual assistant",
          "A social media manager",
        ],
        correctIndex: 2,
        explanation: "A Virtual Assistant ($5–$15/hour) is the first hire because they handle the high-volume, low-skill tasks (email, scheduling, research, data entry) that consume the most time without requiring specialized expertise.",
      },
      {
        id: "q8-3-2",
        question: "According to the Delegation Framework, what should you do with tasks that are Low Value and Others Can Do?",
        options: [
          "Keep them yourself",
          "Delegate them",
          "Eliminate or automate them",
          "Systematize them",
        ],
        correctIndex: 2,
        explanation: "Low Value + Others Can Do = Eliminate or Automate. These tasks don't justify the cost of hiring someone, so they should either be eliminated entirely or automated with software tools.",
      },
      {
        id: "q8-3-3",
        question: "What is 'The Leverage Equation' and what does it imply about hiring?",
        options: [
          "Hire only when revenue exceeds $10,000/month",
          "If you earn $100/hour and pay $10/hour for tasks, you create $90/hour of value — hire before you think you can afford it",
          "Always hire full-time employees for stability",
          "Outsourcing reduces quality and should be minimized",
        ],
        correctIndex: 1,
        explanation: "The Leverage Equation shows that spending time on $10/hour tasks when you could earn $100/hour costs you $90/hour in lost leverage. Hiring before you think you can afford it is often the right move because the freed time generates more revenue than the hiring cost.",
      },
    ],
  },

  {
    id: "l8-4",
    slug: "scaling-to-10k",
    moduleId: "m8",
    difficulty: "pro",
    title: "The $10K/Month Roadmap",
    duration: "15 min",
    content: `## The $10K/Month Roadmap

$10,000/month is the milestone that changes everything. It's the point where your digital business becomes undeniably real, provides full financial freedom, and creates the foundation for unlimited scaling. This lesson gives you the exact roadmap to reach it.

### The $10K/Month Revenue Breakdown

There are many paths to $10K. Here are three proven models:

**Model A: High-Volume Digital Products**
\`\`\`
200 sales/month × $50 average = $10,000
Requirements: Strong SEO + social media traffic
Timeline: 6–12 months
\`\`\`

**Model B: Membership + Products**
\`\`\`
100 members × $47/mo = $4,700
+ 50 product sales × $107 = $5,350
Total: $10,050/month
Timeline: 8–14 months
\`\`\`

**Model C: Course + Coaching**
\`\`\`
10 course sales × $497 = $4,970
+ 3 coaching clients × $1,500 = $4,500
+ 20 template sales × $47 = $940
Total: $10,410/month
Timeline: 4–8 months
\`\`\`

### The 90-Day Sprint to $10K

**Days 1–30: Foundation**
- Launch 3 digital products (prompt pack, e-book, template)
- Build email list to 500 subscribers
- Publish 12 pieces of content (blog posts or videos)
- Generate first $500 in revenue

**Days 31–60: Momentum**
- Launch membership community (founding member pricing)
- Create first online course (minimum viable version)
- Reach 1,000 email subscribers
- Generate $2,000–$3,000/month

**Days 61–90: Acceleration**
- Launch paid advertising (Facebook or Pinterest)
- Add upsells and order bumps to existing products
- Hire first VA to handle admin tasks
- Generate $5,000–$8,000/month

**Days 91–120: Scale**
- Optimize top-performing ads
- Launch affiliate program
- Add high-ticket coaching offer
- Reach $10,000/month

### The Revenue Diversification Rule

Never rely on a single revenue source. The $10K business should have:

| Revenue Stream | Target % |
|---------------|---------|
| Digital products | 30% |
| Membership/Subscription | 25% |
| Online courses | 20% |
| Affiliate marketing | 15% |
| Consulting/Coaching | 10% |

### The Mindset of a $10K/Month Entrepreneur

**Think in systems, not tasks**: Every action should build a system that works without you.

**Invest in growth**: Reinvest 30–50% of revenue into ads, tools, and team.

**Track everything**: You can't optimize what you don't measure. Track revenue, traffic, conversion rates, and customer acquisition costs daily.

**Embrace iteration**: Your first product won't be perfect. Your first ad won't be profitable. Iterate fast, fail cheap, scale what works.

> **The Final Truth**: $10,000/month is not a destination — it's a system. Build the system: create valuable products, drive targeted traffic, convert visitors to buyers, retain customers, and automate everything possible. The income is the result of the system working correctly. Focus on the system, and the income follows.`,
    quiz: [
      {
        id: "q8-4-1",
        question: "According to Model B (Membership + Products), what combination reaches $10K/month?",
        options: [
          "50 members at $97/mo + 20 product sales at $97",
          "100 members at $47/mo + 50 product sales at $107",
          "200 members at $29/mo + 100 product sales at $47",
          "25 members at $197/mo + 10 product sales at $297",
        ],
        correctIndex: 1,
        explanation: "Model B: 100 members × $47/mo = $4,700 + 50 product sales × $107 = $5,350 = $10,050/month. This model combines predictable recurring revenue (membership) with variable product sales for a balanced, stable income.",
      },
      {
        id: "q8-4-2",
        question: "What should you do during Days 31–60 of the 90-Day Sprint?",
        options: [
          "Launch paid advertising and hire a VA",
          "Launch membership community and create first online course",
          "Optimize ads and launch affiliate program",
          "Focus only on content creation",
        ],
        correctIndex: 1,
        explanation: "Days 31–60 is the Momentum phase: launch the membership community (founding member pricing), create a minimum viable course, reach 1,000 email subscribers, and generate $2,000–$3,000/month. This builds the recurring revenue foundation.",
      },
      {
        id: "q8-4-3",
        question: "What percentage of revenue should digital products represent in a diversified $10K business?",
        options: ["10%", "20%", "30%", "50%"],
        correctIndex: 2,
        explanation: "Digital products should represent 30% of revenue in a diversified $10K business. The remaining 70% comes from membership (25%), courses (20%), affiliate marketing (15%), and consulting/coaching (10%) — creating stability through diversification.",
      },
    ],
  },
];

// ─── HELPER FUNCTIONS ─────────────────────────────────────────────────────────

export function getModulesByDifficulty(difficulty: Difficulty): Module[] {
  return modules.filter((m) => m.difficulty === difficulty);
}

export function getLessonsByModule(moduleId: string): Lesson[] {
  return lessons.filter((l) => l.moduleId === moduleId);
}

export function getLessonById(id: string): Lesson | undefined {
  return lessons.find((l) => l.id === id);
}

export function getLessonBySlug(slug: string): Lesson | undefined {
  return lessons.find((l) => l.slug === slug);
}

export function getModuleById(id: string): Module | undefined {
  return modules.find((m) => m.id === id);
}

export function getModuleBySlug(slug: string): Module | undefined {
  return modules.find((m) => m.slug === slug);
}

export function getNextLesson(currentLessonId: string): Lesson | undefined {
  const currentLesson = getLessonById(currentLessonId);
  if (!currentLesson) return undefined;
  const moduleLessons = getLessonsByModule(currentLesson.moduleId);
  const currentIndex = moduleLessons.findIndex((l) => l.id === currentLessonId);
  if (currentIndex < moduleLessons.length - 1) {
    return moduleLessons[currentIndex + 1];
  }
  // Try next module
  const currentModule = getModuleById(currentLesson.moduleId);
  if (!currentModule) return undefined;
  const allModules = getModulesByDifficulty(currentLesson.difficulty);
  const moduleIndex = allModules.findIndex((m) => m.id === currentModule.id);
  if (moduleIndex < allModules.length - 1) {
    const nextModule = allModules[moduleIndex + 1];
    return getLessonsByModule(nextModule.id)[0];
  }
  return undefined;
}

export function getPrevLesson(currentLessonId: string): Lesson | undefined {
  const currentLesson = getLessonById(currentLessonId);
  if (!currentLesson) return undefined;
  const moduleLessons = getLessonsByModule(currentLesson.moduleId);
  const currentIndex = moduleLessons.findIndex((l) => l.id === currentLessonId);
  if (currentIndex > 0) {
    return moduleLessons[currentIndex - 1];
  }
  // Try previous module
  const currentModule = getModuleById(currentLesson.moduleId);
  if (!currentModule) return undefined;
  const allModules = getModulesByDifficulty(currentLesson.difficulty);
  const moduleIndex = allModules.findIndex((m) => m.id === currentModule.id);
  if (moduleIndex > 0) {
    const prevModule = allModules[moduleIndex - 1];
    const prevLessons = getLessonsByModule(prevModule.id);
    return prevLessons[prevLessons.length - 1];
  }
  return undefined;
}

export function getTotalLessons(difficulty: Difficulty): number {
  return lessons.filter((l) => l.difficulty === difficulty).length;
}
