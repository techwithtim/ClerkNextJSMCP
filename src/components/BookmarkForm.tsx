'use client';

import { useState } from 'react';
import { CreateBookmarkData } from '@/types/bookmark';

interface BookmarkFormProps {
  onSubmit: (data: CreateBookmarkData) => void;
  initialData?: Partial<CreateBookmarkData>;
  isEditing?: boolean;
  isSubmitting?: boolean;
}

export default function BookmarkForm({ onSubmit, initialData, isEditing = false, isSubmitting = false }: BookmarkFormProps) {
  const [formData, setFormData] = useState<CreateBookmarkData>({
    url: initialData?.url || '',
    title: initialData?.title || '',
    notes: initialData?.notes || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.url.trim() || !formData.title.trim() || isSubmitting) return;
    onSubmit(formData);
    
    if (!isEditing) {
      setFormData({ url: '', title: '', notes: '' });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2 className="form-title">
        {isEditing ? 'Edit Bookmark' : 'Add New Bookmark'}
      </h2>
      
      <div className="form-group">
        <label htmlFor="url" className="form-label">
          URL *
        </label>
        <input
          type="url"
          id="url"
          value={formData.url}
          onChange={(e) => setFormData(prev => ({ ...prev, url: e.target.value }))}
          className="form-input"
          placeholder="https://example.com"
          required
          disabled={isSubmitting}
        />
      </div>

      <div className="form-group">
        <label htmlFor="title" className="form-label">
          Title *
        </label>
        <input
          type="text"
          id="title"
          value={formData.title}
          onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
          className="form-input"
          placeholder="Enter bookmark title"
          required
          disabled={isSubmitting}
        />
      </div>

      <div className="form-group">
        <label htmlFor="notes" className="form-label">
          Notes
        </label>
        <textarea
          id="notes"
          value={formData.notes}
          onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
          className="form-input form-textarea"
          placeholder="Add any notes about this bookmark"
          disabled={isSubmitting}
        />
      </div>

      <button 
        type="submit" 
        className="btn btn-primary"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Saving...' : (isEditing ? 'Update Bookmark' : 'Save Bookmark')}
      </button>
    </form>
  );
}
