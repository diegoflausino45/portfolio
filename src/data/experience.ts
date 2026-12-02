import type { Course, Education, Experience } from '@/types'

const MONTHS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']

/** Converte "ago/2025" em um índice de mês contínuo (ano * 12 + mês). */
export function monthIndex(value: string): number {
  const [month, year] = value.split('/')
  return Number(year) * 12 + MONTHS.indexOf(month)
}

export const experiences: Experience[] = [
  {
    role: 'Analista de TI Pleno',
    company: 'Ultra Displays',
    location: 'Cafelândia/SP',
    period: 'ago/2026 – atual',
    bullets: [
      'Desenvolvimento do SGSST, sistema de Segurança e Saúde do Trabalho que unificou o controle de EPI, a APR e os módulos de SST (React, Node.js, Prisma e SQL Server)',
      'Desenvolvimento do SBTi Manager, inventário de emissões de gases de efeito estufa no padrão GHG Protocol, com testes automatizados',
      'Implantação dos sistemas internos com Docker e nginx no servidor da empresa',
      'Administração de Windows Server, Active Directory e suporte de TI',
    ],
    skills: ['Desenvolvimento full stack', 'Modelagem de dados', 'Docker', 'Levantamento de requisitos'],
  },
  {
    role: 'Analista de TI Jr.',
    company: 'Ultra Displays',
    location: 'Cafelândia/SP',
    period: 'ago/2025 – jul/2026',
    bullets: [
      'Desenvolvimento dos primeiros sistemas internos: controle de EPI, controle de uniformes e lista de ramais',
      'Administração de ambientes Windows Server e Active Directory',
      'Gerenciamento de usuários, permissões e políticas de acesso',
      'Suporte técnico N1 e N2 (hardware, software e rede)',
      'Diagnóstico e resolução de incidentes de sistemas e conectividade',
      'Análise de logs e troubleshooting de falhas técnicas',
      'Criação de scripts e automações para otimização de processos',
      'Configuração de firewall e aplicação de regras de segurança',
    ],
    skills: [
      'Resolução de problemas',
      'Análise de sistemas',
      'Documentação técnica',
      'Automação',
    ],
  },
  {
    role: 'Analista de Suporte',
    company: 'FoxLink Telecom',
    location: 'Cafelândia/SP',
    period: 'jun/2025 – ago/2025',
    bullets: [
      'Suporte técnico a clientes (remoto e presencial)',
      'Diagnóstico e resolução de problemas de conectividade',
      'Configuração e manutenção de roteadores, switches e Mikrotik',
      'Atuação com redes FTTH (fibra óptica), OLTs e ONUs',
      'Monitoramento e garantia da estabilidade dos serviços',
    ],
    skills: ['Infraestrutura de redes', 'Atendimento ao cliente', 'Troubleshooting'],
  },
  {
    role: 'Estagiário',
    company: 'Prefeitura Municipal de Cafelândia',
    location: 'Cafelândia/SP',
    period: 'out/2022 – fev/2023',
    bullets: [
      'Manutenção e configuração de computadores',
      'Suporte a sistemas internos',
      'Organização e manutenção de redes locais',
    ],
  },
  {
    role: 'Estagiário',
    company: 'Meganet@DataBlue',
    location: 'Cafelândia/SP',
    period: 'jan/2021 – set/2021',
    bullets: [
      'Manutenção preventiva e corretiva de equipamentos',
      'Controle de estoque de TI',
      'Apoio no desenvolvimento web (HTML, CSS, Bootstrap)',
    ],
  },
]

/*
 * Formação: `details` aceita TCC, disciplinas que você usa hoje e projetos feitos no curso
 * (vira uma lista); `appliedIn` mostra "Onde usei" embaixo.
 */
export const education: Education[] = [
  {
    course: 'Análise e Desenvolvimento de Sistemas',
    institution: 'Faculdade de Tecnologia de Lins (FATEC)',
    period: '2022 – 2024',
    appliedIn: 'SGSST, SBTi Manager e HelpDesk',
  },
  {
    course: 'Técnico em Desenvolvimento de Sistemas',
    institution: 'Escola Técnica Estadual (ETEC)',
    period: '2020 – 2021',
  },
  {
    course: 'Ensino Médio',
    institution: 'Escola Técnica Estadual (ETEC)',
    period: '2019 – 2021',
  },
]

/*
 * Cursos livres e certificações. A parte só aparece na página Formação quando há pelo
 * menos um item. Exemplo:
 *   {
 *     name: 'React: do zero ao avançado',
 *     provider: 'Udemy',
 *     year: '2024',
 *     hours: 40,
 *     certificateUrl: 'https://...',
 *     appliedIn: 'Menuzeiro e Gestão Financeira',
 *   },
 */
export const courses: Course[] = []

/** "Estudando agora" na página Formação (mesmo assunto do `cat agora.txt` do terminal) */
export const studyingNow = ['Arquitetura de APIs', 'Testes automatizados', 'Deploy e infraestrutura com Docker']

/**
 * Total de meses trabalhados, somando todos os períodos de `experiences`
 * ("atual" conta até o mês corrente). Meses sobrepostos contam uma vez só.
 */
export function monthsOfExperience(): number {
  const now = new Date()
  const months = new Set<number>()

  for (const { period } of experiences) {
    const [start, end] = period.split('–').map((part) => part.trim())
    const last = end === 'atual' ? now.getFullYear() * 12 + now.getMonth() : monthIndex(end)
    for (let m = monthIndex(start); m <= last; m++) months.add(m)
  }

  return months.size
}
