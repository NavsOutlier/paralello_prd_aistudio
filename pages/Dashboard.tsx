import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line 
} from 'recharts';
import { CheckSquare, Users, DollarSign, Activity as ActivityIcon, ArrowUpRight, ArrowDownRight, Clock } from 'lucide-react';
import { RECENT_ACTIVITIES, MOCK_TASKS, MOCK_CLIENTS } from '../constants';

const data = [
  { name: 'Seg', tarefas: 12 },
  { name: 'Ter', tarefas: 19 },
  { name: 'Qua', tarefas: 15 },
  { name: 'Qui', tarefas: 22 },
  { name: 'Sex', tarefas: 28 },
  { name: 'Sab', tarefas: 10 },
  { name: 'Dom', tarefas: 5 },
];

const satisfactionData = [
  { name: 'Sem 1', nps: 40 },
  { name: 'Sem 2', nps: 55 },
  { name: 'Sem 3', nps: 50 },
  { name: 'Sem 4', nps: 65 },
];

const StatCard = ({ title, value, trend, icon: Icon, color, trendUp }: any) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
    <div className="flex items-center justify-between mb-4">
      <div className={`p-3 rounded-lg ${color} bg-opacity-10`}>
        <Icon className={color.replace('bg-', 'text-')} size={24} />
      </div>
      <div className={`flex items-center text-sm font-medium ${trendUp ? 'text-green-600' : 'text-red-600'}`}>
        {trendUp ? <ArrowUpRight size={16} className="mr-1" /> : <ArrowDownRight size={16} className="mr-1" />}
        {trend}
      </div>
    </div>
    <h3 className="text-slate-500 text-sm font-medium">{title}</h3>
    <p className="text-2xl font-bold text-slate-800 mt-1">{value}</p>
  </div>
);

const DashboardPage: React.FC = () => {
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Tarefas Pendentes" 
          value={MOCK_TASKS.filter(t => t.status !== 'DONE').length} 
          trend="+12%" 
          icon={CheckSquare} 
          color="bg-blue-600" 
          trendUp={false} // More pending tasks is usually bad? Or good for business? Let's say bad for efficiency
        />
        <StatCard 
          title="Clientes Ativos" 
          value={MOCK_CLIENTS.length} 
          trend="+4%" 
          icon={Users} 
          color="bg-purple-600" 
          trendUp={true}
        />
        <StatCard 
          title="Faturamento Mensal" 
          value="R$ 45.2k" 
          trend="+8.2%" 
          icon={DollarSign} 
          color="bg-green-600" 
          trendUp={true}
        />
        <StatCard 
          title="NPS Médio" 
          value="72" 
          trend="+2.1" 
          icon={ActivityIcon} 
          color="bg-orange-500" 
          trendUp={true}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Produtividade da Equipe (Tarefas)</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    cursor={{fill: '#f1f5f9'}}
                />
                <Bar dataKey="tarefas" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
           <div className="flex items-center justify-between mb-6">
             <h3 className="text-lg font-bold text-slate-800">Evolução do NPS</h3>
             <select className="bg-slate-50 border-none text-sm rounded-lg p-2 focus:ring-0">
               <option>Últimos 30 dias</option>
             </select>
           </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={satisfactionData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} domain={[0, 100]} />
                <Tooltip />
                <Line type="monotone" dataKey="nps" stroke="#f97316" strokeWidth={3} dot={{r: 4, fill: '#f97316'}} activeDot={{r: 6}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Activity & Upcoming Deadlines */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Atividades Recentes</h3>
          <div className="space-y-4">
            {RECENT_ACTIVITIES.map((activity) => (
              <div key={activity.id} className="flex items-start pb-4 border-b border-slate-50 last:border-0 last:pb-0">
                <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600 shrink-0">
                  {activity.user.charAt(0)}
                </div>
                <div className="ml-3">
                  <p className="text-sm text-slate-800">
                    <span className="font-semibold">{activity.user}</span> {activity.action} <span className="font-medium text-blue-600">{activity.target}</span>
                  </p>
                  <p className="text-xs text-slate-400 mt-1 flex items-center">
                    <Clock size={12} className="mr-1" />
                    {activity.timestamp}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 py-2 text-sm text-slate-500 hover:bg-slate-50 rounded-lg transition-colors">
            Ver todas as atividades
          </button>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Prazos Próximos</h3>
          <div className="space-y-3">
             {MOCK_TASKS.slice(0, 3).map(task => (
                 <div key={task.id} className="p-3 bg-slate-50 rounded-lg border-l-4 border-yellow-400">
                    <h4 className="text-sm font-semibold text-slate-800">{task.title}</h4>
                    <div className="flex justify-between items-center mt-2">
                        <span className="text-xs text-slate-500">Hoje</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                            task.priority === 'HIGH' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
                        }`}>
                            {task.priority}
                        </span>
                    </div>
                 </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
