// Conteúdo do portfólio. Para atualizar textos, projetos ou links, edite só este arquivo.

import type { IconeNome } from '../components/Icone'

export const perfil = {
  nome: 'Samuel Delphino',
  nomeCompleto: 'Samuel Delphino dos Santos',
  cargo: 'Desenvolvedor Front-End Júnior',
  cidade: 'Sorocaba, SP',
  chamada:
    'Crio interfaces responsivas com React, Next.js e TypeScript. Hoje mantenho no ar o GoBarber, um sistema de agendamento em produção que desenvolvi do login ao banco de dados.',
  sobre: [
    'Sou desenvolvedor front-end formado em Ciência da Computação. Meu principal trabalho é o GoBarber, uma plataforma de agendamento feita com Next.js e React, com login via JWT e consumo de API REST, que está em produção e que eu mantenho funcionando.',
    'Também conheço o back-end (Sequelize, Python com FastAPI e SQL), o que facilita conversar com a API e entender o sistema por inteiro. Antes de programar em tempo integral, passei 2 anos no suporte técnico ao usuário, onde aprendi a ouvir quem usa o sistema e resolver o problema de verdade.',
  ],
  destaques: [
    { icone: 'rocket', titulo: '1 sistema em produção', texto: 'GoBarber, com monitoramento de erros e rotinas automáticas' },
    { icone: 'user', titulo: '2 anos de suporte', texto: 'Atendimento a usuários, hardware, software e redes' },
    { icone: 'cap', titulo: 'Ciência da Computação', texto: 'Universidade Paulista, 2022 a 2025' },
  ] as { icone: IconeNome; titulo: string; texto: string }[],
  // Para mostrar o botão "Baixar currículo", coloque o PDF em public/ e escreva o caminho aqui, por exemplo '/curriculo-samuel-delphino.pdf'.
  curriculo: '',
  estatisticas: [
    { valor: '1', texto: 'sistema em produção' },
    { valor: '7', texto: 'projetos no portfólio' },
    { valor: '2 anos', texto: 'de suporte técnico' },
    { valor: '2025', texto: 'formado em Ciência da Computação' },
  ],
  palavras: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  objetivo:
    'Estou procurando uma vaga de desenvolvedor front-end ou full stack júnior, presencial em Sorocaba e região ou remota.',
  email: 'samueldelphino12@gmail.com',
  linkedin: 'https://www.linkedin.com/in/samueldelphino/',
  github: 'https://github.com/Samuuuca',
}

export const tecnologias: { icone: IconeNome; grupo: string; descricao: string; itens: string[] }[] = [
  { icone: 'code', grupo: 'Front-end', descricao: 'Interfaces responsivas, componentes e integração com APIs.', itens: ['React', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS', 'Figma'] },
  { icone: 'db', grupo: 'Back-end e dados', descricao: 'APIs, autenticação e modelagem de banco de dados.', itens: ['APIs REST', 'JWT', 'Sequelize', 'Python', 'FastAPI', 'PostgreSQL', 'MySQL'] },
  { icone: 'tool', grupo: 'Ferramentas', descricao: 'Versionamento, build, deploy e monitoramento.', itens: ['Git e GitHub', 'Vite', 'Supabase', 'Sentry', 'Linux'] },
]

export const gobarber = {
  periodo: 'Freelancer, out/2025 até hoje',
  resumo:
    'Projeto full stack em que cuidei da interface, da autenticação, da API e do banco de dados, e que acompanho no dia a dia depois do lançamento.',
  feitos: [
    'Interface com agenda dinâmica e telas de gestão de clientes, serviços, horários e faturamento.',
    'Fluxo completo de login com JWT e sessão em cookies, consumindo a API REST do sistema.',
    'Banco de dados e regras do back-end estruturados com Sequelize.',
    'Monitoramento de erros com Sentry e rotinas automáticas de lembretes e backup.',
  ],
  fluxo: [
    'O cliente escolhe serviço e horário',
    'O sistema envia o lembrete',
    'A barbearia acompanha a agenda do dia',
    'O faturamento fica registrado',
  ],
  stack: ['Next.js', 'React', 'JWT', 'API REST', 'Sequelize', 'Sentry'],
  // Coloque aqui o endereço do sistema, se puder mostrá-lo publicamente.
  link: '',
}

export type Categoria = 'front' | 'back' | 'python'

export const filtros: { chave: 'todos' | Categoria; rotulo: string }[] = [
  { chave: 'todos', rotulo: 'Todos' },
  { chave: 'front', rotulo: 'Front-end' },
  { chave: 'back', rotulo: 'Back-end' },
  { chave: 'python', rotulo: 'Python e automação' },
]

export const projetos: {
  nome: string
  descricao: string
  stack: string[]
  categoria: Categoria
  etiqueta: string
  cores: [string, string]
  codigo?: string
}[] = [
  {
    nome: 'SITRAS',
    descricao: 'Plataforma de transporte de pacientes, com agendamento de consultas e controle de rotas, motoristas e jornada de trabalho.',
    stack: ['React', 'Vite', 'Supabase'],
    categoria: 'front',
    etiqueta: 'Faculdade',
    cores: ['#0e4f4a', '#2bb3a3'],
  },
  {
    nome: 'Facilibras',
    descricao: 'Projeto em equipe para ensino de Libras com reconhecimento de imagem e movimento: front-end em TypeScript integrado a uma API em FastAPI.',
    stack: ['TypeScript', 'Vite', 'FastAPI', 'PostgreSQL'],
    categoria: 'front',
    etiqueta: 'Em equipe',
    cores: ['#c23d22', '#ff8f78'],
  },
  {
    nome: 'Door Detect',
    descricao: 'Detecta pessoas em uma área da câmera e, se alguém fica parado ali, faz a Alexa avisar em voz alta.',
    stack: ['Python', 'YOLOv8', 'OpenCV'],
    categoria: 'python',
    etiqueta: 'Automação',
    cores: ['#1d3b6b', '#4f86d9'],
    codigo: 'https://github.com/Samuuuca/door-dectector',
  },
  {
    nome: 'World Cup API',
    descricao: 'API com o histórico das Copas do Mundo, com rotas de países, partidas e visão geral.',
    stack: ['Python', 'FastAPI', 'Supabase'],
    categoria: 'back',
    etiqueta: 'API',
    cores: ['#0a5c3a', '#36b37e'],
    codigo: 'https://github.com/Samuuuca/world_cup_api',
  },
  {
    nome: 'SmartStock',
    descricao: 'Controle do estoque de alimentos de casa, com cadastro dos itens a partir do cupom fiscal da compra.',
    stack: ['Python', 'Flask', 'Firebase'],
    categoria: 'back',
    etiqueta: 'Web',
    cores: ['#7a4a00', '#e0a030'],
    codigo: 'https://github.com/Samuuuca/smartstock',
  },
  {
    nome: 'Soluções em PDF',
    descricao: 'Programas para juntar, separar e converter PDFs direto pelo menu "Enviar para" do Windows.',
    stack: ['Python'],
    categoria: 'python',
    etiqueta: 'Desktop',
    cores: ['#4a2c6b', '#a07ad9'],
    codigo: 'https://github.com/Samuuuca/pdf_solutions',
  },
]

export const experiencias: { quando: string; tipo: string; titulo: string; atual: boolean; itens: string[] }[] = [
  {
    quando: 'Out/2025 até hoje',
    tipo: 'Freelancer',
    titulo: 'Desenvolvedor Full Stack · GoBarber',
    atual: true,
    itens: ['Desenvolvimento e manutenção do sistema de agendamento em produção, da interface ao banco de dados.'],
  },
  {
    quando: 'Abr/2024 até hoje',
    tipo: 'Presencial',
    titulo: 'Recepcionista · Centro de Saúde Tapiraí',
    atual: true,
    itens: ['Atendimento presencial e telefônico a grande volume de pessoas e registro de dados em sistema interno.'],
  },
  {
    quando: 'Abr/2022 a abr/2024',
    tipo: 'Presencial',
    titulo: 'Estágio em Informática · Prefeitura de Tapiraí',
    atual: false,
    itens: [
      'Atendimento a chamados de hardware e software e orientação a usuários em ambiente Linux.',
      'Automação de tarefas administrativas do setor, reduzindo retrabalho.',
      'Suporte à rede local: endereçamento IP e configuração de roteadores e switches.',
    ],
  },
]

export const formacao: { titulo: string; detalhe: string }[] = [
  { titulo: 'Bacharelado em Ciência da Computação', detalhe: 'Universidade Paulista, 2022 a 2025' },
  { titulo: 'Técnico em Administração integrado ao Ensino Médio', detalhe: 'ETEC de Piedade, 2019 a 2021' },
  { titulo: 'Aplicação de Banco de Dados', detalhe: 'Fundação FAT, 2026' },
  { titulo: 'Inglês básico', detalhe: 'SEST SENAT, 2025' },
]

// Dados de exemplo para a ilustração da agenda no topo da página.
export const agendaExemplo = {
  dias: ['Seg 14', 'Ter 15', 'Qua 16', 'Qui 17', 'Sex 18', 'Sáb 19'],
  diaAtivo: 'Qua 16',
  horarios: [
    { hora: '09:00', cliente: 'Rafael', servico: 'Corte e barba', status: 'Confirmado' },
    { hora: '10:00', cliente: 'Lucas', servico: 'Corte', status: 'Confirmado' },
    { hora: '11:00', cliente: 'Horário livre', servico: '', status: 'Livre' },
    { hora: '13:30', cliente: 'Bruno', servico: 'Barba', status: 'Confirmado' },
    { hora: '15:00', cliente: 'Diego', servico: 'Corte infantil', status: 'Lembrete enviado' },
  ],
}
