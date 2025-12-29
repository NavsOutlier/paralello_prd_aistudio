import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, Paperclip, Send, MoreVertical, Phone, Video, Info, CheckCircle2, 
  Circle, Clock, AlertCircle, Plus, Layout, List as ListIcon, MessageSquare,
  FileText, X, ChevronRight, User as UserIcon
} from 'lucide-react';
import { 
  MOCK_PROJECTS, MOCK_MESSAGES, MOCK_TASKS, CURRENT_USER, MOCK_CLIENTS,
} from '../constants';
import { Message, Task, TaskStatus, MessageSource } from '../types';

// --- Subcomponents for Cleanliness ---

const MessageBubble: React.FC<{ msg: Message; onConvertToTask: (msg: Message) => void }> = ({ msg, onConvertToTask }) => {
  const isTeam = msg.source === MessageSource.TEAM;
  
  return (
    <div className={`group flex mb-4 ${isTeam ? 'justify-end' : 'justify-start'}`}>
      <div className={`relative max-w-[70%] rounded-2xl px-4 py-3 shadow-sm ${
        isTeam ? 'bg-green-100 rounded-tr-none' : 'bg-white rounded-tl-none'
      }`}>
        {/* Sender Name */}
        {!isTeam && <p className="text-xs font-bold text-slate-600 mb-1">{msg.senderName}</p>}
        
        <p className="text-sm text-slate-800 leading-relaxed whitespace-pre-wrap">{msg.content}</p>
        
        <div className="flex items-center justify-end mt-1 space-x-1">
          <span className="text-[10px] text-slate-500">
            {new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
          </span>
          {isTeam && (
            <span className={msg.read ? "text-blue-500" : "text-slate-400"}>
               <CheckCircle2 size={12} />
            </span>
          )}
        </div>

        {/* Hover Action to Create Task */}
        {!isTeam && (
            <button 
                onClick={() => onConvertToTask(msg)}
                className="absolute -right-8 top-2 p-1.5 bg-slate-800 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-blue-600 shadow-lg z-10"
                title="Criar tarefa a partir desta mensagem"
            >
                <CheckSquareIcon size={14} />
            </button>
        )}
      </div>
    </div>
  );
};

const TaskCard: React.FC<{ task: Task }> = ({ task }) => {
  const priorityColor = {
    LOW: 'bg-slate-100 text-slate-600',
    MEDIUM: 'bg-blue-100 text-blue-600',
    HIGH: 'bg-orange-100 text-orange-600',
    URGENT: 'bg-red-100 text-red-600'
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 mb-3 hover:shadow-md transition-shadow cursor-pointer">
      <div className="flex justify-between items-start mb-2">
        <span className={`text-[10px] px-2 py-0.5 rounded font-semibold ${priorityColor[task.priority]}`}>
          {task.priority}
        </span>
        <button className="text-slate-400 hover:text-blue-600">
            <MoreVertical size={16} />
        </button>
      </div>
      <h4 className="text-sm font-semibold text-slate-800 mb-2">{task.title}</h4>
      <div className="flex items-center justify-between mt-3">
        <div className="flex -space-x-2">
             {task.assignees.length > 0 ? (
                 <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-[10px] text-white ring-2 ring-white">
                    AS
                 </div>
             ) : (
                 <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-[10px] text-slate-500 ring-2 ring-white">
                    ?
                 </div>
             )}
        </div>
        <div className="flex items-center text-xs text-slate-500">
           <MessageSquare size={14} className="mr-1" /> {task.commentsCount}
        </div>
      </div>
    </div>
  );
};

// --- Main Workspace Component ---

const WorkspacePage: React.FC = () => {
  const [activeProjectId, setActiveProjectId] = useState('p1');
  const [rightPanelMode, setRightPanelMode] = useState<'TASKS' | 'INFO'>('TASKS');
  const [activeTaskView, setActiveTaskView] = useState<'KANBAN' | 'LIST'>('KANBAN');
  const [newMessage, setNewMessage] = useState('');
  
  // Refs for scrolling
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Derived Data
  const activeProject = MOCK_PROJECTS.find(p => p.id === activeProjectId);
  const activeClient = MOCK_CLIENTS.find(c => c.id === activeProject?.clientId);
  const projectMessages = MOCK_MESSAGES.filter(m => m.projectId === activeProjectId);
  const projectTasks = MOCK_TASKS.filter(t => t.projectId === activeProjectId);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [projectMessages, activeProjectId]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    // In a real app, we'd add the message to state/backend here
    console.log("Sending:", newMessage);
    setNewMessage('');
  };

  const handleConvertToTask = (msg: Message) => {
      alert(`Criar tarefa baseada na mensagem: "${msg.content.substring(0, 30)}..."`);
      // Logic to open modal pre-filled
  };

  return (
    <div className="flex h-full bg-slate-100">
      
      {/* 1. Left Sidebar: Projects/Conversations List */}
      <div className="w-80 flex flex-col bg-white border-r border-slate-200 h-full shrink-0">
        <div className="p-4 border-b border-slate-100">
           <div className="relative">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
             <input 
               type="text" 
               placeholder="Buscar conversas..." 
               className="w-full pl-9 pr-4 py-2 bg-slate-100 border-none rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
             />
           </div>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          <div className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Conversas Ativas
          </div>
          {MOCK_PROJECTS.map(project => {
            const client = MOCK_CLIENTS.find(c => c.id === project.clientId);
            const isActive = project.id === activeProjectId;
            return (
              <div 
                key={project.id}
                onClick={() => setActiveProjectId(project.id)}
                className={`px-4 py-3 cursor-pointer border-l-4 transition-all hover:bg-slate-50 ${
                  isActive ? 'border-blue-600 bg-blue-50' : 'border-transparent'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center overflow-hidden">
                    <img src={client?.avatarUrl} alt="" className="w-10 h-10 rounded-full shrink-0" />
                    <div className="ml-3 overflow-hidden">
                      <h4 className={`text-sm font-semibold truncate ${isActive ? 'text-blue-900' : 'text-slate-800'}`}>
                        {client?.name}
                      </h4>
                      <p className="text-xs text-slate-500 truncate">{project.name}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end shrink-0 ml-2">
                    <span className="text-[10px] text-slate-400">14:30</span>
                    {project.unreadCount > 0 && (
                      <span className="mt-1 w-5 h-5 flex items-center justify-center bg-green-500 text-white text-[10px] font-bold rounded-full">
                        {project.unreadCount}
                      </span>
                    )}
                  </div>
                </div>
                {/* Last Message Preview */}
                <p className="mt-2 text-xs text-slate-500 line-clamp-1">
                   {project.lastMessage?.source === MessageSource.TEAM ? 'Você: ' : ''}
                   {project.lastMessage?.content}
                </p>
              </div>
            );
          })}
        </div>

        <div className="p-4 border-t border-slate-200">
            <button className="w-full flex items-center justify-center py-2 px-4 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 text-sm font-medium transition-colors">
                <Plus size={16} className="mr-2" />
                Novo Projeto
            </button>
        </div>
      </div>

      {/* 2. Middle Column: Chat Area (WhatsApp Style) */}
      <div className="flex-1 flex flex-col h-full bg-[#efeae2] relative">
         {/* Background pattern opacity would go here */}
         <div className="absolute inset-0 opacity-5 bg-[url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')] pointer-events-none"></div>

         {/* Chat Header */}
         <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 z-10 shrink-0">
            <div className="flex items-center cursor-pointer" onClick={() => setRightPanelMode('INFO')}>
                <img src={activeClient?.avatarUrl} alt="" className="w-9 h-9 rounded-full" />
                <div className="ml-3">
                    <h3 className="font-semibold text-slate-800">{activeClient?.name}</h3>
                    <p className="text-xs text-slate-500">{activeProject?.name}</p>
                </div>
            </div>
            <div className="flex items-center space-x-4 text-slate-500">
                <button title="Ligar" className="hover:bg-slate-100 p-2 rounded-full"><Phone size={20} /></button>
                <button title="Vídeo" className="hover:bg-slate-100 p-2 rounded-full"><Video size={20} /></button>
                <button title="Info" className="hover:bg-slate-100 p-2 rounded-full" onClick={() => setRightPanelMode(prev => prev === 'INFO' ? 'TASKS' : 'INFO')}><Info size={20} /></button>
            </div>
         </header>

         {/* Messages Area */}
         <div className="flex-1 overflow-y-auto p-6 z-10">
            {projectMessages.map(msg => (
                <MessageBubble key={msg.id} msg={msg} onConvertToTask={handleConvertToTask} />
            ))}
            <div ref={chatEndRef} />
         </div>

         {/* Input Area */}
         <div className="p-4 bg-white z-10">
             <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
                 <button type="button" className="text-slate-400 hover:text-slate-600 p-2">
                     <Paperclip size={20} />
                 </button>
                 <div className="flex-1 relative">
                    <input 
                        type="text" 
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Digite uma mensagem..."
                        className="w-full pl-4 pr-10 py-3 bg-slate-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    />
                 </div>
                 <button 
                    type="submit" 
                    disabled={!newMessage.trim()}
                    className={`p-3 rounded-full ${newMessage.trim() ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-slate-200 text-slate-400'}`}
                 >
                     <Send size={20} />
                 </button>
             </form>
         </div>
      </div>

      {/* 3. Right Sidebar: Tasks & Info */}
      <div className="w-96 bg-white border-l border-slate-200 flex flex-col h-full shrink-0 transition-all duration-300">
          
          {/* Toggle Tabs */}
          <div className="flex border-b border-slate-200">
              <button 
                onClick={() => setRightPanelMode('TASKS')}
                className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${
                    rightPanelMode === 'TASKS' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
              >
                  Tarefas
              </button>
              <button 
                onClick={() => setRightPanelMode('INFO')}
                className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${
                    rightPanelMode === 'INFO' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
              >
                  Cliente
              </button>
          </div>

          {rightPanelMode === 'TASKS' ? (
              <div className="flex-1 flex flex-col overflow-hidden bg-slate-50">
                  <div className="p-4 flex items-center justify-between">
                      <div className="flex space-x-1 bg-white p-1 rounded-lg border border-slate-200">
                          <button onClick={() => setActiveTaskView('KANBAN')} className={`p-1 rounded ${activeTaskView === 'KANBAN' ? 'bg-slate-100 text-blue-600' : 'text-slate-400'}`}><Layout size={16} /></button>
                          <button onClick={() => setActiveTaskView('LIST')} className={`p-1 rounded ${activeTaskView === 'LIST' ? 'bg-slate-100 text-blue-600' : 'text-slate-400'}`}><ListIcon size={16} /></button>
                      </div>
                      <button className="flex items-center px-3 py-1.5 bg-blue-600 text-white text-xs font-medium rounded hover:bg-blue-700">
                          <Plus size={14} className="mr-1" /> Nova
                      </button>
                  </div>

                  {/* Kanban-lite view for Sidebar */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-6">
                      
                      {/* TODO Column */}
                      <div>
                          <h5 className="text-xs font-bold text-slate-500 uppercase mb-3 flex items-center">
                              A Fazer 
                              <span className="ml-2 bg-slate-200 text-slate-600 px-1.5 rounded-full text-[10px]">
                                {projectTasks.filter(t => t.status === TaskStatus.TODO).length}
                              </span>
                          </h5>
                          {projectTasks.filter(t => t.status === TaskStatus.TODO).map(task => (
                              <TaskCard key={task.id} task={task} />
                          ))}
                      </div>

                      {/* IN PROGRESS Column */}
                      <div>
                          <h5 className="text-xs font-bold text-blue-500 uppercase mb-3 flex items-center">
                              Em Progresso
                              <span className="ml-2 bg-blue-100 text-blue-600 px-1.5 rounded-full text-[10px]">
                                {projectTasks.filter(t => t.status === TaskStatus.IN_PROGRESS).length}
                              </span>
                          </h5>
                          {projectTasks.filter(t => t.status === TaskStatus.IN_PROGRESS).map(task => (
                              <TaskCard key={task.id} task={task} />
                          ))}
                      </div>

                       {/* DONE Column */}
                       <div>
                          <h5 className="text-xs font-bold text-green-500 uppercase mb-3 flex items-center">
                              Concluído
                              <span className="ml-2 bg-green-100 text-green-600 px-1.5 rounded-full text-[10px]">
                                {projectTasks.filter(t => t.status === TaskStatus.DONE).length}
                              </span>
                          </h5>
                          {projectTasks.filter(t => t.status === TaskStatus.DONE).map(task => (
                              <TaskCard key={task.id} task={task} />
                          ))}
                      </div>
                  </div>
              </div>
          ) : (
              // Client Info View
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                  <div className="text-center">
                      <img src={activeClient?.avatarUrl} alt="" className="w-20 h-20 rounded-full mx-auto mb-3" />
                      <h3 className="text-lg font-bold text-slate-800">{activeClient?.name}</h3>
                      <p className="text-slate-500 text-sm">{activeClient?.company}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                      <div className="bg-green-50 p-3 rounded-lg text-center">
                          <p className="text-xs text-green-600 font-medium">Orçamento</p>
                          <p className="font-bold text-green-700">R$ {activeClient?.monthlyBudget}</p>
                      </div>
                      <div className="bg-orange-50 p-3 rounded-lg text-center">
                          <p className="text-xs text-orange-600 font-medium">NPS</p>
                          <p className="font-bold text-orange-700">{activeClient?.nps}/10</p>
                      </div>
                  </div>

                  <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Contato</h4>
                      <div className="space-y-3">
                          <div className="flex items-center text-sm text-slate-600">
                              <MessageSquare size={16} className="mr-3 text-slate-400" />
                              {activeClient?.email}
                          </div>
                          <div className="flex items-center text-sm text-slate-600">
                              <Phone size={16} className="mr-3 text-slate-400" />
                              {activeClient?.phone}
                          </div>
                      </div>
                  </div>
                  
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Notas Internas</h4>
                    <textarea 
                        className="w-full h-32 p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-sm text-slate-700 focus:outline-none resize-none"
                        placeholder="Adicione notas sobre o cliente aqui..."
                        defaultValue="Cliente prefere comunicação pela manhã. Focar em resultados de conversão."
                    ></textarea>
                  </div>

                   <button className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-lg text-sm transition-colors">
                       Ver perfil completo
                   </button>
              </div>
          )}
      </div>
    </div>
  );
};

// Helper icon
const CheckSquareIcon = ({size}: {size: number}) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 11 12 14 22 4"></polyline><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg>;

export default WorkspacePage;
