// Helper to generate SVG placeholder images with unique colors per article
function generatePlaceholderSVG(id, hue) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450">
    <defs>
      <linearGradient id="g${id}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:hsl(${hue},70%,30%);stop-opacity:1" />
        <stop offset="100%" style="stop-color:hsl(${hue + 40},60%,20%);stop-opacity:1" />
      </linearGradient>
    </defs>
    <rect width="800" height="450" fill="url(#g${id})"/>
    <text x="400" y="210" font-family="Arial,sans-serif" font-size="28" font-weight="bold" fill="rgba(255,255,255,0.7)" text-anchor="middle">Article ${id}</text>
    <text x="400" y="250" font-family="Arial,sans-serif" font-size="16" fill="rgba(255,255,255,0.4)" text-anchor="middle">Featured Image</text>
  </svg>`;
  return `data:image/svg+xml;base64,${btoa(svg)}`;
}

const categories = [
  'Technology', 'Science', 'Business', 'Health', 'Culture',
  'Environment', 'Politics', 'Sports', 'Education', 'AI'
];

const authors = [
  'Elena Rodriguez', 'Marcus Chen', 'Sophia Williams', 'James O\'Connor',
  'Aisha Patel', 'David Kim', 'Olivia Foster', 'Ryan Nakamura',
  'Isabella Moore', 'Liam Johansson'
];

// Generate long article content (500+ words)
function generateArticleContent(id, title) {
  const paragraphs = [
    `The landscape of modern development continues to evolve at an unprecedented pace, reshaping how organizations approach their most critical challenges. As we examine the implications of ${title.toLowerCase()}, it becomes clear that the intersection of innovation and practical application is where the most significant breakthroughs occur. Industry leaders have long recognized that staying ahead requires not just awareness of current trends, but a deep understanding of the underlying forces driving change.`,

    `Research conducted over the past decade has consistently shown that organizations investing in forward-thinking strategies outperform their peers by significant margins. This finding is particularly relevant when considering the rapid acceleration of technological advancement and its impact on traditional business models. The data suggests that early adopters of emerging technologies gain a competitive advantage that compounds over time, creating a widening gap between industry leaders and those who are slower to adapt.`,

    `Experts in the field have noted that the current trajectory points toward even more dramatic shifts in the coming years. Dr. Sarah Mitchell, a leading researcher at the Institute for Advanced Studies, has emphasized the importance of building adaptive frameworks that can accommodate rapid change. Her work demonstrates that flexibility and resilience are not just desirable qualities but essential requirements for long-term success in an increasingly dynamic environment.`,

    `The practical implications of these developments extend far beyond theoretical considerations. Organizations across sectors—from healthcare and education to manufacturing and finance—are discovering new ways to leverage these advances for tangible benefits. Case studies from leading companies reveal that the most successful implementations share common characteristics: clear strategic vision, strong leadership commitment, and a culture that embraces experimentation and learning from failure.`,

    `Looking at the broader economic context, the transformation driven by these innovations represents one of the most significant shifts since the industrial revolution. Workforce dynamics are changing, supply chains are being reimagined, and customer expectations are evolving at an unprecedented rate. Companies that fail to recognize and respond to these changes risk becoming obsolete, while those that embrace the opportunity can unlock extraordinary value and growth.`,

    `The role of data in this transformation cannot be overstated. Advanced analytics and machine learning algorithms are enabling organizations to extract insights from vast quantities of information, informing decisions that were previously based on intuition alone. This data-driven approach is proving particularly valuable in areas such as predictive maintenance, personalized customer experiences, and risk management, where the ability to anticipate and respond to changing conditions can mean the difference between success and failure.`,

    `Collaboration across disciplines has emerged as another critical factor in driving innovation. The most groundbreaking developments often occur at the intersection of different fields, where diverse perspectives and expertise combine to produce solutions that no single discipline could achieve alone. This interdisciplinary approach is becoming increasingly important as the problems we face grow more complex and interconnected.`,

    `As we look to the future, it is clear that the pace of change will only accelerate. The organizations and individuals that thrive will be those who cultivate a mindset of continuous learning and adaptation. By embracing new technologies, fostering collaboration, and maintaining a clear focus on creating value, we can navigate the challenges ahead and build a future that benefits everyone. The journey may be challenging, but the opportunities are truly extraordinary.`,

    `In conclusion, the developments explored in this article represent just the beginning of a much larger transformation. As these trends continue to unfold, they will reshape industries, redefine what is possible, and create new opportunities for those prepared to seize them. The key is to remain informed, stay adaptable, and never stop pushing the boundaries of what we can achieve together.`
  ];

  return paragraphs;
}

const articleTitles = [
  'The Rise of Quantum Computing in Enterprise Applications',
  'How Artificial Intelligence is Revolutionizing Healthcare Diagnostics',
  'Sustainable Energy Solutions for the Next Decade',
  'The Future of Remote Work and Digital Collaboration',
  'Breakthrough in Gene Therapy Opens New Treatment Pathways',
  'Global Markets React to New Economic Policy Framework',
  'Climate Change Adaptation Strategies for Coastal Cities',
  'The Ethics of Autonomous Vehicles in Urban Environments',
  'Next-Generation Wireless Technology and Its Impact on Society',
  'Space Exploration Enters a New Commercial Era',
  'Cybersecurity Threats and the Evolution of Digital Defense',
  'The Role of Blockchain in Transforming Supply Chain Management',
  'Advances in Renewable Energy Storage Technology',
  'How Machine Learning is Reshaping Financial Services',
  'The Impact of Social Media on Modern Political Discourse',
  'New Materials Science Discoveries Promise Industrial Revolution',
  'Biodiversity Conservation in the Age of Climate Change',
  'The Rise of Edge Computing and Decentralized Processing',
  'Mental Health in the Digital Age: Challenges and Solutions',
  'The Future of Food: Lab-Grown Proteins and Vertical Farming',
  'Augmented Reality Applications in Education and Training',
  'Deep Ocean Exploration Reveals Unprecedented Discoveries',
  'The Evolution of Programming Languages in the AI Era',
  'Smart Cities and the Internet of Things Infrastructure',
  'Neuroscience Breakthroughs in Understanding Human Cognition'
];

const articleExcerpts = [
  'Exploring how quantum processors are moving beyond research labs to solve real-world enterprise challenges, from optimization to cryptography.',
  'AI-powered diagnostic tools are achieving accuracy rates that match or exceed human specialists across multiple medical disciplines.',
  'From advanced solar panels to next-gen wind turbines, the clean energy revolution is gaining momentum with breakthrough technologies.',
  'Organizations worldwide are redefining workplace culture, productivity, and team dynamics in the post-pandemic digital landscape.',
  'Scientists have achieved a major milestone in gene therapy, successfully treating previously incurable genetic conditions in clinical trials.',
  'Financial analysts assess the implications of sweeping economic reforms that could reshape global trade and investment patterns.',
  'Urban planners and engineers develop innovative strategies to protect vulnerable coastal communities from rising sea levels.',
  'As self-driving technology matures, society grapples with complex moral and legal questions about machine decision-making.',
  'The rollout of advanced wireless networks promises to transform everything from telemedicine to autonomous transportation.',
  'Private companies are leading an unprecedented expansion of human presence beyond Earth, from orbital tourism to asteroid mining.',
  'The cybersecurity landscape is evolving rapidly, with new AI-driven threats requiring equally sophisticated defensive measures.',
  'Distributed ledger technology is creating unprecedented transparency and efficiency in global supply chain operations.',
  'Battery technology breakthroughs could finally solve the intermittency problem that has limited renewable energy adoption.',
  'From algorithmic trading to fraud detection, machine learning is fundamentally changing how financial institutions operate.',
  'Researchers examine how digital platforms are shaping public opinion, political engagement, and democratic processes.',
  'Newly discovered materials with extraordinary properties could enable technologies previously thought impossible.',
  'Conservation biologists race to protect endangered ecosystems as climate change accelerates habitat destruction worldwide.',
  'Edge computing is bringing processing power closer to data sources, enabling real-time applications previously unfeasible.',
  'Psychologists and technologists collaborate to address the growing mental health impacts of our increasingly digital lives.',
  'Innovative food technologies promise to revolutionize agriculture and feed a growing global population sustainably.',
  'AR technology is transforming how students learn and professionals train, creating immersive educational experiences.',
  'Submersible expeditions to the deepest ocean trenches are revealing species and ecosystems never before documented.',
  'The rapid advancement of AI is driving the evolution of programming paradigms and developer tools.',
  'Cities worldwide are implementing IoT infrastructure to improve services, reduce waste, and enhance quality of life.',
  'New brain imaging techniques and computational models are providing unprecedented insights into human thought processes.'
];

function generateDate(id) {
  const baseDate = new Date(2026, 5, 13);
  baseDate.setDate(baseDate.getDate() - id * 2);
  return baseDate.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

export const articles = articleTitles.map((title, index) => {
  const id = index + 1;
  const hue = (id * 37) % 360;
  return {
    id,
    title,
    excerpt: articleExcerpts[index],
    content: generateArticleContent(id, title),
    author: authors[index % authors.length],
    date: generateDate(id),
    category: categories[index % categories.length],
    imageUrl: generatePlaceholderSVG(id, hue),
    readTime: `${Math.floor(Math.random() * 8) + 4} min read`
  };
});

export function getArticleById(id) {
  return articles.find(article => article.id === parseInt(id, 10));
}

export function searchArticles(query) {
  if (!query || query.trim() === '') return [];
  const lowerQuery = query.toLowerCase().trim();
  return articles.filter(article =>
    article.title.toLowerCase().includes(lowerQuery) ||
    article.excerpt.toLowerCase().includes(lowerQuery) ||
    article.category.toLowerCase().includes(lowerQuery) ||
    article.author.toLowerCase().includes(lowerQuery)
  );
}
