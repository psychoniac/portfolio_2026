export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type OeuvreMedium = "photo" | "peinture" | "mixte";

export interface Database {
  public: {
    Tables: {
      projets: {
        Row: {
          id: string;
          slug: string;
          title: string;
          summary: string;
          case_study: string;
          cover_url: string | null;
          demo_url: string | null;
          repo_url: string | null;
          tags: string[];
          featured: boolean;
          sort_order: number;
          published: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          title: string;
          summary: string;
          case_study?: string;
          cover_url?: string | null;
          demo_url?: string | null;
          repo_url?: string | null;
          tags?: string[];
          featured?: boolean;
          sort_order?: number;
          published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          title?: string;
          summary?: string;
          case_study?: string;
          cover_url?: string | null;
          demo_url?: string | null;
          repo_url?: string | null;
          tags?: string[];
          featured?: boolean;
          sort_order?: number;
          published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      articles: {
        Row: {
          id: string;
          slug: string;
          title: string;
          excerpt: string;
          content_mdx: string;
          cover_url: string | null;
          tags: string[];
          reading_time_min: number;
          published: boolean;
          published_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          title: string;
          excerpt: string;
          content_mdx: string;
          cover_url?: string | null;
          tags?: string[];
          reading_time_min?: number;
          published?: boolean;
          published_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          title?: string;
          excerpt?: string;
          content_mdx?: string;
          cover_url?: string | null;
          tags?: string[];
          reading_time_min?: number;
          published?: boolean;
          published_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      oeuvres: {
        Row: {
          id: string;
          slug: string;
          title: string;
          medium: OeuvreMedium;
          description: string;
          image_path: string;
          image_url: string;
          width: number | null;
          height: number | null;
          year: number | null;
          featured: boolean;
          published: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          title: string;
          medium: OeuvreMedium;
          description?: string;
          image_path: string;
          image_url: string;
          width?: number | null;
          height?: number | null;
          year?: number | null;
          featured?: boolean;
          published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          title?: string;
          medium?: OeuvreMedium;
          description?: string;
          image_path?: string;
          image_url?: string;
          width?: number | null;
          height?: number | null;
          year?: number | null;
          featured?: boolean;
          published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      is_portfolio_admin: {
        Args: Record<string, never>;
        Returns: boolean;
      };
    };
    Enums: {
      oeuvre_medium: OeuvreMedium;
    };
    CompositeTypes: Record<string, never>;
  };
}

export type Projet = Database["public"]["Tables"]["projets"]["Row"];
export type ProjetInsert = Database["public"]["Tables"]["projets"]["Insert"];
export type ProjetUpdate = Database["public"]["Tables"]["projets"]["Update"];

export type Article = Database["public"]["Tables"]["articles"]["Row"];
export type ArticleInsert = Database["public"]["Tables"]["articles"]["Insert"];
export type ArticleUpdate = Database["public"]["Tables"]["articles"]["Update"];

export type Oeuvre = Database["public"]["Tables"]["oeuvres"]["Row"];
export type OeuvreInsert = Database["public"]["Tables"]["oeuvres"]["Insert"];
export type OeuvreUpdate = Database["public"]["Tables"]["oeuvres"]["Update"];