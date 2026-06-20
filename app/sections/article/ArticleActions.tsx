'use client';

import { Heart, Bookmark, Share2 } from 'lucide-react';
import { useState } from 'react';

export function ArticleActions() {
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  return (
    <div className="flex items-center gap-2 mt-8">
      <button
        onClick={() => setLiked(!liked)}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors ${
          liked
            ? 'border-red-200 bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400'
            : 'border-border bg-bg-secondary text-text-secondary hover:bg-bg-tertiary'
        }`}
      >
        <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
        <span className="text-sm">{liked ? '已点赞' : '点赞'}</span>
      </button>
      <button
        onClick={() => setBookmarked(!bookmarked)}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors ${
          bookmarked
            ? 'border-accent bg-accent-light text-accent'
            : 'border-border bg-bg-secondary text-text-secondary hover:bg-bg-tertiary'
        }`}
      >
        <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-current' : ''}`} />
        <span className="text-sm">{bookmarked ? '已收藏' : '收藏'}</span>
      </button>
      <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-bg-secondary text-text-secondary hover:bg-bg-tertiary transition-colors">
        <Share2 className="w-4 h-4" />
        <span className="text-sm">分享</span>
      </button>
    </div>
  );
}
