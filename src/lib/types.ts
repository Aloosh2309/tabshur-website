export type Locale = "ar" | "en";
export type L = { ar: string; en: string };

export interface Project {
  id: string;
  slug: string;
  title: L;
  category: string;
  client: L;
  location: L;
  size: L;
  duration: L;
  services: L;
  description: L;
  cover: string;
  gallery: string[];
  /** Stills for the home slideshow; falls back to the cover. */
  slideImages?: string[];
  featured: boolean;
  published: boolean;
}

export interface Service { id: string; icon: string; title: L; desc: L }
export interface Stat { id: string; value: number; suffix: string; label: L }
export interface Client { id: string; name: string; logo: string }
export interface MediaItem { id: string; title: L; type: "youtube" | "instagram" | "video"; url: string; thumb?: string; published: boolean }
export interface Category { id: string; label: L }
export interface ContactMessage { id: string; name: string; email: string; phone?: string; subject?: string; message: string; at: string; read?: boolean }

export interface Settings {
  /** Home page "Our Numbers" section; hidden only when false */
  showStats?: boolean;
  hero: { eyebrow: L; title: L; subtitle: L; ctaWork: L; ctaContact: L };
  about: { title: L; body: L };
  why?: { title: L; body: L };
  founder: { show: boolean; name: L; role: L; quote: L; image: string };
  contact: { email: string; phone: string; address: L; mapEmbed: string };
  social: Record<string, string>;
  seo: { title: L; description: L };
}
