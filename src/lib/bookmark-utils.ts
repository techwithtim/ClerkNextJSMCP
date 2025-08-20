import { PrismaClient } from '@prisma/client';
import { CreateBookmarkData } from '@/types/bookmark';

const prisma = new PrismaClient();

export interface BookmarkWithUser {
  id: string;
  url: string;
  title: string;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
}

/**
 * Get all bookmarks for a specific user
 */
export async function getUserBookmarks(userId: string): Promise<BookmarkWithUser[]> {
  try {
    const bookmarks = await prisma.bookmark.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
    return bookmarks;
  } catch (error) {
    console.error('Error fetching user bookmarks:', error);
    throw new Error('Failed to fetch bookmarks');
  }
}

/**
 * Create a new bookmark for a user
 */
export async function createUserBookmark(
  userId: string, 
  data: CreateBookmarkData
): Promise<BookmarkWithUser> {
  try {
    if (!data.url || !data.title) {
      throw new Error('URL and title are required');
    }

    const bookmark = await prisma.bookmark.create({
      data: {
        url: data.url,
        title: data.title,
        notes: data.notes || '',
        userId,
      },
    });

    return bookmark;
  } catch (error) {
    console.error('Error creating bookmark:', error);
    throw new Error('Failed to create bookmark');
  }
}

/**
 * Delete a bookmark (with user ownership verification)
 */
export async function deleteUserBookmark(
  userId: string, 
  bookmarkId: string
): Promise<boolean> {
  try {
    // Check if the bookmark exists and belongs to the user
    const bookmark = await prisma.bookmark.findFirst({
      where: {
        id: bookmarkId,
        userId,
      },
    });

    if (!bookmark) {
      throw new Error('Bookmark not found or access denied');
    }

    // Delete the bookmark
    await prisma.bookmark.delete({
      where: { id: bookmarkId },
    });

    return true;
  } catch (error) {
    console.error('Error deleting bookmark:', error);
    throw new Error('Failed to delete bookmark');
  }
}