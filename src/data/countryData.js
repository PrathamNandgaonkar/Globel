// src/data/countryData.js

const TOP_COUNTRIES = {
  portugal: {
    name: 'Portugal',
    heroImage: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=1920&q=80',
    lifestyleImage: 'https://images.unsplash.com/photo-1589578161555-52acaf5cbaee?auto=format&fit=crop&w=800&q=80',
    tagline: 'A land where time-honored history meets a warm, modern soul. Discover why the "Garden of Europe" is the perfect next chapter for your story.',
    glance: {
      tags: ['Portuguese', 'Euro (€)', '300 Days of Sun', 'Top Tier Safety']
    },
    ranking: { num: '#7', label: 'Global Peace Index' },
    highlight: { title: 'Affordable', label: 'Gastronomy & Culture' },
    routes: [
      {
        id: 'd8',
        name: 'D8 Visa',
        subtitle: 'DIGITAL NOMAD',
        desc: 'Perfect for remote workers and freelancers who want to enjoy the Portuguese coast while working for global companies.',
        points: ['Monthly income of €3,280+', 'Valid employment contract', 'Minimum 1-year stay commitment'],
        btnLabel: 'Explore D8 Roadmap',
        popular: false
      },
      {
        id: 'd7',
        name: 'D7 Visa',
        subtitle: 'PASSIVE INCOME',
        desc: 'Ideal for retirees or individuals with stable passive income from rentals, dividends, or intellectual property.',
        points: ['Annual income of €9,840+', 'NIF & Local bank account', 'Proof of accommodation'],
        btnLabel: 'Explore D7 Roadmap',
        popular: true
      },
      {
        id: 'golden',
        name: 'Investment',
        subtitle: 'GOLDEN VISA',
        desc: 'A strategic path for those looking to invest in Portuguese funds or culture/heritage to gain residency rights.',
        points: ['€500k+ in investment funds', 'No daily residency requirement', 'Path to citizenship in 5 years'],
        btnLabel: 'Explore Investment',
        popular: false
      }
    ],
    expenses: [
      { category: '1BR Apartment (City Center)', cost: '€900 - €1,400' },
      { category: 'Meal for two (Mid-range)', cost: '€35 - €50' },
      { category: 'Monthly Transit Pass', cost: '€30 - €40' },
      { category: 'Utilities (Internet, Elec, Water)', cost: '€120 - €160' }
    ]
  },
  spain: {
    name: 'Spain',
    heroImage: 'https://images.unsplash.com/photo-1543783207-1166e40d86a3?auto=format&fit=crop&w=1920&q=80',
    lifestyleImage: 'https://images.unsplash.com/photo-1555696958-c5049b866f6f?auto=format&fit=crop&w=800&q=80',
    tagline: 'Vibrant cities, beautiful coastlines, and a world-renowned work-life balance await in the heart of the Mediterranean.',
    glance: {
      tags: ['Spanish', 'Euro (€)', 'Great Climate', 'Rich Culture']
    },
    ranking: { num: '#9', label: 'Expat Insider' },
    highlight: { title: 'Lively', label: 'Social & Nightlife' },
    routes: [
      {
        id: 'nomad',
        name: 'Nomad Visa',
        subtitle: 'REMOTE WORK',
        desc: 'Spain\'s new startup law makes it incredibly easy for remote workers outside the EEA to live and work under the sun.',
        points: ['Monthly income of €2,520+', 'Private health insurance', 'Clean criminal record'],
        btnLabel: 'Explore Nomad Visa',
        popular: true
      },
      {
        id: 'nlv',
        name: 'Non-Lucrative',
        subtitle: 'RETIREMENT',
        desc: 'For individuals who have sufficient funds to support themselves without working locally in Spain.',
        points: ['Annual income of €28,800+', 'No working allowed locally', 'Full medical coverage'],
        btnLabel: 'Explore NLV Roadmap',
        popular: false
      },
      {
        id: 'golden',
        name: 'Investment',
        subtitle: 'GOLDEN VISA',
        desc: 'Spain’s Golden Visa grants residency to those purchasing significant real estate or investing in Spanish companies.',
        points: ['€500k+ in real estate', 'Fast-track residency', 'Family inclusion'],
        btnLabel: 'Explore Investment',
        popular: false
      }
    ],
    expenses: [
      { category: '1BR Apartment (City Center)', cost: '€1,000 - €1,600' },
      { category: 'Meal for two (Mid-range)', cost: '€40 - €60' },
      { category: 'Monthly Transit Pass', cost: '€35 - €45' },
      { category: 'Utilities (Internet, Elec, Water)', cost: '€130 - €180' }
    ]
  },
  uk: {
    name: 'United Kingdom',
    heroImage: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1920&q=80',
    lifestyleImage: 'https://images.unsplash.com/photo-1552594619-613d0926ed34?auto=format&fit=crop&w=800&q=80',
    tagline: 'A global hub of finance, education, and deep history. Start your journey in a diverse and highly connected economic powerhouse.',
    glance: {
      tags: ['English', 'Pound (£)', 'Global Hub', 'Top Universities']
    },
    ranking: { num: '#8', label: 'Global Economy' },
    highlight: { title: 'Dynamic', label: 'Career Opportunities' },
    routes: [
      {
        id: 'swv',
        name: 'Skilled Worker',
        subtitle: 'SPONSORED ROLE',
        desc: 'The primary route for international talent coming to the UK to work for an approved employer.',
        points: ['Job offer from UK sponsor', 'Minimum salary threshold', 'B1 English required'],
        btnLabel: 'Explore Skilled Worker Roadmap',
        popular: true
      },
      {
        id: 'gtv',
        name: 'Global Talent',
        subtitle: 'EXCEPTIONAL ABILITY',
        desc: 'Fast-track visa for highly skilled individuals in academia, tech, or arts, endorsed by a recognized body.',
        points: ['Endorsement required', 'No job offer needed', 'Flexible work rights'],
        btnLabel: 'Explore Global Talent',
        popular: false
      },
      {
        id: 'hpi',
        name: 'HPI Visa',
        subtitle: 'RECENT GRADUATES',
        desc: 'For individuals who have graduated from an eligible top global university within the last 5 years.',
        points: ['Valid for 2-3 years', 'No sponsor requirement', 'B1 English required'],
        btnLabel: 'Explore HPI Visa',
        popular: false
      }
    ],
    expenses: [
      { category: '1BR Apartment (City Center)', cost: '£1,200 - £2,000' },
      { category: 'Meal for two (Mid-range)', cost: '£55 - £80' },
      { category: 'Monthly Transit Pass', cost: '£65 - £150' },
      { category: 'Utilities (Internet, Elec, Water)', cost: '£150 - £250' }
    ]
  }
};

const hashString = (str) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash);
};

export const getCountryData = (id) => {
  if (!id) return TOP_COUNTRIES.portugal;
  const key = id.toLowerCase().replace(/\s+/g, '-');
  
  if (TOP_COUNTRIES[key]) return TOP_COUNTRIES[key];

  // Procedural Builder for remaining 17 countries
  const name = id.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  const hash = hashString(key);
  
  const rank = 10 + (hash % 40);
  
  return {
    name,
    heroImage: `https://images.unsplash.com/photo-1542281286-9e0a16bb7366?auto=format&fit=crop&w=1920&q=80`, // generic travel pic
    lifestyleImage: `https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80`, // generic food pic
    tagline: `Discover the unmatched culture, economic stability, and modern lifestyle that makes ${name} a global destination.`,
    glance: {
      tags: ['Local Language', 'Major Currency', 'Rich Subculture', 'Safe & Secure']
    },
    ranking: { num: `#${rank}`, label: 'Quality of Life' },
    highlight: { title: 'Modern', label: 'Expansive Horizons' },
    routes: [
      {
        id: 'rt1',
        name: 'Remote Work',
        subtitle: 'DIGITAL NOMAD',
        desc: `For freelancers and remote employees who want to experience everything ${name} has to offer.`,
        points: ['Proof of remote income', 'Private healthcare', '1-year initial stay'],
        btnLabel: 'Explore Remote Visa',
        popular: true
      },
      {
        id: 'rt2',
        name: 'Skilled Work',
        subtitle: 'SPONSORED',
        desc: 'A primary path for talent relocating for specific employment opportunities.',
        points: ['Corporate sponsorship', 'Degree requirement', 'Clear path to PR'],
        btnLabel: 'Explore Work Visa',
        popular: false
      },
      {
        id: 'rt3',
        name: 'Investment',
        subtitle: 'CAPITAL ROUTE',
        desc: 'Designed for affluent individuals who plan to start a business or invest in local capital funds.',
        points: ['High capital threshold', 'Background check', 'Minimal presence needed'],
        btnLabel: 'Explore Investor Route',
        popular: false
      }
    ],
    expenses: [
      { category: '1BR Apartment (City Center)', cost: '$1,000 - $1,800' },
      { category: 'Meal for two (Mid-range)', cost: '$40 - $70' },
      { category: 'Monthly Transit Pass', cost: '$40 - $100' },
      { category: 'Utilities (Internet, Elec, Water)', cost: '$120 - $200' }
    ]
  };
};
