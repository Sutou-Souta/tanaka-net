import { User, PointHistory, CheckIn, Post } from './types';

const KEYS = {
  users: 'tanaka_users',
  currentUser: 'tanaka_current_user',
  pointHistory: 'tanaka_point_history',
  checkins: 'tanaka_checkins',
  posts: 'tanaka_posts',
  seeded: 'tanaka_seeded',
};

function get<T>(key: string): T[] {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(localStorage.getItem(key) || '[]');
  } catch {
    return [];
  }
}

function set<T>(key: string, data: T[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(data));
}

// Users
export function getUsers(): User[] { return get<User>(KEYS.users); }
export function saveUsers(users: User[]) { set(KEYS.users, users); }

export function getUserByEmail(email: string): User | undefined {
  return getUsers().find(u => u.email === email);
}

export function saveUser(user: User) {
  const users = getUsers();
  const idx = users.findIndex(u => u.id === user.id);
  if (idx >= 0) users[idx] = user;
  else users.push(user);
  saveUsers(users);
}

export function updateUserPoints(userId: string, delta: number) {
  const users = getUsers();
  const user = users.find(u => u.id === userId);
  if (user) {
    user.points += delta;
    saveUsers(users);
  }
}

// Current user session
export function getCurrentUser(): User | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(KEYS.currentUser);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

export function setCurrentUser(user: User | null) {
  if (typeof window === 'undefined') return;
  if (user) localStorage.setItem(KEYS.currentUser, JSON.stringify(user));
  else localStorage.removeItem(KEYS.currentUser);
}

export function refreshCurrentUser(): User | null {
  const cur = getCurrentUser();
  if (!cur) return null;
  const fresh = getUsers().find(u => u.id === cur.id) || null;
  if (fresh) setCurrentUser(fresh);
  return fresh;
}

// Point history
export function getPointHistory(): PointHistory[] { return get<PointHistory>(KEYS.pointHistory); }
export function addPointHistory(entry: PointHistory) {
  const history = getPointHistory();
  history.unshift(entry);
  set(KEYS.pointHistory, history);
}

export function getUserPointHistory(userId: string): PointHistory[] {
  return getPointHistory().filter(h => h.userId === userId);
}

// Checkins
export function getCheckins(): CheckIn[] { return get<CheckIn>(KEYS.checkins); }
export function addCheckin(checkin: CheckIn) {
  const checkins = getCheckins();
  checkins.push(checkin);
  set(KEYS.checkins, checkins);
}

export function getUserCheckins(userId: string): CheckIn[] {
  return getCheckins().filter(c => c.userId === userId);
}

export function hasCheckedInOnDate(userId: string, date: string): boolean {
  return getCheckins().some(c => c.userId === userId && c.date === date);
}

// Posts
export function getPosts(): Post[] { return get<Post>(KEYS.posts); }
export function savePosts(posts: Post[]) { set(KEYS.posts, posts); }

export function addPost(post: Post) {
  const posts = getPosts();
  posts.unshift(post);
  savePosts(posts);
}

export function getUserPosts(userId: string): Post[] {
  return getPosts().filter(p => p.userId === userId);
}

export function toggleLike(postId: string, userId: string): Post | null {
  const posts = getPosts();
  const post = posts.find(p => p.id === postId);
  if (!post) return null;
  if (post.likes.includes(userId)) {
    post.likes = post.likes.filter(id => id !== userId);
  } else {
    post.likes.push(userId);
  }
  savePosts(posts);
  return post;
}

// Points per day cap for blog-type posts
export function getBlogPointsEarnedToday(userId: string, date: string): number {
  return getPointHistory()
    .filter(h => h.userId === userId && h.date === date && (h.action.includes('ブログ') || h.action.includes('つぶやき')))
    .reduce((sum, h) => sum + h.points, 0);
}

// Seed check
export function isSeeded(): boolean {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem(KEYS.seeded) === '1';
}
export function markSeeded() {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEYS.seeded, '1');
}
