// Conteúdo pedagógico do PRESENCE (pt-BR).
// Dados puros + pequenos helpers. Sem React, sem imports.

export type PillarSlug =
  | "identity"
  | "body-language"
  | "communication"
  | "public-speaking"
  | "personal-image"
  | "professional-presence";

export type Lesson = {
  slug: string;
  title: string;
  minutes: number;
  body: string;
};

export type Exercise = {
  slug: string;
  pillar: PillarSlug;
  title: string;
  scenario: string;
  tips: string[];
  placeholder: string;
  timeHint: string;
  mode: "fala" | "reflexao";
  criteria: string[];
};

export type Pillar = {
  slug: PillarSlug;
  number: number;
  title: string;
  subtitle: string;
  tag: string;
  description: string;
  lessons: Lesson[];
  exercises: Exercise[];
};

export type JourneyStep = {
  day: number;
  exercise: string;
  lesson?: string;
  theme: string;
};

// ---------------------------------------------------------------------------
// 1. Identidade
// ---------------------------------------------------------------------------

const identity: Pillar = {
  slug: "identity",
  number: 1,
  title: "Identidade",
  subtitle: "Saiba quem você é profissionalmente",
  tag: "Autoconhecimento",
  description:
    "Presença começa por saber o que você valoriza, no que é bom e como quer contribuir. Aqui você organiza essas respostas em palavras simples, para usá-las com naturalidade em reuniões, entrevistas e conversas.",
  lessons: [
    {
      slug: "presenca-autentica",
      title: "Presença autêntica: o que é e o que não é",
      minutes: 4,
      body: `Presença profissional não é ter uma personalidade específica. Não é ser extrovertido, falar alto ou parecer sempre seguro. É a soma de três coisas que você pode desenvolver: clareza sobre o que você pensa, coerência entre o que diz e o que faz, e a capacidade de comunicar isso de forma que os outros entendam.

Pessoas mais reservadas costumam ter muita presença. Elas falam menos, mas quando falam, as pessoas prestam atenção, porque a fala é clara e tem propósito.

## O que a presença não exige

- Copiar o estilo de alguém que você admira.
- Fingir certezas que você não tem.
- Mudar quem você é para caber em um molde.

## O que a presença exige

- Saber o que você quer dizer antes de falar.
- Conhecer seus valores e seus pontos fortes, com exemplos concretos.
- Praticar, receber retorno e ajustar.

Pense na presença como uma habilidade, não como um traço fixo. Assim como ninguém nasce sabendo escrever um bom relatório, ninguém nasce sabendo se posicionar em uma reunião. A diferença entre quem faz isso bem e quem ainda não faz quase sempre é prática deliberada.

## Autenticidade com intenção

Ser autêntico não significa dizer tudo o que vem à cabeça. Significa escolher, com intenção, como expressar o que você realmente pensa. Você pode ser direto e gentil ao mesmo tempo. Pode ser calmo e firme. Pode admitir que não sabe algo e, ainda assim, transmitir confiança ao mostrar como vai descobrir.

Um bom teste: depois de uma conversa importante, pergunte a si mesmo "eu disse o que queria dizer, do jeito que eu diria?". Se a resposta for sim, você agiu com presença, mesmo que tenha sentido nervosismo.

## O ponto de partida

Nesta jornada, você não vai trabalhar para virar outra pessoa. Vai trabalhar para que as pessoas vejam com mais clareza quem você já é e o valor que você já entrega. Isso começa por colocar em palavras seus valores e suas forças.

## Para praticar

Faça o exercício de valores profissionais e escreva, com suas palavras, o que é inegociável para você no trabalho.`,
    },
    {
      slug: "valores-e-forcas",
      title: "Valores e forças com evidências",
      minutes: 5,
      body: `Quando alguém pergunta "quais são seus pontos fortes?", a maioria das pessoas responde com adjetivos: "sou proativo", "sou comunicativo", "sou organizado". O problema é que todo mundo diz isso, e adjetivos sozinhos não convencem ninguém.

O que diferencia uma resposta forte é a **evidência**: um fato concreto que mostra a força em ação.

## De adjetivo a evidência

Compare estas duas frases:

- "Sou organizado."
- "Quando assumi o controle de estoque, criei uma planilha de reposição que reduziu pela metade os pedidos de emergência."

A segunda não precisa nem usar a palavra "organizado". O ouvinte chega sozinho a essa conclusão, e isso é muito mais convincente.

## Um roteiro simples

Para cada força que você quer comunicar, responda a três perguntas:

- Qual é a força, em poucas palavras?
- Em que situação real ela apareceu?
- Qual foi o resultado ou a diferença que ela fez?

Se você não encontra uma situação real, talvez aquilo seja uma aspiração, não uma força atual. Tudo bem. Aspirações também são importantes, mas comunique-as como objetivos de desenvolvimento.

## Valores: o que guia suas escolhas

Valores são diferentes de forças. Forças dizem no que você é bom; valores dizem o que é importante para você. Exemplos: honestidade, autonomia, aprendizado, cuidado com pessoas, qualidade, estabilidade.

Uma forma prática de descobrir seus valores é olhar para momentos em que você se sentiu muito satisfeito ou muito incomodado no trabalho. O incômodo costuma revelar um valor que foi desrespeitado. Se você ficou irritado quando alguém escondeu um erro do cliente, provavelmente transparência é um valor seu.

## Por que isso importa para a presença

Quando você conhece seus valores e forças, fica mais fácil se posicionar. Você sabe por que concorda ou discorda de algo, sabe o que oferecer em um projeto e sabe o que pedir em uma negociação. Isso transmite segurança sem precisar de frases de efeito.

Escolha no máximo três forças e três valores. Uma lista longa dilui a mensagem. Poucas ideias, bem explicadas, ficam na memória de quem ouve.

## Para praticar

Faça o exercício de forças com evidências: escolha duas forças e descreva uma situação real para cada uma.`,
    },
  ],
  exercises: [
    {
      slug: "valores-profissionais",
      pillar: "identity",
      title: "Defina seus valores profissionais",
      scenario:
        "Escreva de 3 a 5 valores que guiam suas decisões no trabalho. Para cada um, explique em uma ou duas frases o que ele significa na prática e dê um exemplo de situação em que ele influenciou uma escolha sua.",
      tips: [
        "Pense em momentos de grande satisfação ou de incômodo no trabalho.",
        "Prefira palavras suas a termos genéricos de manual.",
        "Um exemplo real vale mais que uma definição bonita.",
      ],
      placeholder: "Ex.: Transparência — prefiro avisar um atraso cedo a esconder o problema. Uma vez...",
      timeHint: "5 minutos",
      mode: "reflexao",
      criteria: [
        "Lista entre 3 e 5 valores, sem repetições disfarçadas",
        "Explica o que cada valor significa na prática, não só o nome",
        "Traz pelo menos um exemplo concreto de situação real",
      ],
    },
    {
      slug: "forcas-com-evidencias",
      pillar: "identity",
      title: "Mostre suas forças com evidências",
      scenario:
        "Escolha duas forças profissionais suas. Para cada uma, descreva uma situação real em que ela apareceu, o que você fez e qual foi o resultado.",
      tips: [
        "Descreva o que você fez, não só o adjetivo.",
        "Inclua um resultado: tempo, qualidade, satisfação de alguém, um problema evitado.",
        "Se possível, use números ou fatos verificáveis.",
      ],
      placeholder: "Força 1: ... Situação: ... O que fiz: ... Resultado: ...",
      timeHint: "5 minutos",
      mode: "reflexao",
      criteria: [
        "Cada força vem acompanhada de uma situação concreta",
        "Deixa claro qual foi a ação da própria pessoa",
        "Menciona um resultado ou impacto observável",
      ],
    },
    {
      slug: "quem-sou-eu-profissionalmente",
      pillar: "identity",
      title: "Quem sou eu profissionalmente",
      scenario:
        "Você acabou de conhecer alguém em um evento da sua área e a pessoa pergunta o que você faz. Escreva o que você responderia em até 30 segundos: quem você é, o que faz e que tipo de valor gera.",
      tips: [
        "Comece pelo que você resolve, não só pelo cargo.",
        "Use uma frase concreta sobre um resultado ou um tipo de problema.",
        "Termine abrindo espaço para a conversa continuar.",
      ],
      placeholder: "Comece assim: Eu ajudo...",
      timeHint: "30 segundos",
      mode: "fala",
      criteria: [
        "Diz com clareza o que a pessoa faz e para quem",
        "Mostra o valor ou resultado gerado, não apenas o cargo",
        "Cabe em 30 segundos falados (cerca de 70 a 90 palavras)",
        "Soa natural e conversacional, sem jargão excessivo",
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// 2. Linguagem corporal
// ---------------------------------------------------------------------------

const bodyLanguage: Pillar = {
  slug: "body-language",
  number: 2,
  title: "Linguagem corporal",
  subtitle: "Postura, gestos e calma com intenção",
  tag: "Comunicação não verbal",
  description:
    "Seu corpo acompanha sua mensagem. Aqui você planeja postura, gestos e formas de lidar com o nervosismo antes de momentos importantes, sem fórmulas mágicas e respeitando o seu jeito.",
  lessons: [
    {
      slug: "postura-e-gestos-com-intencao",
      title: "Postura e gestos com intenção",
      minutes: 4,
      body: `Você já deve ter ouvido que a maior parte da comunicação é não verbal, com porcentagens precisas. Esse número é uma interpretação equivocada de um estudo bem específico e não se aplica a conversas de trabalho. O conteúdo do que você diz importa muito. O corpo não substitui a mensagem; ele **acompanha** a mensagem e pode ajudar ou atrapalhar a atenção de quem ouve.

Por isso, a meta não é decorar poses. É evitar que o corpo distraia e deixar que ele reforce o que você está dizendo.

## Três ajustes simples

- **Base estável.** Sentado, apoie os dois pés no chão e as costas no encosto. Em pé, distribua o peso nas duas pernas. Isso reduz balanços e movimentos repetitivos.
- **Mãos visíveis e livres.** Deixe as mãos sobre a mesa ou à frente do corpo. Gestos naturais ajudam a marcar ideias, como contar itens nos dedos ou indicar "antes e depois".
- **Olhar distribuído.** Em reuniões, olhe para diferentes pessoas ao longo da fala, não só para quem tem o cargo mais alto. Em vídeo, olhe para a câmera nos momentos-chave.

## Gestos que acompanham a fala

Um gesto funciona quando tem relação com o conteúdo. Se você diz "são três pontos", mostrar três dedos ajuda. Se diz "isso cresceu", um movimento para cima reforça. Gestos aleatórios e repetidos, como mexer na caneta, tendem a puxar a atenção para longe da mensagem.

Você não precisa gesticular muito. Pessoas mais contidas podem ter ótima presença com poucos gestos, desde que a postura seja estável e a fala, clara.

## Respeite seu estilo

Não existe uma linguagem corporal "certa" para todo mundo. Cultura, ambiente e personalidade influenciam. O objetivo é ter consciência do que você faz e escolher o que ajuda. Um bom caminho é gravar um ensaio de um minuto e observar só uma coisa por vez: primeiro a base, depois as mãos, depois o olhar.

## Planeje antes do momento importante

Antes de uma reunião relevante, pense em onde vai sentar, como vai apoiar o material, o que fará com as mãos e para quem vai olhar ao abrir sua fala. Esses detalhes, decididos antes, liberam sua cabeça para o conteúdo.

## Para praticar

Faça o exercício de preparar postura e gestos para uma reunião real que você terá em breve.`,
    },
    {
      slug: "nervosismo-preparacao-e-respiracao",
      title: "Nervosismo: preparação e respiração",
      minutes: 5,
      body: `Sentir nervosismo antes de falar é comum, inclusive entre pessoas que se apresentam com frequência. O objetivo não é eliminar o nervosismo, e sim fazer com que ele não tome conta da sua fala. Duas ferramentas ajudam muito: preparação e respiração.

Esta lição traz práticas de comunicação, não orientação de saúde. Se a ansiedade estiver atrapalhando muito sua rotina, vale conversar com um profissional de saúde.

## Preparação reduz a incerteza

Boa parte do nervosismo vem da incerteza: "e se eu esquecer?", "e se perguntarem algo que não sei?". Você reduz essa incerteza assim:

- **Saiba a primeira e a última frase de cor.** O começo é quando o nervosismo costuma ser maior, e o fim é o que as pessoas mais lembram.
- **Tenha uma estrutura curta.** Três tópicos que você consiga listar de memória são mais seguros que um texto decorado palavra por palavra.
- **Ensaie em voz alta.** Pensar a fala é diferente de dizê-la. Ensaiar duas ou três vezes em voz alta revela onde você tropeça.
- **Antecipe perguntas.** Liste as três perguntas mais prováveis e prepare uma resposta curta para cada.

## Respiração para desacelerar

Quando estamos nervosos, tendemos a falar mais rápido e respirar curto. Uma prática simples antes de entrar na sala ou abrir a câmera: inspire pelo nariz contando até quatro, solte o ar devagar pela boca contando até seis. Repita algumas vezes. Expirar mais devagar do que inspira costuma ajudar a desacelerar o ritmo.

Durante a fala, use as pausas a seu favor. Ao terminar uma ideia, pare, respire e só então siga. Para quem ouve, a pausa parece segurança, não hesitação.

## Reinterprete os sinais

Coração acelerado e mãos frias também aparecem quando estamos animados. Algumas pessoas acham útil dizer para si mesmas "estou pronto e isso importa para mim" em vez de "estou nervoso". Não é mágica, mas muda o foco para o propósito da fala.

## Se algo der errado

Se você perder o fio, faça uma pausa, olhe suas anotações e diga "deixa eu retomar o ponto principal". Quase ninguém percebe tanto quanto você imagina. Ter essa frase pronta já reduz o medo de travar.

## Para praticar

Faça o exercício de plano contra o nervosismo para uma apresentação ou conversa que está chegando.`,
    },
  ],
  exercises: [
    {
      slug: "preparar-postura-reuniao",
      pillar: "body-language",
      title: "Prepare postura e gestos para uma reunião",
      scenario:
        "Pense em uma reunião importante que você terá nos próximos dias. Escreva um plano de como vai preparar sua postura, seus gestos e seu olhar: onde vai se posicionar, o que fará com as mãos e como vai abrir sua fala.",
      tips: [
        "Seja específico sobre a reunião: quem estará lá e qual é o seu momento de falar.",
        "Escolha no máximo três ajustes para não sobrecarregar.",
        "Inclua o que fará se perceber que está inquieto.",
      ],
      placeholder: "Reunião: ... Vou me sentar... Minhas mãos... Ao começar a falar, vou...",
      timeHint: "5 minutos",
      mode: "reflexao",
      criteria: [
        "Descreve uma situação concreta, com contexto e momento de fala",
        "Define ações específicas e realizáveis (não apenas 'ficar confiante')",
        "Limita-se a poucos ajustes prioritários",
        "Inclui um plano para quando algo sair do previsto",
      ],
    },
    {
      slug: "plano-nervosismo",
      pillar: "body-language",
      title: "Monte seu plano contra o nervosismo",
      scenario:
        "Escolha uma apresentação ou conversa difícil que está por vir. Escreva um plano de preparação: como vai ensaiar, qual será sua primeira frase, que perguntas espera e o que fará nos minutos antes de começar.",
      tips: [
        "Escreva literalmente a primeira frase que vai dizer.",
        "Defina quando e quantas vezes vai ensaiar em voz alta.",
        "Tenha uma frase pronta para retomar se perder o fio.",
      ],
      placeholder: "Situação: ... Minha primeira frase será: ... Vou ensaiar...",
      timeHint: "5 minutos",
      mode: "reflexao",
      criteria: [
        "Inclui ações de preparação com quando e como serão feitas",
        "Traz a primeira frase escrita por extenso",
        "Antecipa pelo menos uma pergunta ou imprevisto provável",
        "Prevê uma estratégia simples para os minutos antes de começar",
      ],
    },
    {
      slug: "presenca-em-video-chamada",
      pillar: "body-language",
      title: "Planeje sua presença em chamadas de vídeo",
      scenario:
        "Planeje como você vai se preparar para sua próxima chamada de vídeo importante. Escreva o que vai ajustar em câmera, enquadramento, luz e som, e como vai manter a atenção e o olhar durante sua fala.",
      tips: [
        "Pense no que a outra pessoa vê e ouve na tela.",
        "Decida quando vai olhar para a câmera em vez da tela.",
        "Inclua um teste rápido antes de entrar.",
      ],
      placeholder: "Antes da chamada vou... Durante minha fala vou...",
      timeHint: "5 minutos",
      mode: "reflexao",
      criteria: [
        "Lista ajustes concretos de ambiente (câmera, luz, som ou fundo)",
        "Define comportamentos específicos para o momento de falar",
        "Inclui uma verificação prévia realista",
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// 3. Comunicação eficaz
// ---------------------------------------------------------------------------

const communication: Pillar = {
  slug: "communication",
  number: 3,
  title: "Comunicação eficaz",
  subtitle: "Ideias claras, conversas mais produtivas",
  tag: "Comunicação",
  description:
    "Aprenda a estruturar o que você diz para que as pessoas entendam rápido e ajam. Você vai praticar propostas, atualizações, feedbacks e conversas em que precisa dizer não.",
  lessons: [
    {
      slug: "problema-proposta-beneficio",
      title: "Problema, proposta, benefício",
      minutes: 4,
      body: `Quando você tem uma ideia, é natural começar pela solução: "acho que a gente devia mudar o processo de aprovação". Mas quem ouve ainda não sabe por que isso importa. Sem o contexto, a ideia parece um capricho, e a resposta costuma ser "agora não".

Uma estrutura simples resolve isso: **problema → proposta → benefício**.

## 1. Problema

Comece pelo que está acontecendo hoje e por que isso incomoda. Seja concreto. Em vez de "o processo é lento", diga "cada pedido de compra leva em média oito dias para ser aprovado, e já perdemos dois descontos de fornecedor por isso".

Um problema bem descrito faz o ouvinte querer uma solução antes mesmo de você apresentá-la.

## 2. Proposta

Agora diga o que você sugere, em uma ou duas frases. Evite detalhar tudo de uma vez. Por exemplo: "proponho que pedidos abaixo de um certo valor sejam aprovados direto pelo coordenador da área".

Se for algo novo, considere propor um teste pequeno: "podemos testar por um mês com uma equipe". Testes reduzem o risco percebido e facilitam o sim.

## 3. Benefício

Feche com o que melhora para a pessoa, para a equipe ou para o cliente. Conecte com o que o ouvinte valoriza: tempo, custo, qualidade, satisfação do cliente, menos retrabalho. "Com isso, estimamos reduzir o prazo para dois dias e voltar a aproveitar os descontos."

## Um exemplo completo em 60 segundos

"Hoje cada pedido de compra leva cerca de oito dias para ser aprovado, e neste trimestre perdemos dois descontos por causa disso. Proponho que pedidos abaixo de um valor definido sejam aprovados direto pelo coordenador. Podemos testar por um mês na minha equipe. A expectativa é cair para dois dias e recuperar esses descontos. Posso preparar a proposta detalhada até sexta?"

Repare no final: um **próximo passo** claro. Isso transforma uma ideia em uma decisão.

## Cuidados

- Não exagere o problema. Credibilidade vale mais que dramaticidade.
- Se você não tem números, use fatos observáveis: "três clientes reclamaram disso no último mês".
- Respeite o tempo. Se cabe em 60 segundos, não use três minutos.

## Para praticar

Faça o exercício "Apresente uma ideia ao seu gestor" usando essa estrutura e um próximo passo no final.`,
    },
    {
      slug: "feedback-com-sbi",
      title: "Feedback com o modelo SBI",
      minutes: 5,
      body: `Dar feedback é uma das conversas que mais geram desconforto no trabalho. Muita gente evita, e quando finalmente fala, fala de forma vaga ("você precisa ser mais proativo") ou carregada de julgamento ("você é desorganizado"). Nos dois casos, a pessoa não sabe exatamente o que mudar.

O modelo **SBI** ajuda a tornar o feedback específico e justo. SBI vem do inglês e significa Situação, Comportamento e Impacto.

## Situação

Diga quando e onde aconteceu. Isso ancora a conversa em um fato, não em uma impressão geral. "Na reunião de planejamento de ontem..."

## Comportamento

Descreva o que a pessoa fez ou disse, de forma observável, como se uma câmera tivesse registrado. Evite adjetivos e suposições sobre intenção. Em vez de "você foi desrespeitoso", diga "você interrompeu a Ana duas vezes enquanto ela apresentava os números".

## Impacto

Explique o efeito que isso teve: em você, na equipe, no resultado. "Com isso, ela não conseguiu terminar a análise e saímos sem decidir o orçamento."

## Depois do SBI: abra a conversa

O SBI não é um monólogo. Depois de descrever, pergunte e escute: "como você viu essa situação?". Talvez haja um contexto que você não conhecia. Em seguida, combinem um próximo passo juntos.

## Feedback positivo também

O SBI funciona muito bem para reconhecer o que deu certo. "Na apresentação para o cliente (situação), você antecipou a dúvida sobre prazo antes de ele perguntar (comportamento). Isso deixou o cliente mais seguro e ele aprovou na hora (impacto)." Elogios específicos mostram o que vale repetir.

## Receber feedback

Quando for você a receber, a mesma lógica ajuda. Agradeça, faça perguntas para entender a situação e o impacto, e evite se justificar de imediato. Você pode dizer: "obrigado por me falar. Pode me dar um exemplo de quando isso aconteceu?". Depois, diga o que vai fazer a respeito.

## Cuidados

- Fale em particular quando o feedback for de melhoria.
- Dê o feedback perto do acontecimento, não meses depois.
- Fale de um comportamento por vez.

## Para praticar

Faça o exercício de feedback com SBI pensando em uma situação real e recente.`,
    },
  ],
  exercises: [
    {
      slug: "ideia-para-gestor",
      pillar: "communication",
      title: "Apresente uma ideia ao seu gestor",
      scenario:
        "Apresente uma ideia ao seu gestor em até 60 segundos. Explique o problema, sua proposta e o benefício esperado.",
      tips: [
        "Comece pelo problema concreto, não pela solução.",
        "Descreva a proposta em uma ou duas frases.",
        "Termine com um benefício e um próximo passo claro.",
      ],
      placeholder: "Comece assim: Gostaria de propor uma melhoria...",
      timeHint: "60 segundos",
      mode: "fala",
      criteria: [
        "Explica o problema antes da solução",
        "Apresenta a proposta de forma clara e objetiva",
        "Deixa claro o benefício esperado para o gestor, equipe ou cliente",
        "Cabe em 60 segundos falados e termina com um próximo passo",
      ],
    },
    {
      slug: "atualizacao-de-status",
      pillar: "communication",
      title: "Dê uma atualização de status",
      scenario:
        "Na reunião semanal, pedem que você atualize o andamento de um projeto ou tarefa sua em até 45 segundos. Escreva o que você diria, incluindo o que avançou, o que está travado e se precisa de alguma ajuda.",
      tips: [
        "Abra com a situação geral: no prazo, com risco ou atrasado.",
        "Cite só o que o grupo precisa saber.",
        "Se precisar de algo, peça de forma direta e para alguém específico.",
      ],
      placeholder: "Comece assim: Resumindo, o projeto está...",
      timeHint: "45 segundos",
      mode: "fala",
      criteria: [
        "Abre com a conclusão (situação geral) antes dos detalhes",
        "Separa com clareza avanços, bloqueios e próximos passos",
        "Faz um pedido de ajuda específico quando há bloqueio",
        "É breve e evita detalhes irrelevantes para o grupo",
      ],
    },
    {
      slug: "dar-feedback-sbi",
      pillar: "communication",
      title: "Dê um feedback construtivo",
      scenario:
        "Um colega fez algo recentemente que prejudicou o trabalho da equipe. Escreva o que você diria a ele em uma conversa particular, usando situação, comportamento e impacto, e terminando com uma pergunta ou proposta de próximo passo.",
      tips: [
        "Descreva o comportamento como uma câmera veria, sem adjetivos.",
        "Fale do impacto concreto, não da intenção da pessoa.",
        "Termine abrindo espaço para ouvir.",
      ],
      placeholder: "Comece assim: Queria conversar sobre a reunião de ontem...",
      timeHint: "60 segundos",
      mode: "fala",
      criteria: [
        "Situa quando e onde o fato aconteceu",
        "Descreve um comportamento observável, sem rótulos ou julgamentos de caráter",
        "Explica o impacto concreto na equipe ou no resultado",
        "Abre espaço para diálogo ou propõe um próximo passo",
      ],
    },
    {
      slug: "receber-feedback",
      pillar: "communication",
      title: "Responda a um feedback crítico",
      scenario:
        "Seu gestor diz: \"Percebi que seus relatórios têm chegado com erros e isso tem gerado retrabalho\". Escreva como você responderia na hora, de forma profissional, buscando entender melhor e mostrando o que vai fazer.",
      tips: [
        "Agradeça antes de se explicar.",
        "Faça uma pergunta para entender exemplos ou expectativas.",
        "Termine com um compromisso concreto.",
      ],
      placeholder: "Comece assim: Obrigado por me falar...",
      timeHint: "45 segundos",
      mode: "fala",
      criteria: [
        "Recebe o feedback sem postura defensiva ou justificativas longas",
        "Faz pelo menos uma pergunta para entender melhor",
        "Assume um compromisso concreto de melhoria",
      ],
    },
    {
      slug: "dizer-nao-com-respeito",
      pillar: "communication",
      title: "Diga não mantendo a relação",
      scenario:
        "Uma pessoa de outra área pede que você assuma uma tarefa extra para esta semana, mas sua agenda já está no limite. Escreva o que você diria para recusar com respeito, explicando o motivo e oferecendo uma alternativa possível.",
      tips: [
        "Seja claro: um 'talvez' vago gera mais problemas que um não.",
        "Explique o motivo em uma frase, sem se desculpar demais.",
        "Ofereça uma alternativa real: outro prazo, outra pessoa, parte da tarefa.",
      ],
      placeholder: "Comece assim: Obrigado por pensar em mim para isso...",
      timeHint: "45 segundos",
      mode: "fala",
      criteria: [
        "Deixa a recusa clara, sem ambiguidade",
        "Apresenta o motivo de forma breve e honesta",
        "Oferece uma alternativa concreta",
        "Mantém tom respeitoso e cordial",
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// 4. Falar em público
// ---------------------------------------------------------------------------

const publicSpeaking: Pillar = {
  slug: "public-speaking",
  number: 4,
  title: "Falar em público",
  subtitle: "Apresente e responda com segurança",
  tag: "Oratória",
  description:
    "Da reunião com cinco pessoas ao auditório, os princípios são os mesmos: estrutura clara, abertura que prende, fechamento com pedido e preparo para perguntas. Aqui você pratica cada parte.",
  lessons: [
    {
      slug: "metodo-prep",
      title: "O método PREP para responder bem",
      minutes: 4,
      body: `Alguém pergunta sua opinião no meio da reunião e, de repente, você começa a falar sem rumo, volta ao começo, acrescenta detalhes e termina sem saber se respondeu. Isso acontece com todo mundo. Uma estrutura curta ajuda a organizar o pensamento em tempo real: o **PREP**.

PREP significa Ponto, Razão, Exemplo, Ponto.

## Ponto

Diga sua posição logo no início, em uma frase. "Acho que devemos adiar o lançamento em duas semanas."

Começar pelo ponto mostra segurança e ajuda quem ouve a entender para onde você está indo.

## Razão

Explique por quê, com o argumento principal. "Os testes com clientes ainda mostram falhas no cadastro, que é a primeira coisa que eles usam."

Escolha a razão mais forte. Três razões fracas convencem menos que uma razão sólida.

## Exemplo

Dê algo concreto que sustente a razão: um dado, um caso, uma comparação. "Na última rodada, quatro de dez participantes não conseguiram concluir o cadastro sem ajuda."

O exemplo transforma uma opinião em algo que as pessoas conseguem visualizar.

## Ponto (de novo)

Feche repetindo sua posição, de preferência com um próximo passo. "Por isso, sugiro adiar duas semanas e usar esse tempo para corrigir o cadastro."

Pode parecer repetitivo para você, mas para quem ouve a repetição confirma a mensagem.

## Quando usar

- Quando pedem sua opinião em uma reunião.
- Em entrevistas, ao responder perguntas como "por que você quer essa vaga?".
- Em mensagens escritas curtas, para ser direto.

## Ajustes práticos

Se você precisa de alguns segundos para pensar, tudo bem dizer "boa pergunta, deixa eu organizar o raciocínio". Uma pausa curta é melhor que começar sem direção.

Se você ainda não tem uma posição, o ponto pode ser honesto: "ainda não tenho uma posição fechada, mas tendo a concordar com a proposta, por este motivo...".

Pratique o PREP em situações do dia a dia, como explicar a um amigo por que recomenda um restaurante. Quanto mais você usa, mais automático fica.

## Para praticar

Faça o exercício de responder com PREP e confira se seu ponto aparece na primeira e na última frase.`,
    },
    {
      slug: "preparando-perguntas-e-respostas",
      title: "Preparando-se para perguntas",
      minutes: 5,
      body: `Para muita gente, a parte mais temida de uma apresentação não é falar, e sim responder perguntas. É o momento sem roteiro. A boa notícia é que dá para se preparar bastante para ele.

## Antecipe as perguntas

Antes de apresentar, pergunte a si mesmo: quem vai estar na sala e o que cada pessoa quer saber? Normalmente as perguntas giram em torno de poucos temas:

- Custo e recursos: "quanto isso vai custar?"
- Prazo: "quando fica pronto?"
- Risco: "e se não der certo?"
- Comparação: "por que não fazer do jeito antigo?"

Liste as cinco perguntas mais prováveis e prepare uma resposta curta para cada. Se puder, peça a um colega para fazer o papel de alguém cético.

## Uma estrutura para responder

Quando a pergunta vier, siga três passos:

- **Escute até o fim.** Não comece a responder no meio da pergunta.
- **Confirme se entendeu,** se houver dúvida: "você quer saber sobre o custo inicial ou o custo mensal?".
- **Responda começando pela conclusão** e depois dê a justificativa. Seja breve.

## Quando você não sabe

Não invente. Dizer "não sei" com um compromisso transmite mais credibilidade que uma resposta improvisada. Por exemplo: "não tenho esse número agora. Vou verificar e envio para todos até amanhã". Depois, cumpra o que prometeu.

## Perguntas difíceis ou hostis

Às vezes a pergunta vem com tom de crítica. Algumas práticas ajudam:

- Mantenha o ritmo calmo. Uma pausa antes de responder ajuda.
- Responda ao conteúdo, não ao tom.
- Reconheça o que há de legítimo: "é uma preocupação válida".
- Se a discussão for longa demais para o momento, proponha continuar depois: "vale aprofundarmos isso com calma. Posso marcar uma conversa ainda esta semana?".

## Feche bem

Depois das perguntas, retome sua mensagem principal em uma frase. Assim, a última coisa que as pessoas ouvem é a sua conclusão, e não a última dúvida respondida.

## Para praticar

Faça o exercício de responder a uma pergunta difícil, usando conclusão primeiro e um compromisso quando faltar informação.`,
    },
  ],
  exercises: [
    {
      slug: "resposta-prep",
      pillar: "public-speaking",
      title: "Responda com PREP",
      scenario:
        "Em uma reunião, alguém pergunta sua opinião: \"Você acha que deveríamos voltar a fazer reuniões presenciais toda semana?\". Escreva sua resposta usando Ponto, Razão, Exemplo e Ponto, em até 45 segundos.",
      tips: [
        "Diga sua posição já na primeira frase.",
        "Escolha a razão mais forte, não todas.",
        "Feche repetindo a posição com um próximo passo.",
      ],
      placeholder: "Comece assim: Eu acredito que...",
      timeHint: "45 segundos",
      mode: "fala",
      criteria: [
        "Apresenta a posição na primeira frase",
        "Sustenta com uma razão clara e um exemplo concreto",
        "Retoma a posição no fechamento",
        "Mantém-se objetivo, sem rodeios",
      ],
    },
    {
      slug: "abertura-de-apresentacao",
      pillar: "public-speaking",
      title: "Abra uma apresentação com impacto",
      scenario:
        "Você vai apresentar os resultados do seu trimestre (ou de um projeto) para a liderança. Escreva os primeiros 30 segundos da sua fala: como vai prender a atenção e dizer o que as pessoas vão levar da apresentação.",
      tips: [
        "Evite começar com 'bom, então, é...' ou desculpas.",
        "Use um fato, uma pergunta ou um resultado marcante.",
        "Diga logo qual é a mensagem principal ou o que vai pedir.",
      ],
      placeholder: "Comece assim: Neste trimestre, ...",
      timeHint: "30 segundos",
      mode: "fala",
      criteria: [
        "Começa com um gancho concreto (fato, pergunta ou resultado)",
        "Antecipa a mensagem principal ou o objetivo da apresentação",
        "Evita aberturas genéricas, desculpas ou rodeios",
      ],
    },
    {
      slug: "pitch-de-projeto",
      pillar: "public-speaking",
      title: "Faça o pitch de um projeto",
      scenario:
        "Você tem 90 segundos para convencer um grupo de decisores a apoiar um projeto ou iniciativa que você acredita (real ou imaginado). Escreva o pitch: o problema, a solução, por que agora e o que você precisa deles.",
      tips: [
        "Mostre por que o problema importa para quem está ouvindo.",
        "Inclua um dado ou exemplo que torne o problema real.",
        "Termine com um pedido específico.",
      ],
      placeholder: "Comece assim: Todo mês, nossa equipe...",
      timeHint: "90 segundos",
      mode: "fala",
      criteria: [
        "Apresenta um problema relevante para o público",
        "Explica a solução de forma simples",
        "Traz evidência ou exemplo que dá credibilidade",
        "Termina com um pedido claro aos decisores",
      ],
    },
    {
      slug: "pergunta-dificil",
      pillar: "public-speaking",
      title: "Responda a uma pergunta difícil",
      scenario:
        "Ao fim da sua apresentação, alguém pergunta em tom crítico: \"Isso já foi tentado antes e não funcionou. Por que agora seria diferente?\". Escreva sua resposta em até 45 segundos.",
      tips: [
        "Reconheça o que há de legítimo na pergunta.",
        "Responda com a conclusão primeiro.",
        "Se faltar informação, assuma um compromisso.",
      ],
      placeholder: "Comece assim: É uma preocupação válida...",
      timeHint: "45 segundos",
      mode: "fala",
      criteria: [
        "Reconhece a preocupação sem ficar na defensiva",
        "Responde ao conteúdo com um argumento ou diferença concreta",
        "Mantém tom calmo e respeitoso",
        "É breve e não foge da pergunta",
      ],
    },
    {
      slug: "encerramento-com-chamada",
      pillar: "public-speaking",
      title: "Feche com um pedido claro",
      scenario:
        "Você está terminando uma apresentação de proposta. Escreva os últimos 30 segundos: retome a mensagem principal e faça um pedido claro sobre o que você precisa que as pessoas decidam ou façam.",
      tips: [
        "Resuma a mensagem principal em uma frase.",
        "Peça algo específico: uma aprovação, um prazo, um responsável.",
        "Evite terminar com 'é isso' ou 'acho que era isso'.",
      ],
      placeholder: "Comece assim: Para resumir...",
      timeHint: "30 segundos",
      mode: "fala",
      criteria: [
        "Retoma a mensagem principal de forma sintética",
        "Faz um pedido específico (o quê, quem, quando)",
        "Termina com firmeza, sem frases de encerramento vagas",
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// 5. Imagem pessoal
// ---------------------------------------------------------------------------

const personalImage: Pillar = {
  slug: "personal-image",
  number: 5,
  title: "Imagem pessoal",
  subtitle: "Coerência entre quem você é e mostra",
  tag: "Imagem profissional",
  description:
    "Imagem profissional não é seguir uma regra de aparência, e sim ser coerente com o contexto e com o que você quer transmitir. Aqui você planeja sua apresentação presencial e digital com intenção.",
  lessons: [
    {
      slug: "imagem-como-coerencia",
      title: "Imagem como coerência, não como regra",
      minutes: 4,
      body: `Quando se fala em imagem profissional, muita gente pensa em listas rígidas: que roupa usar, que cor evitar. Essas regras variam muito entre áreas, empresas e culturas, e raramente servem para todo mundo. Uma forma mais útil de pensar é: **sua imagem é coerente com o contexto e com o que você quer transmitir?**

## Três perguntas de coerência

- **Contexto:** qual é o ambiente? Uma reunião com cliente, um dia normal de escritório, um evento da área, uma chamada de vídeo. O que é esperado ali?
- **Mensagem:** o que você quer que as pessoas percebam? Cuidado, organização, proximidade, autoridade técnica?
- **Conforto:** você se sente você mesmo? Uma imagem que incomoda tira sua atenção da conversa.

Quando as três respostas se alinham, a imagem deixa de ser preocupação e vira apoio.

## Imagem é mais que aparência

A forma como as pessoas percebem você também vem de comportamentos repetidos:

- Chegar no horário ou avisar quando vai atrasar.
- Responder mensagens com clareza.
- Entregar o que combinou.
- Preparar o material antes da reunião.

Esses sinais constroem confiança ao longo do tempo, e pesam bastante na percepção de profissionalismo.

## Primeiras impressões

Primeiras impressões existem, mas não são definitivas. Elas se formam rápido e depois são confirmadas ou corrigidas pelo que você faz. Por isso, vale preparar os primeiros minutos de um encontro importante: como vai se apresentar, o que vai perguntar, que material levar. Isso reduz o improviso e permite que você esteja presente na conversa.

## Cuidado com comparações

Não existe uma imagem ideal a ser copiada. Profissionais com estilos muito diferentes são respeitados na mesma área. O objetivo não é parecer outra pessoa, e sim garantir que nada na sua apresentação contradiga a mensagem que você quer passar.

## Um exercício de observação

Pense em alguém da sua área que você considera muito profissional. Liste o que faz você pensar isso. Provavelmente a maior parte da lista será sobre comportamento: clareza, pontualidade, preparo, respeito. Isso mostra onde está a maior parte da sua margem de escolha.

## Para praticar

Faça o exercício de imagem coerente com seu objetivo e descreva como quer ser percebido em um contexto específico.`,
    },
    {
      slug: "presenca-digital-profissional",
      title: "Sua presença digital profissional",
      minutes: 4,
      body: `Antes de uma entrevista, reunião com cliente ou parceria, é comum que as pessoas pesquisem seu nome. Seu perfil profissional online, sua foto e a forma como você escreve mensagens já fazem parte da sua presença. A boa notícia: é uma parte que você pode revisar com calma.

## O título: o que você faz e para quem

O título do seu perfil é a primeira linha que as pessoas leem. Em vez de só o cargo, considere incluir o que você resolve. Compare:

- "Analista Financeira"
- "Analista Financeira | Ajudo pequenas empresas a organizar fluxo de caixa e reduzir custos"

O segundo dá contexto e ajuda a pessoa certa a se reconhecer.

## O resumo: curto, concreto e verdadeiro

Um bom resumo profissional responde a três perguntas em poucas linhas:

- O que você faz hoje?
- Em que você é bom, com algum exemplo ou resultado?
- O que você busca ou que tipo de conversa está aberto a ter?

Evite listas de adjetivos e frases genéricas como "apaixonado por desafios". Prefira fatos: "nos últimos dois anos, coordenei a implantação de um novo sistema de atendimento em três unidades".

## Coerência entre canais

A pessoa que aparece no seu perfil deve ser reconhecível na reunião. Se o seu perfil promete uma especialidade, esteja pronto para falar sobre ela com exemplos. Coerência gera confiança; exagero gera desconfiança.

## Mensagens também são presença

E-mails e mensagens de trabalho são, muitas vezes, a maior parte da sua comunicação. Algumas práticas:

- Coloque o pedido ou a conclusão logo no início.
- Use assunto ou primeira linha que explique o tema.
- Revise antes de enviar, principalmente nomes e números.

## Privacidade

Você decide o que compartilhar. Presença digital não exige expor vida pessoal nem publicar todos os dias. Um perfil atualizado, claro e honesto já cumpre a maior parte do papel.

## Para praticar

Faça o exercício de revisar seu resumo profissional online, escrevendo um título e um resumo curto.`,
    },
  ],
  exercises: [
    {
      slug: "imagem-coerente-com-objetivo",
      pillar: "personal-image",
      title: "Alinhe sua imagem ao seu objetivo",
      scenario:
        "Escolha um contexto profissional importante para você nos próximos meses (uma reunião com cliente, uma entrevista, uma nova função). Escreva como você quer ser percebido nesse contexto e três ações concretas de preparo, comportamento ou apresentação que reforçam essa percepção.",
      tips: [
        "Defina a percepção desejada em duas ou três palavras.",
        "Priorize comportamentos: preparo, pontualidade, clareza.",
        "Cada ação deve ser algo que você consegue fazer nesta semana.",
      ],
      placeholder: "Contexto: ... Quero ser percebido como... Ações: 1) ...",
      timeHint: "5 minutos",
      mode: "reflexao",
      criteria: [
        "Define um contexto específico e a percepção desejada",
        "Propõe ações concretas e realizáveis, não intenções vagas",
        "As ações têm relação clara com a percepção desejada",
      ],
    },
    {
      slug: "perfil-profissional-online",
      pillar: "personal-image",
      title: "Revise seu resumo profissional online",
      scenario:
        "Escreva um título (uma linha) e um resumo profissional curto (até 5 frases) para seu perfil online. Diga o que você faz, um resultado ou exemplo concreto e que tipo de oportunidade ou conversa você busca.",
      tips: [
        "No título, vá além do cargo: diga o que você resolve.",
        "Troque adjetivos por um fato ou resultado.",
        "Escreva como você falaria, não como um anúncio.",
      ],
      placeholder: "Título: ... Resumo: Hoje eu...",
      timeHint: "5 minutos",
      mode: "reflexao",
      criteria: [
        "O título comunica o que a pessoa faz e o valor que gera",
        "O resumo traz pelo menos um fato ou resultado concreto",
        "Indica com clareza o que a pessoa busca",
        "É conciso e evita clichês genéricos",
      ],
    },
    {
      slug: "primeira-impressao-evento",
      pillar: "personal-image",
      title: "Planeje sua primeira impressão em um evento",
      scenario:
        "Você vai a um evento profissional ou a uma primeira reunião com pessoas novas. Escreva um plano: o que vai preparar antes, como vai se apresentar, que perguntas vai fazer às pessoas e como vai dar continuidade depois.",
      tips: [
        "Defina um objetivo realista para o encontro.",
        "Prepare duas ou três perguntas abertas.",
        "Pense no acompanhamento: o que fará nos dias seguintes.",
      ],
      placeholder: "Evento: ... Meu objetivo é... Antes, vou...",
      timeHint: "5 minutos",
      mode: "reflexao",
      criteria: [
        "Estabelece um objetivo claro e realista para o encontro",
        "Inclui preparação concreta antes do evento",
        "Traz perguntas ou formas de iniciar conversa",
        "Prevê uma ação de acompanhamento depois",
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// 6. Presença profissional
// ---------------------------------------------------------------------------

const professionalPresence: Pillar = {
  slug: "professional-presence",
  number: 6,
  title: "Presença profissional",
  subtitle: "Influência, posicionamento e crescimento",
  tag: "Carreira",
  description:
    "Juntando tudo: como se posicionar em reuniões, negociar prazos e recursos, pedir um aumento e se apresentar em entrevistas. Você pratica as conversas que mais impactam sua carreira.",
  lessons: [
    {
      slug: "conclusao-primeiro",
      title: "Conclusão primeiro: a pirâmide",
      minutes: 4,
      body: `Muitos de nós aprendemos a contar as coisas em ordem cronológica: primeiro o contexto, depois o que aconteceu, e só no fim a conclusão. Na escola isso funciona. No trabalho, quem ouve geralmente quer saber primeiro **o que você concluiu** ou **o que você precisa**. Se a conclusão vem no fim, a pessoa pode já ter perdido a atenção ou interrompido.

A ideia da pirâmide é simples: comece pelo topo (a mensagem principal) e só depois desça para os argumentos e detalhes.

## Como montar

- **Topo:** a conclusão ou o pedido em uma frase. "Precisamos de mais uma pessoa no atendimento até o fim do mês."
- **Meio:** dois ou três argumentos que sustentam. "O volume de chamados cresceu 40% e o tempo de resposta dobrou."
- **Base:** detalhes e dados, se pedirem. "Posso mostrar o relatório semanal com a evolução."

## Antes e depois

Ordem cronológica: "Na segunda, o sistema ficou fora do ar, aí tentamos falar com o fornecedor, que só respondeu na terça, então refizemos os pedidos à mão e..."

Conclusão primeiro: "As entregas desta semana vão atrasar um dia. O motivo foi uma queda do sistema na segunda. Já está resolvido e combinamos com o fornecedor um contato de emergência para a próxima vez."

A segunda versão é mais curta e responde logo à dúvida principal de quem ouve.

## Onde usar

- Atualizações de status.
- E-mails e mensagens: a primeira frase diz o que você precisa.
- Respostas a perguntas de liderança.
- Relatos de problemas: impacto e solução antes da história.

## Um teste rápido

Antes de falar ou enviar, pergunte: "se a pessoa só ouvir a minha primeira frase, ela entende o essencial?". Se a resposta for não, reorganize.

## Mas e o contexto?

Contexto continua importante, mas como apoio. Em situações delicadas, como comunicar uma notícia difícil, uma frase curta de preparação ajuda: "tenho uma notícia sobre o prazo que não é a ideal". Logo em seguida, vá direto ao ponto. Rodeios longos aumentam a ansiedade de quem ouve.

## Para praticar

Faça o exercício de atualização de status e confira se sua primeira frase resume a situação.`,
    },
    {
      slug: "pedir-e-negociar",
      title: "Pedir, negociar e dizer não",
      minutes: 5,
      body: `Pedir um aumento, mais prazo, mais recursos ou dizer não a uma demanda são conversas que muita gente adia. O medo comum é parecer exigente ou pouco colaborativo. Mas pedir com clareza é parte do trabalho: sem isso, os outros não sabem do que você precisa para entregar bem.

## Prepare antes de pedir

- **Saiba exatamente o que quer.** "Mais prazo" é vago; "entregar no dia 20 em vez do dia 15" é negociável.
- **Junte evidências.** Para um aumento: entregas, responsabilidades novas, resultados. Para recursos: volume de trabalho, riscos, impacto no cliente.
- **Pense no lado da outra pessoa.** O que ela ganha ou evita ao dizer sim? Quais restrições ela tem?
- **Defina alternativas.** Se a resposta for não, o que mais seria aceitável? Parte do pedido, outro prazo, uma revisão em três meses?

## Estrutura da conversa

- Comece pelo pedido, de forma direta: "quero conversar sobre uma revisão do meu salário".
- Apresente as evidências mais fortes, de forma breve.
- Faça a pergunta e escute: "como você vê isso?".
- Combine o próximo passo, mesmo que a resposta não seja imediata.

Evite justificativas pessoais como base do pedido, como "minhas contas aumentaram". Foque no valor do trabalho e no que é justo para a função.

## Dizer não com respeito

Um não claro é melhor do que um sim que você não vai conseguir cumprir. Uma forma prática:

- Agradeça ou reconheça o pedido.
- Diga não de forma clara.
- Explique o motivo em uma frase.
- Ofereça uma alternativa possível.

Exemplo: "Obrigado por lembrar de mim. Esta semana não consigo assumir, porque estou fechando o relatório do cliente até sexta. Posso ajudar a partir de segunda, ou indicar alguém que conhece o tema."

## Renegociar prazos

Se você percebe que não vai cumprir um prazo, avise cedo. Diga o novo prazo realista, o motivo e o que você pode entregar antes. Avisar cedo preserva a confiança; avisar no último dia a enfraquece.

## Para praticar

Faça o exercício de pedir um aumento ou de renegociar um prazo, com pedido claro e evidências.`,
    },
  ],
  exercises: [
    {
      slug: "posicionar-em-reuniao",
      pillar: "professional-presence",
      title: "Discorde de forma construtiva",
      scenario:
        "Em uma reunião, a equipe está prestes a aprovar uma decisão com a qual você não concorda. Escreva o que você diria para expor sua visão em até 45 segundos, de forma respeitosa e propondo um caminho.",
      tips: [
        "Reconheça o que faz sentido na proposta atual.",
        "Diga sua preocupação de forma direta, com um motivo concreto.",
        "Proponha algo: um ajuste, um teste ou mais informação.",
      ],
      placeholder: "Comece assim: Entendo o objetivo, e queria trazer um ponto...",
      timeHint: "45 segundos",
      mode: "fala",
      criteria: [
        "Deixa clara a discordância sem ambiguidade",
        "Fundamenta com um motivo ou dado concreto",
        "Mantém tom respeitoso, sem atacar pessoas",
        "Propõe um caminho alternativo ou próximo passo",
      ],
    },
    {
      slug: "negociar-prazo",
      pillar: "professional-presence",
      title: "Renegocie um prazo",
      scenario:
        "Você percebeu que não vai conseguir entregar um trabalho no prazo combinado. Escreva o que você diria à pessoa que depende dessa entrega: o novo prazo, o motivo e o que pode adiantar.",
      tips: [
        "Comece pela notícia, não pela história.",
        "Proponha um novo prazo realista.",
        "Ofereça algo para reduzir o impacto: uma entrega parcial, uma prioridade.",
      ],
      placeholder: "Comece assim: Quero te avisar com antecedência que...",
      timeHint: "45 segundos",
      mode: "fala",
      criteria: [
        "Comunica o atraso logo no início",
        "Propõe um novo prazo específico",
        "Explica o motivo de forma breve, sem excesso de justificativas",
        "Oferece uma forma de reduzir o impacto",
      ],
    },
    {
      slug: "pedir-aumento",
      pillar: "professional-presence",
      title: "Peça um aumento ou promoção",
      scenario:
        "Você marcou uma conversa com seu gestor para pedir um aumento ou uma promoção. Escreva como você abriria essa conversa e apresentaria seu pedido em até 90 segundos, com base em suas entregas e responsabilidades.",
      tips: [
        "Diga logo qual é o assunto da conversa.",
        "Use duas ou três evidências fortes de valor gerado.",
        "Termine com uma pergunta e um próximo passo.",
      ],
      placeholder: "Comece assim: Pedi esta conversa porque gostaria de falar sobre...",
      timeHint: "90 segundos",
      mode: "fala",
      criteria: [
        "Apresenta o pedido de forma clara e direta",
        "Fundamenta com entregas, resultados ou responsabilidades concretas",
        "Foca no valor profissional, não em motivos pessoais",
        "Abre espaço para diálogo e propõe um próximo passo",
      ],
    },
    {
      slug: "entrevista-conte-sobre-voce",
      pillar: "professional-presence",
      title: "Responda \"fale sobre você\" em uma entrevista",
      scenario:
        "Em uma entrevista de emprego, a primeira pergunta é: \"Fale um pouco sobre você\". Escreva sua resposta em até 90 segundos, conectando sua trajetória ao que a vaga pede.",
      tips: [
        "Siga uma linha: presente, passado relevante e por que esta vaga.",
        "Escolha um ou dois resultados para destacar.",
        "Evite contar a vida inteira em ordem cronológica.",
      ],
      placeholder: "Comece assim: Hoje eu trabalho com...",
      timeHint: "90 segundos",
      mode: "fala",
      criteria: [
        "Tem uma estrutura clara, sem virar uma lista cronológica",
        "Destaca pelo menos um resultado concreto",
        "Conecta a trajetória ao interesse pela vaga",
        "Cabe em 90 segundos falados",
      ],
    },
    {
      slug: "plano-de-visibilidade",
      pillar: "professional-presence",
      title: "Planeje sua visibilidade no trabalho",
      scenario:
        "Pense em como as pessoas-chave do seu trabalho (gestor, outras áreas, clientes) conhecem suas contribuições hoje. Escreva um plano para o próximo mês com ações concretas para tornar seu trabalho mais visível, de forma autêntica.",
      tips: [
        "Identifique quem precisa conhecer seu trabalho e por quê.",
        "Escolha ações regulares e simples, como atualizações curtas.",
        "Prefira mostrar resultados e aprendizados a se autopromover.",
      ],
      placeholder: "Pessoas-chave: ... Ações para o próximo mês: ...",
      timeHint: "5 minutos",
      mode: "reflexao",
      criteria: [
        "Identifica pessoas ou públicos específicos",
        "Define ações concretas com frequência ou prazo",
        "As ações são autênticas e focadas em contribuição, não em autopromoção vazia",
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Exports
// ---------------------------------------------------------------------------

export const PILLARS: Pillar[] = [
  identity,
  bodyLanguage,
  communication,
  publicSpeaking,
  personalImage,
  professionalPresence,
];

export const ALL_EXERCISES: Exercise[] = PILLARS.flatMap((p) => p.exercises);

export const JOURNEY: JourneyStep[] = [
  // Semana 1 — fundamentos: clareza, identidade, falas curtas
  { day: 1, exercise: "ideia-para-gestor", lesson: "problema-proposta-beneficio", theme: "Clareza em 60 segundos" },
  { day: 2, exercise: "valores-profissionais", lesson: "presenca-autentica", theme: "O que guia você" },
  { day: 3, exercise: "quem-sou-eu-profissionalmente", theme: "Quem sou eu profissionalmente" },
  { day: 4, exercise: "forcas-com-evidencias", lesson: "valores-e-forcas", theme: "Forças com evidências" },
  { day: 5, exercise: "atualizacao-de-status", lesson: "conclusao-primeiro", theme: "Conclusão primeiro" },
  { day: 6, exercise: "resposta-prep", lesson: "metodo-prep", theme: "Opinião estruturada com PREP" },
  { day: 7, exercise: "entrevista-conte-sobre-voce", theme: "Sua história em 90 segundos" },
  // Semana 2 — reuniões e conversas
  { day: 8, exercise: "preparar-postura-reuniao", lesson: "postura-e-gestos-com-intencao", theme: "Corpo a favor da mensagem" },
  { day: 9, exercise: "posicionar-em-reuniao", theme: "Discordar com respeito" },
  { day: 10, exercise: "dar-feedback-sbi", lesson: "feedback-com-sbi", theme: "Feedback específico e justo" },
  { day: 11, exercise: "receber-feedback", theme: "Receber críticas com abertura" },
  { day: 12, exercise: "dizer-nao-com-respeito", lesson: "pedir-e-negociar", theme: "Dizer não sem culpa" },
  { day: 13, exercise: "presenca-em-video-chamada", theme: "Presença em chamadas de vídeo" },
  { day: 14, exercise: "atualizacao-de-status", theme: "Status ainda mais enxuto" },
  // Semana 3 — apresentar e falar em público
  { day: 15, exercise: "plano-nervosismo", lesson: "nervosismo-preparacao-e-respiracao", theme: "Nervosismo sob controle" },
  { day: 16, exercise: "abertura-de-apresentacao", theme: "Uma abertura que prende" },
  { day: 17, exercise: "pitch-de-projeto", theme: "Pitch em 90 segundos" },
  { day: 18, exercise: "pergunta-dificil", lesson: "preparando-perguntas-e-respostas", theme: "Perguntas difíceis com calma" },
  { day: 19, exercise: "encerramento-com-chamada", theme: "Fechar com um pedido" },
  { day: 20, exercise: "imagem-coerente-com-objetivo", lesson: "imagem-como-coerencia", theme: "Imagem coerente com objetivo" },
  { day: 21, exercise: "resposta-prep", theme: "PREP sob pressão" },
  // Semana 4 — influência, liderança e situações difíceis
  { day: 22, exercise: "negociar-prazo", theme: "Renegociar prazos com confiança" },
  { day: 23, exercise: "pedir-aumento", theme: "Pedir o que você merece" },
  { day: 24, exercise: "perfil-profissional-online", lesson: "presenca-digital-profissional", theme: "Sua presença digital" },
  { day: 25, exercise: "primeira-impressao-evento", theme: "Primeiras impressões com intenção" },
  { day: 26, exercise: "dar-feedback-sbi", theme: "Feedback que gera mudança" },
  { day: 27, exercise: "plano-de-visibilidade", theme: "Tornar seu trabalho visível" },
  { day: 28, exercise: "pergunta-dificil", theme: "Lidar com objeções" },
  { day: 29, exercise: "quem-sou-eu-profissionalmente", theme: "Seu pitch pessoal, revisado" },
  { day: 30, exercise: "ideia-para-gestor", theme: "Compare com o dia 1" },
];

export function getPillar(slug: string): Pillar | undefined {
  return PILLARS.find((p) => p.slug === slug);
}

export function getExercise(slug: string): (Exercise & { pillarTitle: string }) | undefined {
  for (const p of PILLARS) {
    const ex = p.exercises.find((e) => e.slug === slug);
    if (ex) return { ...ex, pillarTitle: p.title };
  }
  return undefined;
}

export function getLesson(
  slug: string
): (Lesson & { pillar: PillarSlug; pillarTitle: string }) | undefined {
  for (const p of PILLARS) {
    const lesson = p.lessons.find((l) => l.slug === slug);
    if (lesson) return { ...lesson, pillar: p.slug, pillarTitle: p.title };
  }
  return undefined;
}
