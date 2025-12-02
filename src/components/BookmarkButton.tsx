import { useState, useEffect } from 'react';
import { Button } from '@cloudscape-design/components';
import { generateClient } from 'aws-amplify/data';
import { Schema } from '../../amplify/data/resource';
import { getCurrentUser } from 'aws-amplify/auth';

const client = generateClient<Schema>();

interface BookmarkButtonProps {
  classId: string;
}

export default function BookmarkButton({ classId }: BookmarkButtonProps) {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState<string>('');

  useEffect(() => {
    const initializeUser = async () => {
      try {
        const user = await getCurrentUser();
        setUserId(user.userId);
        checkBookmarkStatus(user.userId);
      } catch (error) {
        console.error('Error getting current user:', error);
      }
    };

    initializeUser();
  }, [classId]);

  const checkBookmarkStatus = async (currentUserId: string) => {
    try {
      const { data: bookmarks } = await client.models.Bookmark.list({
        filter: {
          and: [
            { userId: { eq: currentUserId } },
            { classId: { eq: classId } }
          ]
        }
      });
      setIsBookmarked(bookmarks.length > 0);
    } catch (error) {
      console.error('Error checking bookmark status:', error);
    }
  };

  const toggleBookmark = async () => {
    if (!userId) return;
    
    setLoading(true);
    try {
      if (isBookmarked) {
        // Remove bookmark
        const { data: bookmarks } = await client.models.Bookmark.list({
          filter: {
            and: [
              { userId: { eq: userId } },
              { classId: { eq: classId } }
            ]
          }
        });
        
        if (bookmarks.length > 0) {
          await client.models.Bookmark.delete({ id: bookmarks[0].id });
          setIsBookmarked(false);
        }
      } else {
        // Add bookmark
        await client.models.Bookmark.create({
          userId,
          classId,
          createdAt: new Date().toISOString()
        });
        setIsBookmarked(true);
      }
    } catch (error) {
      console.error('Error toggling bookmark:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      variant="icon"
      iconName={isBookmarked ? "star-filled" : "star"}
      onClick={toggleBookmark}
      loading={loading}
      ariaLabel={isBookmarked ? "Remove bookmark" : "Add bookmark"}
    />
  );
}