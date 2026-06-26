'use client';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const ageData = [
  { age: '〜19歳', count: 8 },
  { age: '20代', count: 22 },
  { age: '30代', count: 45 },
  { age: '40代', count: 38 },
  { age: '50代', count: 30 },
  { age: '60代〜', count: 17 },
];

const historyData = [
  { name: '初参加', value: 42 },
  { name: '2〜5回', value: 35 },
  { name: '6〜12回', value: 18 },
  { name: '12回超', value: 15 },
];

const monthlyData = [
  { month: '4月', participants: 28 },
  { month: '5月', participants: 42 },
  { month: '6月', participants: 65 },
  { month: '7月', participants: 55 },
  { month: '8月', participants: 38 },
  { month: '9月', participants: 72 },
  { month: '10月', participants: 80 },
  { month: '11月', participants: 60 },
];

const COLORS = ['#4CAF50', '#81C784', '#A5D6A7', '#C8E6C9'];

export default function ParticipantCharts() {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="bg-white rounded-xl shadow p-5">
        <h3 className="font-bold text-center text-gray-700 mb-4">年齢層</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={ageData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="age" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            <Bar dataKey="count" name="参加者数" fill="#4CAF50" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="bg-white rounded-xl shadow p-5">
        <h3 className="font-bold text-center text-gray-700 mb-4">参加回数の分布</h3>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie data={historyData} cx="50%" cy="50%" outerRadius={75} dataKey="value" label={({ name }) => name}>
              {historyData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="bg-white rounded-xl shadow p-5">
        <h3 className="font-bold text-center text-gray-700 mb-4">月別参加者数（2023年）</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={monthlyData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            <Bar dataKey="participants" name="参加者数" fill="#388E3C" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
