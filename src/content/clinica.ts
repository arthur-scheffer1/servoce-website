/**
 * ============================================================
 *  SER VOCÊ — CONTEÚDO DO SITE
 * ============================================================
 *  Todos os textos e dados da clínica ficam aqui.
 *
 *  ⚠️ Tudo que estiver entre [colchetes] é PLACEHOLDER:
 *  aparece destacado em amarelo no site até ser trocado.
 *  Basta substituir o texto (sem os colchetes) e salvar.
 * ============================================================
 */

import type { StaticImageData } from "next/image";
import { fotosEquipe } from "./fotos";

export type EspecialidadeId = "tcc" | "adolescentes" | "criancas" | "neuro" | "psicopedagogia" | "sistemica";
export type PerfilId = "mim" | "casal" | "filho";

export const clinica = {
  nome: "Ser Você",
  nomeCompleto: "Ser Você – Clínica de Psicologia Integrada",
  selo: "Clínica de Psicologia Integrada",
  slogan: "Um espaço para ouvir, acolher e florescer.",

  /** Número no formato internacional, só dígitos: 55 + DDD + número */
  whatsapp: "5548992118049",
  whatsappExibicao: "(48) 99211-8049",
  mensagemPadrao: "Olá! Vim pelo site da Ser Você e gostaria de conversar sobre um atendimento.",

  instagram: "clinica_servoce",
  instagramUrl: "https://www.instagram.com/clinica_servoce/",

  cidade: "Florianópolis – SC",
  endereco: "Rua Intendente João Nunes Vieira, 718",
  enderecoComplemento: "1º andar, Sala 08 – Ingleses do Rio Vermelho",
  /** Endereço usado para o mapa e o botão "Como chegar" */
  enderecoMapa: "Rua Intendente João Nunes Vieira, 718 - Ingleses do Rio Vermelho, Florianópolis - SC",
  /** Link do Google Maps (botão "Como chegar") */
  mapaUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Rua Intendente João Nunes Vieira, 718 - Ingleses do Rio Vermelho, Florianópolis - SC"),
  horarios: [
    { dias: "Segunda a sábado", horas: "horários combinados com a profissional" },
  ],
  modalidades: "presencial e online",
  convenios:
    "Não atendemos diretamente por convênio, mas emitimos recibo para que você solicite o reembolso ao seu plano de saúde.",
  responsavelTecnico: {
    nome: "Scharlene Borges",
    crp: "CRP 12/20407",
  },

  /** Endereço do site publicado (para SEO). Trocar quando tiver domínio. */
  siteUrl: "https://servoce-website.vercel.app",
};

/* ---------------- HERO ---------------- */
/**
 * Duas opções de headline. Para trocar, mude `headlineAtiva` para "a" ou "b".
 * A: "Um espaço para ouvir, acolher e florescer." (o próprio slogan como título)
 * B: "Cuidado psicológico para toda a família, num lugar só." (escolhida)
 */
export const hero = {
  headlineAtiva: "b" as "a" | "b",
  headlines: {
    a: "Um espaço para ouvir, acolher e florescer.",
    b: "Cuidado psicológico para toda a família, num lugar só.",
  },
  subtitulo: `Psicoterapia, avaliação neuropsicológica, psicopedagogia e terapia de casal trabalhando juntas em ${clinica.cidade}. Atendimento ${clinica.modalidades}.`,
  ctaPrincipal: "Agendar uma conversa",
  ctaSecundario: "Conheça as especialidades",
  reducaoRisco: "A primeira conversa é só para entender o que você precisa, sem compromisso.",
};

/* ---------------- VOCÊ SE RECONHECE? ---------------- */
export const reconhece = {
  titulo: "Você se reconhece em alguma dessas frases?",
  intro: "Muita gente chega até nós sem saber direito o que está sentindo. Tudo bem. Comece por aqui.",
  frases: [
    { texto: "Sinto que estou sempre no limite.", especialidade: "tcc" },
    { texto: "Minha cabeça não desliga, nem na hora de dormir.", especialidade: "tcc" },
    { texto: "Nossa relação virou só discussão.", especialidade: "sistemica" },
    {
      texto: "Meu filho tem dificuldade na escola e eu não sei por quê.",
      especialidade: "psicopedagogia",
    },
    {
      texto: "Esqueço as coisas e não consigo manter a atenção.",
      especialidade: "neuro",
    },
    {
      texto: "Será que é TDAH? Será que é autismo? Queria ter clareza.",
      especialidade: "neuro",
    },
  ] as { texto: string; especialidade: EspecialidadeId }[],
  ajuda: "Você não precisa saber qual especialidade escolher — a gente te ajuda.",
};

export const seletor = {
  titulo: "Para quem é o atendimento?",
  opcoes: [
    {
      id: "mim",
      rotulo: "Para mim",
      indicacao: ["tcc", "sistemica", "neuro"],
      texto:
        "Para adultos, a porta de entrada costuma ser a psicoterapia. Se surgirem dúvidas sobre atenção ou memória, a avaliação neuropsicológica entra junto.",
      mensagem: "Olá! Estou buscando atendimento para mim e gostaria de entender qual especialidade faz mais sentido.",
    },
    {
      id: "casal",
      rotulo: "Para o casal",
      indicacao: ["sistemica"],
      texto:
        "A terapia de casal olha para a relação como um todo: a comunicação, os acordos e o que cada um traz da própria história.",
      mensagem: "Olá! Gostaríamos de saber mais sobre a terapia de casal na Ser Você.",
    },
    {
      id: "filho",
      rotulo: "Para meu filho",
      indicacao: ["psicopedagogia", "neuro"],
      texto:
        "Para crianças e adolescentes, olhamos para a aprendizagem e o desenvolvimento juntos: psicopedagogia e, quando indicado, avaliação neuropsicológica.",
      mensagem: "Olá! Estou buscando atendimento para meu filho/minha filha e gostaria de orientação.",
    },
  ] as {
    id: PerfilId;
    rotulo: string;
    indicacao: EspecialidadeId[];
    texto: string;
    mensagem: string;
  }[],
};

/* ---------------- SOBRE ---------------- */
export const sobre = {
  titulo: "Psicologia integrada: diferentes olhares cuidando de você",
  paragrafos: [
    "Na Ser Você, profissionais de diferentes especialidades trabalham lado a lado. Quando alguém chega, a equipe conversa entre si para pensar no cuidado como um todo, e não em partes soltas.",
    "Assim, um adulto em terapia, uma criança em avaliação e um casal em acompanhamento podem encontrar, no mesmo lugar, profissionais que se conhecem e trocam entre si — sempre com sigilo e com o seu consentimento.",
  ],
  fraseManuscrita: "Aqui você pode ser você.",
  /** Confirmar com a clínica: anos de experiência e número de salas */
  numeros: [
    { valor: 18, sufixo: "+", rotulo: "anos de experiência em psicologia na equipe" },
    { valor: 6, sufixo: "", rotulo: "especialidades que conversam entre si" },
    { valor: 3, sufixo: "", rotulo: "salas, incluindo uma só para crianças" },
  ],
  valores: [
    {
      icone: "sigilo",
      titulo: "Sigilo",
      texto: "O que é dito aqui fica aqui. O sigilo é um dever ético de toda a equipe.",
    },
    {
      icone: "escuta",
      titulo: "Escuta sem julgamento",
      texto: "Você pode chegar do jeito que está. Ninguém aqui vai te julgar.",
    },
    {
      icone: "integrado",
      titulo: "Cuidado integrado",
      texto: "Especialidades que conversam entre si para olhar você por inteiro.",
    },
  ],
};

/* ---------------- O ESPAÇO ---------------- */
export const espaco = {
  titulo: "Um lugar feito para você se sentir à vontade",
  intro:
    "Salas silenciosas e reservadas para adultos e casais, e uma sala pensada para as crianças brincarem enquanto são cuidadas.",
};

/* ---------------- ESPECIALIDADES ---------------- */
export const especialidades: {
  id: EspecialidadeId;
  nome: string;
  resumo: string;
  paraQuem: string;
  quandoProcurar: string[];
}[] = [
  {
    id: "tcc",
    nome: "Psicoterapia para adultos",
    resumo:
      "Um trabalho colaborativo para entender pensamentos, emoções e comportamentos, com diferentes abordagens: TCC, Gestalt e sistêmica.",
    paraQuem: "Adultos",
    quandoProcurar: [
      "Ansiedade, preocupação constante ou sensação de estar no limite",
      "Tristeza persistente ou desânimo",
      "Momentos de mudança, luto ou decisões difíceis",
    ],
  },
  {
    id: "adolescentes",
    nome: "Psicoterapia para adolescentes",
    resumo:
      "Um espaço seguro para o adolescente falar do que sente, com escuta sem julgamento e acordos claros com a família.",
    paraQuem: "Adolescentes",
    quandoProcurar: [
      "Ansiedade, irritação ou isolamento",
      "Dificuldades na escola ou com os amigos",
      "Conflitos em casa e as mudanças dessa fase",
    ],
  },
  {
    id: "criancas",
    nome: "Psicoterapia para crianças",
    resumo:
      "Pelo brincar, a criança mostra o que ainda não consegue dizer em palavras. A família participa do processo.",
    paraQuem: "Crianças",
    quandoProcurar: [
      "Mudanças de comportamento, birras ou medos",
      "Dificuldade de lidar com as emoções",
      "Separação, luto ou mudanças na família",
    ],
  },
  {
    id: "neuro",
    nome: "Avaliação neuropsicológica",
    resumo:
      "Uma investigação cuidadosa de funções como atenção, memória e aprendizagem, que ajuda a entender o que está acontecendo.",
    paraQuem: "Crianças, adolescentes e adultos",
    quandoProcurar: [
      "Suspeita de TDAH ou TEA (autismo)",
      "Esquecimentos e dificuldade de concentração",
      "Dificuldades de aprendizagem que precisam de investigação",
    ],
  },
  {
    id: "psicopedagogia",
    nome: "Psicopedagogia",
    resumo:
      "Acompanhamento dos processos de aprendizagem, com estratégias pensadas para o jeito de cada criança aprender.",
    paraQuem: "Crianças e adolescentes",
    quandoProcurar: [
      "Dificuldade na leitura, escrita ou matemática",
      "Queda no rendimento ou desmotivação com a escola",
      "Orientação para a família e para a escola",
    ],
  },
  {
    id: "sistemica",
    nome: "Terapia de casal",
    resumo:
      "Um olhar para as relações: como a pessoa ou o casal se comunica, se organiza e lida com o que vem da própria história.",
    paraQuem: "Casais e adultos",
    quandoProcurar: [
      "Conflitos frequentes ou distanciamento no casal",
      "Dificuldade de comunicação e de fazer acordos",
      "Questões familiares que pesam no dia a dia",
    ],
  },
];

/* ---------------- PARA QUEM É ---------------- */
export const perfis = {
  titulo: "Por onde começar",
  intro: "Escolha o caminho que mais parece com o seu momento.",
  itens: [
    {
      id: "mim",
      titulo: "Para você",
      texto: "Ansiedade, cansaço emocional, decisões difíceis ou vontade de se conhecer melhor.",
      especialidades: ["tcc", "neuro", "sistemica"],
    },
    {
      id: "casal",
      titulo: "Para o casal",
      texto: "Quando as conversas viram discussão, ou quando vocês querem fortalecer o que já existe.",
      especialidades: ["sistemica"],
    },
    {
      id: "filho",
      titulo: "Para seu filho",
      texto: "Dificuldades na escola, dúvidas sobre o desenvolvimento ou suspeita de TDAH e TEA.",
      especialidades: ["psicopedagogia", "neuro"],
    },
  ] as { id: PerfilId; titulo: string; texto: string; especialidades: EspecialidadeId[] }[],
};

/* ---------------- EQUIPE ---------------- */
export const equipe = {
  titulo: "Quem vai cuidar de você",
  pessoas: [
    {
      nome: "Scharlene Borges",
      crp: "CRP 12/20407",
      funcao: "Psicóloga · Responsável técnica",
      abordagem: "Gestalt-terapia e Neuropsicologia · Crianças, adolescentes e adultos",
      formacao:
        "Graduada em Psicologia pela Universidade do Vale do Itajaí (2006). Especialista em Gestalt-terapia e Neuropsicologia.",
      frase:
        "Psicologia é acolher sem julgar, cuidar com sensibilidade e olhar para cada pessoa com respeito e empatia.",
      foto: fotosEquipe.psicologaClinica,
      fotoPosicao: "50% 15%",
    },
    {
      nome: "Talitha Brener",
      crp: "CRP 12/25267",
      funcao: "Psicóloga · Neuropsicologia",
      abordagem: "TDAH, avaliação neuropsicológica e psicoterapia · Crianças e adolescentes",
      formacao:
        "Especialista em TDAH, com formação em Neuropsicologia. Intervenções baseadas na TCC, na Análise do Comportamento Aplicada (ABA) e no Modelo Denver de Intervenção Precoce.",
      frase:
        "Um atendimento individualizado, humanizado e baseado em evidências científicas, em parceria com as famílias.",
      foto: fotosEquipe.neuropsicologa,
      fotoPosicao: "50% 40%",
    },
    {
      nome: "Francieli Zorzi",
      crp: "CRP 12/26401",
      funcao: "Psicóloga",
      abordagem: "Terapia Cognitivo-Comportamental (TCC) · Adolescentes e adultos",
      formacao:
        "Formada em Psicologia em 2019, no Rio Grande do Sul. Na TCC, ajuda a desenvolver novos pensamentos, comportamentos e formas mais saudáveis de lidar com as emoções.",
      frase:
        "Meu trabalho é conduzido com escuta atenta, técnica e acolhimento, respeitando o tempo e a individualidade de cada paciente.",
      foto: fotosEquipe.francieliZorzi,
      fotoPosicao: "56% 20%",
    },
    {
      nome: "Graziela Moreira",
      crp: "CBO 2394-25",
      funcao: "Psicopedagoga",
      abordagem: "TEA, TDAH, dislexia, paralisia cerebral e síndrome de Down · Crianças e adolescentes",
      formacao:
        "Bacharel em Psicopedagogia Clínica pela UniCV, com capacitação em ABA e Neurociências. Pós-graduanda em Psicanálise Clínica pela Universidade Metropolitana.",
      frase: "[Uma frase pessoal sobre como ela enxerga o cuidado]",
      foto: fotosEquipe.psicopedagoga,
      fotoPosicao: "50% 18%",
    },
    {
      nome: "Luana Martins",
      crp: "CRP 12/08065",
      funcao: "Psicóloga sistêmica",
      abordagem: "Terapia Relacional Sistêmica · Adultos, idosos e casais",
      formacao:
        "Graduada em Psicologia pela Universidade do Vale do Itajaí (2008). Especialista em Terapia Relacional Sistêmica pelo Instituto Familiare, de Florianópolis (2023).",
      frase: "[Uma frase pessoal sobre como ela enxerga o cuidado]",
      foto: fotosEquipe.luanaMartins,
    },
  ] as {
    nome: string;
    crp: string;
    funcao: string;
    abordagem: string;
    formacao: string;
    frase: string;
    foto: StaticImageData | null;
    /** Enquadramento da foto no card (CSS object-position) */
    fotoPosicao?: string;
  }[],
};

/* ---------------- COMO FUNCIONA ---------------- */
export const comoFunciona = {
  titulo: "Como funciona o primeiro passo",
  intro: "Sem formulários longos. Você manda uma mensagem e a gente conduz o resto com calma.",
  passos: [
    {
      titulo: "Você manda uma mensagem",
      texto: "Pelo WhatsApp, do seu jeito. Pode ser só um “oi, queria entender como funciona”.",
    },
    {
      titulo: "Uma conversa inicial",
      texto: "Entendemos o que você está buscando e indicamos a profissional e a especialidade mais adequadas.",
    },
    {
      titulo: "Começa o acompanhamento",
      texto: "Vocês combinam dias e horários, presencial ou online, e o cuidado começa no seu ritmo.",
    },
  ],
};

/* ---------------- INSTAGRAM (reciprocidade) ---------------- */
export const instagramPosts = {
  titulo: "Conteúdos para o seu dia a dia",
  intro: `No Instagram @${clinica.instagram} compartilhamos reflexões e orientações gratuitas.`,
  /** Exemplos de temas — trocar pelos posts reais do perfil */
  posts: [
    { tema: "Ansiedade", titulo: "[Post] O que é ansiedade esperada e quando pedir ajuda" },
    { tema: "Família", titulo: "[Post] Como conversar com seu filho sobre a escola" },
    { tema: "Relacionamentos", titulo: "[Post] Pequenos acordos que fazem diferença no casal" },
  ],
};

/* ---------------- DÚVIDAS ---------------- */
export const faq = {
  titulo: "Dúvidas frequentes",
  itens: [
    {
      pergunta: "O que eu falar fica em sigilo?",
      resposta:
        "Sim. O sigilo é um dever previsto no Código de Ética Profissional do Psicólogo. O que você compartilha fica entre você e a profissional. Quando há troca entre especialidades da equipe, ela acontece apenas com o seu consentimento e com o que for necessário para o seu cuidado.",
    },
    {
      pergunta: "Quanto tempo dura cada sessão?",
      resposta:
        "Cada sessão dura de 50 minutos a 1 hora. Em geral os encontros são semanais, mas a frequência pode ser maior, conforme a necessidade de cada pessoa.",
    },
    {
      pergunta: "O atendimento é presencial ou online?",
      resposta:
        "Os dois: atendemos presencialmente em nosso espaço e também online, por videochamada. O cuidado e o sigilo são os mesmos nas duas modalidades. Na conversa inicial vocês escolhem o que funciona melhor para você.",
    },
    {
      pergunta: "Vocês atendem convênio? Dá para pedir reembolso?",
      resposta: `${clinica.convenios} Pergunte pelo WhatsApp que explicamos como funciona no seu caso.`,
    },
    {
      pergunta: "Como funciona a avaliação neuropsicológica?",
      resposta:
        "Ela começa com uma entrevista inicial, segue com algumas sessões de testes e atividades e termina com uma devolutiva, em que os resultados são explicados com calma e entregues em um laudo. O número de sessões varia conforme a idade e a demanda de cada pessoa.",
    },
    {
      pergunta: "A partir de que idade vocês atendem?",
      resposta:
        "Atendemos crianças, adolescentes, adultos e idosos. Na psicopedagogia e na avaliação neuropsicológica, o atendimento é a partir de 1 ano de idade.",
    },
  ],
};

/* ---------------- CONTATO ---------------- */
export const contato = {
  titulo: "Vamos conversar?",
};

/* ---------------- WHATSAPP FLUTUANTE ---------------- */
export const whatsFlutuante = {
  balao: "Posso te ajudar a escolher o atendimento?",
};

/**
 * `principal: true` aparece no menu do topo (computador).
 * O menu do celular e o rodapé mostram todos os itens.
 */
export const menu = [
  { href: "#sobre", rotulo: "Sobre", principal: true },
  { href: "#espaco", rotulo: "O espaço", principal: true },
  { href: "#especialidades", rotulo: "Especialidades", principal: true },
  { href: "#equipe", rotulo: "Equipe", principal: true },
  { href: "#como-funciona", rotulo: "Como funciona", principal: false },
  { href: "#duvidas", rotulo: "Dúvidas", principal: false },
  { href: "#contato", rotulo: "Contato", principal: true },
];

export function nomeEspecialidade(id: EspecialidadeId) {
  return especialidades.find((e) => e.id === id)?.nome ?? "";
}
