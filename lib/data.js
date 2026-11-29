import { createServerClient } from './supabase';

/* Semua fungsi mengembalikan { data, error } dan tidak pernah melempar exception. */

export async function getPublishedNotes() {
  try {
    const { data, error } = await createServerClient()
      .from('notes')
      .select('id, title, slug, excerpt, published_at, created_at')
      .eq('status', 'published')
      .order('published_at', { ascending: false });
    return { data: data || [], error };
  } catch (error) {
    return { data: [], error };
  }
}

export async function getNoteBySlug(slug) {
  try {
    const { data, error } = await createServerClient()
      .from('notes')
      .select('id, title, slug, excerpt, content, published_at, created_at')
      .eq('slug', slug)
      .eq('status', 'published')
      .maybeSingle();
    return { data, error };
  } catch (error) {
    return { data: null, error };
  }
}

export async function getPublishedProjects() {
  try {
    const { data, error } = await createServerClient()
      .from('projects')
      .select('id, title, slug, description, tech_stack, status, featured, sort_order, published_at, created_at')
      .eq('status', 'published')
      .order('sort_order', { ascending: true });
    return { data: data || [], error };
  } catch (error) {
    return { data: [], error };
  }
}

export async function getProjectBySlug(slug) {
  try {
    const { data, error } = await createServerClient()
      .from('projects')
      .select(
        'id, title, slug, description, content, thumbnail, tech_stack, project_url, github_url, status, featured, sort_order, published_at, created_at'
      )
      .eq('slug', slug)
      .eq('status', 'published')
      .maybeSingle();
    return { data, error };
  } catch (error) {
    return { data: null, error };
  }
}
