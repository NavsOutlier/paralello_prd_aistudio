import React from 'react';

const SettingsPage: React.FC = () => {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Configurações</h1>
      
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="border-b border-slate-200">
          <nav className="flex px-6" aria-label="Tabs">
            <button className="py-4 px-1 border-b-2 border-blue-500 font-medium text-sm text-blue-600 mr-8">
              Geral
            </button>
            <button className="py-4 px-1 border-b-2 border-transparent font-medium text-sm text-slate-500 hover:text-slate-700 hover:border-slate-300 mr-8">
              Integrações
            </button>
            <button className="py-4 px-1 border-b-2 border-transparent font-medium text-sm text-slate-500 hover:text-slate-700 hover:border-slate-300">
              Equipe
            </button>
          </nav>
        </div>

        <div className="p-6 space-y-8">
           
           {/* Section 1 */}
           <div>
               <h3 className="text-lg font-medium text-slate-900 mb-4">Perfil da Organização</h3>
               <div className="grid grid-cols-1 gap-6">
                   <div>
                       <label className="block text-sm font-medium text-slate-700">Nome da Agência</label>
                       <input type="text" defaultValue="Agência Criativa" className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border" />
                   </div>
                   <div>
                       <label className="block text-sm font-medium text-slate-700">Email de Suporte</label>
                       <input type="email" defaultValue="contato@agenciacriativa.com.br" className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border" />
                   </div>
               </div>
           </div>

           {/* Section 2 */}
           <div className="pt-6 border-t border-slate-200">
               <h3 className="text-lg font-medium text-slate-900 mb-4">Preferências de Chat</h3>
               <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-700">Horário Comercial</p>
                            <p className="text-sm text-slate-500">Enviar resposta automática fora do horário.</p>
                        </div>
                        <button className="bg-blue-600 relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                            <span className="translate-x-5 pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out"></span>
                        </button>
                    </div>
               </div>
           </div>

           <div className="pt-6 border-t border-slate-200 flex justify-end">
               <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                   Salvar Alterações
               </button>
           </div>

        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
