'use client';

import { Bookmark } from '@/types/bookmark';
import BookmarkCard from './BookmarkCard';

interface BookmarkListProps {
  bookmarks: Bookmark[];
  onDelete: (id: string) => void;
}

export default function BookmarkList({ bookmarks, onDelete }: BookmarkListProps) {
  if (bookmarks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📚</div>
        <h3 className="empty-title">No bookmarks yet</h3>
        <p className="empty-text">Start by adding your first bookmark!</p>
      </div>
    );
  }

  return (
    <div>
      {/* Bookmarks Grid */}
      <div className="bookmark-grid">
        {bookmarks.map((bookmark) => (
          <BookmarkCard
            key={bookmark.id}
            bookmark={bookmark}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
}
