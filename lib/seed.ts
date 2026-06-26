import { User, Post, CheckIn, PointHistory } from './types';
import { saveUsers, savePosts, addCheckin, addPointHistory, isSeeded, markSeeded } from './storage';

export function seedData() {
  if (isSeeded()) return;

  const users: User[] = [
    { id: 'seed-u1', nickname: 'たなかファーム', email: 'farm@example.com', password: 'demo123', points: 280, createdAt: '2024-04-01' },
    { id: 'seed-u2', nickname: 'みどり大好き', email: 'midori@example.com', password: 'demo123', points: 185, createdAt: '2024-04-15' },
    { id: 'seed-u3', nickname: '新米住民', email: 'shinmai@example.com', password: 'demo123', points: 90, createdAt: '2024-05-01' },
    { id: 'seed-u4', nickname: 'やさい好き', email: 'yasai@example.com', password: 'demo123', points: 145, createdAt: '2024-03-20' },
  ];
  saveUsers(users);

  const checkins: CheckIn[] = [
    { id: 'ci1', userId: 'seed-u1', date: '2024-06-01', activityName: '公園内菜園' },
    { id: 'ci2', userId: 'seed-u2', date: '2024-06-01', activityName: '収穫体験' },
    { id: 'ci3', userId: 'seed-u1', date: '2024-06-08', activityName: '草刈り・除草' },
    { id: 'ci4', userId: 'seed-u3', date: '2024-06-08', activityName: '公園内菜園' },
  ];
  checkins.forEach(c => addCheckin(c));

  const posts: Post[] = [
    {
      id: 'p1', userId: 'seed-u1', nickname: 'たなかファーム', type: 'blog',
      title: '初めての収穫！トマトが真っ赤に育ちました',
      body: '今日は柏たなか公園の菜園でトマトを収穫しました！4月に苗を植えてから約2ヶ月、毎週水やりをしてきた成果がついに実りました。真っ赤に熟したトマトを手に取った瞬間、思わず笑顔がこぼれました。子どもたちも「自分で育てた野菜だ！」と大喜び。スーパーで買うトマトとは全然違う、太陽の味がしました。来週は夏野菜の種まきイベントもあるそうなので、ぜひ参加してみたいと思います。菜園サポーターの皆さん、いつも丁寧に教えてくださりありがとうございます！',
      activityType: '収穫体験', checkinDate: '2024-06-01',
      likes: ['seed-u2', 'seed-u3', 'seed-u4'], createdAt: '2024-06-01T14:30:00',
    },
    {
      id: 'p2', userId: 'seed-u2', nickname: 'みどり大好き', type: 'blog',
      title: '草刈りボランティアに参加してみた感想',
      body: '今日は草刈りのお手伝いをしてきました。最初は「大変そう…」と思っていましたが、みんなで一緒にやると意外と楽しくて、あっという間に時間が経ちました。作業後に飲む冷たいお茶が最高においしかったです。参加者の方々と自然と話が弾み、近くに住んでいるのに知らなかったお店やイベント情報も教えてもらいました。地域のつながりってこういうところで生まれるんですね。次回も絶対参加します！',
      activityType: '草刈り・除草', checkinDate: '2024-06-01',
      likes: ['seed-u1', 'seed-u4'], createdAt: '2024-06-01T16:00:00',
    },
    {
      id: 'p3', userId: 'seed-u3', nickname: '新米住民', type: 'blog',
      title: '移住して初めて参加！緊張したけど楽しかった',
      body: '先月柏たなかに引っ越してきたばかりで、知り合いもほとんどいない状態でした。思い切って菜園活動に参加してみたら、スタッフの方がとても気さくに声をかけてくれて、すぐに溶け込むことができました。土を触るのは久しぶりで最初はぎこちなかったですが、隣の方が優しく教えてくれて安心しました。「手ぶらでOK、服装は普段着で」という案内通り、気軽に来られてよかったです。次は子どもも連れてこようと思います！',
      activityType: '公園内菜園', checkinDate: '2024-06-08',
      likes: ['seed-u1', 'seed-u2'], createdAt: '2024-06-08T11:00:00',
    },
    {
      id: 'p4', userId: 'seed-u1', nickname: 'たなかファーム', type: 'tweet',
      body: '今日の菜園、ナスとキュウリが大きくなってた〜！来週が楽しみ🌿',
      likes: ['seed-u2'], createdAt: '2024-06-10T09:00:00',
    },
    {
      id: 'p5', userId: 'seed-u4', nickname: 'やさい好き', type: 'tweet',
      body: '農業講座に初参加！土の種類によってこんなに違うんだと驚きました。勉強になる〜',
      likes: ['seed-u1', 'seed-u2', 'seed-u3'], createdAt: '2024-06-05T15:30:00',
    },
    {
      id: 'p6', userId: 'seed-u2', nickname: 'みどり大好き', type: 'tweet',
      body: 'たなかポイント100ptになった！交換できるようになるのが楽しみです✨',
      likes: ['seed-u3'], createdAt: '2024-06-07T20:00:00',
    },
  ];
  savePosts(posts);

  const history: PointHistory[] = [
    { id: 'h1', userId: 'seed-u1', date: '2024-04-01', action: '新規登録', points: 50 },
    { id: 'h2', userId: 'seed-u1', date: '2024-06-01', action: 'チェックイン（公園内菜園）', points: 30 },
    { id: 'h3', userId: 'seed-u1', date: '2024-06-01', action: 'ブログ投稿', points: 50 },
    { id: 'h4', userId: 'seed-u2', date: '2024-04-15', action: '新規登録', points: 50 },
    { id: 'h5', userId: 'seed-u2', date: '2024-06-01', action: 'チェックイン（収穫体験）', points: 30 },
    { id: 'h6', userId: 'seed-u2', date: '2024-06-01', action: 'ブログ投稿', points: 50 },
    { id: 'h7', userId: 'seed-u3', date: '2024-05-01', action: '新規登録', points: 50 },
    { id: 'h8', userId: 'seed-u3', date: '2024-06-08', action: 'チェックイン（公園内菜園）', points: 30 },
    { id: 'h9', userId: 'seed-u3', date: '2024-06-08', action: 'ブログ投稿', points: 50 },
  ];
  history.forEach(h => addPointHistory(h));

  markSeeded();
}
