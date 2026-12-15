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
  objetivo:
    'Estou procurando uma vaga de desenvolvedor front-end ou full stack júnior, presencial em Sorocaba e região ou remota.',
  email: 'samueldelphino12@gmail.com',
  linkedin: 'https://www.linkedin.com/in/samueldelphino/',
  github: 'https://github.com/Samuuuca',
}

export const tecnologias: { icone: IconeNome; grupo: string; descricao: string; itens: string[] }[] = [
  { icone: 'code', grupo: 'Front-end', descricao: 'Interfaces responsivas, componentes e integração com APIs.', itens: ['React', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS', 'Figma'] },
  { icone: 'db', grupo: 'Back-end e dados', descricao: 'APIs, autenticação e modelagem de banco de dados.', itens: ['API REST', 'JWT', 'Sequelize', 'Python', 'FastAPI', 'PostgreSQL', 'MySQL'] },
  { icone: 'tool', grupo: 'Ferramentas', descricao: 'Versionamento, build, deploy e monitoramento.', itens: ['Git e GitHub', 'Vite', 'Supabase', 'Sentry', 'Linux'] },
]

export const gobarber = {
  periodo: 'Freelancer, out/2025 até hoje',
  resumo:
    'Agenda online para barbearias. Cuidei da interface, da autenticação, da API, dos pagamentos e do banco de dados, e acompanho no dia a dia depois do lançamento.',
  feitos: [
    'Interface com agenda dinâmica e telas de gestão de clientes, serviços, horários e faturamento.',
    'Fluxo completo de login com JWT e sessão em cookies, consumindo a API REST do sistema.',
    'Integração com o Mercado Pago para a assinatura mensal das barbearias.',
    'Banco de dados e regras do back-end estruturados com Sequelize.',
    'Monitoramento de erros com Sentry e rotinas automáticas de lembretes e backup.',
  ],
  fluxo: [
    'O cliente escolhe barbeiro, serviço e horário',
    'A barbearia é avisada na hora',
    'O barbeiro segue a agenda do dia',
    'O faturamento aparece no painel',
    'O cliente junta pontos de fidelidade',
  ],
  // O que o produto oferece hoje, conforme o site gobarber.app.br.
  recursos: [
    { titulo: 'Equipe', texto: 'Cada barbeiro com agenda, serviços e preços próprios.' },
    { titulo: 'Página própria', texto: 'Um link para cada barbearia divulgar.' },
    { titulo: 'Assinatura', texto: 'Três planos mensais, pagos pelo Mercado Pago.' },
    { titulo: 'Sem instalar nada', texto: 'Funciona no navegador do celular e do computador.' },
  ],
  stack: ['Next.js', 'React', 'JWT', 'API REST', 'Sequelize', 'Mercado Pago', 'Sentry'],
  link: 'https://gobarber.app.br/',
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
  // Seção deste site onde dá para usar o projeto.
  usar?: string
}[] = [
  {
    nome: 'SITRAS',
    descricao: 'Plataforma de transporte de pacientes, com agendamento de consultas e controle de rotas, motoristas e jornada de trabalho.',
    stack: ['React', 'Vite', 'Supabase'],
    categoria: 'front',
    etiqueta: 'Faculdade',
    cores: ['#0a47b8', '#5aa5ff'],
  },
  {
    nome: 'Facilibras',
    descricao: 'Projeto em equipe para ensino de Libras com reconhecimento de imagem e movimento: front-end em TypeScript integrado a uma API em FastAPI.',
    stack: ['TypeScript', 'Vite', 'FastAPI', 'PostgreSQL'],
    categoria: 'front',
    etiqueta: 'TCC, em equipe',
    cores: ['#b8185a', '#ff9dc3'],
    codigo: 'https://github.com/facilibras',
  },
  {
    nome: 'Door Detect',
    descricao: 'Detecta pessoas em uma área da câmera e, se alguém fica parado ali, faz a Alexa avisar em voz alta.',
    stack: ['Python', 'YOLOv8', 'OpenCV'],
    categoria: 'python',
    etiqueta: 'Automação',
    cores: ['#2c2c31', '#8d8d98'],
    codigo: 'https://github.com/Samuuuca/door-dectector',
  },
  {
    nome: 'World Cup API',
    descricao: 'API com o histórico das Copas do Mundo, com rotas de países, partidas e visão geral.',
    stack: ['Python', 'FastAPI', 'Supabase'],
    categoria: 'back',
    etiqueta: 'API',
    cores: ['#0b6b3c', '#4cc883'],
    codigo: 'https://github.com/Samuuuca/world_cup_api',
  },
  {
    nome: 'SmartStock',
    descricao: 'Controle do estoque de alimentos de casa, com cadastro dos itens a partir do cupom fiscal da compra.',
    stack: ['Python', 'Flask', 'Firebase'],
    categoria: 'back',
    etiqueta: 'Web',
    cores: ['#a34e00', '#ffb84d'],
    codigo: 'https://github.com/Samuuuca/smartstock',
  },
  {
    nome: 'Soluções em PDF',
    descricao: 'Programas para juntar, separar e converter PDFs direto pelo menu "Enviar para" do Windows.',
    stack: ['Python'],
    categoria: 'python',
    etiqueta: 'Desktop',
    cores: ['#5527ad', '#b697ff'],
    codigo: 'https://github.com/Samuuuca/pdf_solutions',
    usar: '#pdf',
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
]

// Disciplinas em destaque da graduação, com as notas do histórico. O histórico em si tem CPF e RG: não publique.
export const disciplinas: { nome: string; nota: number }[] = [
  { nome: 'Programação orientada a objetos aplicada', nota: 10 },
  { nome: 'Gestão de projetos', nota: 10 },
  { nome: 'Estrutura de dados', nota: 9.5 },
  { nome: 'Análise de algoritmos', nota: 9.5 },
  { nome: 'Trabalho de conclusão, o Facilibras', nota: 9.5 },
  { nome: 'Programação para dispositivos móveis', nota: 9.3 },
  { nome: 'Processamento de imagem e visão computacional', nota: 9.2 },
  { nome: 'Interface humano-computador', nota: 9 },
]

export const maratona = {
  evento: 'ICPC, setembro de 2025',
  titulo: 'Menção honrosa na Maratona de Programação.',
  texto:
    'Competi em trio pela UNIP Sorocaba na primeira fase brasileira do ICPC, a competição internacional universitária de programação.',
}

// Cursos com certificado. Não publique os PDFs: eles mostram CPF.
export const cursos: { nome: string; horas: number; instituicao: string; quando: string; conteudo: string; cor: string }[] = [
  {
    nome: 'Aplicação de Banco de Dados',
    horas: 120,
    instituicao: 'Fundação FAT e Governo de SP',
    quando: 'Junho de 2026',
    conteudo: 'Modelos relacionais e não relacionais, consultas e JOINs em MySQL e SQL Server, e painéis no Power BI.',
    cor: '#0a47b8',
  },
  {
    nome: 'Tecnologia Assistiva',
    horas: 60,
    instituicao: 'Faculdade IBRA',
    quando: 'Novembro de 2025',
    conteudo: 'Capacitação em recursos de acessibilidade, um tema próximo ao do Facilibras.',
    cor: '#b8185a',
  },
  {
    nome: 'Lei Geral de Proteção de Dados',
    horas: 30,
    instituicao: 'SEST SENAT',
    quando: 'Novembro de 2025',
    conteudo: 'Bases legais, direitos do titular, incidentes de segurança e relatório de impacto.',
    cor: '#46464f',
  },
  {
    nome: 'Gestão de informações e novas tecnologias',
    horas: 30,
    instituicao: 'SEST SENAT',
    quando: 'Novembro de 2025',
    conteudo: 'Sociedade da informação, logística e uso de tecnologia em transportes.',
    cor: '#0b6b3c',
  },
  {
    nome: 'Inglês básico para atendimento, A1',
    horas: 20,
    instituicao: 'SEST SENAT',
    quando: 'Agosto de 2025',
    conteudo: 'Apresentações, orientações, perguntas frequentes e frases para conversa e networking.',
    cor: '#a34e00',
  },
  {
    nome: 'Desbravando o Excel',
    horas: 4,
    instituicao: 'SEST SENAT',
    quando: 'Novembro de 2025',
    conteudo: 'Navegação pela planilha, edição de conteúdo e formatação.',
    cor: '#5527ad',
  },
]

// Dados de exemplo para a demonstração do GoBarber. Os preços também são fictícios.
export const agendaExemplo = {
  titulo: 'Quarta, 16',
  horarios: [
    { hora: '09:00', cliente: 'Rafael', servico: 'Corte e barba', preco: 60 },
    { hora: '10:00', cliente: 'Lucas', servico: 'Corte', preco: 40 },
    { hora: '11:00', cliente: 'Você', servico: 'Corte', preco: 40, reserva: true },
    { hora: '13:30', cliente: 'Bruno', servico: 'Barba', preco: 30 },
    { hora: '15:00', cliente: 'Diego', servico: 'Corte infantil', preco: 35 },
  ] as { hora: string; cliente: string; servico: string; preco: number; reserva?: boolean }[],
}

// Tecnologias deste site, usadas na seção "Tecnologias" para mostrar onde cada uma aparece.
export const stackDestePortfolio = ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'HTML5', 'CSS3', 'Git e GitHub']
