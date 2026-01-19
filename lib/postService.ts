
import { Post, Category, SiteSettings } from '../types';
import { MOCK_POSTS } from '../constants';

const STORAGE_KEY = 'health_admin_posts';
const SETTINGS_KEY = 'health_admin_settings';

const DEFAULT_SETTINGS: SiteSettings = {
  siteName: "HealthAdminPro",
  siteDescription: "Leading the conversation in healthcare management.",
  heroBannerUrl: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=2000",
  heroTitle: "Master the Art of Healthcare Management.",
  heroSubtitle: "Actionable insights for hospital administrators, clinical leads, and healthcare innovators focusing on efficiency, patient care, and digital strategy.",
  contactEmail: "mero.health2046@gmail.com",
  contactPhone: "+1 (555) 000-HEALTH",
  contactAddress: "123 Med Square, Medical District, Boston, MA 02108",
  twitterUrl: "https://twitter.com",
  linkedinUrl: "https://linkedin.com",
  facebookUrl: "https://facebook.com",
  instagramUrl: "https://instagram.com",
  youtubeUrl: "https://youtube.com",
  useWordPress: false,
  wpBaseUrl: ""
};

// WordPress Mapper: Converts WP REST API format to our app's Post type
const mapWPPost = (wpPost: any): Post => {
  const featuredImage = wpPost._embedded?.['wp:featuredmedia']?.[0]?.source_url || 
                        "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800";
  
  const authorName = wpPost._embedded?.author?.[0]?.name || "WP Editor";
  const authorAvatar = wpPost._embedded?.author?.[0]?.avatar_urls?.['96'] || "https://api.dicebear.com/7.x/avataaars/svg?seed=Admin";

  return {
    id: wpPost.id.toString(),
    title: wpPost.title.rendered,
    summary: wpPost.excerpt.rendered.replace(/<[^>]*>?/gm, '').substring(0, 160) + '...',
    content: wpPost.content.rendered,
    author: {
      name: authorName,
      role: "Contributor",
      avatar: authorAvatar
    },
    date: new Date(wpPost.date).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
    category: wpPost._embedded?.['wp:term']?.[0]?.[0]?.name || Category.Operations,
    tags: wpPost._embedded?.['wp:term']?.[1]?.map((tag: any) => tag.name) || [],
    imageUrl: featuredImage,
    readTime: `${Math.max(3, Math.ceil(wpPost.content.rendered.split(' ').length / 200))} min read`
  };
};

export const PostService = {
  getSettings: (): SiteSettings => {
    const stored = localStorage.getItem(SETTINGS_KEY);
    if (!stored) {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(DEFAULT_SETTINGS));
      return DEFAULT_SETTINGS;
    }
    return JSON.parse(stored);
  },

  saveSettings: (settings: SiteSettings): void => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  },

  getAll: async (): Promise<Post[]> => {
    const settings = PostService.getSettings();

    if (settings.useWordPress && settings.wpBaseUrl) {
      try {
        const response = await fetch(`${settings.wpBaseUrl}/wp-json/wp/v2/posts?_embed`);
        if (!response.ok) throw new Error('WP API error');
        const wpData = await response.json();
        return wpData.map(mapWPPost);
      } catch (error) {
        console.error("WordPress fetch failed, falling back to local:", error);
      }
    }

    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(MOCK_POSTS));
      return MOCK_POSTS;
    }
    return JSON.parse(stored);
  },

  getById: async (id: string): Promise<Post | undefined> => {
    const settings = PostService.getSettings();

    if (settings.useWordPress && settings.wpBaseUrl) {
      try {
        const response = await fetch(`${settings.wpBaseUrl}/wp-json/wp/v2/posts/${id}?_embed`);
        if (!response.ok) throw new Error('WP API error');
        const wpData = await response.json();
        return mapWPPost(wpData);
      } catch (error) {
        console.error("WordPress fetch failed for ID:", id, error);
      }
    }

    const posts = await PostService.getAll();
    return posts.find(p => p.id === id);
  },

  save: (post: Partial<Post>): Post => {
    // Save only allowed in Local Storage mode
    const posts = JSON.parse(localStorage.getItem(STORAGE_KEY) || JSON.stringify(MOCK_POSTS));
    let updatedPost: Post;

    if (post.id) {
      const index = posts.findIndex((p: Post) => p.id === post.id);
      updatedPost = { ...posts[index], ...post } as Post;
      posts[index] = updatedPost;
    } else {
      updatedPost = {
        ...post,
        id: Math.random().toString(36).substr(2, 9),
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
        readTime: '5 min read'
      } as Post;
      posts.unshift(updatedPost);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    return updatedPost;
  },

  delete: (id: string): void => {
    const posts = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]").filter((p: Post) => p.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  }
};

export const AuthService = {
  login: (password: string): boolean => {
    if (password === 'admin123') {
      sessionStorage.setItem('isAdmin', 'true');
      return true;
    }
    return false;
  },
  logout: () => sessionStorage.removeItem('isAdmin'),
  isLoggedIn: () => sessionStorage.getItem('isAdmin') === 'true'
};
