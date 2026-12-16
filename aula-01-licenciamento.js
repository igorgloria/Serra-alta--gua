/* Aula 01 autoral. */
const LIC_REFS = {
  "L": [
    "Lei 15.190/2025 — redação atualizada, Câmara dos Deputados",
    "https://www2.camara.leg.br/legin/fed/lei/2025/lei-15190-8-agosto-2025-797833-normaatualizada-pl.html"
  ],
  "L2": [
    "Lei 15.300/2025 — licenciamento ambiental especial",
    "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15300.htm"
  ],
  "LC": [
    "LC 140/2011 — competências e cooperação",
    "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp140.htm"
  ],
  "CF": [
    "Constituição Federal, art. 225",
    "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm"
  ],
  "PN": [
    "PNMA — Lei 6.938/1981",
    "https://www.planalto.gov.br/ccivil_03/leis/l6938compilada.htm"
  ],
  "C": [
    "CETESB — Portal de licenciamento",
    "https://licenciamento.cetesb.sp.gov.br/"
  ],
  "F": [
    "CETESB — Fases do licenciamento (material institucional anterior à Lei Geral)",
    "https://licenciamento.cetesb.sp.gov.br/cetesb/fases.asp"
  ],
  "A": [
    "CETESB — Manual de estudos ambientais com AIA",
    "https://repositorio.cetesb.sp.gov.br/items/dc040415-814a-4652-96e3-8fc7c77e7447/full"
  ],
  "E": [
    "CETESB — Atividades e empreendimentos sujeitos a licenciamento",
    "https://licenciamento.cetesb.sp.gov.br/cetesb/atividades_empreendimentos.asp"
  ],
  "CON": [
    "CONAMA — acervo de resoluções, pesquisar 01/1986, 09/1987 e 237/1997",
    "https://conama.mma.gov.br/"
  ],
  "S": [
    "SNUC — Lei 9.985/2000",
    "https://www.planalto.gov.br/ccivil_03/leis/l9985.htm"
  ],
  "D": [
    "CETESB — Legislação estadual, decretos",
    "https://licenciamento.cetesb.sp.gov.br/legislacao/estadual/decretos/decretos.asp"
  ],
  "STF": [
    "Senado — adiamento do julgamento sobre a Lei Geral, 26/08/2026",
    "https://www12.senado.leg.br/radio/1/noticia/2026/08/26/lei-sobre-licenciamento-ambiental-tem-julgamento-adiado-pelo-stf"
  ],
  "V": [
    "Palestra: Lei Geral do Licenciamento Ambiental — Talden Farias (21/01/2026)",
    "https://www.youtube.com/watch?v=FIehRPEaUcQ"
  ],
  "V2": [
    "Lei Geral do Licenciamento Ambiental — Aula Magna (2025, anterior às alterações de dezembro)",
    "https://www.youtube.com/watch?v=ijFWLDAMvqs"
  ],
  "VP": [
    "Valor Ambiental — canal; procurar passo a passo PLA CETESB (vídeo antigo, interface e legislação podem ter mudado)",
    "https://www.youtube.com/channel/UCt2UjqzJG1J1Aj4rtIhCxIg"
  ]
};
const LIC_AULA = {
  "1": {
    "lead": "Aula 01 • Licenciamento Ambiental",
    "intro": "Objetivo: dominar a lógica do licenciamento, a legislação federal e a prática paulista, reconhecendo a diferença entre o regime histórico das resoluções CONAMA e a Lei Geral exigida no concurso. Material autoral, não afiliado ao Estratégia Concursos.",
    "sections": [
      [
        "Como estudar esta aula",
        "Comece pelos itens 1.1–1.3 para compreender o instrumento, avance para 1.4–1.6 para dominar o procedimento e as competências, e finalize 1.7–1.9 com a atuação técnica. Leia a lei seca em paralelo com os itens 25.2, 25.8, 25.9, 25.10, 25.11 e 25.22. O edital fixa como referência normativa a data de sua publicação, ressalvadas as hipóteses de normas supervenientes nele previstas."
      ],
      [
        "Linha do tempo normativa",
        "1981: PNMA; 1986: CONAMA 01 (AIA); 1987: CONAMA 09 (audiência); 1988: Constituição; 1997: CONAMA 237; 2011: LC 140; 2025: Lei Geral 15.190, promulgação de dispositivos vetados e Lei 15.300. A Lei Geral entrou em vigor após vacância de 180 dias, em fevereiro de 2026. Para questões antigas, observe o marco normativo do enunciado; para a prova atual, confira as redações vigentes pertinentes."
      ],
      [
        "Foco FCC",
        "No caderno Civil tipo 005 de 2024, as questões 33, 34 e 41 tratam de competência, estudo ambiental e LP. A questão 42 avalia a finalidade preventiva da AIA. Isso é evidência de cobrança na Civil, não prova de repetição em Mecânica nem estimativa confiável de frequência."
      ]
    ],
    "table": {
      "headers": [
        "Eixo",
        "O que dominar"
      ],
      "rows": [
        [
          "Conceitual",
          "Instrumento × ato; prevenção; enquadramento"
        ],
        [
          "Processual",
          "TR, estudo, análise, decisão e acompanhamento"
        ],
        [
          "Normativo",
          "LC 140 e Lei Geral; modalidades, prazos e órgãos envolvidos"
        ],
        [
          "Aplicado",
          "Exemplos industriais, condicionantes e interpretação de estudos"
        ]
      ]
    },
    "diagram": [
      [
        "Enquadrar",
        "Atividade e local"
      ],
      [
        "Estudar",
        "Impactos e alternativas"
      ],
      [
        "Decidir",
        "Licença e condições"
      ],
      [
        "Acompanhar",
        "Controle e fiscalização"
      ]
    ],
    "tips": [
      "A Lei 15.190/2025 não deve ser estudada somente pela versão sancionada em agosto de 2025: há dispositivos promulgados posteriormente e alterações da Lei 15.300/2025.",
      "Há ações judiciais relativas à Lei Geral; não confunda contestação com suspensão automática. Confira decisões e eventual retificação do edital."
    ],
    "quiz": [
      [
        "Qual é a ordem de estudo recomendada?",
        "Conceitos, enquadramento, procedimento/licenças, competência, estudos e análise. Não é uma sequência legal obrigatória, mas um roteiro didático."
      ]
    ],
    "refs": [
      "L",
      "L2",
      "LC",
      "PN",
      "CF",
      "A",
      "STF"
    ],
    "videos": [
      "V",
      "V2",
      "VP"
    ]
  },
  "1.1": {
    "lead": "Conceitos e distinções fundamentais",
    "intro": "Licenciamento ambiental é um procedimento administrativo de avaliação de atividades ou empreendimentos que usam recursos ambientais, podem poluir ou degradar. Não é uma certificação de sustentabilidade, nem uma garantia de inexistência de dano.",
    "sections": [
      [
        "O instrumento na PNMA",
        "A PNMA reúne instrumentos distintos: padrões de qualidade, zoneamento, avaliação de impactos, licenciamento e revisão de atividades potencialmente poluidoras, entre outros. A AIA fornece evidências à decisão; licenciar é decidir administrativamente com base no enquadramento e nas exigências aplicáveis."
      ],
      [
        "Licença, autorização e condicionante",
        "Licença ambiental é o ato que fixa condições para a atividade na modalidade pertinente. Autorizações tratam de objetos específicos, como vegetação e fauna, e podem integrar a licença nas hipóteses legais. Condicionantes traduzem medidas exigíveis relacionadas aos impactos e devem ter justificativa técnica e nexo causal. Outorga de uso de recursos hídricos é instrumento distinto."
      ],
      [
        "Aspecto, impacto e controle",
        "Aspecto ambiental é uma interação da atividade com o ambiente: emissão de gases, captação de água, descarte de efluente, ruído. Impacto é a alteração resultante, como aumento de concentração de poluentes ou incômodo à população. Controle é a intervenção que previne ou reduz a alteração. Exemplo: forno → emissão de MP → piora da qualidade do ar → filtro adequado e monitoramento."
      ],
      [
        "Princípios e responsabilidade",
        "Prevenção atua sobre riscos conhecidos; precaução orienta a decisão diante de incerteza relevante sobre dano. Poluidor-pagador não compra direito de poluir: orienta a internalização dos custos ambientais. Uma licença válida não exclui obrigação de reparar danos, nem substitui fiscalização."
      ]
    ],
    "table": {
      "headers": [
        "Instrumento",
        "Papel",
        "Exemplo"
      ],
      "rows": [
        [
          "Licenciamento",
          "Processo",
          "Análise da implantação industrial"
        ],
        [
          "Licença",
          "Ato administrativo",
          "LI para instalar controles"
        ],
        [
          "Estudo",
          "Subsídio técnico",
          "EIA ou RAP"
        ],
        [
          "Condicionante",
          "Obrigação verificável",
          "Medir emissão conforme frequência"
        ],
        [
          "Outorga",
          "Direito de uso hídrico",
          "Captação conforme vazão autorizada"
        ]
      ]
    },
    "diagram": [
      [
        "Aspecto",
        "Emissão de MP"
      ],
      [
        "Impacto",
        "Alteração do ar"
      ],
      [
        "Controle",
        "Filtro de mangas"
      ],
      [
        "Evidência",
        "Medições"
      ]
    ],
    "tips": [
      "Estudo ambiental não é licença; a licença não é o processo.",
      "Licenciamento não substitui todos os demais atos administrativos. Art. 17 da Lei Geral distingue tramitação e dever de cumprir outras exigências.",
      "Não confunda responsabilidade civil ambiental objetiva com requisitos de responsabilização penal."
    ],
    "quiz": [
      [
        "V ou F: o EIA é o ato administrativo que autoriza a instalação.",
        "Falso. EIA é estudo; a LI é a licença do rito trifásico que autoriza a instalação."
      ],
      [
        "V ou F: licença válida elimina a obrigação de reparar eventual dano.",
        "Falso. As responsabilidades ambientais continuam aplicáveis."
      ],
      [
        "Uma indústria gera efluente; a redução de oxigênio dissolvido no rio é aspecto ou impacto?",
        "Impacto. A geração e o lançamento de efluente constituem aspectos da atividade."
      ]
    ],
    "refs": [
      "L",
      "PN",
      "CF",
      "C",
      "CON"
    ],
    "videos": [
      "V"
    ]
  },
  "1.2": {
    "lead": "Finalidade: prevenção e decisão ambiental",
    "intro": "O objetivo do licenciamento é incorporar a variável ambiental às decisões de implantação, operação e desativação, reduzindo riscos e verificando a compatibilidade do projeto com as normas aplicáveis.",
    "sections": [
      [
        "Prevenção, alternativas e limites",
        "Avaliar antes de implantar evita situações nas quais a única solução restante é a reparação. A análise locacional pode deslocar uma obra de área sensível; a alternativa tecnológica pode evitar um processo mais poluidor. A licença não tem como finalidade principal arrecadar taxas, financiar empreendimentos ou simplesmente legalizar projetos prontos."
      ],
      [
        "Hierarquia de medidas",
        "Identifique inicialmente medidas preventivas (evitar o impacto). Para impactos não evitáveis, proponha mitigação, recuperação quando cabível e compensação dos impactos residuais segundo o instrumento jurídico pertinente. Compensação não é autorização irrestrita para causar dano."
      ],
      [
        "Acompanhamento durante a operação",
        "Exigências de operação podem estabelecer padrões de desempenho, registros, monitoramento, manutenção, comunicação de ocorrências e medidas corretivas. A análise deve considerar impactos relevantes e associar obrigações aos efeitos do empreendimento."
      ],
      [
        "Exemplo de engenharia mecânica",
        "Na implantação de uma unidade de pintura, a análise pode comparar técnicas com menor uso de solvente, prever captação localizada, tratamento dos vapores, controle de fontes de ignição e monitoramento. O técnico precisa avaliar a efetividade do sistema, e não apenas a existência do equipamento."
      ]
    ],
    "diagram": [
      [
        "Evitar",
        "Escolha de alternativa"
      ],
      [
        "Minimizar",
        "Controle na fonte"
      ],
      [
        "Recuperar",
        "Restaurar quando cabível"
      ],
      [
        "Compensar",
        "Impactos residuais"
      ]
    ],
    "tips": [
      "Prevenção é anterior ao dano; reparação é posterior.",
      "AIA e licenciamento se relacionam, mas não são sinônimos.",
      "Condicionantes devem guardar relação com impactos atribuíveis à atividade."
    ],
    "quiz": [
      [
        "V ou F: a função preventiva da AIA depende de o empreendimento já estar em operação.",
        "Falso. A avaliação deve subsidiar a decisão antes de implantar."
      ],
      [
        "Alterar o traçado para evitar uma nascente é qual tipo de medida?",
        "Preventiva: evita o impacto em vez de compensá-lo."
      ],
      [
        "Uma licença tem como objetivo garantir retorno financeiro ao empreendedor?",
        "Não. O foco é a avaliação e o controle ambiental."
      ]
    ],
    "history": [
      [
        "42 • Civil 2024, p. 9",
        "O examinador pede o objetivo central da AIA. A alternativa D expressa a antecipação e avaliação dos impactos. Comentário técnico, sem consulta ao gabarito definitivo."
      ]
    ],
    "refs": [
      "L",
      "CF",
      "PN",
      "A"
    ],
    "videos": [
      "V",
      "V2"
    ]
  },
  "1.3": {
    "lead": "Aplicação e enquadramento de atividades",
    "intro": "Antes de escolher a licença, determine se a atividade está sujeita a licenciamento e qual ente tem atribuição para conduzi-lo. O potencial de impacto, a localização, a natureza e o porte são elementos de enquadramento.",
    "sections": [
      [
        "Regra e exceções",
        "As tipologias definidas pelas autoridades competentes orientam a sujeição. Leia os arts. 4º e 8º–12 da Lei Geral, inclusive hipóteses de não sujeição e regimes específicos. A lista de atividades, os requisitos de dispensa e as exceções devem ser consultados na redação aplicável, não inferidos apenas do tamanho do empreendimento."
      ],
      [
        "Casos para comparar",
        "Implantar uma fábrica, ampliar capacidade de processo, alterar combustível ou operar fonte existente são situações distintas. Uma modificação que altera o enquadramento pode exigir providência diferente de uma alteração que não incrementa os impactos avaliados. A lei prevê comunicação prévia em hipótese específica de mudança operacional (art. 5º, §5º); não generalize essa regra a qualquer ampliação."
      ],
      [
        "Dispensa não é licença",
        "A não sujeição ou dispensa do licenciamento não desobriga o empreendedor de cumprir padrões ambientais, regras de intervenção em vegetação, uso do solo, outorga ou outras exigências incidentes. LAC, por sua vez, continua sendo modalidade de licença, não uma dispensa."
      ],
      [
        "Prática paulista",
        "Consulte as tipologias da CETESB e a legislação estadual (Lei 997/1976 e Decreto 8.468/1976, com alterações). Verifique também o local e o órgão competente. O portal institucional pode conter explicações anteriores à Lei Geral: utilize-o para entender a prática, confrontando a lei posterior."
      ]
    ],
    "table": {
      "headers": [
        "Situação",
        "Pergunta a responder"
      ],
      "rows": [
        [
          "Novo empreendimento",
          "Está enquadrado em tipologia licenciável?"
        ],
        [
          "Ampliação",
          "Altera porte, natureza ou potencial de impacto?"
        ],
        [
          "Atividade dispensada",
          "Quais deveres ambientais continuam?"
        ],
        [
          "Operação existente irregular",
          "Há procedimento de regularização cabível?"
        ],
        [
          "LAC",
          "Preenche todos os requisitos da modalidade?"
        ]
      ]
    },
    "diagram": [
      [
        "Caracterizar",
        "Porte + natureza"
      ],
      [
        "Localizar",
        "Sensibilidade"
      ],
      [
        "Enquadrar",
        "Tipologia e impacto"
      ],
      [
        "Definir",
        "Competência e rito"
      ]
    ],
    "tips": [
      "Não confunda baixo impacto, baixo potencial poluidor e pequeno porte.",
      "Atividade dispensada não é atividade livre de responsabilidade ambiental.",
      "Não presuma que LAC é admissível em todo empreendimento pequeno."
    ],
    "quiz": [
      [
        "Uma dispensa permite lançar efluente fora dos padrões?",
        "Não. Os padrões e demais deveres aplicáveis subsistem."
      ],
      [
        "O porte sozinho determina o estudo exigido?",
        "Não. Localização, natureza, potencial poluidor e impactos esperados também importam."
      ],
      [
        "LAC e dispensa são juridicamente equivalentes?",
        "Não. LAC é uma licença."
      ]
    ],
    "refs": [
      "L",
      "LC",
      "E",
      "C",
      "D"
    ],
    "videos": [
      "V",
      "VP"
    ]
  },
  "1.4": {
    "lead": "Etapas e fluxo do procedimento",
    "intro": "O rito ordinário trifásico separa avaliação de viabilidade, autorização de instalação e autorização de operação. A Lei Geral prevê outras modalidades, portanto o esquema abaixo é referência para o rito ordinário, não uma obrigação universal.",
    "sections": [
      [
        "Início e escopo",
        "O interessado caracteriza o empreendimento e protocola solicitação conforme enquadramento. A autoridade define estudo e informações necessárias; o termo de referência (TR) delimita o conteúdo esperado. Um estudo bem delimitado evita lacunas sobre localização, alternativas e impactos."
      ],
      [
        "LP: viabilidade",
        "Avalia o projeto conceitual e a compatibilidade ambiental de localização e concepção. O resultado pode incluir condicionantes para detalhamento e implementação. A LP não autoriza por si só o início das obras do rito trifásico."
      ],
      [
        "LI: instalação",
        "A análise passa do conceito para o projeto de engenharia e programas de controle. O interessado demonstra o atendimento das exigências pertinentes da fase anterior. A LI autoriza a instalação nos termos definidos e pode autorizar teste operacional ou de sistemas de controle, conforme art. 5º, §3º."
      ],
      [
        "LO: operação e pós-licença",
        "Verifica se as condições exigidas foram atendidas e se os controles estão adequados à operação. Após emissão, seguem monitoramento, fiscalização e renovação; alterações e desativação devem ser tratadas conforme o regime aplicável. O protocolo de pedido inicial não equivale à emissão de licença."
      ],
      [
        "Prazos: não misture relógios",
        "Diferencie prazo de análise administrativa, validade da licença e antecedência de renovação. A Lei Geral prevê prazos máximos de análise no art. 47, dependentes da modalidade e do estudo. Leia a tabela legal; complementações e outras hipóteses possuem regras próprias. O decurso do prazo não é autorização tácita."
      ]
    ],
    "diagram": [
      [
        "TR / estudos",
        "Caracterização"
      ],
      [
        "LP",
        "Viabilidade"
      ],
      [
        "LI",
        "Obras e controle"
      ],
      [
        "LO",
        "Operação"
      ],
      [
        "Pós-licença",
        "Monitorar e renovar"
      ]
    ],
    "table": {
      "headers": [
        "Marco",
        "Evidência típica",
        "Não confundir"
      ],
      "rows": [
        [
          "LP",
          "Estudo ambiental",
          "Permissão para obras"
        ],
        [
          "LI",
          "PBA, projeto e cumprimento de condições",
          "Operação comercial irrestrita"
        ],
        [
          "LO",
          "Relatório de cumprimento e controle",
          "Fim da fiscalização"
        ]
      ]
    },
    "tips": [
      "Nem todo procedimento tem três licenças separadas.",
      "Audiência pública é mecanismo de participação, não licença.",
      "Uma LP não substitui uma LI."
    ],
    "quiz": [
      [
        "O órgão examina a localização proposta antes do projeto executivo. Qual licença do rito ordinário?",
        "LP."
      ],
      [
        "V ou F: toda LI automaticamente autoriza operação comercial.",
        "Falso. Testes podem ser autorizados nos limites legais; a operação ordinária depende da licença pertinente."
      ],
      [
        "O vencimento do prazo de análise autoriza automaticamente a atividade?",
        "Não. Prazo administrativo não é licença tácita."
      ]
    ],
    "history": [
      [
        "41 • Civil 2024, p. 9",
        "O enunciado descreve avaliação inicial de viabilidade e primeiras condicionantes. Resposta técnica: C, emissão da LP. A descrição é conceitual e permanece relevante no rito trifásico."
      ]
    ],
    "refs": [
      "L",
      "LC",
      "F",
      "A"
    ],
    "videos": [
      "VP",
      "V"
    ]
  },
  "1.5": {
    "lead": "Modalidades, validade e renovação das licenças",
    "intro": "A Lei 15.190/2025 enumera sete licenças no art. 5º. Esse ponto merece estudo por comparação, porque a FCC pode explorar a troca de siglas, fases, estudos e prazos.",
    "sections": [
      [
        "LP, LI, LO e simplificação",
        "LP, LI e LO separam as fases no procedimento ordinário. O procedimento simplificado pode reunir duas fases, como LP/LI ou LI/LO, ou ocorrer em fase única. LAU reúne avaliação e autorização conforme o caso; LAC opera por adesão a requisitos e compromissos previamente definidos nos casos permitidos."
      ],
      [
        "LOC e LAE",
        "LOC é instrumento de regularização corretiva de atividade em operação nas condições legais; não é anistia automática. LAE trata de empreendimentos estratégicos e tem disciplina complementar na Lei 15.300/2025, inclusive prazo de análise específico. Não confunda LAE com dispensa de estudo ambiental."
      ],
      [
        "Documentos de suporte",
        "A lei associa LP e LAE ao EIA ou outro estudo conforme TR; LI ao PBA, projeto e cumprimento de condicionantes; LO ao relatório de cumprimento; LAU e LOC a RCA/PCA conforme o caso; LAC ao RCE. Essas associações devem ser estudadas junto às hipóteses de enquadramento."
      ],
      [
        "Validade (art. 6º) e renovação (art. 7º)",
        "As faixas de validade do texto atualizado estão na tabela abaixo. Solicitar renovação com antecedência mínima de 120 dias prorroga a validade até a decisão definitiva, nos termos da lei. Não confunda essa prorrogação com renovação automática por igual período, que tem requisitos adicionais. As regras históricas da CONAMA 237 são diferentes; identifique a base normativa da questão."
      ]
    ],
    "table": {
      "headers": [
        "Licença",
        "Função resumida",
        "Validade (Lei Geral, art. 6º)"
      ],
      "rows": [
        [
          "LP",
          "Viabilidade",
          "3–6 anos"
        ],
        [
          "LI e LP/LI",
          "Instalação / fase conjunta",
          "3–6 anos"
        ],
        [
          "LO, LAU, LI/LO, LOC, LAE",
          "Operação, fase única, correção ou especial",
          "5–10 anos*"
        ],
        [
          "LAC",
          "Adesão e compromisso",
          "5–10 anos"
        ]
      ]
    },
    "tips": [
      "*O art. 6º, §1º prevê ajuste da faixa do inciso III para empreendimentos com duração inferior. Não há licença por prazo indeterminado nas hipóteses do §2º.",
      "CONAMA 237/1997, art. 18 (regime histórico): LP até 5 anos, LI até 6, LO de 4 a 10. A Lei Geral não reproduz essas faixas.",
      "Renovação com antecedência ≥120 dias não significa concessão automática de nova licença."
    ],
    "quiz": [
      [
        "Qual a faixa de validade da LP pela Lei Geral? A) até 5 anos B) 3–6 anos C) 5–10 anos D) prazo indeterminado.",
        "B. Art. 6º, I. A alternativa A remete à regra histórica da CONAMA 237."
      ],
      [
        "Pedir renovação 120 dias antes do vencimento produz qual efeito?",
        "Prorrogação da validade até manifestação definitiva da autoridade, conforme art. 7º."
      ],
      [
        "Qual modalidade destina-se à regularização corretiva da operação?",
        "LOC, observados os requisitos legais."
      ],
      [
        "Qual documento o art. 5º associa à LAC?",
        "RCE, Relatório de Caracterização do Empreendimento."
      ]
    ],
    "history": [
      [
        "41 • Civil 2024, p. 9",
        "Resposta técnica C (LP), não LI nem LO. O caderno é anterior às novas faixas da Lei Geral."
      ]
    ],
    "refs": [
      "L",
      "L2",
      "CON",
      "F"
    ],
    "videos": [
      "V",
      "V2"
    ]
  },
  "1.6": {
    "lead": "Competência: União, estados e municípios",
    "intro": "A Constituição estabelece atribuições comuns de proteção ambiental. A LC 140/2011 organiza a cooperação e distribui o licenciamento administrativo. Não determine a competência apenas pela quantidade de municípios afetados.",
    "sections": [
      [
        "União: art. 7º, XIV",
        "Estude hipóteses federais: empreendimentos em país limítrofe conjuntamente com o Brasil, mar territorial/plataforma continental/ZEE marítima, terras indígenas, unidades de conservação federais exceto APA, dois ou mais estados, caráter militar conforme exceções, material radioativo/energia nuclear e tipologias definidas em ato federal. Na prática, o Ibama exerce o licenciamento federal nos casos de sua atribuição."
      ],
      [
        "Estados: art. 8º, XIV e XV",
        "O estado licencia as atividades que não sejam atribuídas à União ou ao município, além das hipóteses relativas a unidades de conservação estaduais, exceto APA. Em São Paulo, a CETESB é referência para licenciamento estadual. A localização em dois municípios de um mesmo estado não basta para concluir que a competência é federal."
      ],
      [
        "Municípios: art. 9º, XIV",
        "Licenciam impactos locais conforme tipologia definida pelo conselho estadual de meio ambiente, considerando porte, potencial poluidor e natureza; também empreendimentos em UC municipal exceto APA, observadas as demais regras. APA é exceção ao critério de competência baseado no ente instituidor da UC (art. 12)."
      ],
      [
        "Cooperação e fiscalização",
        "O licenciamento é conduzido por um único ente (art. 13), sem impedir manifestações de outros entes. Atuação supletiva significa assumir a atribuição nas hipóteses previstas; subsidiária é apoio solicitado pelo ente competente. Fiscalização ambiental continua sendo atribuição comum, com regras de prevalência e comunicação: estudar art. 17 da LC 140 e art. 65 da Lei Geral e jurisprudência pertinente."
      ],
      [
        "Caso de prova",
        "Uma atividade está integralmente em São Paulo e cruza dois municípios, mas localiza-se em terra indígena. A hipótese específica federal prevalece sobre a inferência de competência estadual. Funai atua no âmbito de sua competência, mas não se torna órgão licenciador por esse motivo."
      ]
    ],
    "table": {
      "headers": [
        "Hipótese",
        "Ente em regra",
        "Atenção"
      ],
      "rows": [
        [
          "Terra indígena",
          "União",
          "Não é Funai"
        ],
        [
          "Dois ou mais estados",
          "União",
          "Não confundir com municípios"
        ],
        [
          "UC federal / estadual / municipal",
          "Ente instituidor",
          "Exceto APA; demais hipóteses também se aplicam"
        ],
        [
          "Impacto local",
          "Município",
          "Tipologia estadual"
        ],
        [
          "Sem hipótese federal ou municipal",
          "Estado",
          "Competência residual"
        ]
      ]
    },
    "diagram": [
      [
        "Hipótese federal?",
        "Art. 7º → União"
      ],
      [
        "Hipótese municipal?",
        "Art. 9º → município"
      ],
      [
        "Residual",
        "Art. 8º → estado"
      ]
    ],
    "tips": [
      "A figura é uma triagem didática, não substitui todos os critérios da LC 140.",
      "Supletiva substitui; subsidiária apoia.",
      "Licenciamento por um ente não significa fiscalização exclusiva."
    ],
    "quiz": [
      [
        "Uma instalação em terra indígena dentro de um único estado será licenciada, em regra, por quem?",
        "União, normalmente Ibama; LC 140, art. 7º, XIV."
      ],
      [
        "Dois municípios no mesmo estado implicam sempre licenciamento federal?",
        "Não. A hipótese federal de localização em mais de um estado é diferente."
      ],
      [
        "O município não possui órgão ambiental capacitado nem conselho de meio ambiente. Qual conceito descreve a atuação do ente substituto nas condições legais?",
        "Atuação supletiva, conforme LC 140 art. 15."
      ],
      [
        "Apoio técnico solicitado pelo ente responsável é supletivo ou subsidiário?",
        "Subsidiário."
      ]
    ],
    "history": [
      [
        "33 • Civil 2024, p. 8",
        "A FCC situa o empreendimento em terra indígena dividida entre municípios do mesmo estado. Resposta técnica: B (Ibama), e não Funai. A questão cita CONAMA 237; a LC 140 mantém a hipótese federal de terra indígena."
      ]
    ],
    "refs": [
      "LC",
      "L",
      "CON",
      "CF"
    ],
    "videos": [
      "V",
      "V2"
    ]
  },
  "1.7": {
    "lead": "Estudos ambientais: escolha, estrutura e aplicação",
    "intro": "O estudo é o suporte técnico da decisão, escolhido conforme magnitude e características dos impactos. A Constituição exige estudo prévio de impacto ambiental para obra ou atividade potencialmente causadora de significativa degradação, com publicidade.",
    "sections": [
      [
        "EIA e RIMA",
        "EIA inclui caracterização, alternativas tecnológicas e locacionais, diagnóstico, prognóstico, identificação e avaliação de impactos, medidas, riscos quando exigidos, programas de monitoramento e conclusão. RIMA comunica os resultados em linguagem acessível e deve ser produzido a partir do EIA. Consulte arts. 29–30 da Lei Geral e CONAMA 01/1986."
      ],
      [
        "RAP e EAS na prática paulista",
        "O manual CETESB apresenta RAP (Relatório Ambiental Preliminar) e EAS (Estudo Ambiental Simplificado) como instrumentos para aprofundamentos diferentes conforme impactos. Não são sinônimos de EIA, e a escolha não cabe arbitrariamente ao empreendedor. TR e roteiros institucionais orientam conteúdo."
      ],
      [
        "Outros documentos",
        "RCA caracteriza a atividade e o ambiente e subsidia avaliação; PCA organiza medidas de controle; PBA detalha programas ambientais em nível de execução; RCE fornece caracterização para a LAC. Denominações e exigências dependem da modalidade e do órgão. EIV pertence ao planejamento urbano e não substitui automaticamente o EIA."
      ],
      [
        "Áreas de estudo",
        "ADA (área diretamente afetada) corresponde à intervenção física; AID (influência direta) abrange efeitos diretos e AII (influência indireta) abrange efeitos indiretos conforme receptor e método. Não são círculos de raio universal. Uma ferrovia tem área de intervenção estreita, mas efeitos de ruído, drenagem, tráfego e fauna podem atingir áreas distintas."
      ],
      [
        "Diagnóstico × prognóstico",
        "Diagnóstico registra condições de referência do meio físico, biótico e socioeconômico. Prognóstico estima os cenários com e sem empreendimento. Programas traduzem medidas em tarefas, parâmetros, responsáveis e acompanhamento."
      ]
    ],
    "table": {
      "headers": [
        "Documento",
        "Uso principal"
      ],
      "rows": [
        [
          "TR",
          "Define escopo e requisitos do estudo"
        ],
        [
          "EIA / RIMA",
          "Impacto significativo / comunicação pública"
        ],
        [
          "RAP / EAS",
          "Estudos de diferentes complexidades conforme enquadramento CETESB"
        ],
        [
          "RCA / PCA",
          "Caracterização / planejamento do controle"
        ],
        [
          "PBA",
          "Detalhamento de programas ambientais"
        ],
        [
          "RCE",
          "Caracterização para procedimento LAC"
        ],
        [
          "EIV",
          "Impacto de vizinhança; instrumento urbanístico"
        ]
      ]
    },
    "diagram": [
      [
        "Diagnóstico",
        "Linha de base"
      ],
      [
        "Alternativas",
        "Com / sem projeto"
      ],
      [
        "Prognóstico",
        "Impactos previstos"
      ],
      [
        "Programas",
        "Controle e monitoramento"
      ]
    ],
    "tips": [
      "Todo EIA deve gerar RIMA; nem todo licenciamento exige EIA.",
      "RAP não é universalmente obrigatório. A questão antiga 34 tem formulação abrangente: não extrapole sua alternativa para todos os casos.",
      "Área de influência depende de receptor e impacto, não só distância."
    ],
    "quiz": [
      [
        "Qual documento comunica conclusões do EIA ao público?",
        "RIMA."
      ],
      [
        "Um empreendimento de significativo impacto pode trocar EIA por EAS por preferência do empreendedor?",
        "Não."
      ],
      [
        "Qual documento detalha programas de implementação?",
        "PBA, conforme a modalidade e o TR."
      ],
      [
        "Qual a diferença entre diagnóstico e prognóstico?",
        "Diagnóstico retrata o estado de referência; prognóstico estima a evolução em cenários futuros."
      ]
    ],
    "history": [
      [
        "34 • Civil 2024, p. 8",
        "Entre as alternativas PCA, LP, LO, EIV e RAP, a única que corresponde ao estudo ambiental preliminar indicado no contexto é RAP (E, interpretação técnica). O enunciado é genérico; não trate RAP como exigência universal. Não foi conferido o gabarito definitivo."
      ]
    ],
    "refs": [
      "A",
      "CF",
      "L",
      "CON",
      "C"
    ],
    "videos": [
      "VP",
      "V"
    ]
  },
  "1.8": {
    "lead": "Análise técnica: do estudo à decisão",
    "intro": "O analista verifica se os dados sustentam a avaliação, se os impactos foram corretamente identificados e se as medidas propostas são suficientes e verificáveis. A análise deve fundamentar a decisão e identificar lacunas, não se limitar a conferir se os documentos foram anexados.",
    "sections": [
      [
        "Checklist técnico de entrada",
        "Confira responsabilidade técnica, localização georreferenciada, versão do projeto, fluxogramas produtivos, matérias-primas e consumos, fontes de poluição, dados de diagnóstico, alternativas, métodos e aderência ao TR. Avalie qualidade das medições, representatividade sazonal, incertezas, padrões aplicáveis e unidades."
      ],
      [
        "Nexo causal e condicionantes",
        "Relacione atividade, aspecto, impacto e medida; justifique tecnicamente a obrigação. Exemplo: forno emite particulado; verificar carga de entrada, eficiência de controle e emissão final. A condicionante deve ser proporcional ao impacto e permitir verificação objetiva, com frequência e método de medição definidos quando necessário."
      ],
      [
        "Balanços e parâmetros de engenharia",
        "Para uma corrente gasosa, a taxa mássica é concentração multiplicada pela vazão volumétrica, desde que expressas nas mesmas condições. A eficiência compara cargas mássicas de entrada e saída. Se as vazões forem diferentes, comparar apenas concentrações pode induzir erro. Confronte também base seca/úmida, temperatura, pressão e correção de oxigênio quando exigida."
      ],
      [
        "Exemplo resolvido",
        "Um sistema recebe 4.000 m³/h a 100 mg/m³ e descarrega 4.000 m³/h a 10 mg/m³. Entrada = 400.000 mg/h = 0,4 kg/h; saída = 40.000 mg/h = 0,04 kg/h; remoção = 90%. Uma eficiência de 90% isoladamente não prova conformidade: é preciso comparar a emissão ao limite aplicável e avaliar as condições de ensaio."
      ],
      [
        "Parecer técnico e acompanhamento",
        "Registre objeto, base normativa, informações avaliadas, critérios, análise, lacunas, conclusão e condicionantes quando pertinentes. Distinguir complementação de informações, decisão fundamentada e fiscalização posterior. Não assuma que a existência de equipamento garante funcionamento adequado."
      ]
    ],
    "math": [
      [
        "Taxa mássica (mg/h)",
        "ṁ = C · Q",
        "C em mg/m³; Q em m³/h, na mesma base de referência."
      ],
      [
        "Eficiência de remoção",
        "η = (ṁₑ − ṁₛ) / ṁₑ × 100%",
        "Aplicável quando ṁₑ > 0; use taxas mássicas coerentes."
      ]
    ],
    "diagram": [
      [
        "Fonte",
        "Dados de entrada"
      ],
      [
        "Controle",
        "Eficiência medida"
      ],
      [
        "Saída",
        "Carga residual"
      ],
      [
        "Parecer",
        "Conformidade + condições"
      ]
    ],
    "tips": [
      "Padrão de emissão e padrão de qualidade ambiental não são iguais.",
      "Medição não representativa não prova cumprimento permanente.",
      "Condicionantes genéricas ou sem nexo técnico são inadequadas."
    ],
    "quiz": [
      [
        "C = 50 mg/m³ e Q = 2.000 m³/h. Qual a taxa mássica?",
        "100.000 mg/h = 0,1 kg/h."
      ],
      [
        "Entrada 0,5 kg/h; saída 0,05 kg/h. Eficiência?",
        "90%."
      ],
      [
        "Um sistema com eficiência de 99% está necessariamente conforme o limite?",
        "Não. Compare a emissão residual às exigências normativas e condições de referência."
      ]
    ],
    "refs": [
      "A",
      "L",
      "C"
    ],
    "videos": [
      "VP"
    ]
  },
  "1.9": {
    "lead": "Órgãos intervenientes e autoridades envolvidas",
    "intro": "Diferencie a autoridade que conduz e decide o licenciamento de instituições com atribuições específicas sobre povos, patrimônio, unidades de conservação e outros bens protegidos. A Lei Geral usa a expressão autoridades envolvidas.",
    "sections": [
      [
        "Quem participa e por quê",
        "Funai atua nos temas indígenas; órgãos competentes sobre comunidades quilombolas atuam segundo sua atribuição; Iphan trata de patrimônio cultural protegido; gestores de unidades de conservação tratam dos espaços protegidos pertinentes. Órgãos gestores de recursos hídricos tratam de outorgas quando exigíveis. Nem todos se manifestam em todo processo e nem todos são autoridades envolvidas no sentido estrito da Lei Geral."
      ],
      [
        "Regra atual: arts. 42–44 e Anexo",
        "A lei estabelece critérios para encaminhamento do TR e manifestação. O art. 43 trata de terras indígenas homologadas, áreas interditadas por presença de indígenas isolados e territórios quilombolas titulados em distâncias previstas no Anexo; bens culturais na ADA ou AID sugerida; UC ou zona de amortecimento na ADA, exceto APA. O prazo para manifestação sobre o TR é de até 30 dias, prorrogável por 15 se justificado. Leia as condições completas e acompanhe decisões judiciais e normas complementares."
      ],
      [
        "Manifestação não é decisão do licenciamento",
        "O art. 42 descreve limites e efeitos da manifestação das autoridades envolvidas, incluindo não vinculação da decisão e continuidade diante da ausência no prazo, conforme redação atualizada. Isso não elimina deveres legais de proteção, nem permite ignorar atos autônomos ou direitos específicos aplicáveis, inclusive consulta quando legalmente exigida."
      ],
      [
        "Distâncias legais: interpretação",
        "As distâncias do Anexo variam conforme tipologia e região. Para implantação de ferrovias, são 8 km na Amazônia e 3 km nas demais regiões; para rodovias, 15 km e 7 km, respectivamente. Essas distâncias são critérios do dispositivo de participação, não limites universais de impacto ambiental."
      ],
      [
        "Exemplo aplicado",
        "Em uma ferrovia, a equipe precisa mapear territórios, bens protegidos, UC e zonas de amortecimento, verificar os gatilhos legais e identificar quem deve participar. A autoridade licenciadora analisa os impactos e decide o licenciamento; a entidade consultada não se torna automaticamente licenciadora."
      ]
    ],
    "table": {
      "headers": [
        "Instituição / atribuição",
        "Objeto típico",
        "Não confundir"
      ],
      "rows": [
        [
          "Funai",
          "Povos indígenas",
          "Ibama como licenciador federal"
        ],
        [
          "Órgãos quilombolas competentes",
          "Territórios e comunidades quilombolas",
          "Licenciamento por múltiplos entes"
        ],
        [
          "Iphan",
          "Patrimônio cultural",
          "Licença de operação"
        ],
        [
          "Gestor da UC",
          "Proteção da unidade",
          "Competência de licenciar automaticamente"
        ],
        [
          "Gestor de recursos hídricos",
          "Outorga",
          "Licença ambiental"
        ]
      ]
    },
    "diagram": [
      [
        "Mapear",
        "Receptores protegidos"
      ],
      [
        "Verificar",
        "Gatilhos legais"
      ],
      [
        "Consultar",
        "Órgão competente"
      ],
      [
        "Decidir",
        "Autoridade licenciadora"
      ]
    ],
    "tips": [
      "A Lei Geral alterou o tratamento procedimental de manifestações. Não memorize apenas a prática anterior.",
      "A regra de manifestação não vinculante não elimina automaticamente outros deveres jurídicos.",
      "Distância do Anexo não é sinônimo de área de influência."
    ],
    "quiz": [
      [
        "Funai é a autoridade licenciadora de todo projeto localizado em terra indígena?",
        "Não. A competência federal de licenciamento é exercida pelo órgão licenciador competente; a Funai tem atribuição própria."
      ],
      [
        "Qual órgão atua tipicamente sobre patrimônio cultural federal protegido?",
        "Iphan."
      ],
      [
        "A distância do Anexo substitui a delimitação da AID?",
        "Não. São conceitos distintos."
      ],
      [
        "Qual o prazo previsto no art. 43, §1º para manifestação sobre TR?",
        "Até 30 dias, prorrogáveis por 15 dias mediante justificativa."
      ]
    ],
    "history": [
      [
        "33 • Civil 2024, p. 8",
        "Distrator A apresenta a Funai como licenciadora. A resposta técnica é B, Ibama. A distinção entre competência e intervenção permanece importante."
      ]
    ],
    "refs": [
      "L",
      "LC",
      "S",
      "A",
      "STF"
    ],
    "videos": [
      "V",
      "V2"
    ]
  }
};
