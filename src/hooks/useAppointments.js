import { useState, useEffect, useCallback, useMemo } from 'react';
import { createClient } from '@supabase/supabase-js';
import { useAuth } from '@clerk/react';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export function useAppointments(user) {
  const { getToken } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const supabase = useMemo(() => {
    return createClient(supabaseUrl, supabaseAnonKey, {
      accessToken: async () => (await getToken()) ?? null,
    });
  }, [getToken]);

  const fetchAppointments = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    setError(null);

    const { data, error: fetchError } = await supabase
      .from('appointments')
      .select('*')
      .order('created_at', { ascending: false });

    if (fetchError) {
      setError(fetchError.message);
    } else {
      setAppointments(data || []);
    }
    setLoading(false);
  }, [user, supabase]);

  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  const addAppointment = async (payload) => {
    setError(null);
    const { data, error: insertError } = await supabase
      .from('appointments')
      .insert([{ ...payload, user_id: user.id }])
      .select()
      .single();

    if (insertError) {
      setError(insertError.message);
      return false;
    }
    setAppointments((prev) => [data, ...prev]);
    return true;
  };

  const updateAppointment = async (id, updates) => {
    setError(null);
    const { data, error: updateError } = await supabase
      .from('appointments')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (updateError) {
      setError(updateError.message);
      return false;
    }
    setAppointments((prev) =>
      prev.map((item) => (item.id === id ? data : item))
    );
    return true;
  };

  const deleteAppointment = async (id) => {
    setError(null);
    const { error: deleteError } = await supabase
      .from('appointments')
      .delete()
      .eq('id', id);

    if (deleteError) {
      setError(deleteError.message);
      return false;
    }
    setAppointments((prev) => prev.filter((item) => item.id !== id));
    return true;
  };

  return {
    appointments,
    loading,
    error,
    addAppointment,
    updateAppointment,
    deleteAppointment,
  };
}