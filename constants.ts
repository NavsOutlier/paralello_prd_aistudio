import { User, UserRole, Client, Project, Message, MessageSource, MessageType, Task, TaskStatus, TaskPriority, Activity } from './types';

export const CURRENT_USER: User = {
  id: 'u1',
  name: 'Ana Silva',
  email: 'ana@agenciacriativa.com.br',
  role: UserRole.ADMIN,
  avatarUrl: 'https://picsum.photos/id/64/100/100',
  isOnline: true
};

export const MOCK_CLIENTS: Client[] = [
  {
    id: 'c1',
    name: 'Roberto Almeida',
    company: 'TechSolutions Ltda',
    avatarUrl: 'https://picsum.photos/id/1012/100/100',
    email: 'roberto@techsolutions.com.br',
    phone: '+55 11 99999-8888',
    status: 'ACTIVE',
    nps: 9,
    monthlyBudget: 15000,
    lastInteraction: '2023-10-25T14:30:00Z'
  },
  {
    id: 'c2',
    name: 'Carla Dias',
    company: 'Varejo Express',
    avatarUrl: 'https://picsum.photos/id/1027/100/100',
    email: 'carla@varejoexpress.com.br',
    phone: '+55 21 98888-7777',
    status: 'RISK',
    nps: 6,
    monthlyBudget: 8500,
    lastInteraction: '2023-10-24T09:15:00Z'
  }
];

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'p1',
    clientId: 'c1',
    name: 'Redesign Website',
    status: 'ACTIVE',
    unreadCount: 2,
    lastMessage: {
      id: 'm10',
      projectId: 'p1',
      source: MessageSource.CLIENT,
      type: MessageType.TEXT,
      content: 'Quando podemos ver o novo layout?',
      senderName: 'Roberto Almeida',
      timestamp: '2023-10-25T14:30:00Z',
      read: false
    }
  },
  {
    id: 'p2',
    clientId: 'c2',
    name: 'Campanha Black Friday',
    status: 'ACTIVE',
    unreadCount: 0,
    lastMessage: {
      id: 'm20',
      projectId: 'p2',
      source: MessageSource.TEAM,
      type: MessageType.TEXT,
      content: 'Os banners foram aprovados.',
      senderName: 'Ana Silva',
      timestamp: '2023-10-24T16:00:00Z',
      read: true
    }
  }
];

export const MOCK_MESSAGES: Message[] = [
  {
    id: 'm1',
    projectId: 'p1',
    source: MessageSource.CLIENT,
    type: MessageType.TEXT,
    content: 'Olá pessoal, tudo bem? Precisamos ajustar o cronograma.',
    senderName: 'Roberto Almeida',
    timestamp: '2023-10-25T10:00:00Z',
    read: true
  },
  {
    id: 'm2',
    projectId: 'p1',
    source: MessageSource.TEAM,
    type: MessageType.TEXT,
    content: 'Oi Roberto! Claro, o que você tem em mente?',
    senderName: 'Ana Silva',
    timestamp: '2023-10-25T10:05:00Z',
    read: true
  },
  {
    id: 'm3',
    projectId: 'p1',
    source: MessageSource.CLIENT,
    type: MessageType.TEXT,
    content: 'Precisamos antecipar a entrega da home para sexta agora.',
    senderName: 'Roberto Almeida',
    timestamp: '2023-10-25T10:08:00Z',
    read: true
  },
  {
    id: 'm4',
    projectId: 'p1',
    source: MessageSource.TEAM,
    type: MessageType.TEXT,
    content: 'Vou verificar com a equipe de dev e te retorno em 15min.',
    senderName: 'Ana Silva',
    timestamp: '2023-10-25T10:10:00Z',
    read: true
  },
  {
    id: 'm5',
    projectId: 'p1',
    source: MessageSource.CLIENT,
    type: MessageType.TEXT,
    content: 'Quando podemos ver o novo layout?',
    senderName: 'Roberto Almeida',
    timestamp: '2023-10-25T14:30:00Z',
    read: false
  }
];

export const MOCK_TASKS: Task[] = [
  {
    id: 't1',
    projectId: 'p1',
    title: 'Ajustar Hero Section',
    description: 'Cliente pediu para alterar a imagem principal.',
    status: TaskStatus.TODO,
    priority: TaskPriority.HIGH,
    assignees: ['u1'],
    dueDate: '2023-10-27',
    tags: ['Design', 'Urgente'],
    commentsCount: 2
  },
  {
    id: 't2',
    projectId: 'p1',
    title: 'Configurar Analytics',
    description: 'Instalar GTM e GA4.',
    status: TaskStatus.IN_PROGRESS,
    priority: TaskPriority.MEDIUM,
    assignees: [],
    dueDate: '2023-10-30',
    tags: ['Dev', 'Analytics'],
    commentsCount: 0
  },
  {
    id: 't3',
    projectId: 'p1',
    title: 'Aprovação de Textos',
    description: 'Revisar copy da página "Sobre".',
    status: TaskStatus.REVIEW,
    priority: TaskPriority.LOW,
    assignees: ['u1'],
    dueDate: '2023-10-28',
    tags: ['Copy'],
    commentsCount: 5
  },
  {
    id: 't4',
    projectId: 'p1',
    title: 'Wireframes Mobile',
    description: 'Concluir versão mobile.',
    status: TaskStatus.DONE,
    priority: TaskPriority.HIGH,
    assignees: ['u1'],
    dueDate: '2023-10-20',
    tags: ['UX', 'Mobile'],
    commentsCount: 1
  }
];

export const RECENT_ACTIVITIES: Activity[] = [
  { id: 'a1', user: 'Ana Silva', action: 'concluiu a tarefa', target: 'Wireframes Mobile', timestamp: '2h atrás' },
  { id: 'a2', user: 'Roberto Almeida', action: 'enviou uma mensagem em', target: 'Redesign Website', timestamp: '3h atrás' },
  { id: 'a3', user: 'Sistema', action: 'notificou atraso em', target: 'Aprovação de Textos', timestamp: '5h atrás' },
  { id: 'a4', user: 'Pedro Santos', action: 'iniciou a tarefa', target: 'Configurar Analytics', timestamp: '1d atrás' },
];
