// ============================================================
// MOCK DATA — All figures are for frontend demonstration only.
// No real financial advice or guarantees are implied.
// ============================================================

export interface Investment {
  id: string;
  title: string;
  country: string;
  location: string;
  image: string;
  investmentRequired: string;
  projectedROI: string;
  passiveIncome: string;
  occupancy: string;
  investmentScore: number;
  category: string;
  status: "Investment Open" | "Fully Funded" | "Coming Soon";
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  image: string;
  hospitalityGrowth: string;
  investmentOutlook: string;
  featuredSectors: string[];
  investmentVolume: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  country: string;
  investmentType: string;
  story: string;
  passiveIncome: string;
  avatar: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  image: string;
  readTime: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface Stat {
  id: string;
  value: number;
  prefix?: string;
  suffix: string;
  label: string;
}

export interface TimelineStep {
  id: string;
  step: number;
  title: string;
  description: string;
  icon: string;
}

export interface MapLocation {
  id: string;
  name: string;
  x: number;
  y: number;
  investmentVolume: string;
  projectedROI: string;
  tourismGrowth: string;
  featuredBusinesses: string[];
}

// ─── Featured Investments ────────────────────────────────────

export const investments: Investment[] = [
  {
    id: "inv-1",
    title: "Luxury Beach Resort",
    country: "Indonesia",
    location: "Bali",
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80",
    investmentRequired: "$25,000",
    projectedROI: "Up to 10%",
    passiveIncome: "$2,500/yr",
    occupancy: "92%",
    investmentScore: 9.4,
    category: "Luxury Hotels",
    status: "Investment Open",
  },
  {
    id: "inv-2",
    title: "Marina Bay Yacht Club",
    country: "Singapore",
    location: "Marina Bay",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80",
    investmentRequired: "$50,000",
    projectedROI: "Up to 8.5%",
    passiveIncome: "$4,250/yr",
    occupancy: "88%",
    investmentScore: 9.1,
    category: "Yacht Clubs",
    status: "Investment Open",
  },
  {
    id: "inv-3",
    title: "Skyline Commercial Tower",
    country: "UAE",
    location: "Dubai",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80",
    investmentRequired: "$100,000",
    projectedROI: "Up to 9%",
    passiveIncome: "$9,000/yr",
    occupancy: "95%",
    investmentScore: 9.6,
    category: "Commercial Towers",
    status: "Investment Open",
  },
  {
    id: "inv-4",
    title: "Beachfront Pool Villa Estate",
    country: "Thailand",
    location: "Phuket",
    image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80",
    investmentRequired: "$35,000",
    projectedROI: "Up to 9.5%",
    passiveIncome: "$3,325/yr",
    occupancy: "90%",
    investmentScore: 9.3,
    category: "Pool Villas",
    status: "Investment Open",
  },
  {
    id: "inv-5",
    title: "Fine Dining & Lounge",
    country: "India",
    location: "Mumbai",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    investmentRequired: "$20,000",
    projectedROI: "Up to 8%",
    passiveIncome: "$1,600/yr",
    occupancy: "85%",
    investmentScore: 8.8,
    category: "Fine Dining",
    status: "Investment Open",
  },
  {
    id: "inv-6",
    title: "Oceanview Holiday Resort",
    country: "Indonesia",
    location: "Lombok",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
    investmentRequired: "$30,000",
    projectedROI: "Up to 9.2%",
    passiveIncome: "$2,760/yr",
    occupancy: "91%",
    investmentScore: 9.2,
    category: "Holiday Resorts",
    status: "Coming Soon",
  },
  {
    id: "inv-7",
    title: "Exclusive Night Club",
    country: "UAE",
    location: "Dubai",
    image: "https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?w=800&q=80",
    investmentRequired: "$40,000",
    projectedROI: "Up to 10%",
    passiveIncome: "$4,000/yr",
    occupancy: "94%",
    investmentScore: 9.0,
    category: "Night Clubs",
    status: "Investment Open",
  },
  {
    id: "inv-8",
    title: "Premium Beach Club",
    country: "Thailand",
    location: "Koh Samui",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
    investmentRequired: "$45,000",
    projectedROI: "Up to 8.8%",
    passiveIncome: "$3,960/yr",
    occupancy: "89%",
    investmentScore: 9.1,
    category: "Beach Clubs",
    status: "Investment Open",
  },
  {
    id: "inv-9",
    title: "Global Franchise Hub",
    country: "Singapore",
    location: "Orchard Road",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    investmentRequired: "$75,000",
    projectedROI: "Up to 7.5%",
    passiveIncome: "$5,625/yr",
    occupancy: "96%",
    investmentScore: 9.5,
    category: "Franchise Businesses",
    status: "Fully Funded",
  },
];

// ─── Destinations ────────────────────────────────────────────

export const destinations: Destination[] = [
  {
    id: "dest-1",
    name: "Dubai",
    country: "United Arab Emirates",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80",
    hospitalityGrowth: "+18% YoY",
    investmentOutlook: "Exceptional",
    featuredSectors: ["Commercial Towers", "Luxury Hotels", "Night Clubs"],
    investmentVolume: "$2.4B",
  },
  {
    id: "dest-2",
    name: "Bali",
    country: "Indonesia",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
    hospitalityGrowth: "+22% YoY",
    investmentOutlook: "Very Strong",
    featuredSectors: ["Beach Resorts", "Pool Villas", "Beach Clubs"],
    investmentVolume: "$1.8B",
  },
  {
    id: "dest-3",
    name: "Thailand",
    country: "Thailand",
    image: "https://images.unsplash.com/photo-1528181304800-259b08848526?w=800&q=80",
    hospitalityGrowth: "+15% YoY",
    investmentOutlook: "Strong",
    featuredSectors: ["Pool Villas", "Beach Clubs", "Holiday Resorts"],
    investmentVolume: "$1.5B",
  },
  {
    id: "dest-4",
    name: "India",
    country: "India",
    image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80",
    hospitalityGrowth: "+20% YoY",
    investmentOutlook: "Rapidly Growing",
    featuredSectors: ["Fine Dining", "Luxury Hotels", "Commercial Towers"],
    investmentVolume: "$1.2B",
  },
  {
    id: "dest-5",
    name: "Singapore",
    country: "Singapore",
    image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800&q=80",
    hospitalityGrowth: "+12% YoY",
    investmentOutlook: "Stable & Premium",
    featuredSectors: ["Yacht Clubs", "Franchise Businesses", "Commercial Towers"],
    investmentVolume: "$2.1B",
  },
];

// ─── Testimonials ────────────────────────────────────────────

export const testimonials: Testimonial[] = [
  {
    id: "test-1",
    name: "Alexander Whitfield",
    role: "Private Equity Investor",
    country: "United Kingdom",
    investmentType: "Luxury Hotels",
    story: "Meridian Capital transformed how I diversify my portfolio. Their hospitality investments delivered consistent returns even during market volatility. The transparency and professional management gave me absolute confidence.",
    passiveIncome: "$48,000/yr",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
  },
  {
    id: "test-2",
    name: "Priya Mehta",
    role: "Serial Entrepreneur",
    country: "India",
    investmentType: "Commercial Towers",
    story: "As someone who values premium opportunities, fractional ownership in commercial hospitality assets was exactly what I needed. The ROI has consistently exceeded my expectations across multiple quarters.",
    passiveIncome: "$72,000/yr",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  },
  {
    id: "test-3",
    name: "James Chen",
    role: "Family Office Director",
    country: "Singapore",
    investmentType: "Beach Resorts",
    story: "We allocated a portion of our family office portfolio into Meridian's curated hospitality investments. The quality of assets and the team's deep industry expertise have been remarkable. Truly institutional-grade.",
    passiveIncome: "$120,000/yr",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
  },
  {
    id: "test-4",
    name: "Sofia Al-Rashid",
    role: "Wealth Manager",
    country: "UAE",
    investmentType: "Yacht Clubs",
    story: "My clients demand exclusive and high-performing assets. Meridian Capital delivers both. The fractional model allows us to build diversified hospitality portfolios without concentrated risk.",
    passiveIncome: "$95,000/yr",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
  },
];

// ─── Blog Posts ──────────────────────────────────────────────

export const blogPosts: BlogPost[] = [
  {
    id: "blog-1",
    title: "The Rise of Fractional Hospitality Investment in Asia-Pacific",
    excerpt: "How fractional ownership is reshaping the luxury hospitality investment landscape across emerging markets in the Asia-Pacific region.",
    category: "Market Outlook",
    date: "June 28, 2026",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80",
    readTime: "8 min read",
  },
  {
    id: "blog-2",
    title: "Why Luxury Tourism is the Most Resilient Asset Class",
    excerpt: "Analyzing decades of data to understand why premium hospitality consistently outperforms traditional real estate during economic cycles.",
    category: "Investment Strategy",
    date: "June 22, 2026",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    readTime: "6 min read",
  },
  {
    id: "blog-3",
    title: "Dubai's Hospitality Boom: Opportunities for Global Investors",
    excerpt: "With tourism numbers surging and mega-projects underway, Dubai presents compelling investment opportunities in the hospitality sector.",
    category: "Hospitality Trends",
    date: "June 15, 2026",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
    readTime: "7 min read",
  },
];

// ─── FAQ ─────────────────────────────────────────────────────

export const faqItems: FAQItem[] = [
  {
    id: "faq-1",
    question: "What is fractional ownership in hospitality investments?",
    answer: "Fractional ownership allows you to invest in a portion of a premium hospitality or commercial business — such as a luxury hotel, beach club, or commercial tower — without purchasing the entire asset. You earn passive income proportional to your ownership share from the business's revenue and capital appreciation.",
  },
  {
    id: "faq-2",
    question: "What kind of returns can I expect?",
    answer: "Our curated portfolio of hospitality investments is projected to deliver up to 10% annual ROI*, combining rental yields, business revenue shares, and potential capital appreciation. Returns vary by asset class, location, and market conditions. All projected figures are estimates and not guarantees of future performance.",
  },
  {
    id: "faq-3",
    question: "What is the minimum investment amount?",
    answer: "Minimum investments typically start from $20,000 and vary by asset class and opportunity. Premium commercial assets may have higher entry points. Our team can help structure an investment plan that aligns with your financial goals and risk appetite.",
  },
  {
    id: "faq-4",
    question: "Which countries do you operate in?",
    answer: "We currently have active investment opportunities across Dubai (UAE), India, Thailand, Bali (Indonesia), and Singapore. We are continuously expanding into new high-growth hospitality markets. Each market is selected based on rigorous analysis of tourism growth, regulatory environment, and business potential.",
  },
  {
    id: "faq-5",
    question: "How is my investment protected?",
    answer: "All investments are structured through regulated legal entities with transparent ownership documentation. Each asset undergoes thorough due diligence including financial audits, legal reviews, and operational assessments. Your ownership is backed by legally binding agreements and professional asset management.",
  },
  {
    id: "faq-6",
    question: "How do I earn passive income from my investment?",
    answer: "Once invested, you receive periodic distributions from the operating revenue of the hospitality business — this includes room revenue, food & beverage sales, event hosting, membership fees, and other business income streams. Distributions are typically made quarterly, directly to your registered account.",
  },
  {
    id: "faq-7",
    question: "What types of hospitality businesses can I invest in?",
    answer: "Our platform features a diverse range of hospitality and commercial assets including luxury hotels, beach clubs, pool villa estates, yacht clubs, fine dining restaurants, commercial towers, holiday resorts, exclusive night clubs, and premium franchise businesses.",
  },
  {
    id: "faq-8",
    question: "Can I exit my investment early?",
    answer: "We offer structured exit options depending on the investment type and holding period. Some investments feature a secondary marketplace where you can offer your share to other qualified investors. Our team will guide you through available liquidity options based on your specific investment.",
  },
];

// ─── Stats ───────────────────────────────────────────────────

export const stats: Stat[] = [
  { id: "stat-1", value: 8, prefix: "$", suffix: "B+", label: "Assets Under Management" },
  { id: "stat-2", value: 1200, suffix: "+", label: "Investment Opportunities" },
  { id: "stat-3", value: 50, suffix: "+", label: "Global Markets" },
  { id: "stat-4", value: 15000, suffix: "+", label: "Global Investors" },
  { id: "stat-5", value: 10, suffix: "%", label: "Up to Annual ROI*" },
  { id: "stat-6", value: 95, suffix: "%", label: "Portfolio Occupancy" },
];

// ─── Timeline Steps ─────────────────────────────────────────

export const timelineSteps: TimelineStep[] = [
  {
    id: "step-1",
    step: 1,
    title: "Discover",
    description: "Browse our curated portfolio of premium hospitality and commercial investment opportunities across global markets.",
    icon: "Search",
  },
  {
    id: "step-2",
    step: 2,
    title: "Choose",
    description: "Select investments that align with your financial goals, risk profile, and preferred asset class or geography.",
    icon: "Target",
  },
  {
    id: "step-3",
    step: 3,
    title: "Invest",
    description: "Complete your investment through our secure, transparent process with full legal documentation and ownership verification.",
    icon: "Wallet",
  },
  {
    id: "step-4",
    step: 4,
    title: "Track",
    description: "Monitor your portfolio performance in real-time through our premium investor dashboard with detailed analytics.",
    icon: "BarChart3",
  },
  {
    id: "step-5",
    step: 5,
    title: "Earn",
    description: "Receive quarterly passive income distributions directly to your account from your hospitality business investments.",
    icon: "TrendingUp",
  },
  {
    id: "step-6",
    step: 6,
    title: "Grow Portfolio",
    description: "Reinvest earnings and expand your hospitality portfolio across new markets and asset classes for compounding wealth.",
    icon: "Layers",
  },
];

// ─── Map Locations ───────────────────────────────────────────

export const mapLocations: MapLocation[] = [
  {
    id: "map-1",
    name: "Dubai",
    x: 58.5,
    y: 38,
    investmentVolume: "$2.4B",
    projectedROI: "Up to 9.5%",
    tourismGrowth: "+18% YoY",
    featuredBusinesses: ["Commercial Towers", "Luxury Hotels", "Night Clubs"],
  },
  {
    id: "map-2",
    name: "India",
    x: 64,
    y: 40,
    investmentVolume: "$1.2B",
    projectedROI: "Up to 8.5%",
    tourismGrowth: "+20% YoY",
    featuredBusinesses: ["Fine Dining", "Luxury Hotels", "Commercial Towers"],
  },
  {
    id: "map-3",
    name: "Thailand",
    x: 72,
    y: 43,
    investmentVolume: "$1.5B",
    projectedROI: "Up to 9.2%",
    tourismGrowth: "+15% YoY",
    featuredBusinesses: ["Pool Villas", "Beach Clubs", "Holiday Resorts"],
  },
  {
    id: "map-4",
    name: "Bali",
    x: 76,
    y: 55,
    investmentVolume: "$1.8B",
    projectedROI: "Up to 10%",
    tourismGrowth: "+22% YoY",
    featuredBusinesses: ["Beach Resorts", "Pool Villas", "Beach Clubs"],
  },
  {
    id: "map-5",
    name: "Singapore",
    x: 74,
    y: 50,
    investmentVolume: "$2.1B",
    projectedROI: "Up to 8%",
    tourismGrowth: "+12% YoY",
    featuredBusinesses: ["Yacht Clubs", "Franchise Businesses", "Commercial Towers"],
  },
];

// ─── Why Invest Features ────────────────────────────────────

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const features: Feature[] = [
  {
    id: "feat-1",
    title: "Fractional Ownership",
    description: "Own a share of premium hospitality assets without the burden of full acquisition. Start investing with accessible minimums.",
    icon: "PieChart",
  },
  {
    id: "feat-2",
    title: "Passive Income",
    description: "Earn quarterly distributions from operating revenues of world-class hospitality businesses across global markets.",
    icon: "Banknote",
  },
  {
    id: "feat-3",
    title: "Global Diversification",
    description: "Spread your investments across 50+ markets in high-growth hospitality destinations to minimize concentrated risk.",
    icon: "Globe",
  },
  {
    id: "feat-4",
    title: "Professional Asset Management",
    description: "Every asset is managed by experienced hospitality operators with proven track records in premium business management.",
    icon: "Shield",
  },
  {
    id: "feat-5",
    title: "Hospitality Expertise",
    description: "Leverage our deep industry knowledge spanning luxury hotels, resorts, dining, entertainment, and commercial ventures.",
    icon: "Award",
  },
  {
    id: "feat-6",
    title: "Premium Commercial Ventures",
    description: "Access exclusive investment opportunities in high-value commercial properties and franchise businesses worldwide.",
    icon: "Building2",
  },
  {
    id: "feat-7",
    title: "Transparent Process",
    description: "Full visibility into every investment with detailed reporting, legal documentation, and real-time portfolio tracking.",
    icon: "Eye",
  },
  {
    id: "feat-8",
    title: "Secure Structure",
    description: "Investments structured through regulated entities with comprehensive legal protections and independent auditing.",
    icon: "Lock",
  },
];

// ─── Navigation Links ────────────────────────────────────────

export const navLinks = [
  { label: "Home", href: "#" },
  { label: "Destinations", href: "#destinations" },
  { label: "Investment Categories", href: "#investments" },
  { label: "How It Works", href: "#process" },
  { label: "Insights", href: "#insights" },
  { label: "About", href: "#stats" },
  { label: "Contact", href: "#contact" },
];
