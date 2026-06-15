import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer, SafeStyle } from '@angular/platform-browser';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss']
})
export class ServicesComponent implements OnInit {

  service: any;
  idService: any;

  getBgImage(url: string): SafeStyle {
    return this.domSanitizer.bypassSecurityTrustStyle(`url('${url}')`);
  }

  readonly serviceMap: any = {
    'tarot': {
      title: 'TAROT TERAPÊUTICO',
      subtitle: 'Um espaço de acolhimento e direcionamento para compreender o agora com mais clareza.',
      heroImage: 'https://pub-72dc93fc334e4d3f84eb4bfabf9eff67.r2.dev/WhatsApp%20Image%202026-05-31%20at%2010.39.03.jpeg',
      heroImage2: 'https://pub-72dc93fc334e4d3f84eb4bfabf9eff67.r2.dev/WhatsApp%20Image%202026-05-31%20at%2010.39.04.jpeg',
      description: 'O Tarot Terapêutico não existe para assustar, limitar ou determinar destinos. Ele existe para trazer clareza. Através das cartas, observamos emoções, bloqueios, padrões repetitivos e caminhos internos que muitas vezes já estão pedindo atenção, mas ainda não foram compreendidos.',
      quote: '"As cartas não revelam o futuro — elas revelam quem você é agora."',
      button: 'Agendar minha leitura',
      duration: '60 a 90 minutos',
      sessionInfo: 'Cada atendimento é conduzido com acolhimento, sigilo e direcionamento, para que você possa enxergar com mais verdade aquilo que sua alma precisa reorganizar, fortalecer ou transformar neste momento da vida.',
      titleBen: "O QUE SUA LEITURA PODE TE REVELAR",
      titleFun: "COMO A LEITURA ACONTECE",
      titlefinal: "O que sua alma precisa compreender agora?",
      vagas: 'Se você sente que algo precisa ser compreendido, reorganizado ou acolhido, talvez esse seja o momento de ouvir com mais clareza aquilo que sua alma já vem tentando mostrar.',
      reassurance: 'Sigilo absoluto • Acolhimento profundo • Escuta sensível',
      benefits: [
        { icon: 'auto_awesome', title: 'Clareza e direção', desc: 'Compreenda emoções, situações e caminhos com mais consciência, trazendo luz ao que hoje parece confuso ou difícil de decidir.' },
        { icon: 'favorite_border', title: 'Equilíbrio Emocional', desc: 'Identifica a raiz de angústias, medos e padrões repetitivos, trazendo acolhimento e uma nova perspectiva sobre seus sentimentos.' },
        { icon: 'psychology', title: 'Reconexão com sua essência', desc: 'Uma leitura para ampliar consciência, fortalecer sua verdade interior e compreender os próximos movimentos da sua caminhada.' }
      ],
      process: [
        { step: '01', title: 'ACOLHIMENTO & INTENÇÃO', desc: 'Começamos acolhendo sua questão, emoção ou momento de vida. Você pode trazer uma pergunta específica ou se abrir para aquilo que precisa ser compreendido.' },
        { step: '02', title: 'LEITURA & CLAREZA', desc: 'As cartas são interpretadas com olhar terapêutico, revelando emoções, padrões, desafios e movimentos internos do seu momento atual.' },
        { step: '03', title: 'DIRECIONAMENTO & INTEGRAÇÃO', desc: 'Ao final, conversamos sobre os aprendizados da leitura para que você saia com mais clareza, consciência e direcionamento concreto.' }
      ],
      presencialDesc: 'Um espaço preparado para acolhimento, escuta e conexão profunda, onde o Tarot é conduzido em uma atmosfera de presença, energia e cuidado.',
      onlineDesc: 'Qualquer lugar do mundo.A leitura é conduzida à distância através de áudios, fotos das cartas e direcionamentos terapêuticos enviados com acolhimento e presença. Você recebe um espaço seguro para compreender emoções, caminhos e mensagens do momento no seu tempo, com profundidade e sigilo.'
    },

    'reiki': {
      title: 'REIKI DO COMANDO <br> TRÍADE DOS ARCANJOS',
      subtitle: 'Sob a proteção de Miguel, a clareza de Gabriel e a cura de Rafael, sua energia encontra novamente o caminho do equilíbrio.',
      what: 'O QUE É O REIKI DA TRÍADE DOS ARCANJOS?',
      // heroImage: 'https://pub-72dc93fc334e4d3f84eb4bfabf9eff67.r2.dev/Gemini_Generated_Image_rigdtjrigdtjrigd%20(1).png',
      // heroImage2: 'https://pub-72dc93fc334e4d3f84eb4bfabf9eff67.r2.dev/Gemini_Generated_Image_rigdtjrigdtjrigd%20(1).png',
      heroImage: 'https://pub-72dc93fc334e4d3f84eb4bfabf9eff67.r2.dev/Gemini_Generated_Image_rigdtjrigdtjrigd%20(1).png',
      heroImage2: 'https://pub-72dc93fc334e4d3f84eb4bfabf9eff67.r2.dev/Envio%20reiki%203%20.JPG.jpeg',
      description: 'O Reiki do Comando da Tríade dos Arcanjos é uma metodologia exclusiva canalizada e documentada por Karla Tavares. Unindo a imposição de mãos tradicional à atuação vibracional dos Arcanjos Miguel, Gabriel e Rafael, a sessão promove limpeza energética, harmonização dos chakras e restauração do equilíbrio físico, emocional, mental e espiritual. Cada atendimento é conduzido de forma personalizada, respeitando as necessidades energéticas do seu momento e auxiliando na dissolução de bloqueios que impedem o fluxo natural da vida.',
      quote: '"Quando a energia é alinhada à frequência da Tríade dos Arcanjos, bloqueios se dissolvem e a cura encontra espaço para acontecer."',
      button: 'Agendar minha sessão',
      duration: '60 minutos',
      titlefinal: "PERMITA-SE RECEBER O QUE SUA ALMA ESTÁ PEDINDO.",
      reassurance: 'Sigilo absoluto • Acolhimento genuíno • Atendimento personalizado',
      vagas: 'Este é um espaço de acolhimento, escuta e transformação. Se você sente o chamado, será uma honra caminhar ao seu lado.',
      sessionInfo: 'Você permanece vestida e confortavelmente acomodada durante todo o atendimento. A energia é conduzida para os pontos que mais necessitam de equilíbrio, promovendo limpeza, reorganização vibracional e expansão da consciência. Sob a atuação de Miguel, Gabriel e Rafael, o processo favorece proteção, clareza e restauração do fluxo natural da sua energia.',
      benefits: [
        { icon: 'spa', title: 'Metodologia Exclusiva', desc: 'Sessão fundamentada em uma técnica autoral canalizada, projetada para acessar frequências mais elevadas e acelerar curas profundas.' },
        { icon: 'refresh', title: 'Redução de Stress', desc: 'Favorece relaxamento profundo, alívio das tensões acumuladas e uma sensação de paz interior que permite ao corpo e à mente reencontrarem seu equilíbrio natural.' },
        { icon: 'bolt', title: 'Fluxo Energético', desc: 'Auxilia na dissolução de bloqueios energéticos e padrões limitantes, permitindo que sua energia volte a fluir com mais leveza, clareza e vitalidade.' },
        { icon: 'healing', title: 'Alinhamento dos Chakras', desc: 'Promove a harmonização dos chakras, fortalecendo seu campo vibracional e restaurando o equilíbrio entre corpo, mente, emoções e espírito.' },
        { icon: 'self_improvement', title: 'Proteção e Direcionamento Espiritual.', desc: 'Sob a atuação energética de Miguel, Gabriel e Rafael, a sessão favorece proteção, clareza nas decisões e fortalecimento da conexão espiritual.' },
      ],
      process: [
        { step: '01', title: 'Acolhimento', desc: 'Uma breve conversa para entender seu momento e intenção. O ambiente é preparado com óleos essenciais e música de alta vibração.' },
        { step: '02', title: 'ATUAÇÃO DA TRÍADE', desc: 'Você permanece confortavelmente acomodada enquanto a energia do Reiki do Comando da Tríade dos Arcanjos é direcionada para os pontos que mais necessitam de equilíbrio, harmonização e restauração vibracional.' },
        { step: '03', title: 'Compartilhamento', desc: 'Após a sessão, compartilhamos as percepções e sensações. Você recebe orientações para manter o campo energético elevado.' }
      ],
      presencialDesc: 'Realizado em maca terapêutica, em nosso templo em Camaçari-BA. Um espaço sagrado com cristais, aromaterapia e sons de cura.',
      onlineDesc: 'Realizado à distância através de fotos, áudios e conexão energética direcionada. A energia encontra caminhos onde você estiver, permitindo que o trabalho aconteça com profundidade, acolhimento e presença.'
    },

    'mesa-radionica': {
      title: 'Mesa Radiônica Tríade dos Arcanjos.',
      subtitle: 'Harmonização, proteção e realinhamento vibracional guiados por Miguel, Rafael e Gabriel.',
      heroImage: 'https://pub-72dc93fc334e4d3f84eb4bfabf9eff67.r2.dev/Gemini_Generated_Image_uxpslyuxpslyuxps%20(1).png',
      heroImage2: 'https://pub-72dc93fc334e4d3f84eb4bfabf9eff67.r2.dev/Gemini_Generated_Image_uxpslyuxpslyuxps%20(1).png',
      description: `A Mesa Radiônica Tríade dos Arcanjos é uma metodologia autoral canalizada por Karla Tavares, desenvolvida sob a egrégora dos Arcanjos Miguel, Rafael e Gabriel.<br>
Por meio da radiestesia, radiônica e comandos vibracionais específicos, a sessão atua na identificação e transmutação de bloqueios energéticos, emocionais e espirituais que podem estar interferindo no equilíbrio da sua vida.<br>
Cada Arcanjo atua em uma esfera específica do processo:<br>
<ul>
  <li><strong>Miguel:</strong> proteção, corte de vínculos nocivos e fortalecimento energético.</li>
  <li><strong>Rafael:</strong> harmonização, regeneração e restauração dos fluxos vitais.</li>
  <li><strong>Gabriel:</strong> clareza, direcionamento e alinhamento com o propósito da alma.</li>
</ul>
O objetivo é restaurar o equilíbrio do campo vibracional, promovendo maior leveza, proteção, bem-estar e conexão com sua essência.`,

      quote: 'Miguel protege. Rafael harmoniza. Gabriel direciona.',
      button: 'Agende sua sessão',
      duration: '75 a 90 minutos',
      sessionInfo: 'A Mesa Radiônica Tríade dos Arcanjos acessa as necessidades específicas do seu campo energético naquele momento, permitindo uma atuação personalizada voltada para limpeza, proteção, harmonização e realinhamento vibracional.',
      titleFun: "Para quem é indicada?",
      titlefinal: 'Pronta para harmonizar seu campo energético?',
      reassurance: 'Atendimento individual • Relatório personalizado • Fotos da Ativação',
      vagas:'A Mesa Radiônica Tríade dos Arcanjos atua na identificação e transmutação de bloqueios energéticos, emocionais e espirituais, promovendo proteção, equilíbrio e alinhamento vibracional através da egrégora de Miguel, Rafael e Gabriel.',
      benefits: [
        { icon: 'cleaning_services', title: 'Limpeza Energética Profunda', desc: 'Identificação e transmutação de cargas, padrões repetitivos e bloqueios vibracionais.' },
        { icon: 'sync', title: 'Proteção Espiritual', desc: 'Fortalecimento do campo energético através da atuação da egrégora dos Arcanjos.' },
        { icon: 'gavel', title: 'Harmonização dos Chakras', desc: 'Reequilíbrio dos centros energéticos para restaurar o fluxo natural da energia vital.' },
        { icon: 'electric_bolt', title: 'Clareza e Direcionamento', desc: 'Percepção mais clara sobre situações, decisões e caminhos que precisam ser observados.' }
      ],
     process: [
  { 
    step: '01', 
    title: 'Bloqueios Energéticos', 
    desc: 'Sente peso constante, cansaço sem explicação ou dificuldade para avançar mesmo se esforçando.' 
  },
  { 
    step: '02', 
    title: 'Desarmonia Emocional', 
    desc: 'Vivencia ansiedade, insegurança, medos recorrentes ou padrões emocionais repetitivos.' 
  },
  { 
    step: '03', 
    title: 'Necessidade de Proteção Espiritual', 
    desc: 'Percebe-se vulnerável energeticamente ou deseja fortalecer seu campo vibracional.' 
  },
  { 
    step: '04', 
    title: 'Desequilíbrio dos Chakras', 
    desc: 'Identifica áreas da vida em estagnação, excesso ou falta de energia.' 
  },
  { 
    step: '05', 
    title: 'Busca por Clareza', 
    desc: 'Precisa compreender melhor situações, caminhos e decisões importantes.' 
  },
  { 
    step: '06', 
    title: 'Reconexão com sua Essência', 
    desc: 'Deseja restaurar o equilíbrio entre corpo, mente, emoções e espiritualidade.' 
  }
],
  process2: [
        { step: '01', title: 'Mapeamento', desc: 'Identificação dos bloqueios e necessidades do campo energético.' },
        { step: '02', title: 'Transmissão', desc: 'Aplicação da Mesa Radiônica Tríade dos Arcanjos com comandos vibracionais específicos.' },
        { step: '03', title: 'Ancoragem', desc: 'Entrega das orientações e ancoragem das novas frequências trabalhadas.' }
      ],
      // presencialDesc: 'Em nosso templo em Camaçari-BA, com você presente e integrada ao processo de transmutação em tempo real.',
      onlineDesc: '<strong>COMO ACONTECE O ATENDIMENTO</strong><br><br><strong>100% On-line</strong><br><br><strong>Você envia:</strong><br>• Nome completo<br>• Data de nascimento<br>• Fotografia recente<br><br><strong>Eu realizo:</strong><br>• Mapeamento radiestésico completo<br>• Aplicação da Mesa Radiônica Tríade dos Arcanjos<br>• Limpeza e harmonização energética<br>• Ativação dos comandos vibracionais necessários<br><br><strong>Você recebe:</strong><br>• Relatório detalhado da sessão<br>• Fotos da mesa durante o atendimento<br>• Orientações personalizadas<br>• Direcionamentos energéticos para integração do processo<br><br><strong>Observação:</strong><br>Atendimento realizado à distância. A conexão energética é estabelecida através da sua fotografia e dados informados, permitindo uma atuação vibracional personalizada onde quer que você esteja.'
    },
    'mesa-expansao': {
  title: 'Mesa de Expansão e Manifestação + Money Reiki',
  subtitle: 'Ative a frequência da prosperidade, do merecimento e da realização consciente.',
  heroImage: 'https://pub-72dc93fc334e4d3f84eb4bfabf9eff67.r2.dev/Gemini_Generated_Image_uxpslyuxpslyuxps%20(1).png',
  heroImage2: 'https://pub-72dc93fc334e4d3f84eb4bfabf9eff67.r2.dev/Gemini_Generated_Image_uxpslyuxpslyuxps%20(1).png',
  description: `A Mesa de Expansão e Manifestação é um método autoral canalizado por Karla Tavares que integra Radiônica, Radiestesia e Money Reiki para atuar diretamente nos bloqueios energéticos relacionados à prosperidade, abundância, merecimento e realização.<br><br>
Durante a sessão, identificamos padrões conscientes e inconscientes que podem estar limitando o seu fluxo financeiro, profissional e material.<br><br>
Através da atuação conjunta da mesa e do Money Reiki, harmonizamos seu campo para fortalecer a frequência da prosperidade e favorecer a manifestação de objetivos alinhados ao propósito da sua alma.`,

  quote: 'A prosperidade não começa na conta bancária. Ela começa na frequência que você sustenta.',
  button: 'Agendar minha sessão',
  duration: '60 a 75 minutos',
  sessionInfo: 'Atendimento individual focado na transmutação de padrões limitantes e na ativação da frequência de prosperidade e merecimento.',
  titleFun: 'Para quem é indicada?',
  titlefinal: 'Pronta para expandir sua frequência de prosperidade?',
  reassurance: 'Atendimento individual • Relatório personalizado • Fotos da aplicação',
  vagas: 'A Mesa de Expansão e Manifestação integrada ao Money Reiki foi desenvolvida para auxiliar você a liberar bloqueios, fortalecer o merecimento e alinhar sua energia à frequência da abundância.',
  
  benefits: [
    { icon: 'diamond', title: 'Diagnóstico Vibracional', desc: 'Mapeamento detalhado dos bloqueios financeiros, de merecimento e de trabalho.' },
    { icon: 'auto_awesome', title: 'Ativação Money Reiki', desc: 'Limpeza e harmonização para fortalecimento da frequência da abundância.' },
    { icon: 'lock_open', title: 'Liberação de Padrões', desc: 'Transmutação de crenças limitantes, medos e autossabotagem.' },
    { icon: 'trending_up', title: 'Expansão de Oportunidades', desc: 'Alinhamento energético para favorecer novos caminhos, clientes e projetos.' },
    { icon: 'gps_fixed', title: 'Relatório Personalizado', desc: 'Você recebe o detalhamento do trabalho realizado e orientações para potencializar os resultados.' }
  ],
  
 process: [
  { 
    step: '01', 
    title: 'Sente que trabalha muito e prospera pouco?', 
    desc: 'Identificamos os pontos de estagnação onde a energia da prosperidade não flui no seu cotidiano.' 
  },
  { 
    step: '02', 
    title: 'Possui bloqueios relacionados ao dinheiro?', 
    desc: 'Investigamos crenças limitantes e padrões que travam o seu recebimento financeiro.' 
  },
  { 
    step: '03', 
    title: 'Tem dificuldade em cobrar pelo próprio trabalho?', 
    desc: 'Trabalhamos o seu valor pessoal para que você se sinta seguro(a) em precificar e receber pelo que entrega.' 
  },
  { 
    step: '04', 
    title: 'Deseja expandir atendimentos, negócios ou projetos?', 
    desc: 'Alinhamos sua vibração para atrair mais visibilidade, clientes e novas oportunidades de crescimento.' 
  },
  { 
    step: '05', 
    title: 'Busca mais abundância, prosperidade e realização?', 
    desc: 'Expandimos seu campo energético para que a prosperidade torne-se um estado constante de ser.' 
  },
  { 
    step: '06', 
    title: 'Quer fortalecer a energia do merecimento?', 
    desc: 'Reprogramamos sua autopercepção para que você se sinta merecedor(a) de receber o melhor que a vida oferece.' 
  },
  { 
    step: '07', 
    title: 'Sente que oportunidades não chegam ou não permanecem?', 
    desc: 'Removemos resistências ocultas para que as portas se abram e as oportunidades se fixem em sua realidade.' 
  }
],
  
  process2: [
    { step: '01', title: 'Mapeamento', desc: 'Identificamos bloqueios relacionados à prosperidade, dinheiro, trabalho, sucesso e realização.' },
    { step: '02', title: 'Expansão', desc: 'A Mesa de Expansão e Manifestação é ativada juntamente com o Money Reiki para harmonizar e fortalecer sua frequência de abundância.' },
    { step: '03', title: 'Ancoragem', desc: 'Você recebe relatório personalizado, fotos da aplicação e orientações para sustentar a nova frequência vibracional.' }
  ],
  
  onlineDesc: `<strong>COMO ACONTECE O ATENDIMENTO</strong><br><br>
<strong>100% On-line</strong><br><br>
<strong>Conexão Energética:</strong><br>
Você envia sua foto e dados para acesso ao seu campo vibracional.<br><br>
<strong>O que realizamos:</strong><br>
• Mapeamento completo dos bloqueios de prosperidade.<br>
• Ativação da Mesa de Expansão + Money Reiki.<br>
• Limpeza e harmonização da frequência de abundância.<br><br>
<strong>Você recebe:</strong><br>
• Relatório personalizado da sessão.<br>
• Fotos da aplicação da Mesa.<br>
• Orientações energéticas e direcionamentos para potencializar resultados.<br><br>
<strong>Observação:</strong><br>
Atendimento realizado à distância. A conexão é estabelecida via dados enviados, permitindo uma atuação vibracional personalizada onde quer que você esteja.`
},
    'cromoterapia': {
      title: 'CROMOTERAPIA',
      subtitle: 'A linguagem vibracional das cores',
      heroImage: 'https://pub-72dc93fc334e4d3f84eb4bfabf9eff67.r2.dev/Gemini_Generated_Image_xjnj5sxjnj5sxjnj%20(1).png',
      heroImage2: 'https://pub-72dc93fc334e4d3f84eb4bfabf9eff67.r2.dev/Gemini_Generated_Image_xjnj5sxjnj5sxjnj%20(1).png',
      description: 'Utilização das frequências vibracionais das cores para restaurar o equilíbrio do corpo e da mente. Cada cor possui um comprimento de onda específico que ressoa com diferentes órgãos, emoções e centros energéticos, promovendo saúde integral através da aplicação de luz direcionada.',
      quote: '"A cor é a linguagem que a alma fala quando as palavras não são suficientes."',
      button: 'Agende sua sessão',
      duration: '45 a 60 minutos',
      sessionInfo: 'A sessão utiliza lâmpadas de cromoterapia, filtros e cristais coloridos posicionados estrategicamente sobre os chakras e pontos de tensão. A experiência é profundamente relaxante e reveladora.',
      benefits: [
        { icon: 'wb_sunny', title: 'Harmonização Chakral', desc: 'Cada chakra responde a uma cor específica do espectro. A cromoterapia reequilibra esses centers com precisão e naturalidade.' },
        { icon: 'favorite', title: 'Estímulo Emocional', desc: 'As cores atuam diretamente no sistema límbico, o centro emocional do cérebro, dissolvendo padrões de ansiedade, tristeza e medo.' },
        { icon: 'opacity', title: 'Bem-estar Físico', desc: 'Cores específicas estimulam a produção de hormônios, melhoram a circulação e fortalecem o sistema imunológico.' },
        { icon: 'lens', title: 'Clareza Mental', desc: 'Certas frequências luminosas melhoram a concentração, criatividade e clareza cognitiva de forma natural e não invasiva.' }
      ],
      process: [
        { step: '01', title: 'Diagnóstico', desc: 'Identificamos as cores deficientes e em excesso no seu campo energético, além das queixas físicas e emocionais do momento.' },
        { step: '02', title: 'Aplicação', desc: 'As cores terapêuticas são aplicadas sobre os pontos correspondentes usando lâmpadas, filtros e cristais coloridos.' },
        { step: '03', title: 'Equilíbrio', desc: 'Ao final, seu campo energético está reequilibrado. Orientações sobre cores para usar no dia a dia são compartilhadas.' }
      ],
      presencialDesc: 'Em nosso templo em Camaçari-BA, com equipamentos profissionais de cromoterapia e cristais amplificadores.',
      onlineDesc: 'A distância, com transmissão de frequências cromáticas e orientações de uso de cores no ambiente e vestuário pessoal.'
    },

    'cristaloterapia': {
      title: 'CRISTALOTERAPIA',
      subtitle: 'A sabedoria ancestral da Terra a serviço da sua cura',
      heroImage: 'https://pub-72dc93fc334e4d3f84eb4bfabf9eff67.r2.dev/Gemini_Generated_Image_zfk7xuzfk7xuzfk7%20(1).png',
      heroImage2: 'hhttps://pub-72dc93fc334e4d3f84eb4bfabf9eff67.r2.dev/Gemini_Generated_Image_zfk7xuzfk7xuzfk7%20(1).png',
      description: 'O uso da energia vibracional dos cristais para harmonizar o campo energético, desbloquear centros vitais e promover a cura física, mental e espiritual. Os cristais são transmissores e amplificadores de energia que a Terra criou ao longo de milhões de anos para servir à nossa evolução.',
      quote: '"Os cristais são a memória da Terra — e eles lembram o que você esqueceu."',
      button: 'Agende sua sessão',
      duration: '60 a 75 minutos',
      sessionInfo: 'Cristais específicos são selecionados intuitivamente e posicionados sobre e ao redor do corpo, sobre os chakras e pontos de pressão. A sessão induz um estado meditativo profundo de restauração.',
      benefits: [
        { icon: 'grain', title: 'Limpeza Áurica', desc: 'Os cristais absorvem e neutralizam as energias densas do campo áurico, restaurando a luminosidade e integridade da sua aura.' },
        { icon: 'shield', title: 'Proteção Energética', desc: 'Criação de um escudo vibracional que protege de influências externas negativas, psiquismo alheio e ambientes tóxicos.' },
        { icon: 'trending_up', title: 'Vitalidade', desc: 'Aumento do fluxo de energia vital (prana) em todos os níveis, resultando em disposição, entusiasmo e saúde radiante.' },
        { icon: 'diamond', title: 'Expansão de Consciência', desc: 'Cristais de alta vibração como a Selenita e o Cristal de Quartzo amplificam a percepção espiritual e a intuição.' }
      ],
      process: [
        { step: '01', title: 'Escolha Intuitiva', desc: 'Os cristais são selecionados para você de forma intuitiva e diagnóstica, alinhados com as necessidades do seu campo.' },
        { step: '02', title: 'Posicionamento', desc: 'Os cristais são dispostos em grades e sobre os chakras enquanto você descansa em estado de abertura e receptividade.' },
        { step: '03', title: 'Limpeza e Orientação', desc: 'Os cristais são limpos após a sessão. Você recebe orientações sobre quais cristais carregar ou ter em casa.' }
      ],
      presencialDesc: 'Em nosso templo em Camaçari-BA, com uma coleção especial de cristais de alta vibração, incluindo peças raras e programadas.',
      onlineDesc: 'À distância, com envio de uma grade cristalina programada com a sua intenção ou mediante orientação de uso dos seus próprios cristais.'
    },

    'limpeza-energetica': {
      title: 'LIMPEZA ENERGÉTICA',
      subtitle: 'Remova o que não é seu e reconquiste sua leveza',
      heroImage: 'https://pub-72dc93fc334e4d3f84eb4bfabf9eff67.r2.dev/Gemini_Generated_Image_65cdri65cdri65cd%20(1).png',
      heroImage2: 'https://pub-72dc93fc334e4d3f84eb4bfabf9eff67.r2.dev/Gemini_Generated_Image_65cdri65cdri65cd%20(1).png',
      description: 'Um procedimento profundo para retirar densidades, energias estagnadas ou influências externas que impedem o seu fluxo natural. Essas interferências bloqueiam o sucesso, a saúde, os relacionamentos e a paz. A limpeza é o primeiro passo para uma vida de presença plena.',
      quote: '"Você não precisa carregar o peso do mundo. Deixe ir o que não é seu."',
      button: 'Agende sua sessão',
      duration: '60 a 90 minutos',
      sessionInfo: 'A sessão combina técnicas de defumação, uso de sal, cristais e imposição de mãos para remover camada a camada as interferências energéticas. Pode incluir corte de cordões e limpeza de programações negativas.',
      benefits: [
        { icon: 'flare', title: 'Liberacão de Cargas', desc: 'Eliminação de energias acumuladas no campo áurico: medos, mágoas, traumas, sentimentos alheios absorvidos inconscientemente.' },
        { icon: 'autorenew', title: 'Renovação do Campo', desc: 'Restauração da sua frequência vibracional original — aquela que existia antes das experiências difíceis.' },
        { icon: 'brightness_5', title: 'Leveza no Cotidiano', desc: 'Sensação imediata de clareza, alívio e bem-estar. A respiração fica mais fácil, o pensamento mais claro, as escolhas mais alinhadas.' },
        { icon: 'link_off', title: 'Corte de Cordões', desc: 'Dissolução de vínculos energéticos tóxicos com pessoas, situações e padrões que drenam sua energia vital.' }
      ],
      process: [
        { step: '01', title: 'Diagnóstico', desc: 'Identificamos os tipos de interferência presentes: densidades, influências externas, cordões, programações e entidades.' },
        { step: '02', title: 'Remoção', desc: 'Utilizando defumação, cristais, sal grosso e passes energéticos, removemos camada a camada cada interferência identificada.' },
        { step: '03', title: 'Lacre e Proteção', desc: 'O campo limpo é selado com luz e proteção. Orientações práticas para manter o campo limpo no pós-sessão são fornecidas.' }
      ],
      presencialDesc: 'Em nosso templo em Camaçari-BA, com o ritual completo de defumação, cristais e passes. A experiência presencial tem uma profundidade singular.',
      onlineDesc: 'À distância, com total eficácia. Você pode sentir a sessão acontecer em tempo real. Muitos relatam sensações físicas de leveza e calor durante o processo.'
    },

    'alinhamento-vibracional': {
      title: 'ALINHAMENTO VIBRACIONAL',
      subtitle: 'Sincronize-se com o seu propósito mais elevado',
      heroImage: 'https://pub-72dc93fc334e4d3f84eb4bfabf9eff67.r2.dev/Gemini_Generated_Image_20ttr820ttr820tt%20(1).png',
      heroImage2: 'https://pub-72dc93fc334e4d3f84eb4bfabf9eff67.r2.dev/Gemini_Generated_Image_20ttr820ttr820tt%20(1).png',
      description: 'Processo de sintonização profunda das frequências do indivíduo com o seu propósito de vida. Elimina interferências, reorganiza o sistema energético e reconecta você com a sua essência mais verdadeira — aquela que existia antes dos condicionamentos, traumas e crenças impostas pelo mundo.',
      quote: '"Quando você se alinha com quem realmente é, o universo conspira a seu favor."',
      button: 'Agende sua sessão',
      duration: '90 minutos',
      sessionInfo: 'O Alinhamento Vibracional é a sessão mais completa do nosso atelier. Ela combina elementos do Reiki, Radiônica e Cristaloterapia, conduzida com mapeamento energético detalhado e intenção cirúrgica.',
      benefits: [
        { icon: 'gps_fixed', title: 'Conexão com Propósito', desc: 'Sintonização fina com sua missão de vida e dons de alma. Quando alinhado, o caminho fica claro e as oportunidades surgem naturalmente.' },
        { icon: 'waves', title: 'Sincronicidade', desc: 'Atração natural de situações, pessoas e oportunidades que resonam com sua nova frequência vibracional elevada.' },
        { icon: 'self_improvement', title: 'Paz Interior', desc: 'Harmonia absoluta entre as dimensões físicas, emocionais, mentais e espirituais do seu sistema pessoal.' },
        { icon: 'rocket_launch', title: 'Manifestação Acelerada', desc: 'Em alta vibração e alinhamento, seus pensamentos e intenções se materializam com muito mais velocidade e precisão.' }
      ],
      process: [
        { step: '01', title: 'Mapeamento Integral', desc: 'Avaliação completa do campo energético: chakras, corpo áurico, programações, missão de alma e pontos de desalinhamento.' },
        { step: '02', title: 'Alinhamento Multidimensional', desc: 'Combinação de técnicas para elevar a frequência, remover interferências e sintonizar cada camada do ser com o propósito maior.' },
        { step: '03', title: 'Ancoragem do Novo Campo', desc: 'As novas frequências são ancoradas com cristais e mantras. Um plano de manutenção vibracional personalizado é entregue.' }
      ],
      presencialDesc: 'Em nosso templo em Camaçari-BA. A sessão presencial de Alinhamento Vibracional é uma imersão completa de 90 minutos de pura transformação.',
      onlineDesc: 'À distância, com entrega de relatório detalhado de mapeamento e sessão de integração por videochamada ao final do processo.'
    },

    'prosperidade-merecimento': {
      title: 'PROSPERIDADE & MERECIMENTO',
      subtitle: 'Alinhe sua energia ao fluxo da abundância e expansão',
      heroImage: 'https://pub-72dc93fc334e4d3f84eb4bfabf9eff67.r2.dev/Gemini_Generated_Image_prosperidade.png',
      heroImage2: 'https://pub-72dc93fc334e4d3f84eb4bfabf9eff67.r2.dev/Gemini_Generated_Image_prosperidade.png',
      description: 'Um atendimento focado em destravar o fluxo da abundância na sua vida. Esta sessão combina a Mesa Radiônica de Manifestação e o Reiki voltado à prosperidade, utilizando também a ativação vibracional e gráficos radiônicos específicos para o fortalecimento do merecimento e dissolução de crenças de escassez.',
      quote: '"A abundância não é algo que adquirimos, é algo com o qual nos sintonizamos."',
      button: 'Agende sua sessão',
      duration: '75 a 90 minutos',
      sessionInfo: 'Uma imersão profunda voltada para a sua expansão profissional e financeira. Através de ferramentas quânticas e energéticas, trabalhamos na raiz geométrica e espiritual dos seus bloqueios com o receber.',
      benefits: [
        { icon: 'trending_up', title: 'Desbloqueio da Escassez', desc: 'Identifica e limpa na raiz as travas financeiras e o medo inconsciente de faltar ou de receber.' },
        { icon: 'auto_awesome', title: 'Fortalecimento do Merecimento', desc: 'Reprograma o seu campo vibracional para que você se sinta genuinamente pronta e merecedora do melhor da vida.' },
        { icon: 'work_outline', title: 'Expansão Profissional', desc: 'Abre caminhos e sintoniza suas metas e carreira com uma frequência de sucesso e reconhecimento.' }
      ],
      process: [
        { step: '01', title: 'Diagnóstico', desc: 'Análise radiestésica para mapear onde estão os nós e travas que bloqueiam a sua energia de troca e ganho financeiro.' },
        { step: '02', title: 'Manifestação', desc: 'Ativação da Mesa Radiônica combinada com Reiki da Prosperidade e gráficos emissores para abrir o fluxo de abundância.' },
        { step: '03', title: 'Ancoragem', desc: 'Fixação das frequências de merecimento no seu campo. Você sai com clareza mental e direcionamento para agir em harmonia com a prosperidade.' }
      ],
      presencialDesc: 'Realizado em nosso templo em Camaçari-BA, com ativação de gráficos radiônicos físicos e cristais sintonizados na frequência da opulência.',
      onlineDesc: 'Via videochamada com total eficácia quântica. Você recebe o relatório das ativações e o direcionamento pós-sessão.'
    },

    'realinhamento-energetico': {
      title: 'REALINHAMENTO ENERGÉTICO & ESPIRITUAL',
      subtitle: 'Restaure seu equilíbrio emocional, energético e espiritual',
      heroImage: 'https://pub-72dc93fc334e4d3f84eb4bfabf9eff67.r2.dev/Gemini_Generated_Image_realinhamento.png',
      heroImage2: 'https://pub-72dc93fc334e4d3f84eb4bfabf9eff67.r2.dev/Gemini_Generated_Image_realinhamento.png',
      description: 'Esta sessão traz o reequilíbrio profundo do seu campo através do Reiki do Comando da Tríade dos Arcanjos (Miguel, Rafael e Gabriel). Unindo a harmonização vibracional, a cromoterapia e uma leitura precisa da sua frequência energética, este atendimento promove um retorno ao seu centro, trazendo clareza e reconexão interior.',
      quote: '"Sob as asas da Tríade, a mente silencia e a alma encontra o seu prumo."',
      button: 'Agende sua sessão',
      duration: '60 a 75 minutos',
      sessionInfo: 'Indicado para momentos de sobrecarga e ruído mental. O atendimento atua como um bálsamo que repara as fissuras do campo áurico e devolve a paz de espírito primordial.',
      benefits: [
        { icon: 'spa', title: 'Alívio da Ansiedade', desc: 'Acalma o sistema nervoso e o fluxo de pensamentos, desarmando os gatilhos que geram o desgaste emocional.' },
        { icon: 'shield', title: 'Proteção dos Arcanjos', desc: 'Ancoragem na energia de São Miguel, São Rafael e São Gabriel para um campo espiritual blindado e saudável.' },
        { icon: 'favorite_border', title: 'Reconexão Interior', desc: 'Resgata a sua força vital e devolve a sensação de presença, integrando corpo, mente e espírito.' }
      ],
      process: [
        { step: '01', title: 'Acolhimento', desc: 'Conversa inicial para leitura da sua frequência atual e identificação dos pontos de maior exaustão ou desconexão.' },
        { step: '02', title: 'Sintonização', desc: 'Aplicação do Reiki do Comando da Tríade dos Arcanjos em conjunto com frequências de cromoterapia para harmonização.' },
        { step: '03', title: 'Clareza', desc: 'Fechamento do campo energético, compartilhamento das percepções da leitura e orientações para manter a viabrção elevada.' }
      ],
      presencialDesc: 'Em nosso templo em Camaçari-BA, imerso em aromas sutis, luzes cromoterápicas e a egrégora física do Comando dos Arcanjos.',
      onlineDesc: 'À distância, com a mesma intensidade vibracional. A energia dos Arcanjos ultrapassa qualquer barreira física ou digital.'
    },

    'limpeza-protecao-desbloqueio': {
      title: 'LIMPEZA, PROTEÇÃO & DESBLOQUEIO ENERGÉTICO',
      subtitle: 'Libere pesos energéticos e reorganize seu campo vibracional',
      heroImage: 'https://pub-72dc93fc334e4d3f84eb4bfabf9eff67.r2.dev/Gemini_Generated_Image_limpeza.png',
      heroImage2: 'https://pub-72dc93fc334e4d3f84eb4bfabf9eff67.r2.dev/Gemini_Generated_Image_limpeza.png',
      description: 'Um poderoso atendimento integrativo focado em desatar nós e eliminar cargas densas. Utiliza a Mesa Radiônica da Tríade dos Arcanjos, técnicas de limpeza energética profunda, transmutação vibracional e a ativação de gráficos radiônicos projetados especificamente para a reorganização do seu campo e liberação de bloqueios.',
      quote: '"Para que o novo se manifeste, o que é denso precisa ser transmutado."',
      button: 'Agende sua sessão',
      duration: '75 a 90 minutos',
      sessionInfo: 'Ideal para quando a vida parece estagnada ou quando há uma sensação nítida de peso espiritual e repetição de padrões nocivos nos relacionamentos ou no cotidiano.',
      benefits: [
        { icon: 'link_off', title: 'Quebra de Padrões', desc: 'Desfaz a repetição de ciclos cármicos ou comportamentais que mantêm você presa às mesmas situações.' },
        { icon: 'cleaning_services', title: 'Fim do Travamento', desc: 'Limpa inveja, formas-pensamento e energias intrusas que causam a sensação de estagnação e cansaço inexplicável.' },
        { icon: 'gavel', title: 'Blindagem e Ordem', desc: 'Reorganiza geometricamente o seu campo áurico e ativa defesas radiônicas permanentes para proteção.' }
      ],
      process: [
        { step: '01', title: 'Rastreamento', desc: 'Acessamos o campo com a Mesa da Tríade dos Arcanjos para detectar focos de contaminação e fios energéticos tóxicos.' },
        { step: '02', title: 'Transmutação', desc: 'Execução da limpeza pesada e quebra de bloqueios. As energias densas são convertidas em pura luz e ordem cósmica.' },
        { step: '03', title: 'Selamento', desc: 'Ativação dos gráficos de proteção e entrega do diagnóstico detalhado para resguardar o seu campo limpo.' }
      ],
      presencialDesc: 'Realizado presencialmente em Camaçari-BA, unindo a operação da mesa quântica a rituais de defumação e cristais de alta proteção.',
      onlineDesc: 'Totalmente eficaz de forma remota. Um relatório completo com tudo o que foi limpo e ativado é enviado logo após o término.'
    }
  };

  constructor(
    private route: ActivatedRoute,
    private matIconRegistry: MatIconRegistry,
    private domSanitizer: DomSanitizer
  ) {
    this.matIconRegistry.addSvgIcon('whatsapp', this.domSanitizer.bypassSecurityTrustResourceUrl('assets/whatsapp.svg'));
  }

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = params['id'];
      this.idService = id;
      this.service = this.serviceMap[id];
      console.log(this.service, id)
    });
  }

  whatsapp(): void {
    const phoneNumber = '71987141078';
    const message = encodeURIComponent(`Olá! Gostaria de saber mais sobre ${this.service?.title || 'seus serviços'}.`);
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  }
}