/* Materiais V2.1 — módulo ambiental 1–5 e legislação selecionada. */
const STUDY_SOURCES = {
  "lei": [
    "Lei 15.190/2025 — Planalto, texto com alterações",
    "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15190.htm"
  ],
  "lc": [
    "LC 140/2011 — Planalto",
    "https://planalto.gov.br/ccivil_03/leis/lcp/lcp140.htm"
  ],
  "cf": [
    "Constituição Federal — art. 225",
    "https://planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm"
  ],
  "pnma": [
    "Lei 6.938/1981 — texto compilado",
    "https://www.planalto.gov.br/ccivil_03/leis/l6938compilada.htm"
  ],
  "aia": [
    "CETESB — Manual de estudos ambientais com AIA",
    "https://repositorio.cetesb.sp.gov.br/items/dc040415-814a-4652-96e3-8fc7c77e7447/full"
  ],
  "fases": [
    "CETESB — fases do licenciamento",
    "https://licenciamento.cetesb.sp.gov.br/cetesb/fases.asp"
  ],
  "snuc": [
    "Lei 9.985/2000 — SNUC",
    "https://www.planalto.gov.br/ccivil_03/leis/l9985.htm"
  ],
  "ar": [
    "MMA — padrões de qualidade do ar",
    "https://www.gov.br/mma/pt-br/assuntos/meio-ambiente-urbano-recursos-hidricos-qualidade-ambiental/qualidade-do-ar/padroes-de-qualidade-do-ar/padroes-de-qualidade-do-ar/"
  ],
  "fixas": [
    "MMA — fontes fixas",
    "https://www.gov.br/mma/pt-br/assuntos/meio-ambiente-urbano-recursos-hidricos-qualidade-ambiental/qualidade-do-ar/fontes-fixas"
  ],
  "epa": [
    "US EPA — fichas de tecnologias de controle",
    "https://www.epa.gov/catc/clean-air-technology-center-products"
  ],
  "con506": [
    "CONAMA — Resolução 506/2024 e revogações",
    "https://conama.mma.gov.br/index.php?id=756&option=com_sisconama&view=atonormativo"
  ],
  "spAr": [
    "ALESP — Decreto 59.113/2013 e alterações",
    "https://www.al.sp.gov.br/norma/?id=170057"
  ],
  "ipcc": [
    "IPCC AR6 — Síntese para formuladores de políticas",
    "https://www.ipcc.ch/report/ar6/syr/summary-for-policymakers/"
  ],
  "ipcc2": [
    "IPCC AR6 — relatórios dos grupos de trabalho",
    "https://www.ipcc.ch/assessment-report/ar6/"
  ],
  "paris": [
    "Decreto 9.073/2017 — Acordo de Paris",
    "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/decreto/d9073.htm"
  ],
  "pnmc": [
    "Lei 12.187/2009 — PNMC",
    "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/lei/l12187.htm"
  ],
  "pemc": [
    "ALESP — Lei 13.798/2009 (texto original; consultar alterações)",
    "https://www.al.sp.gov.br/repositorio/legislacao/lei/2009/original-lei-13798-09.11.2009.html"
  ],
  "clima": [
    "MMA — Plano Clima",
    "https://www.gov.br/mma/pt-br/composicao/smc/plano-clima"
  ],
  "pro": [
    "Ibama — PROCONVE",
    "https://www.gov.br/ibama/pt-br/assuntos/emissoes-e-residuos/emissoes/programa-de-controle-de-emissoes-veiculares-proconve"
  ],
  "inv": [
    "MMA — Inventário nacional de emissões veiculares",
    "https://www.gov.br/mma/pt-br/centrais-de-conteudo/publicacoes/qualidade-ambiental-e-meio-ambiente-urbano/inventario-emissoes-atmosfericas-veiculos-automotoresrodoviarios.pdf"
  ],
  "licv": [
    "Ibama — LCVM e ensaios",
    "https://www.gov.br/ibama/pt-br/assuntos/emissoes-e-residuos/emissoes/licenca-para-veiculos-motores-ou-maquinas-lcvm-proconve"
  ],
  "legv": [
    "Ibama — legislação de emissões",
    "https://www.gov.br/ibama/pt-br/assuntos/emissoes-e-residuos/emissoes/legislacao-emissoes"
  ],
  "sp997": [
    "ALESP — Lei 997/1976",
    "https://www.al.sp.gov.br/repositorio/legislacao/lei/1976/lei-997-31.05.1976.html"
  ],
  "sp8468": [
    "ALESP — Decreto 8.468/1976, ficha e alterações",
    "https://www.al.sp.gov.br/norma/?ano=1976&numero=8468&tipo=decreto"
  ],
  "crimes": [
    "Lei 9.605/1998 — Planalto",
    "https://www.planalto.gov.br/ccivil_03/leis/l9605.htm"
  ],
  "infra": [
    "Decreto 6.514/2008 — compilado",
    "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/decreto/d6514compilado.htm"
  ],
  "spInfra": [
    "ALESP — Decreto 64.456/2019",
    "https://www.al.sp.gov.br/repositorio/legislacao/decreto/2019/decreto-64456-10.09.2019.html"
  ],
  "florest": [
    "Lei 12.651/2012 — texto compilado",
    "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12651compilado.htm"
  ],
  "con237": [
    "CONAMA 237/1997 — texto histórico",
    "https://conama.mma.gov.br/?id=237%3E&option=com_sisconama&task=arquivo.download"
  ],
  "con": [
    "CONAMA — consulta de atos normativos (buscar número e ano)",
    "https://conama.mma.gov.br/"
  ]
};
const STUDY_MATERIALS = {
  "1.1": {
    "summary": "Licenciar é conduzir um procedimento administrativo que avalia a admissibilidade ambiental de uma atividade. A licença é o ato decisório que estabelece requisitos, limites e controles para determinada fase. Autorização específica pode ser exigida para intervenções, como supressão vegetal. Condicionantes são obrigações verificáveis, não meras recomendações.",
    "formula": "Fluxo: atividade → avaliação → decisão → condicionantes → acompanhamento.",
    "attention": "Não confunda procedimento (licenciamento) com documento (licença), nem licença ambiental com alvará urbanístico.",
    "question": "Uma licença substitui qualquer autorização setorial?",
    "answer": "Não. Devem ser observadas as exigências aplicáveis de cada instrumento.",
    "refs": [
      "lei",
      "pnma",
      "fases"
    ],
    "history": "41,64"
  },
  "1.2": {
    "summary": "O licenciamento atua antes da instalação e operação para prevenir danos e compatibilizar desenvolvimento e qualidade ambiental. Permite avaliar localização e tecnologia, antecipar impactos, impor medidas de controle e acompanhar resultados. A licença não garante ausência de impactos.",
    "formula": "Prevenção → redução → compensação de impactos residuais, quando cabível.",
    "attention": "A finalidade não é arrecadar taxas nem assegurar aprovação automática do empreendimento.",
    "question": "A análise de alternativas antes da instalação tem caráter preventivo?",
    "answer": "Sim; permite evitar impactos antes de ocorrerem.",
    "refs": [
      "lei",
      "pnma",
      "cf"
    ],
    "history": "42"
  },
  "1.3": {
    "summary": "Incide sobre atividades que utilizam recursos ambientais ou podem poluir ou degradar. A tipologia, porte, potencial poluidor e localização orientam o enquadramento e o procedimento. A Lei Geral prevê hipóteses de não sujeição ou dispensa e modalidades específicas; mesmo sem licença podem existir outros deveres ambientais.",
    "formula": "Enquadrar atividade + localização + porte + potencial de impacto.",
    "attention": "Não generalize que toda atividade industrial é licenciável ou toda pequena atividade é dispensada. Confira a norma e o contexto temporal.",
    "question": "Dispensa de licenciamento implica dispensa de outorga e controle de poluição?",
    "answer": "Não; os outros deveres permanecem quando aplicáveis.",
    "refs": [
      "lei",
      "pnma",
      "lc"
    ],
    "history": "64"
  },
  "1.4": {
    "summary": "O rito ordinário pode envolver definição do estudo exigido, protocolo, avaliação da documentação, complementações, participação pública quando cabível, decisão fundamentada e acompanhamento. Na sequência trifásica, a avaliação de viabilidade antecede instalação e operação. Outros ritos podem reunir fases.",
    "formula": "LP → LI → LO → monitoramento/renovação, quando aplicável.",
    "attention": "LP não autoriza automaticamente obras; nem todo procedimento é trifásico.",
    "question": "Qual fase examina a viabilidade ambiental e a localização no rito trifásico?",
    "answer": "Licença Prévia.",
    "refs": [
      "lei",
      "fases",
      "aia"
    ],
    "history": "41"
  },
  "1.5": {
    "summary": "LP examina localização e viabilidade; LI permite instalar conforme projetos e medidas aprovadas; LO permite operar após verificação das exigências pertinentes. A Lei 15.190/2025 também disciplina LAU, LAC, LOC, LAE e outras modalidades previstas. Cada modalidade tem requisitos e finalidade próprios.",
    "formula": "LP: planejar | LI: instalar | LO: operar.",
    "attention": "Não aplique prazos históricos da CONAMA 237 indiscriminadamente às modalidades atuais. Leia a lei vigente.",
    "question": "A LI comprova que o empreendimento já pode funcionar comercialmente?",
    "answer": "Não; no rito trifásico, a operação depende da LO.",
    "refs": [
      "lei",
      "fases",
      "con237"
    ],
    "history": "41"
  },
  "1.6": {
    "summary": "A LC 140 distribui ações administrativas ambientais. A União licencia hipóteses expressas no art. 7º, XIV, como empreendimento localizado em terra indígena, no mar territorial ou em dois ou mais Estados; municípios licenciam impacto local conforme tipologia estadual e outras hipóteses legais. Estados exercem competência residual e casos próprios. Atuação supletiva substitui ente nas hipóteses legais; subsidiária presta apoio.",
    "formula": "Art. 7º União; art. 8º Estado; art. 9º Município; arts. 13–16 cooperação.",
    "attention": "Um único ente conduz o licenciamento, mas outros podem manifestar-se ou fiscalizar conforme competência. APA tem tratamento específico.",
    "question": "Empreendimento localizado em dois Estados é licenciado por qual ente, em regra?",
    "answer": "União.",
    "refs": [
      "lc",
      "lei"
    ],
    "history": "33"
  },
  "1.7": {
    "summary": "O EIA examina impactos significativos e o RIMA comunica resultados. Estudos como RAP e EAS são exemplos de instrumentos com profundidade distinta, conforme enquadramento e regras estaduais. Um termo de referência orienta escopo, diagnóstico, alternativas, impactos e programas. A profundidade precisa ser proporcional ao risco ambiental.",
    "formula": "Diagnóstico → alternativas → impactos → medidas → monitoramento.",
    "attention": "Não equipare qualquer relatório a EIA/RIMA; a exigência constitucional se relaciona à significativa degradação.",
    "question": "Um relatório simplificado pode substituir sempre um EIA obrigatório?",
    "answer": "Não.",
    "refs": [
      "cf",
      "lei",
      "aia"
    ],
    "history": "34"
  },
  "1.8": {
    "summary": "A análise técnica verifica suficiência do diagnóstico, coerência de dados, adequação das alternativas, abrangência dos impactos, eficácia das medidas e capacidade de monitoramento. Indicadores devem ter unidade, frequência, metas e responsáveis; lacunas relevantes podem exigir complementações.",
    "formula": "Exemplo: eficiência de remoção = (entrada − saída)/entrada × 100%, na mesma base de massa.",
    "attention": "Não confunda aprovação documental com comprovação de viabilidade; condicionantes devem ser proporcionais e fundamentadas.",
    "question": "Qual evidência é melhor para avaliar um filtro: apenas sua aquisição ou medições de emissão?",
    "answer": "Medições representativas, confrontadas com o padrão aplicável.",
    "refs": [
      "aia",
      "lei"
    ],
    "history": ""
  },
  "1.9": {
    "summary": "Órgãos envolvidos podem avaliar interferências em patrimônio cultural, territórios indígenas ou quilombolas e unidades de conservação, conforme requisitos legais. A autoridade licenciadora conduz o procedimento e considera manifestações nos limites estabelecidos pela legislação. Os casos, prazos e efeitos variam conforme a norma.",
    "formula": "Identifique receptor protegido → órgão competente → manifestação/autorização exigível.",
    "attention": "Não suponha que todo parecer seja vinculante nem que a manifestação dispense a licença; verifique a Lei Geral após alterações.",
    "question": "A participação de órgão de patrimônio substitui a avaliação ambiental?",
    "answer": "Não; trata de atribuição específica.",
    "refs": [
      "lei",
      "lc",
      "snuc"
    ],
    "history": ""
  },
  "2.1": {
    "summary": "Métodos de AIA organizam relações causa–efeito: listas de verificação ajudam a não omitir impactos; matrizes cruzam ações e componentes ambientais; redes rastreiam efeitos indiretos; mapas e modelos apoiam a análise espacial e quantitativa. Magnitude, duração, reversibilidade, abrangência e probabilidade são atributos úteis.",
    "formula": "Matriz didática: ações nas linhas × receptores nas colunas; escore ilustrativo = magnitude × importância.",
    "attention": "Não existe uma fórmula universal de significância; documente pesos, incertezas e critérios.",
    "question": "Qual método cruza ações de um projeto com fatores ambientais?",
    "answer": "Matriz de interação, como a matriz de Leopold.",
    "refs": [
      "aia"
    ],
    "history": "42"
  },
  "2.2": {
    "summary": "EIA é estudo prévio multidisciplinar para empreendimentos com potencial de significativa degradação. Analisa meio físico, biótico e socioeconômico, alternativas inclusive não execução, impactos previstos, mitigação e programas de acompanhamento. O diagnóstico cria a linha de base para comparação.",
    "formula": "Cenário sem projeto × cenário com projeto → impactos incrementais.",
    "attention": "Não confunda área diretamente afetada com toda a área de influência. O EIA é prévio, não mera justificativa posterior.",
    "question": "O EIA deve examinar alternativas locacionais e tecnológicas?",
    "answer": "Sim, conforme exigências aplicáveis.",
    "refs": [
      "cf",
      "aia",
      "lei"
    ],
    "history": "34"
  },
  "2.3": {
    "summary": "RIMA comunica as conclusões do EIA de forma compreensível ao público, com alternativas, impactos, medidas e resultados esperados. Mapas, gráficos e linguagem acessível apoiam a participação. É documento correlato ao estudo técnico, não substituto automático dele.",
    "formula": "EIA (análise técnica) → RIMA (comunicação das conclusões).",
    "attention": "O RIMA não deve esconder impactos negativos nem restringir-se a material publicitário.",
    "question": "Qual documento prioriza comunicação clara à população?",
    "answer": "RIMA.",
    "refs": [
      "aia",
      "cf",
      "lei"
    ],
    "history": "34"
  },
  "2.4": {
    "summary": "A audiência pública possibilita apresentar estudos e receber críticas, perguntas e contribuições. No regime histórico da CONAMA 09/1987, solicitação de entidade civil, Ministério Público ou 50 cidadãos é um gatilho previsto; a realização e regras devem ser lidas também à luz da Lei Geral atual.",
    "formula": "Divulgação → apresentação → debate → registro → consideração na decisão.",
    "attention": "Audiência não é plebiscito nem licença. Não trate regra histórica como automaticamente vigente sem confrontar a lei posterior.",
    "question": "A audiência decide por votação a concessão da licença?",
    "answer": "Não; subsidia a decisão técnica e administrativa.",
    "refs": [
      "aia",
      "lei",
      "con"
    ],
    "history": ""
  },
  "2.5": {
    "summary": "Compensação ambiental trata impactos que exigem contrapartida segundo o instrumento legal. O art. 36 do SNUC disciplina apoio a unidades de conservação em licenciamento de significativo impacto baseado em EIA/RIMA. Distinga compensação do SNUC de compensação por supressão vegetal e reparação de dano.",
    "formula": "Evitar → minimizar → recuperar → compensar, conforme cabimento.",
    "attention": "Não use percentual mínimo fixo de 0,5% como regra universal; verifique o texto e a jurisprudência aplicável.",
    "question": "Todo empreendimento licenciado deve pagar compensação do art. 36?",
    "answer": "Não; depende da hipótese de significativo impacto e EIA/RIMA.",
    "refs": [
      "snuc",
      "aia",
      "lei"
    ],
    "history": ""
  },
  "2.6": {
    "summary": "Rodovias, ferrovias, linhas de transmissão e obras hidráulicas podem gerar fragmentação, supressão, atropelamento de fauna, ruído, vibração, erosão, sedimentos e deslocamentos. Examine construção, operação e desativação, efeitos diretos, indiretos, cumulativos e sinérgicos.",
    "formula": "Impacto = alteração do receptor atribuível à ação em relação à linha de base.",
    "attention": "Não confunda aspecto (emissão de ruído) com impacto (incômodo à comunidade).",
    "question": "A fragmentação de habitats em uma rodovia é um efeito ambiental relevante?",
    "answer": "Sim; pode reduzir conectividade e afetar populações.",
    "refs": [
      "aia",
      "lei"
    ],
    "history": "42"
  },
  "2.7": {
    "summary": "Medidas devem atacar a causa e proteger o receptor: ajustar traçado evita supressão; drenagem e revegetação reduzem erosão; passagens de fauna e cercas reduzem risco de atropelamento; barreiras acústicas e manutenção controlam ruído. Programas de monitoramento testam a eficácia e permitem correções.",
    "formula": "Indicador de eficácia = resultado observado / meta definida, com direção adequada ao indicador.",
    "attention": "Mitigar não equivale a eliminar todo impacto. A medida precisa de meta, prazo e acompanhamento.",
    "question": "Modificar o traçado para não atravessar habitat sensível é mitigação ou prevenção?",
    "answer": "Prevenção/evitação.",
    "refs": [
      "aia",
      "lei"
    ],
    "history": ""
  },
  "3.1": {
    "summary": "A troposfera concentra fenômenos meteorológicos e a maior parte das emissões urbanas. Ventos transportam poluentes; turbulência e convecção diluem; inversão térmica pode reduzir a mistura vertical. Estabilidade atmosférica, altura da camada de mistura e topografia condicionam dispersão.",
    "formula": "Gás ideal: pV=nRT. Em 25 °C e 1 atm, mg/m³ ≈ ppm × massa molar/24,45 (gás ideal).",
    "attention": "Não use 24,45 para qualquer temperatura ou pressão. Inversão não cria poluente; favorece acúmulo.",
    "question": "Uma inversão térmica tende a aumentar ou reduzir a dispersão vertical?",
    "answer": "Reduzir, especialmente sob condições estáveis.",
    "refs": [
      "ar",
      "fixas"
    ],
    "history": ""
  },
  "3.2": {
    "summary": "Poluição atmosférica resulta da presença de agentes em concentração e tempo capazes de produzir efeitos adversos. Emissão é a descarga na fonte; concentração ambiente é a quantidade por volume no receptor. Dispersão, reação química, deposição e remoção conectam ambas.",
    "formula": "C=m/V; taxa de emissão ṁ=C×Q, com unidades e condições de referência consistentes.",
    "attention": "Limite em chaminé não equivale ao padrão de qualidade do ar. Concentração não é massa total.",
    "question": "Uma chaminé com emissão constante pode provocar concentração ambiente diferente ao longo do dia?",
    "answer": "Sim, por mudanças meteorológicas e químicas.",
    "refs": [
      "ar",
      "fixas"
    ],
    "history": "40"
  },
  "3.3": {
    "summary": "CO resulta de combustão incompleta e prejudica transporte de oxigênio; SO₂ deriva especialmente de combustível com enxofre e gera sulfatos/acidificação; NOx favorece ozônio e nitratos; COV participam de reações fotoquímicas. O₃ troposférico é predominantemente secundário. MP₁₀ e MP₂,₅ são classes de partículas por diâmetro aerodinâmico; as finas penetram mais profundamente. CO₂ é importante GEE.",
    "formula": "Primários: CO, SO₂, parte do NOx e MP. Secundários: O₃, parte de sulfatos, nitratos e MP.",
    "attention": "Ozônio estratosférico protege contra UV; troposférico é poluente. CO₂ não é sinônimo de CO.",
    "question": "Qual poluente secundário é formado por reações fotoquímicas envolvendo NOx e COV?",
    "answer": "Ozônio troposférico.",
    "refs": [
      "ar",
      "fixas",
      "ipcc2"
    ],
    "history": "35,36,40"
  },
  "3.4": {
    "summary": "Fontes fixas incluem caldeiras, fornos, processos industriais e chaminés; móveis incluem motores de veículos; fugitivas incluem manuseio de materiais, poeira de vias e vazamentos. A composição depende do combustível, temperatura, tecnologia, matéria-prima e manutenção. Inventários combinam atividade e fator de emissão.",
    "formula": "E = A × FE × (1−η), somente se o fator for anterior ao controle; η em fração.",
    "attention": "Não multiplique novamente pela eficiência se o fator já representar emissão controlada.",
    "question": "Poeira levantada em pátio sem chaminé é fonte fugitiva?",
    "answer": "Sim.",
    "refs": [
      "fixas",
      "pro",
      "inv"
    ],
    "history": "40"
  },
  "3.5": {
    "summary": "Padrão ambiente especifica concentração de um poluente associada ao período de média. A Resolução 506/2024 atualiza padrões nacionais em etapas intermediárias e finais, enquanto São Paulo possui o Decreto 59.113/2013. Use a tabela aplicável ao ano, à média temporal e ao poluente; confira regras estaduais e nacionais.",
    "formula": "Média aritmética simples = ΣCi/n para amostras com igual peso; comparar somente períodos equivalentes.",
    "attention": "A 491/2018 permanece citada no edital, mas teve arts. 1–8, 12–14 e Anexo I revogados pela 506/2024. Estude ambas com anotação histórica.",
    "question": "Uma média de 24 h pode ser comparada diretamente a um padrão anual?",
    "answer": "Não.",
    "refs": [
      "ar",
      "con506",
      "spAr"
    ],
    "history": ""
  },
  "3.6": {
    "summary": "Ciclones separam partículas por inércia; filtros de mangas retêm MP em meio filtrante; precipitadores eletrostáticos coletam partículas carregadas; lavadores transferem poluentes para líquido. Para gases: absorção (SO₂ em solução adequada), adsorção (COV em carvão), oxidação térmica/catalítica (COV) e SCR/SNCR para NOx. Seleção depende de tamanho de partículas, temperatura, corrosividade, vazão e resíduos.",
    "formula": "η=1−ṁsaída/ṁentrada; em série ηtotal=1−(1−η1)(1−η2). Ex.: 80% e 90% → 98%.",
    "attention": "Filtro de mangas não é, por si só, controle de NOx. Lavadores produzem efluentes; SCR usa reagente e catalisador.",
    "question": "Qual tecnologia é indicada para redução de NOx em gases de combustão?",
    "answer": "Redução catalítica seletiva (SCR).",
    "refs": [
      "epa",
      "fixas"
    ],
    "history": "35,38,40"
  },
  "4.1": {
    "summary": "A superfície recebe radiação solar e emite infravermelho. GEE absorvem e reemitem parte da radiação terrestre; o efeito natural mantém temperaturas adequadas à vida. Emissões humanas aumentam a concentração desses gases, alterando o balanço energético e intensificando o aquecimento.",
    "formula": "Modelo simplificado: σT⁴ = (1−α)S/4 para corpo sem efeito estufa, com emissividade unitária.",
    "attention": "Efeito estufa não é destruição da camada de ozônio. O modelo de corpo negro não representa toda a atmosfera.",
    "question": "O efeito estufa natural é indispensável ou necessariamente prejudicial?",
    "answer": "Indispensável; a intensificação antropogênica provoca riscos.",
    "refs": [
      "ipcc",
      "ipcc2"
    ],
    "history": "36"
  },
  "4.2": {
    "summary": "CO₂ associa-se à combustão e uso da terra; CH₄ à pecuária, resíduos e combustíveis fósseis; N₂O a solos fertilizados e processos; gases fluorados a refrigeração e indústrias. Vapor d'água é GEE natural e atua fortemente como retroalimentação climática. GWP compara o efeito integrado de uma emissão com CO₂ para horizonte escolhido.",
    "formula": "CO₂e = Σ(massa de gás × GWP do horizonte adotado).",
    "attention": "Declare horizonte e versão do GWP; não confunda N₂ com N₂O, nem CO com CO₂.",
    "question": "CO₂ e metano são gases de efeito estufa?",
    "answer": "Sim.",
    "refs": [
      "ipcc",
      "ipcc2"
    ],
    "history": "36"
  },
  "4.3": {
    "summary": "Reduções podem vir de eficiência, eletrificação com energia de baixa emissão, redução de vazamentos de metano, substituição de combustíveis, controle de processos e mudanças de uso da terra. Compare cenário de referência com cenário de intervenção e monitore emissões absolutas e intensidade.",
    "formula": "Redução (%) = (Ebase−Eprojeto)/Ebase×100. Intensidade = E/produção.",
    "attention": "Uma redução de intensidade não garante queda absoluta se a produção aumentar.",
    "question": "Emissões caíram de 100 para 75 tCO₂e/ano. Qual redução?",
    "answer": "25%.",
    "refs": [
      "ipcc",
      "clima",
      "pnmc"
    ],
    "history": "44"
  },
  "4.4": {
    "summary": "Risco climático depende da interação entre perigo, exposição e vulnerabilidade. Vulnerabilidade é a predisposição a sofrer danos, associada à sensibilidade e à capacidade de lidar e adaptar-se. Um mesmo evento pode produzir riscos diferentes conforme infraestrutura e grupos expostos.",
    "formula": "Esquema conceitual: perigo × exposição × vulnerabilidade; não é fórmula universal numérica.",
    "attention": "Perigo não é vulnerabilidade; exposição não garante dano.",
    "question": "Uma comunidade sem drenagem adequada é mais vulnerável à chuva intensa?",
    "answer": "Em geral sim, mantidas as demais condições.",
    "refs": [
      "ipcc",
      "ipcc2"
    ],
    "history": ""
  },
  "4.5": {
    "summary": "Mitigação reduz fontes ou amplia sumidouros de GEE. Inclui energia renovável, eficiência industrial, redução do metano e conservação/restauração. O efeito deve ser medido considerando fronteira, ciclo de vida e eventuais deslocamentos de emissões.",
    "formula": "Emissões evitadas = emissões do cenário de referência − emissões do projeto.",
    "attention": "Mitigação climática não é simplesmente qualquer redução de poluente local; deve afetar GEE.",
    "question": "Instalar geração renovável em substituição a geração fóssil é mitigação?",
    "answer": "Sim, quando reduz emissões líquidas.",
    "refs": [
      "ipcc",
      "clima"
    ],
    "history": "44"
  },
  "4.6": {
    "summary": "Adaptação ajusta sistemas humanos e naturais aos impactos climáticos presentes ou esperados: infraestrutura resiliente, alertas, sombreamento, drenagem, gestão hídrica e restauração. Avalie risco residual e maladaptação, quando uma intervenção aumenta vulnerabilidades futuras ou transfere riscos.",
    "formula": "Priorize medidas por risco, custo, benefício e robustez sob cenários.",
    "attention": "Adaptação não exige necessariamente redução de GEE; uma ação pode contribuir para ambos.",
    "question": "Elevar equipamentos acima da cota de inundação é mitigação climática ou adaptação?",
    "answer": "Adaptação.",
    "refs": [
      "ipcc",
      "clima"
    ],
    "history": ""
  },
  "4.7": {
    "summary": "O Acordo de Paris procura limitar o aquecimento bem abaixo de 2 °C e envidar esforços para 1,5 °C, fortalecer adaptação e alinhar fluxos financeiros. NDCs são contribuições nacionais apresentadas periodicamente; transparência e balanço global acompanham o esforço coletivo.",
    "formula": "Ciclo conceitual: NDC → implementação → transparência → balanço global → nova NDC.",
    "attention": "Não confunda meta de temperatura global com uma meta idêntica de redução para todos os países.",
    "question": "As NDCs são iguais e determinadas centralmente para todos os países?",
    "answer": "Não; são nacionalmente determinadas.",
    "refs": [
      "paris",
      "clima"
    ],
    "history": ""
  },
  "4.8": {
    "summary": "Transição de baixo carbono combina eficiência, eletrificação, fontes renováveis e redução das emissões residuais. Hidrogênio, armazenamento e captura de carbono podem apoiar setores específicos conforme viabilidade. Avalie emissões de ciclo de vida, segurança energética e impactos socioambientais.",
    "formula": "Evitadas = energia substituída × (FE anterior−FE novo). Use kWh ou MWh coerentes.",
    "attention": "Renovável não significa impacto zero; eletrificar depende da matriz de geração.",
    "question": "1 MWh substitui fonte de 500 por 50 kgCO₂e/MWh. Qual emissão evitada?",
    "answer": "450 kgCO₂e, sob a fronteira assumida.",
    "refs": [
      "ipcc",
      "clima"
    ],
    "history": "44"
  },
  "4.9": {
    "summary": "A Lei 12.187/2009 estabelece princípios, objetivos, diretrizes e instrumentos da PNMC. Articula redução de emissões, adaptação, desenvolvimento sustentável, inventários, pesquisa e planos setoriais. Seu compromisso histórico deve ser distinguido das NDCs posteriores e do Plano Clima.",
    "formula": "Ler especialmente arts. 2º–6º, 11 e 12 e atos complementares.",
    "attention": "Não apresente o compromisso original de 2020 como meta atual de 2035.",
    "question": "A PNMC trata apenas de mitigação?",
    "answer": "Não; também abrange adaptação e instrumentos de política.",
    "refs": [
      "pnmc",
      "clima"
    ],
    "history": ""
  },
  "4.10": {
    "summary": "A Lei paulista 13.798/2009 institui a PEMC, com objetivos, princípios, instrumentos de gestão climática e integração de setores. Estude inventário, planejamento, eficiência, transporte, energia e adaptação, distinguindo política estadual de compromissos federais.",
    "formula": "Leitura dirigida: princípios → objetivos → instrumentos → metas e implementação.",
    "attention": "A meta histórica paulista não deve ser confundida com a NDC brasileira atual; confira alterações e regulamentos.",
    "question": "A PEMC é uma política nacional ou estadual?",
    "answer": "Estadual, de São Paulo.",
    "refs": [
      "pemc",
      "pnmc"
    ],
    "history": ""
  },
  "5.1": {
    "summary": "Motores de ignição por centelha e compressão emitem CO, NOx, hidrocarbonetos, MP e GEE em proporções diferentes. Combustão incompleta favorece CO e HC; temperaturas elevadas favorecem NOx térmico. Há também emissões evaporativas, desgaste de pneus e freios e ressuspensão de poeira.",
    "formula": "Combustão completa ideal: CxHy+(x+y/4)O₂ → xCO₂+(y/2)H₂O.",
    "attention": "Veículo elétrico não tem emissão de escapamento, mas desgaste e geração elétrica podem emitir.",
    "question": "CO é favorecido por combustão completa ou incompleta?",
    "answer": "Incompleta.",
    "refs": [
      "pro",
      "inv"
    ],
    "history": ""
  },
  "5.2": {
    "summary": "Limites variam por categoria, combustível, fase regulatória e procedimento de ensaio. Veículos leves costumam usar massa por distância (g/km ou mg/km); motores pesados podem usar massa por trabalho (g/kWh). O programa avança por etapas como L7/L8, P8 e fases PROMOT para motocicletas.",
    "formula": "g/km = massa emitida/distância; g/kWh = massa emitida/trabalho.",
    "attention": "Não compare g/km com g/kWh sem converter com dados de trabalho/distância. Confira tabela e fase legal.",
    "question": "Um limite de concentração em ppm é diretamente equivalente a g/km?",
    "answer": "Não, exige informações adicionais.",
    "refs": [
      "legv",
      "pro",
      "licv"
    ],
    "history": ""
  },
  "5.3": {
    "summary": "Inventário bottom-up soma emissões por categoria, combustível, idade e uso. Estime frota circulante, quilometragem anual e fator de emissão; considere deterioração, evaporativas e outras fontes quando aplicável. Top-down usa consumo agregado de combustível e fatores apropriados.",
    "formula": "E=Σ(Frota×km/ano×g/km). 100 veículos×10.000 km×0,5 g/km = 500 kg/ano.",
    "attention": "Não confunda estoque de veículos licenciados com frota efetivamente circulante. Não conte a mesma fonte duas vezes.",
    "question": "200 veículos, 5.000 km/ano e FE 1 g/km: emissão?",
    "answer": "1.000 kg/ano.",
    "refs": [
      "inv",
      "pro"
    ],
    "history": ""
  },
  "5.4": {
    "summary": "Catalisador de três vias reduz CO, HC e NOx perto da mistura estequiométrica; EGR reduz temperatura de combustão e NOx; DPF retém partículas diesel e precisa regenerar; SCR reduz NOx com reagente apropriado. Controle evaporativo pode usar cânister de carvão ativado. Manutenção evita degradação do desempenho.",
    "formula": "λ = razão ar/combustível real ÷ razão estequiométrica; λ≈1 favorece catalisador de três vias.",
    "attention": "DPF controla MP, SCR controla NOx; são funções distintas.",
    "question": "Qual dispositivo é voltado à retenção de partículas no escapamento diesel?",
    "answer": "DPF, filtro de partículas.",
    "refs": [
      "epa",
      "pro",
      "legv"
    ],
    "history": "35,38 (analogia de tecnologia; fontes fixas na prova)"
  },
  "5.5": {
    "summary": "Ensaios usam ciclos padronizados em dinamômetro de chassi ou motor, medição de gases e partículas e, conforme regulamentação, testes em uso/condições reais. NDIR é usado para determinados gases, FID para hidrocarbonetos e técnicas específicas para NOx/MP. Calibração e condições de referência são essenciais.",
    "formula": "FE = massa integrada de poluente / distância ou trabalho do ciclo.",
    "attention": "Opacidade não equivale diretamente à massa de partículas; resultados dependem do ciclo e categoria.",
    "question": "Por que controlar o ciclo de ensaio?",
    "answer": "Para comparabilidade e repetibilidade do resultado.",
    "refs": [
      "licv",
      "legv",
      "inv"
    ],
    "history": ""
  },
  "5.6": {
    "summary": "PROCONVE foi instituído pela CONAMA 18/1986 e estabelece controle progressivo de emissões de veículos e motores. Ibama atua na homologação (LCVM); PROMOT é programa correlato de motociclos. Estude fases, limites, combustíveis, durabilidade e fiscalização conforme a regulamentação de cada categoria.",
    "formula": "Fluxo: projeto do fabricante → ensaio → homologação → produção conforme requisitos.",
    "attention": "PROCONVE não é padrão de qualidade do ar ambiente nem licença de instalação de indústria.",
    "question": "Qual documento atesta atendimento da configuração de veículo/motor aos requisitos de homologação?",
    "answer": "LCVM, conforme categoria e regras do Ibama.",
    "refs": [
      "pro",
      "licv",
      "legv"
    ],
    "history": ""
  },
  "25.1": {
    "summary": "O art. 225 estabelece direito ao ambiente equilibrado e dever compartilhado do poder público e coletividade. Prevê preservação de processos ecológicos, proteção de espaços especiais, EIA prévio para significativa degradação, controle de riscos e educação ambiental. O §3º admite sanções penais e administrativas independentemente da obrigação de reparar.",
    "formula": "Leitura: caput, §1º incisos I–VII, §§2º–4º; conferir redação consolidada.",
    "attention": "EIA não é obrigatório para toda atividade, mas para as hipóteses constitucionais de significativa degradação.",
    "question": "A sanção penal extingue automaticamente a obrigação de reparar?",
    "answer": "Não.",
    "refs": [
      "cf"
    ],
    "history": ""
  },
  "25.2": {
    "summary": "A PNMA busca preservar, melhorar e recuperar a qualidade ambiental. Arts. 2º–4º: princípios, definições e objetivos; art. 6º: SISNAMA; art. 9º: instrumentos; art. 14 §1º: reparação civil independentemente de culpa. CONAMA é órgão consultivo e deliberativo; órgãos executores e seccionais exercem funções próprias.",
    "formula": "Mapa: política → SISNAMA → instrumentos (padrões, zoneamento, AIA, licenciamento, informação).",
    "attention": "Não confunda CONAMA com órgão executor. Leia o art. 10 com as alterações da Lei Geral.",
    "question": "Qual órgão do SISNAMA é consultivo e deliberativo?",
    "answer": "CONAMA.",
    "refs": [
      "pnma",
      "lei"
    ],
    "history": "65"
  },
  "25.3": {
    "summary": "A lei paulista disciplina prevenção e controle da poluição, com conceitos de poluição, fonte poluidora e padrões de qualidade. Fundamenta fiscalização, exigências de licenciamento e medidas contra fontes que degradam ar, água ou solo. Seu regulamento é o Decreto 8.468/1976.",
    "formula": "Lei estabelece base; decreto detalha procedimentos e critérios técnicos.",
    "attention": "Não confunda padrão de emissão com qualidade do meio receptor. Consulte texto e alterações antes de memorizar sanções.",
    "question": "Qual decreto regulamenta a Lei estadual 997/1976?",
    "answer": "Decreto 8.468/1976.",
    "refs": [
      "sp997",
      "sp8468"
    ],
    "history": "63 (norma relacionada)"
  },
  "25.4": {
    "summary": "Regulamenta a lei paulista de controle da poluição. Abrange fiscalização, padrões, lançamento de efluentes, fontes poluidoras, licenciamento e sanções. Para a prova, contraste art. 18 (lançamento em corpos d'água) e art. 19-A (sistemas públicos de esgoto) no texto atualizado; parâmetros e condições de lançamento não são intercambiáveis.",
    "formula": "Estudar tabelas e artigos na íntegra; atenção a unidades, temperatura, pH e materiais sedimentáveis.",
    "attention": "A questão 63 de 2024 trata do lançamento em rede de esgoto; não use tabela de corpo receptor por engano.",
    "question": "O padrão de lançamento direto em corpo hídrico é automaticamente o mesmo da rede coletora?",
    "answer": "Não.",
    "refs": [
      "sp8468",
      "sp997"
    ],
    "history": "63"
  },
  "25.5": {
    "summary": "A Lei de Crimes Ambientais reúne tipos penais relacionados a fauna, flora, poluição, ordenamento urbano, patrimônio e administração ambiental, além de infrações administrativas. Art. 3º trata da responsabilidade de pessoa jurídica; arts. 54 e 60 são relevantes para poluição e licenciamento. A Lei 15.190/2025 alterou dispositivos: confira a redação atual e o contexto de questões antigas.",
    "formula": "Ler arts. 2º–4º, 54, 60, 66–69-A, 70–76.",
    "attention": "Crime, infração administrativa e obrigação civil de reparar são planos distintos. Não memorize a pena antiga da questão 61 sem revisão.",
    "question": "Pessoa jurídica pode responder penalmente por crime ambiental nas condições legais?",
    "answer": "Sim.",
    "refs": [
      "crimes",
      "lei",
      "cf"
    ],
    "history": "61"
  },
  "25.6": {
    "summary": "O decreto tipifica infrações administrativas ambientais, dispõe sobre sanções e processo administrativo federal. Estude ação/omissão, critérios de aplicação, multa simples/diária, apreensão, embargo, suspensão, defesa e recursos; consulte o artigo específico para valores e exceções.",
    "formula": "Sequência: auto → instrução/defesa → decisão → recurso conforme o rito.",
    "attention": "O decreto não é a lei penal; multa administrativa não equivale à pena criminal.",
    "question": "Embargo é sanção/medida administrativa que pode coexistir com reparação?",
    "answer": "Sim, conforme fundamento e circunstâncias.",
    "refs": [
      "infra",
      "crimes"
    ],
    "history": ""
  },
  "25.7": {
    "summary": "O Decreto 64.456/2019 disciplina apuração de infrações e sanções no sistema ambiental paulista. Remete às infrações da Lei 9.605 e do Decreto 6.514. Estude atribuições, autuação, ciência, atendimento ambiental quando aplicável, defesa e decisão, consultando o texto para prazos e exceções.",
    "formula": "Diferencie tipificação federal de procedimento administrativo estadual.",
    "attention": "Não transfira automaticamente prazos de um rito federal ao paulista.",
    "question": "A norma paulista cria um procedimento próprio de apuração administrativa?",
    "answer": "Sim.",
    "refs": [
      "spInfra",
      "infra"
    ],
    "history": ""
  },
  "25.8": {
    "summary": "A LC 140 organiza cooperação federativa e atribuições ambientais. Os arts. 7º–9º distribuem ações; art. 13 prevê licenciamento por um ente; arts. 14–16 tratam de prazos e atuação supletiva/subsidiária; art. 17 aborda fiscalização. União atua nas hipóteses expressas; estado tem competência residual; município trata impacto local conforme tipologia.",
    "formula": "Mapa de decisão: hipótese federal? → se não, local/municipal? → avaliar competência estadual residual.",
    "attention": "Competência de licenciar não exclui toda fiscalização comum. APA possui exceções na regra baseada em unidade de conservação.",
    "question": "Qual ente licencia atividade localizada em terra indígena, em regra?",
    "answer": "União.",
    "refs": [
      "lc",
      "lei"
    ],
    "history": "33"
  },
  "25.12": {
    "summary": "O Código Florestal trata de proteção da vegetação nativa, APP, Reserva Legal, áreas de uso restrito, CAR, regularização e supressão. APP protege funções ambientais em locais definidos; Reserva Legal incide sobre imóvel rural com percentuais conforme localização e regras. CAR é registro eletrônico ambiental, não título de propriedade.",
    "formula": "Leitura: arts. 3º–8º (APP), 12–18 (RL), 29 (CAR), 59–61-A (regularização).",
    "attention": "APP e Reserva Legal não são sinônimos; recomposição em área consolidada possui regras próprias.",
    "question": "O CAR comprova automaticamente a propriedade do imóvel?",
    "answer": "Não.",
    "refs": [
      "florest"
    ],
    "history": ""
  },
  "25.13": {
    "summary": "O SNUC organiza unidades de proteção integral e uso sustentável. Proteção integral: Estação Ecológica, Reserva Biológica, Parque Nacional, Monumento Natural e Refúgio de Vida Silvestre. Uso sustentável: APA, ARIE, Floresta Nacional, RESEX, Reserva de Fauna, RDS e RPPN. Estude objetivos, domínio, visitação, pesquisa, plano de manejo e compensação.",
    "formula": "5 categorias de proteção integral + 7 de uso sustentável.",
    "attention": "Reserva de Fauna é uso sustentável; Reserva Biológica é proteção integral.",
    "question": "Parque Nacional, Reserva Biológica e Refúgio de Vida Silvestre pertencem a qual grupo?",
    "answer": "Proteção integral.",
    "refs": [
      "snuc",
      "lei"
    ],
    "history": "62"
  },
  "25.14": {
    "summary": "O decreto paulista estabelece padrões de qualidade do ar e diretrizes correlatas. Estude poluentes, períodos de exposição, metas intermediárias e padrão final, gestão de episódios críticos e monitoramento. Aplique a etapa e a tabela pertinentes ao contexto, em conjunto com alterações e normas nacionais.",
    "formula": "Compare concentração, unidade e tempo de média do padrão.",
    "attention": "Não confunda valor de qualidade do ar com limite da fonte fixa ou use tabela desatualizada.",
    "question": "Padrões de qualidade ambiente são expressos apenas em taxa de emissão?",
    "answer": "Não; em concentração com tempo de referência.",
    "refs": [
      "spAr",
      "ar"
    ],
    "history": ""
  },
  "25.15": {
    "summary": "A Resolução 491/2018 estabeleceu padrões nacionais e instrumentos de gestão do ar. IMPORTANTE: a Resolução 506/2024 revogou os arts. 1º–8º, 12–14 e o Anexo I da 491. Compare o regime histórico com o atualizado, preservando os dispositivos não revogados e verificando alterações posteriores.",
    "formula": "Estudar etapas PI/PF, poluentes e médias nas tabelas da norma aplicável.",
    "attention": "Não trate a 491 como integralmente vigente nem integralmente revogada. O edital a cita nominalmente.",
    "question": "Qual norma atualizou os padrões nacionais de 2018?",
    "answer": "Resolução CONAMA 506/2024.",
    "refs": [
      "ar",
      "con506"
    ],
    "history": ""
  },
  "25.22": {
    "summary": "A Lei Geral estabelece normas nacionais de licenciamento, definições, autoridades, modalidades, enquadramento, estudos, participação e condicionantes. Leia o texto consolidado incluindo promulgação de vetos e Lei 15.300/2025. Compare LP/LI/LO, LAU, LAC, LOC e LAE, hipóteses não sujeitas/dispensadas, critérios de EIA e regras de transição. A lei altera dispositivos da PNMA, Crimes Ambientais e SNUC.",
    "formula": "Roteiro de leitura: arts. iniciais e definições → enquadramento/modalidades → estudos/participação → condicionantes → disposições finais/alterações.",
    "attention": "Não use versão de agosto de 2025 isoladamente; não suponha que toda licença é por adesão. Conferir retificações e marco temporal do edital.",
    "question": "A LAC é automaticamente aplicável a qualquer empreendimento de significativo impacto?",
    "answer": "Não; depende dos critérios legais da modalidade.",
    "refs": [
      "lei",
      "lc",
      "pnma",
      "cf"
    ],
    "history": "41,64 (temas relacionados; lei posterior à prova)"
  }
};
