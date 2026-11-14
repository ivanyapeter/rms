import { useMemo } from 'react';
import { BlogPost, Treatment } from '../types';

export function useBlogPosts(posts: BlogPost[], slugOrId?: string, allTreatments?: Treatment[]) {
  const currentPost = useMemo(() => {
    if (!posts || posts.length === 0) return null;
    if (!slugOrId) return posts[0];
    return posts.find((p) => p.slug === slugOrId || p.id === slugOrId) || posts[0];
  }, [posts, slugOrId]);

  const relatedTreatments = useMemo(() => {
    if (!allTreatments || allTreatments.length === 0) return [];
    if (!currentPost || !currentPost.relatedIds || currentPost.relatedIds.length === 0) {
      return allTreatments.slice(0, 3);
    }
    const matched = allTreatments.filter((t) =>
      currentPost.relatedIds?.includes(t.id) || currentPost.relatedIds?.includes(t.slug)
    );
    return matched.length > 0 ? matched : allTreatments.slice(0, 3);
  }, [allTreatments, currentPost]);

  const otherPosts = useMemo(() => {
    if (!currentPost) return posts;
    return posts.filter((p) => p.id !== currentPost.id && p.slug !== currentPost.slug);
  }, [posts, currentPost]);

  return {
    currentPost,
    relatedTreatments,
    otherPosts,
  };
}
