import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Test function to verify Supabase connection
export async function testSupabaseConnection() {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('id, name')
      .limit(1);
    
    if (error) {
      console.error('Supabase connection error:', error);
      return { success: false, error };
    }
    
    console.log('Supabase connection successful! Sample data:', data);
    return { success: true, data };
  } catch (e) {
    console.error('Unexpected error:', e);
    return { success: false, error: e };
  }
}

// Types for our database tables
export interface Profile {
  id: string;
  name: string;
  mobile: string;
  instagram: string;
  snapchat: string;
  type: 'boys' | 'girls';
  hobbies: string;
  destination: string;
  introvert_extrovert: string;
  weekends: string;
  travel: string;
  schedule: string;
  activities: string;
  festivals: string;
  entertainment: string;
  preferences: string;
  created_at: string;
}

// Database helper functions
export const db = {
  profiles: {
    // Create a new profile
    create: async (profile: Omit<Profile, 'id' | 'created_at'>) => {
      const { data, error } = await supabase
        .from('profiles')
        .insert([profile])
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },

    // Get all profiles
    getAll: async () => {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data;
    },

    // Get profiles by type (boys/girls)
    getByType: async (type: 'boys' | 'girls') => {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('type', type)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data;
    },

    // Get profile by ID
    getById: async (id: string) => {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', id)
        .single();
      
      if (error) throw error;
      return data;
    },

    // Update profile
    update: async (id: string, updates: Partial<Profile>) => {
      const { data, error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },

    // Delete profile
    delete: async (id: string) => {
      const { error } = await supabase
        .from('profiles')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
      return true;
    }
  }
};