import React from 'react';
import { MoreHorizontal, Search, Filter, Download, Plus } from 'lucide-react';
import { MOCK_CLIENTS } from '../constants';

const ClientsPage: React.FC = () => {
  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
           <h1 className="text-2xl font-bold text-slate-800">Clientes</h1>
           <p className="text-slate-500 text-sm mt-1">Gerencie seus contatos e empresas</p>
        </div>
        <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm">
          <Plus size={18} className="mr-2" />
          Novo Cliente
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar cliente, empresa ou email..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex gap-2">
            <button className="flex items-center px-3 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50">
              <Filter size={18} className="mr-2" />
              Filtros
            </button>
            <button className="flex items-center px-3 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50">
              <Download size={18} className="mr-2" />
              Exportar
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                <th className="px-6 py-4 font-semibold">Cliente / Empresa</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Budget Mensal</th>
                <th className="px-6 py-4 font-semibold">Última Interação</th>
                <th className="px-6 py-4 font-semibold">NPS</th>
                <th className="px-6 py-4 font-semibold text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_CLIENTS.map((client) => (
                <tr key={client.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <img src={client.avatarUrl} alt="" className="w-10 h-10 rounded-full" />
                      <div className="ml-3">
                        <p className="font-medium text-slate-900">{client.name}</p>
                        <p className="text-sm text-slate-500">{client.company}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      client.status === 'ACTIVE' ? 'bg-green-100 text-green-700' : 
                      client.status === 'RISK' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {client.status === 'ACTIVE' ? 'Ativo' : client.status === 'RISK' ? 'Em Risco' : client.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    R$ {client.monthlyBudget.toLocaleString('pt-BR')}
                  </td>
                  <td className="px-6 py-4 text-slate-600 text-sm">
                    {new Date(client.lastInteraction).toLocaleDateString('pt-BR')}
                  </td>
                  <td className="px-6 py-4">
                     <div className={`font-bold ${client.nps >= 9 ? 'text-green-600' : client.nps >= 7 ? 'text-yellow-600' : 'text-red-600'}`}>
                         {client.nps}
                     </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 hover:bg-slate-200 rounded-full text-slate-400 hover:text-slate-600">
                      <MoreHorizontal size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="px-6 py-4 border-t border-slate-200 flex items-center justify-between">
           <span className="text-sm text-slate-500">Mostrando 2 de 2 clientes</span>
           <div className="flex space-x-2">
              <button className="px-3 py-1 border border-slate-300 rounded text-slate-600 disabled:opacity-50 text-sm" disabled>Anterior</button>
              <button className="px-3 py-1 border border-slate-300 rounded text-slate-600 disabled:opacity-50 text-sm" disabled>Próximo</button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ClientsPage;
