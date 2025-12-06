export interface Author {
  name: string;
  role: string;
  avatar: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: Author;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
  image: string;
  featured?: boolean;
}

export const authors: Author[] = [
  {
    name: "Dr. Priya Sharma",
    role: "HOD, ISE Department",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
  },
  {
    name: "Prof. Rajesh Kumar",
    role: "Associate Professor",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
  },
  {
    name: "Dr. Ananya Rao",
    role: "Assistant Professor",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
  },
];

export const categories = [
  { name: "Research", count: 12, slug: "research" },
  { name: "Events", count: 8, slug: "events" },
  { name: "Student Projects", count: 15, slug: "student-projects" },
  { name: "Industry Connect", count: 6, slug: "industry-connect" },
  { name: "Achievements", count: 10, slug: "achievements" },
  { name: "Tutorials", count: 9, slug: "tutorials" },
];

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Breaking New Ground: ISE Department's AI Research Published in Nature",
    excerpt: "Our groundbreaking research on neural network optimization has been featured in one of the world's most prestigious scientific journals.",
    content: `Our department has achieved a significant milestone with the publication of our research paper titled "Efficient Neural Network Pruning Using Adaptive Learning Rates" in Nature Machine Intelligence.

The research, led by Dr. Priya Sharma and her team of PhD scholars, introduces a novel approach to neural network optimization that reduces computational requirements by up to 60% while maintaining model accuracy.

This breakthrough has implications for deploying AI models on edge devices with limited computational resources, making artificial intelligence more accessible and environmentally sustainable.

"This publication represents years of dedicated research and collaboration," says Dr. Sharma. "We're proud to contribute to the global AI community and look forward to further innovations."

The full paper is available through the Nature website, and our team will be presenting the findings at the upcoming International Conference on Machine Learning (ICML) in Vienna.`,
    author: authors[0],
    date: "2024-12-01",
    readTime: "5 min read",
    category: "Research",
    tags: ["AI", "Machine Learning", "Research", "Publication"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=500&fit=crop",
    featured: true,
  },
  {
    id: "2",
    title: "Annual Hackathon 2024: Innovation Meets Creativity",
    excerpt: "The ISE department hosted its flagship 48-hour hackathon with over 500 participants building solutions for real-world problems.",
    content: `The ISE Department's Annual Hackathon 2024 concluded with tremendous success, bringing together 500+ participants from across the country to solve pressing technological challenges.

This year's theme, "Technology for Sustainable Development," inspired teams to create innovative solutions addressing environmental and social issues.

Winners included projects ranging from an AI-powered waste management system to a blockchain-based supply chain solution for organic farmers.

The event was sponsored by leading tech companies including Google, Microsoft, and Amazon, who also provided mentorship and internship opportunities to outstanding participants.`,
    author: authors[1],
    date: "2024-11-28",
    readTime: "4 min read",
    category: "Events",
    tags: ["Hackathon", "Innovation", "Students", "Competition"],
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&h=500&fit=crop",
    featured: true,
  },
  {
    id: "3",
    title: "Smart Campus Initiative: Student-Led IoT Project Goes Live",
    excerpt: "Final year students deploy an IoT-based smart campus management system that optimizes energy consumption and enhances security.",
    content: `A team of final-year ISE students has successfully deployed their Smart Campus Management System, marking a significant step towards making our institution a model for sustainable education infrastructure.

The project integrates various IoT sensors throughout the campus to monitor and optimize energy consumption, manage parking, and enhance security through intelligent video analytics.

Key features include automated lighting based on occupancy, real-time air quality monitoring, and a mobile app for the campus community to report issues and access services.

The system has already shown a 25% reduction in energy consumption during its pilot phase.`,
    author: authors[2],
    date: "2024-11-25",
    readTime: "6 min read",
    category: "Student Projects",
    tags: ["IoT", "Smart Campus", "Sustainability", "Student Project"],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=500&fit=crop",
  },
  {
    id: "4",
    title: "Industry Partnership: MOU Signed with Tech Giants",
    excerpt: "ISE Department signs memorandum of understanding with leading technology companies for research collaboration and student internships.",
    content: `The ISE Department has formalized partnerships with several leading technology companies through a series of MOUs signed this month.

These partnerships will facilitate joint research projects, student internship programs, and curriculum development to ensure our graduates are industry-ready.

Partner companies include global leaders in cloud computing, cybersecurity, and artificial intelligence, providing our students with unparalleled exposure to cutting-edge technologies.`,
    author: authors[0],
    date: "2024-11-20",
    readTime: "3 min read",
    category: "Industry Connect",
    tags: ["Partnership", "Industry", "Internship", "Collaboration"],
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=500&fit=crop",
  },
  {
    id: "5",
    title: "Getting Started with Machine Learning: A Beginner's Guide",
    excerpt: "A comprehensive introduction to machine learning concepts, tools, and best practices for students beginning their AI journey.",
    content: `Machine Learning (ML) has become one of the most sought-after skills in the technology industry. This guide will help you take your first steps into this exciting field.

We'll cover the fundamentals of supervised and unsupervised learning, introduce popular frameworks like TensorFlow and PyTorch, and provide practical exercises to reinforce your understanding.

By the end of this tutorial series, you'll have built your first ML model and understood the principles behind it.`,
    author: authors[1],
    date: "2024-11-15",
    readTime: "8 min read",
    category: "Tutorials",
    tags: ["Machine Learning", "Tutorial", "Beginner", "Python"],
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&h=500&fit=crop",
  },
  {
    id: "6",
    title: "Student Achievement: National Coding Championship Winners",
    excerpt: "Our students secure top positions in the prestigious National Coding Championship, competing against 10,000+ participants.",
    content: `We are proud to announce that our ISE students have secured the first and third positions in this year's National Coding Championship.

The competition saw participation from over 10,000 students from 500+ institutions across the country.

Our winners demonstrated exceptional problem-solving skills and algorithmic thinking, solving complex challenges under time pressure.

This achievement reflects our department's commitment to nurturing competitive programming skills alongside academic excellence.`,
    author: authors[2],
    date: "2024-11-10",
    readTime: "3 min read",
    category: "Achievements",
    tags: ["Competition", "Coding", "Achievement", "Students"],
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=500&fit=crop",
  },
];

export const getPostsByCategory = (category: string) => {
  return blogPosts.filter(post => post.category.toLowerCase() === category.toLowerCase());
};

export const getFeaturedPosts = () => {
  return blogPosts.filter(post => post.featured);
};

export const getPostById = (id: string) => {
  return blogPosts.find(post => post.id === id);
};

export const getRelatedPosts = (currentPost: BlogPost, limit: number = 3) => {
  return blogPosts
    .filter(post => post.id !== currentPost.id && post.category === currentPost.category)
    .slice(0, limit);
};
