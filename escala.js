/*
  ESCALA CRIATIVO — arquivo de dados
  ----------------------------------
  Este é o único arquivo que você precisa editar todo mês.
  - config: nome da igreja, líderes e WhatsApp (só números, com 55 + DDD).
  - funcoes: cada função da equipe, o horário de chegada e o checklist.
  - equipe: nomes de quem serve.
  - avisos: recados fixos que aparecem na aba Avisos.
  - meses: a escala de cada mês. A chave é "AAAA-MM".
    Sem horário definido? Deixe horario: "" e o site mostra "horário a definir".
    Em cada culto, "equipe" liga a função (a chave de "funcoes") à pessoa.
*/
window.ESCALA = {
  config: {
    igreja: "Sara Itajaí",
    ministerio: "Escala Criativo",
    lideres: [
      { nome: "Sabrina", whatsapp: "" },  // WhatsApp só com números: 55 + DDD + número, ex.: "5547999990000"
      { nome: "Elisson", whatsapp: "" }
    ],
    exemplo: false
  },

  funcoes: {
    fotografo: {
      nome: "Fotógrafo",
      chegadaMin: 30,
      descricao: "Registra o culto em fotos para as redes e para o arquivo da igreja.",
      checklist: {
        antes: [
          "Carregar a bateria e conferir o cartão de memória",
          "Limpar a lente e testar a câmera com a luz do culto",
          "Perguntar à liderança se haverá batismo, apresentação de criança ou outro momento especial"
        ],
        durante: [
          "Fotografar louvor, pregação e igreja sem atrapalhar ninguém",
          "Não usar flash durante a oração",
          "Pegar fotos de pessoas, não só do palco"
        ],
        depois: [
          "Selecionar as melhores fotos",
          "Enviar para a pasta da equipe e avisar no grupo"
        ]
      }
    },
    storymaker: {
      nome: "Storymaker",
      chegadaMin: 30,
      descricao: "Mostra o culto em tempo real nos stories do Instagram da igreja.",
      checklist: {
        antes: [
          "Carregar o celular e liberar espaço na memória",
          "Confirmar o acesso ao Instagram da igreja",
          "Postar o story de \"hoje tem culto\" com o horário"
        ],
        durante: [
          "Gravar trechos curtos do louvor e da pregação",
          "Postar os stories ao longo do culto, não tudo no final",
          "Repostar os stories em que a igreja foi marcada"
        ],
        depois: [
          "Fechar os stories com um resumo do culto",
          "Enviar os melhores vídeos para a pasta da equipe"
        ]
      }
    },
    suporte: {
      nome: "Suporte",
      chegadaMin: 30,
      descricao: "Apoia o fotógrafo e o storymaker nos cultos com mais movimento.",
      checklist: {
        antes: [
          "Combinar com o fotógrafo e o storymaker o que cada um vai cobrir",
          "Levar baterias, carregador e power bank extras"
        ],
        durante: [
          "Cobrir os ângulos e momentos que os outros não estão pegando",
          "Ajudar a repostar marcações e responder o que for preciso"
        ],
        depois: [
          "Ajudar a juntar e organizar fotos e vídeos na pasta da equipe"
        ]
      }
    }
  },

  equipe: ["Bernardo", "Elisson", "Gustavo", "Nubia", "Sabrina", "Tainá", "Vitor"],

  avisos: [
    "Chegue no horário da sua função para combinar os momentos importantes com a liderança.",
    "Use roupa escura e discreta, para não chamar atenção enquanto fotografa ou grava.",
    "Não vai conseguir servir? Combine a troca com alguém da equipe e avise a Sabrina ou o Elisson com antecedência."
  ],

  meses: {
    "2026-12": [
      { data: "2026-12-01", horario: "19:00", culto: "Culto de Fé & Milagres",  equipe: { fotografo: "Vitor" } },
      { data: "2026-12-05", horario: "18:30", culto: "Arena Jovem",  equipe: { fotografo: "Vitor", storymaker: "Nubia" } },
      { data: "2026-12-06", horario: "18:30", culto: "Culto da Família", equipe: { fotografo: "Elisson", storymaker: "Sabrina" } },
      { data: "2026-12-08", horario: "19:00", culto: "Culto de Fé & Milagres",  equipe: { storymaker: "Bernardo" } },
      { data: "2026-12-12", horario: "18:30", culto: "Arena Jovem",  equipe: { fotografo: "Tainá", storymaker: "Gustavo" } },
      { data: "2026-12-13", horario: "18:30", culto: "Culto da Família", equipe: { fotografo: "Tainá", storymaker: "Bernardo" } },
      { data: "2026-12-15", horario: "19:00", culto: "Culto de Fé & Milagres",  equipe: { storymaker: "Sabrina" } },
      { data: "2026-12-16", horario: "", culto: "Thanksgiving",  equipe: { fotografo: "Elisson", storymaker: "Sabrina" } },
      { data: "2026-12-19", horario: "18:30", culto: "Arena Jovem",  equipe: { fotografo: "Vitor", storymaker: "Nubia" } },
      { data: "2026-12-20", horario: "18:30", culto: "Culto da Família", equipe: { fotografo: "Elisson", storymaker: "Sabrina", suporte: "Vitor" } },
      { data: "2026-12-22", horario: "19:00", culto: "Culto de Fé & Milagres",  equipe: { fotografo: "Tainá" } },
      { data: "2026-12-26", horario: "18:30", culto: "Arena Jovem",  equipe: { fotografo: "Gustavo", storymaker: "Nubia" } },
      { data: "2026-12-27", horario: "18:30", culto: "Culto da Família", equipe: { fotografo: "Gustavo", storymaker: "Bernardo" } },
      { data: "2026-12-31", horario: "10:00", culto: "Culto da Virada",  equipe: { fotografo: "Elisson", storymaker: "Nubia", suporte: "Sabrina" } }
    ]
  }
};
