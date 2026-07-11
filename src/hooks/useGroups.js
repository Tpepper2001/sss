import { useCallback, useState } from 'react';
import { supabase } from '../supabaseClient';

function makeCode() {
  return Math.random().toString(36).slice(2, 8).toUpperCase();
}

export function useGroups(session, profile) {
  const [groups, setGroups]   = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');

  const fetchGroups = useCallback(async () => {
    if (!session?.user) return;
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('scholarquest_group_members')
        .select('group_id, scholarquest_groups(id, name, code, created_by, created_at)')
        .eq('user_id', session.user.id);
      if (error) throw error;
      setGroups((data || []).map(r => r.scholarquest_groups).filter(Boolean));
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [session]);

  const createGroup = useCallback(async (name) => {
    if (!session?.user || !profile?.name) return null;
    setError('');
    const code = makeCode();
    try {
      const { data: grp, error: e1 } = await supabase
        .from('scholarquest_groups')
        .insert({ name, code, created_by: session.user.id })
        .select().single();
      if (e1) throw e1;
      await supabase.from('scholarquest_group_members').insert({
        group_id: grp.id, user_id: session.user.id,
        display_name: profile.name, avatar: profile.avatar,
      });
      await fetchGroups();
      return grp;
    } catch (e) {
      setError(e.message); return null;
    }
  }, [session, profile, fetchGroups]);

  const joinGroup = useCallback(async (code) => {
    if (!session?.user || !profile?.name) return null;
    setError('');
    try {
      const { data: grp, error: e1 } = await supabase
        .from('scholarquest_groups')
        .select('*').eq('code', code.trim().toUpperCase()).maybeSingle();
      if (e1) throw e1;
      if (!grp) { setError('Group not found. Check the code and try again.'); return null; }
      const { data: existing } = await supabase
        .from('scholarquest_group_members')
        .select('id').eq('group_id', grp.id).eq('user_id', session.user.id).maybeSingle();
      if (!existing) {
        await supabase.from('scholarquest_group_members').insert({
          group_id: grp.id, user_id: session.user.id,
          display_name: profile.name, avatar: profile.avatar,
        });
      }
      await fetchGroups();
      return grp;
    } catch (e) {
      setError(e.message); return null;
    }
  }, [session, profile, fetchGroups]);

  const fetchGroupLeaderboard = useCallback(async (groupId) => {
    try {
      const { data, error } = await supabase
        .from('scholarquest_group_members')
        .select('display_name, avatar, xp, level')
        .eq('group_id', groupId)
        .order('xp', { ascending: false })
        .limit(50);
      if (error) throw error;
      return data || [];
    } catch (e) { console.error(e); return []; }
  }, []);

  const updateMemberXP = useCallback(async (groupId, xp, level) => {
    if (!session?.user) return;
    await supabase.from('scholarquest_group_members')
      .update({ xp, level, updated_at: new Date().toISOString() })
      .eq('group_id', groupId).eq('user_id', session.user.id);
  }, [session]);

  return { groups, loading, error, fetchGroups, createGroup, joinGroup, fetchGroupLeaderboard, updateMemberXP };
}
