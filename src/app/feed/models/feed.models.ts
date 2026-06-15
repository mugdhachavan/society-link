export type FeedCategory =
  | 'general'
  | 'activity'
  | 'help'
  | 'recommendation'
  | 'alert'
  | 'business'
  | 'event'
  | 'buySell'
  | 'society';

export type FeedVisibility = '1km' | '3km' | '5km' | 'society' | 'publicArea';

export type FeedPost = {
  id: string;
  category: FeedCategory;
  title?: string;
  description: string;
  area: string;
  createdAt: Date;
  visibility: FeedVisibility;
  user: {
    name: string;
    verified: boolean;
    avatarText: string;
  };
  imageDataUrl?: string | null;
  priority?: 'low' | 'medium' | 'high';
  stats: {
    likes: number;
    comments: number;
  };
  viewerState: {
    liked: boolean;
    saved: boolean;
  };
};

export type CategoryOption = {
  key: FeedCategory | 'all';
  label: string;
  icon: string;
};

