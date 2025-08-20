'use client';

import { useState, useEffect } from 'react';
import { Bookmark, CreateBookmarkData } from '@/types/bookmark';

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load bookmarks from API on mount
  useEffect(() => {
    fetchBookmarks();
  }, []);

  const fetchBookmarks = async () => {
    try {
      setError(null);
      const response = await fetch('/api/bookmarks');
      
      if (!response.ok) {
        throw new Error('Failed to fetch bookmarks');
      }
      
      const data = await response.json();
      setBookmarks(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch bookmarks');
      console.error('Error fetching bookmarks:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const addBookmark = async (data: CreateBookmarkData) => {
    try {
      setError(null);
      const response = await fetch('/api/bookmarks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to create bookmark');
      }

      const newBookmark = await response.json();
      setBookmarks(prev => [newBookmark, ...prev]);
      return newBookmark;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create bookmark';
      setError(errorMessage);
      console.error('Error creating bookmark:', err);
      throw err;
    }
  };

  const deleteBookmark = async (id: string) => {
    try {
      setError(null);
      const response = await fetch(`/api/bookmarks/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete bookmark');
      }

      setBookmarks(prev => prev.filter(bookmark => bookmark.id !== id));
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete bookmark';
      setError(errorMessage);
      console.error('Error deleting bookmark:', err);
      throw err;
    }
  };

  return {
    bookmarks,
    isLoading,
    error,
    addBookmark,
    deleteBookmark,
    refetch: fetchBookmarks,
  };
}
