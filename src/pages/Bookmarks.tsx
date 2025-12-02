import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  SpaceBetween,
  Header,
  Cards,
  Link,
  StatusIndicator,
  Box
} from '@cloudscape-design/components';
import { generateClient } from 'aws-amplify/data';
import { Schema } from '../../amplify/data/resource';
import { getCurrentUser } from 'aws-amplify/auth';
import BaseAppLayout from '../components/base-app-layout';
import BookmarkButton from '../components/BookmarkButton';

const client = generateClient<Schema>();

export default function Bookmarks() {
  const navigate = useNavigate();
  const [bookmarkedClasses, setBookmarkedClasses] = useState<Array<Schema["Class"]["type"]>>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookmarkedClasses();
  }, []);

  const fetchBookmarkedClasses = async () => {
    try {
      const user = await getCurrentUser();
      
      // Get user's bookmarks
      const { data: bookmarks } = await client.models.Bookmark.list({
        filter: {
          userId: { eq: user.userId }
        }
      });

      // Get class details for each bookmark
      const classPromises = bookmarks.map(bookmark => 
        client.models.Class.get({ id: bookmark.classId })
      );
      
      const classResults = await Promise.all(classPromises);
      const classes = classResults
        .map(result => result.data)
        .filter(classData => classData !== null) as Array<Schema["Class"]["type"]>;

      setBookmarkedClasses(classes);
    } catch (error) {
      console.error('Error fetching bookmarked classes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleClassSelect = (selectedClass: Schema["Class"]["type"]) => {
    navigate(`/catalog/course/${selectedClass.courseId}/class/${selectedClass.id}`);
  };

  return (
    <BaseAppLayout
      content={
        <Container>
          <SpaceBetween size="l">
            <Header
              variant="h1"
              description="Your saved classes for quick access"
            >
              Bookmarks
            </Header>
            
            <Cards
              ariaLabels={{
                itemSelectionLabel: (_, n) => `select ${n.name}`,
                selectionGroupLabel: "Item selection"
              }}
              cardDefinition={{
                header: item => (
                  <SpaceBetween direction="horizontal" size="s" alignItems="center">
                    <Link
                      fontSize="heading-m"
                      href={item.id || '#'}
                      onFollow={(e) => {
                        e.preventDefault();
                        handleClassSelect(item);
                      }}
                    >
                      <div style={{ 
                        wordBreak: 'break-word',
                        lineHeight: '1.4'
                      }}>
                        {item.name}
                      </div>
                    </Link>
                    <BookmarkButton classId={item.id} />
                  </SpaceBetween>
                ),
                sections: [
                  {
                    id: "image",
                    content: item => (
                      <img 
                        src={item.image || '#'} 
                        alt={item.name} 
                        width='100%' 
                        style={{ borderRadius: '4px' }} 
                      />
                    )
                  },
                  {
                    id: "description",
                    header: "Description",
                    content: item => (
                      <div style={{ 
                        wordBreak: 'break-word',
                        lineHeight: '1.5'
                      }}>
                        {item.description}
                      </div>
                    )
                  },
                  {
                    id: 'state',
                    header: 'Status',
                    content: item => (
                      <StatusIndicator type={(item.class_flag ?? 0) > 0 ? 'error' : 'success'}>
                        {(item.class_flag ?? 0) > 0 ? "Unavailable" : "Available"}
                      </StatusIndicator>
                    ),
                  },
                ]
              }}
              cardsPerRow={[
                { cards: 1 },
                { minWidth: 500, cards: 2 }
              ]}
              isItemDisabled={item => ((item.class_flag ?? 0) > 0)}
              items={bookmarkedClasses}
              loading={loading}
              loadingText="Loading bookmarks"
              empty={
                <Box
                  padding={{ bottom: "s" }}
                  fontSize="heading-s"
                  textAlign="center"
                  color="inherit"
                >
                  <b>No bookmarks yet</b>
                  <Box variant="p" color="text-body-secondary">
                    Start bookmarking classes from the catalog to see them here.
                  </Box>
                </Box>
              }
            />
          </SpaceBetween>
        </Container>
      }
    />
  );
}