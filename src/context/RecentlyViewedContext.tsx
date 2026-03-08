import { createContext, useContext, useState, useCallback, ReactNode } from 'react';

interface RecentlyViewedContextType {
  viewedIds: string[];
  addViewed: (id: string) => void;
}

const RecentlyViewedContext = createContext<RecentlyViewedContextType | undefined>(undefined);

export const RecentlyViewedProvider = ({ children }: { children: ReactNode }) => {
  const [viewedIds, setViewedIds] = useState<string[]>([]);

  const addViewed = useCallback((id: string) => {
    setViewedIds((prev) => {
      const filtered = prev.filter((v) => v !== id);
      return [id, ...filtered].slice(0, 8);
    });
  }, []);

  return (
    <RecentlyViewedContext.Provider value={{ viewedIds, addViewed }}>
      {children}
    </RecentlyViewedContext.Provider>
  );
};

export const useRecentlyViewed = () => {
  const ctx = useContext(RecentlyViewedContext);
  if (!ctx) throw new Error('useRecentlyViewed must be used within RecentlyViewedProvider');
  return ctx;
};