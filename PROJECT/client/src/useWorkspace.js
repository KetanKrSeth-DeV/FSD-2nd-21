import { useCallback, useEffect, useState } from 'react';
import { workspaceRepository } from './workspaceRepository.js';

export function useWorkspace() {
  const [data, setData] = useState({ courses: [], assignments: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const reload = useCallback(async () => {
    setLoading(true);
    setError('');
    try { setData(await workspaceRepository.load()); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { reload(); }, [reload]);

  const save = async (collection, values, id) => {
    const item = await workspaceRepository.save(collection, values, id);
    setData(prev => ({ ...prev, [collection]: id
      ? prev[collection].map(row => row._id === id ? item : row)
      : [...prev[collection], item] }));
    return item;
  };

  const remove = async (collection, id) => {
    await workspaceRepository.remove(collection, id);
    setData(prev => ({ ...prev, [collection]: prev[collection].filter(row => row._id !== id) }));
  };
  return { ...data, loading, error, reload, save, remove };
}
