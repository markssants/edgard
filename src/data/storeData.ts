import type { ServiceItem, ProductTier, TimelineStep, DifferentialItem } from '../types';

export const STORE_INFO = {
  name: 'Edycell14',
  owner: 'Luis Edgard',
  phoneDisplay: '(98) 98483-5355',
  phoneRaw: '+5598984835355',
  whatsappBaseUrl: 'https://wa.me/5598984835355',
  instagramUrl: 'https://www.instagram.com/Edycell14',
  instagramHandle: '@Edycell14',
  location: 'Cohatrac, São Luís — Maranhão',
  city: 'São Luís — MA',
  neighborhood: 'Cohatrac',
  experienceYears: 6,
  tagline: 'Seu smartphone em boas mãos.',
  subtagline: 'Manutenção especializada e smartphones para você que busca qualidade, confiança e tecnologia.',
  defaultWhatsappMessage: 'Olá, Luis Edgard! Conheci a Edycell14 pelo site e gostaria de informações sobre manutenção ou smartphones disponíveis.'
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'troca-de-tela',
    title: 'Troca de Tela',
    category: 'hardware',
    icon: 'Smartphone',
    description: 'Substituição de displays danificados com telas de alta qualidade, garantindo cores vivas, sensibilidade touch original e taxa de atualização impecável.',
    highlights: ['Telas OLED, AMOLED e Originais', 'Preservação de funções touch', 'Calibração e vedação cuidadosa'],
    whatsappMessage: 'Olá, Luis Edgard! Gostaria de um orçamento para Troca de Tela do meu smartphone.'
  },
  {
    id: 'substituicao-de-bateria',
    title: 'Substituição de Bateria',
    category: 'hardware',
    icon: 'BatteryCharging',
    description: 'Restauração da autonomia e saúde do seu smartphone com baterias de alto padrão, ciclo zero e testes rigorosos de retenção e temperatura.',
    highlights: ['Células de alta densidade energética', 'Eliminação de desligamentos repentinos', 'Proteção térmica certificada'],
    whatsappMessage: 'Olá, Luis Edgard! Gostaria de consultar valores para Substituição de Bateria do meu smartphone.'
  },
  {
    id: 'conector-de-carga',
    title: 'Reparo de Conector de Carga',
    category: 'hardware',
    icon: 'Zap',
    description: 'Recuperação ou troca de portas USB-C e Lightning para restaurar o carregamento rápido (Fast Charge) e a conexão estável com o computador.',
    highlights: ['Restauração de carga turbo', 'Limpeza e desobstrução de pinos', 'Substituição com solda precisa'],
    whatsappMessage: 'Olá, Luis Edgard! Meu smartphone está com problema no Conector de Carga e preciso de um reparo.'
  },
  {
    id: 'diagnostico-de-defeitos',
    title: 'Diagnóstico de Defeitos',
    category: 'maintenance',
    icon: 'Activity',
    description: 'Análise minuciosa com fonte de bancada, multímetro e termografia para detectar curtos, consumos anormais de energia e problemas intermitentes.',
    highlights: ['Medição precisa de microcorrente', 'Identificação exata da falha', 'Orçamento claro e sem surpresas'],
    whatsappMessage: 'Olá, Luis Edgard! Preciso de um Diagnóstico Técnico para o meu smartphone que está apresentando defeito.'
  },
  {
    id: 'reparos-eletronicos',
    title: 'Reparos Eletrônicos',
    category: 'hardware',
    icon: 'Cpu',
    description: 'Procedimentos avançados de micro-solda em placa lógica, recuperação de trilhas rompidas, troca de CI de áudio, PMIC e módulos de radiofrequência.',
    highlights: ['Micro-soldagem em placa mãe', 'Recuperação de aparelhos sem sinal', 'Equipamentos de alta ampliação'],
    whatsappMessage: 'Olá, Luis Edgard! Gostaria de consultar sobre Reparos Eletrônicos / placa do meu smartphone.'
  },
  {
    id: 'solucoes-de-software',
    title: 'Soluções de Software',
    category: 'software',
    icon: 'Terminal',
    description: 'Atualizações de sistema operacional, correção de loop infinito (aparelho travado no logo), reinstalação limpa de firmware e recuperação de estabilidade.',
    highlights: ['Recuperação de loops e travamentos', 'Instalação de ROM original de fábrica', 'Otimização de desempenho'],
    whatsappMessage: 'Olá, Luis Edgard! Preciso de suporte para Soluções de Software no meu aparelho.'
  },
  {
    id: 'manutencao-de-smartphones',
    title: 'Manutenção de Smartphones',
    category: 'maintenance',
    icon: 'Wrench',
    description: 'Revisão preventiva completa, banho químico ultrassônico para aparelhos molhados (desoxidação), troca de carcaça, microfones e alto-falantes.',
    highlights: ['Banho químico ultrassônico', 'Limpeza interna e desoxidação', 'Restauração acústica de alto-falantes'],
    whatsappMessage: 'Olá, Luis Edgard! Gostaria de solicitar Manutenção Geral para meu smartphone.'
  },
  {
    id: 'venda-de-aparelhos',
    title: 'Venda de Aparelhos',
    category: 'vendas',
    icon: 'ShoppingBag',
    description: 'Smartphones selecionados a dedo, testados em dezenas de itens de funcionamento, com garantia de procedência, confiabilidade e suporte pós-venda.',
    highlights: ['Procedência 100% verificada', 'Aparelhos revisados e higienizados', 'Garantia Edycell14'],
    whatsappMessage: 'Olá, Luis Edgard! Gostaria de consultar os smartphones disponíveis para compra hoje.'
  }
];

export const PRODUCT_TIERS: ProductTier[] = [
  {
    id: 'apple-pro',
    brand: 'Apple',
    title: 'Linha iPhone Pro & Pro Max',
    subtitle: 'Acabamento em titânio, câmeras de cinema e potência extrema com chip Bionic.',
    storageOptions: ['128 GB', '256 GB', '512 GB', '1 TB'],
    conditions: ['Novos Lacrados', 'Seminovos Impecáveis'],
    highlights: ['Tela Super Retina XDR ProMotion 120Hz', 'Sistema de câmeras triplas profissionais', 'Saúde de bateria verificada'],
    tag: 'Mais Desejado',
    imageAlt: 'iPhone Pro Series',
    accentColor: 'from-blue-500 to-cyan-400'
  },
  {
    id: 'apple-standard',
    brand: 'Apple',
    title: 'Linha iPhone',
    subtitle: 'Equilíbrio ideal entre design elegante, fotos nítidas e bateria para o dia todo.',
    storageOptions: ['64 GB', '128 GB', '256 GB'],
    conditions: ['Novos e Seminovos'],
    highlights: ['Modo Cinema e fotos em alta definição', 'Design durável com Ceramic Shield', 'Garantia e suporte dedicado'],
    tag: 'Custo-Benefício',
    imageAlt: 'iPhone Standard Series',
    accentColor: 'from-cyan-500 to-blue-600'
  },
  {
    id: 'samsung-galaxy',
    brand: 'Samsung',
    title: 'Linha Galaxy S & Z Series',
    subtitle: 'Telas Dynamic AMOLED 2X, zoom telescópico incomparável e tecnologia de ponta.',
    storageOptions: ['128 GB', '256 GB', '512 GB'],
    conditions: ['Aparelhos Selecionados'],
    highlights: ['Gravação em até 8K e Nightography', 'Processadores de altíssimo desempenho', 'Carregamento ultra-rápido'],
    tag: 'Alta Performance',
    imageAlt: 'Samsung Galaxy Series',
    accentColor: 'from-blue-600 to-indigo-500'
  },
  {
    id: 'xiaomi-redmi',
    brand: 'Xiaomi',
    title: 'Linha Xiaomi, Redmi & Poco',
    subtitle: 'Muita memória RAM, carregamento turbo surreal e telas fluidas com excelente valor.',
    storageOptions: ['128 GB', '256 GB', '512 GB'],
    conditions: ['Versões Globais'],
    highlights: ['Carregadores turbo inclusos', 'Super telas AMOLED com altas taxas de quadros', 'Excelente autonomia de bateria'],
    tag: 'Alta Eficiência',
    imageAlt: 'Xiaomi Smartphone Series',
    accentColor: 'from-cyan-400 to-teal-500'
  }
];

export const TIMELINE_STEPS: TimelineStep[] = [
  {
    step: '01',
    title: 'Atendimento Inicial',
    description: 'O cliente entra em contato pelo WhatsApp e explica a necessidade ou sintoma do aparelho.',
    detail: 'Você conversa diretamente com Luis Edgard, tirando dúvidas sobre o sintoma do seu smartphone ou o modelo que deseja adquirir.',
    icon: 'MessageSquare'
  },
  {
    step: '02',
    title: 'Avaliação & Orçamento',
    description: 'Análise cuidadosa do aparelho com ferramentas de teste e envio de orçamento transparente.',
    detail: 'Avaliamos com honestidade técnica. Nada de diagnósticos inflados — identificamos a real causa e enviamos o orçamento antes de qualquer ação.',
    icon: 'Search'
  },
  {
    step: '03',
    title: 'Reparo Especializado',
    description: 'Execução do serviço aprovado com ferramentas de alta precisão e componentes de primeira linha.',
    detail: 'Utilizamos bancada antiestática, microscópio para micro-soldas, telas e baterias de altíssimo padrão, respeitando cada parafuso e blindagem.',
    icon: 'ShieldCheck'
  },
  {
    step: '04',
    title: 'Entrega & Garantia',
    description: 'Apresentação do serviço realizado, testes de qualidade e orientações para o cliente.',
    detail: 'Seu smartphone é entregue limpo, 100% testado (câmeras, áudio, biometria, carregamento e rede) com garantia e total segurança.',
    icon: 'CheckCircle2'
  }
];

export const DIFFERENTIALS_DATA: DifferentialItem[] = [
  {
    title: '6 Anos de Experiência',
    description: 'Mais de meia década dedicados à tecnologia móvel, aprimorando métodos de reparo e acompanhando a evolução dos smartphones.',
    badge: 'Tradição e Maestria',
    icon: 'Clock'
  },
  {
    title: 'Compromisso com a Qualidade',
    description: 'Trabalhamos exclusivamente com peças de alto padrão e componentes testados para assegurar durabilidade e fidelidade de fábrica.',
    badge: 'Sem Atalhos',
    icon: 'ShieldAlert'
  },
  {
    title: 'Atendimento com Confiança',
    description: 'Transparência em cada etapa. Você fala diretamente com quem cuida do seu aparelho, sem intermediários e com ética profissional.',
    badge: 'Relacionamento Próximo',
    icon: 'Handshake'
  },
  {
    title: 'Manutenção & Venda Integradas',
    description: 'Solução completa: se vale a pena consertar, fazemos o melhor reparo. Se preferir trocar de aparelho, temos smartphones de procedência.',
    badge: 'Solução Completa',
    icon: 'Sparkles'
  }
];
