'use client';

import { useState } from 'react';
import { SignedIn, SignedOut } from '@clerk/nextjs';
import { useBookmarks } from '@/hooks/useBookmarks';
import { CreateBookmarkData } from '@/types/bookmark';
import BookmarkForm from '@/components/BookmarkForm';
import BookmarkList from '@/components/BookmarkList';
import styles from './page.module.css';

export default function Home() {
  const {
    bookmarks,
    isLoading,
    error,
    addBookmark,
    deleteBookmark,
    refetch,
  } = useBookmarks();

  const [showAddForm, setShowAddForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAddBookmark = async (data: CreateBookmarkData) => {
    try {
      setIsSubmitting(true);
      await addBookmark(data);
      setShowAddForm(false);
    } catch (error) {
      // Error is handled by the hook and displayed below
      console.error('Failed to add bookmark:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteBookmark = async (id: string) => {
    if (confirm('Are you sure you want to delete this bookmark?')) {
      try {
        await deleteBookmark(id);
      } catch (error) {
        // Error is handled by the hook and displayed below
        console.error('Failed to delete bookmark:', error);
      }
    }
  };

  if (isLoading) {
    return (
      <div className={styles['loading-container']}>
        <div className={styles['loading-content']}>
          <div className={styles['loading-spinner']}></div>
          <p>Loading bookmarks...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <SignedIn>
        <div className="container">
          {/* Header */}
          <div className={styles['page-header']}>
            <div className={styles['header-content']}>
              <div className={styles['header-text']}>
                <h1>Bookmark Manager</h1>
                <p>Organize and manage your favorite links, articles, and resources</p>
              </div>
              <div className={styles['header-button']}>
                <button
                  onClick={() => setShowAddForm(!showAddForm)}
                  className="btn btn-primary"
                >
                  {showAddForm ? 'Cancel' : 'Add Bookmark'}
                </button>
              </div>
            </div>
          </div>

          {/* Error Display */}
          {error && (
            <div className={styles['error-message']}>
              <p>Error: {error}</p>
              <button onClick={refetch} className="btn btn-secondary">
                Retry
              </button>
            </div>
          )}

          {/* Add Bookmark Form */}
          {showAddForm && (
            <div className={styles['form-section']}>
              <BookmarkForm 
                onSubmit={handleAddBookmark} 
                isSubmitting={isSubmitting}
              />
            </div>
          )}

          {/* Bookmarks List */}
          <BookmarkList
            bookmarks={bookmarks}
            onDelete={handleDeleteBookmark}
          />
        </div>
      </SignedIn>

      <SignedOut>
        <div className={styles['signout-container']}>
          <div className={styles['signout-content']}>
            <p className={styles['signout-text']}>
              Sign in to start organizing your bookmarks and favorite links
            </p>
          </div>
        </div>
      </SignedOut>
    </div>
  );
}
