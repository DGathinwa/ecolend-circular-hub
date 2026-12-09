// client/src/context/ProjectKitContext.jsx
import { createContext, useContext, useEffect, useReducer } from 'react';

export const ProjectKitContext = createContext();
const STORAGE_KEY = 'ecolend_project_kit';

function initKit() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function projectKitReducer(state, action) {
  switch (action.type) {
    case 'ADD_TOOL':
      if (!action.payload || state.some((t) => t.id === action.payload.id)) return state;
      return [...state, action.payload];
    case 'REMOVE_TOOL':
      return state.filter((t) => t.id !== action.payload);
    case 'CLEAR_KIT':
      return [];
    case 'MERGE_TOOLS': {
      const incoming = Array.isArray(action.payload) ? action.payload : [];
      const ids = new Set(state.map((t) => t.id));
      return [...state, ...incoming.filter((t) => !ids.has(t.id))];
    }
    default:
      return state;
  }
}

export function ProjectKitProvider({ children }) {
  const [kit, dispatch] = useReducer(projectKitReducer, [], initKit);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(kit));
  }, [kit]);

  const mergeGuestKitOnLogin = (userId) => {
    if (!userId) return;
    const userKey = `ecolend_kit_user_${userId}`;
    try {
      const saved = JSON.parse(localStorage.getItem(userKey) || '[]');
      const map = new Map();
      [...saved, ...kit].forEach((t) => t?.id && map.set(t.id, t));
      const merged = Array.from(map.values());
      localStorage.setItem(userKey, JSON.stringify(merged));
      dispatch({ type: 'MERGE_TOOLS', payload: merged });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <ProjectKitContext.Provider value={{ kit, dispatch, mergeGuestKitOnLogin }}>
      {children}
    </ProjectKitContext.Provider>
  );
}

export const useProjectKit = () => useContext(ProjectKitContext);