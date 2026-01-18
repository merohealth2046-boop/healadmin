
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
  youtubeUrl: "https://youtube.com"
};

export const PostService = {
  getAll: (): Post[] => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(MOCK_POSTS));
      return MOCK_POSTS;
    }
    return JSON.parse(stored);
  },

  getById: (id: string): Post | undefined => {
    return PostService.getAll().find(p => p.id === id);
  },

  save: (post: Partial<Post>): Post => {
    const posts = PostService.getAll();
    let updatedPost: Post;

    if (post.id) {
      const index = posts.findIndex(p => p.id === post.id);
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
    const posts = PostService.getAll().filter(p => p.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  },

  getSettings: (): SiteSettings => {
    const stored = localStorage.getItem(SETTINGS_KEY);
    if (!stored) {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(DEFAULT_SETTINGS));
      return DEFAULT_SETTINGS;
    }
    const settings = JSON.parse(stored);
    
    // Auto-update to requested default if user is still on the generic placeholder
    if (settings.contactEmail === 'hello@healthadminpro.com') {
      settings.contactEmail = DEFAULT_SETTINGS.contactEmail;
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    }
    
    return settings;
  },

  saveSettings: (settings: SiteSettings): void => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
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
