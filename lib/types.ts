export interface User {
  id: string;
  nickname: string;
  email: string;
  password: string;
  points: number;
  createdAt: string;
}

export interface PointHistory {
  id: string;
  userId: string;
  date: string;
  action: string;
  points: number;
}

export interface CheckIn {
  id: string;
  userId: string;
  date: string; // YYYY-MM-DD
  activityName: string;
}

export interface Post {
  id: string;
  userId: string;
  nickname: string;
  type: 'blog' | 'tweet';
  title?: string;
  body: string;
  activityType?: string;
  checkinDate?: string; // for blog only
  likes: string[]; // array of userIds
  createdAt: string;
}

export const ACTIVITY_TYPES = [
  '公園内菜園',
  '収穫体験',
  '種まき・苗植え',
  '草刈り・除草',
  '農業講座',
  '収穫祭',
  'その他',
];
