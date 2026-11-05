import type { CaseStudy } from '@/types'

/*
 * Estudos de caso: ligue um deles a um projeto em `projects.ts` (campo `caseStudy`)
 * e ele ganha a página /projetos/<slug>. Sistemas da empresa: descreva o que foi
 * construído e as decisões, sem nomes de servidor, IPs ou dados reais.
 */

export const sgsstCaseStudy: CaseStudy = {
  slug: 'sgsst',
  summary:
    'Como unifiquei os sistemas de controle de EPI e de Análise Preliminar de Risco (APR) em uma só plataforma de Segurança do Trabalho, e o que ela passou a fazer com os módulos juntos.',
  facts: [
    { label: 'Papel', value: 'Full stack, do banco ao deploy' },
    { label: 'Status', value: 'Em produção na empresa' },
    { label: 'Quem usa', value: 'Segurança do Trabalho, PCM e almoxarifado' },
    { label: 'Ano', value: '2026' },
  ],
  problem:
    'Os sistemas de EPI e de APR já compartilhavam o banco, a tabela de usuários e o cadastro de colaboradores, mas eram dois deploys, dois logins e duas telas de administração para as mesmas pessoas. A separação custava sem proteger nada.',
  before: [
    'Dois logins para as mesmas pessoas',
    'Dois deploys, quatro portas',
    'Duas telas de administração',
    'CORS aberto para qualquer origem',
  ],
  after: [
    'Um login, com o papel de cada módulo no token',
    'Uma API, um frontend e um único docker compose',
    'Administração em um só lugar',
    'CORS restrito e variáveis de ambiente validadas ao iniciar',
  ],
  architecture: {
    layers: [
      { name: 'Frontend', detail: 'React, TypeScript, React Query, React Hook Form + Zod' },
      { name: 'API', detail: 'Node.js, Express, Prisma, JWT, Zod' },
      { name: 'Banco', detail: 'SQL Server' },
    ],
    deploy: 'Tudo sobe com Docker; em produção, o frontend compilado é servido pelo nginx.',
    modules: [
      {
        name: 'EPI',
        items: ['Catálogo, saldo e estoque mínimo', 'Entrega e devolução', 'Certificados de Aprovação (CA)', 'Ficha de EPI por funcionário'],
      },
      {
        name: 'APR',
        items: ['Vários executantes por APR', 'Assinatura individual e rastreável', 'Selo de integridade (SHA-256)', 'PDF no formato do formulário'],
      },
      {
        name: 'SST',
        items: ['Ordem de Serviço (NR-01) e treinamentos', 'Exames ocupacionais (NR-07)', 'Ocorrências, inspeções e plano de ação', 'eSocial e documentos legais'],
      },
      {
        name: 'Núcleo comum',
        items: ['Usuários e perfis', 'Colaboradores', 'Setores e funções', 'Alertas'],
      },
    ],
    highlight: {
      title: 'O cruzamento que só existe com os módulos juntos',
      text: 'Quando a Segurança do Trabalho libera uma APR, o sistema confere se cada executante tem o EPI que ela exige, somando a matriz da função com os EPIs das recomendações marcadas. Ele avisa e registra na auditoria, sem bloquear: travar a liberação pararia o serviço no campo por um cadastro incompleto.',
    },
  },
  decisions: [
    {
      title: 'Dois papéis que não se traduzem',
      description:
        'O EPI tem administrador, técnico e usuário; a APR tem PCM, SESMT e administrador. Em vez de forçar uma hierarquia única, cada módulo tem a sua: o almoxarife não abre análise de risco, e ter login não dá acesso à APR.',
    },
    {
      title: 'Documento assinado não muda',
      description:
        'Quando a APR vai para assinatura, o conteúdo é congelado em um hash SHA-256, e cada evento entra numa trilha de auditoria só de inclusão. Qualquer alteração posterior no banco aparece na tela de verificação.',
    },
    {
      title: 'Sem duplicar sob concorrência',
      description:
        'Cada APR recebe um número de controle sequencial por ano (APR-2026-0001) que não se repete com várias pessoas criando ao mesmo tempo, e as movimentações de estoque usam trava de linha na transação.',
    },
    {
      title: 'Quase-acidente fora dos indicadores',
      description:
        'Quase-acidente segue o mesmo fluxo de investigação, mas não conta nos indicadores legais. Contá-lo como acidente faria a equipe parar de registrar justamente o que previne o próximo.',
    },
    {
      title: 'Docker para desenvolvimento e produção',
      description:
        'Em desenvolvimento, o código é montado como volume com recarga automática. Em produção, uma stack separada compila tudo: a API roda o build e o frontend é servido pelo nginx, sem código-fonte na imagem.',
    },
    {
      title: 'Teste do fluxo inteiro',
      description:
        'Um script percorre o fluxo da APR contra a API rodando, com 28 verificações, inclusive os caminhos que devem falhar, como assinar antes de liberar ou editar um documento concluído.',
    },
  ],
  results: [
    'Um login, uma API e um deploy no lugar de dois sistemas separados',
    'EPI, APR e SST cruzando dados que antes viviam em telas diferentes',
    'PGR, PCMSO, LTCAT e PPP gerados em PDF a partir do que já está cadastrado',
    'Eventos do eSocial (S-2210, S-2220, S-2240…) gerados e arquivados pelo sistema',
    'Treinamentos e exames vencidos respondidos em uma tela, sem conferir certificado por certificado',
  ],
  note: 'O código é privado por ser um sistema da empresa. Posso apresentá-lo funcionando em uma conversa.',
}
