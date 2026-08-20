/* =====================================================
   CONFIGURAÇÕES DA SIMULAÇÃO
===================================================== */

const CAPITAL_INICIAL = 10000;


const meses = [
    "Janeiro",
    "Fevereiro",
    "Março",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro"
];


const ativos = {

    rendaFixa: {
        nome: "Renda Fixa",
        icone: "🛡️"
    },

    acoes: {
        nome: "Ações",
        icone: "📈"
    },

    fiis: {
        nome: "Fundos Imobiliários",
        icone: "🏢"
    },

    agro: {
        nome: "Agronegócio",
        icone: "🌾"
    }

};


/* =====================================================
   PERFIS DE INVESTIDORES
===================================================== */

const perfis = {

    conservador: {

        nome: "Conservador",

        descricao:
            "Prioriza estabilidade e proteção do patrimônio.",

        alocacao: {
            rendaFixa: 0.65,
            acoes: 0.10,
            fiis: 0.15,
            agro: 0.10
        }

    },


    arrojado: {

        nome: "Arrojado",

        descricao:
            "Aceita oscilações maiores buscando retornos superiores.",

        alocacao: {
            rendaFixa: 0.30,
            acoes: 0.35,
            fiis: 0.20,
            agro: 0.15
        }

    },


    agressivo: {

        nome: "Impulsivo/Agressivo",

        descricao:
            "Assume grandes riscos e concentra patrimônio em ativos voláteis.",

        alocacao: {
            rendaFixa: 0.05,
            acoes: 0.60,
            fiis: 0.15,
            agro: 0.20
        }

    }

};


/* =====================================================
   BANCO DE ACONTECIMENTOS

   Cada acontecimento possui dois possíveis desfechos.

   Os números indicam impactos percentuais aproximados
   sobre cada classe de investimento.
===================================================== */

const eventos = [

    {

        categoria: "SISTEMA FINANCEIRO",

        variantes: [

            {
                titulo:
                    "Banco Horizonte recebe socorro e evita quebra",

                descricao:
                    "Após semanas de preocupação, investidores privados anunciam uma capitalização bilionária no Banco Horizonte. O risco de falência diminui e o mercado reage com alívio.",

                impactos: {
                    rendaFixa: 0.4,
                    acoes: 4.5,
                    fiis: 2.0,
                    agro: 0.5
                }
            },

            {
                titulo:
                    "Banco Horizonte entra em liquidação",

                descricao:
                    "Uma grave crise de liquidez leva as autoridades a decretarem a liquidação do Banco Horizonte. O medo de contágio atinge outras instituições e aumenta a aversão ao risco.",

                impactos: {
                    rendaFixa: -2.5,
                    acoes: -9.0,
                    fiis: -5.0,
                    agro: -2.0
                }
            }

        ]

    },


    {

        categoria: "EMPRESAS",

        variantes: [

            {
                titulo:
                    "Grupo Atlas anuncia lucro recorde",

                descricao:
                    "O conglomerado Atlas surpreende o mercado com crescimento das receitas, redução das dívidas e o maior lucro de sua história.",

                impactos: {
                    rendaFixa: 0.1,
                    acoes: 7.0,
                    fiis: 1.5,
                    agro: 1.0
                }
            },

            {
                titulo:
                    "Grupo Atlas decepciona investidores",

                descricao:
                    "O balanço trimestral mostra queda nas vendas, aumento da dívida e lucro muito abaixo das expectativas.",

                impactos: {
                    rendaFixa: 0.2,
                    acoes: -6.5,
                    fiis: -1.0,
                    agro: -0.5
                }
            }

        ]

    },


    {

        categoria: "FUSÕES E AQUISIÇÕES",

        variantes: [

            {
                titulo:
                    "Megafusão entre Nexa e Solaris é aprovada",

                descricao:
                    "Autoridades aprovam a união de duas grandes empresas. Investidores esperam redução de custos e aumento de competitividade.",

                impactos: {
                    rendaFixa: 0.1,
                    acoes: 6.0,
                    fiis: 1.0,
                    agro: 0.8
                }
            },

            {
                titulo:
                    "Megafusão entre Nexa e Solaris é bloqueada",

                descricao:
                    "Órgãos reguladores rejeitam a operação alegando risco de concentração excessiva do mercado. As empresas envolvidas despencam na bolsa.",

                impactos: {
                    rendaFixa: 0.2,
                    acoes: -5.5,
                    fiis: -0.5,
                    agro: -0.3
                }
            }

        ]

    },


    {

        categoria: "CLIMA",

        variantes: [

            {
                titulo:
                    "Chuvas favorecem safra e projeções são elevadas",

                descricao:
                    "As principais regiões produtoras recebem volumes adequados de chuva. Analistas passam a prever uma safra excepcional.",

                impactos: {
                    rendaFixa: 0.1,
                    acoes: 1.5,
                    fiis: 0.5,
                    agro: 8.0
                }
            },

            {
                titulo:
                    "Seca histórica ameaça grandes regiões produtoras",

                descricao:
                    "Uma forte estiagem prejudica lavouras e reduz as estimativas de produção. Empresas agrícolas enfrentam aumento de custos e perda de produtividade.",

                impactos: {
                    rendaFixa: 0.2,
                    acoes: -2.0,
                    fiis: -1.0,
                    agro: -9.0
                }
            }

        ]

    },


    {

        categoria: "GEOPOLÍTICA",

        variantes: [

            {
                titulo:
                    "Acordo internacional reduz tensão entre países",

                descricao:
                    "Após semanas de negociações, duas potências anunciam um acordo diplomático. Bolsas internacionais reagem positivamente.",

                impactos: {
                    rendaFixa: 0.0,
                    acoes: 5.5,
                    fiis: 2.5,
                    agro: 1.0
                }
            },

            {
                titulo:
                    "Conflito internacional se intensifica",

                descricao:
                    "Novos confrontos aumentam a preocupação com comércio, energia e cadeias globais de produção. Investidores buscam ativos considerados mais seguros.",

                impactos: {
                    rendaFixa: 1.0,
                    acoes: -7.0,
                    fiis: -4.0,
                    agro: 2.0
                }
            }

        ]

    },


    {

        categoria: "INVESTIGAÇÃO",

        variantes: [

            {
                titulo:
                    "Investigação sobre a Vértice Tecnologia é arquivada",

                descricao:
                    "Auditores independentes não encontram irregularidades relevantes nas contas da companhia. As ações recuperam parte das perdas anteriores.",

                impactos: {
                    rendaFixa: 0.0,
                    acoes: 6.5,
                    fiis: 0.5,
                    agro: 0.0
                }
            },

            {
                titulo:
                    "Fraude contábil é descoberta na Vértice Tecnologia",

                descricao:
                    "Uma investigação encontra manipulação de resultados financeiros. Executivos deixam seus cargos e investidores vendem ações do setor.",

                impactos: {
                    rendaFixa: 0.2,
                    acoes: -10.0,
                    fiis: -1.5,
                    agro: -0.5
                }
            }

        ]

    },


    {

        categoria: "JUROS",

        variantes: [

            {
                titulo:
                    "Banco Central reduz a taxa básica de juros",

                descricao:
                    "A inflação apresenta melhora e a autoridade monetária inicia um ciclo de redução dos juros. Empresas e fundos imobiliários ganham força.",

                impactos: {
                    rendaFixa: -0.2,
                    acoes: 4.5,
                    fiis: 6.0,
                    agro: 2.0
                }
            },

            {
                titulo:
                    "Banco Central surpreende e aumenta os juros",

                descricao:
                    "O avanço da inflação leva a autoridade monetária a elevar a taxa básica. Investimentos de maior risco perdem atratividade.",

                impactos: {
                    rendaFixa: 0.9,
                    acoes: -4.5,
                    fiis: -6.0,
                    agro: -2.0
                }
            }

        ]

    },


    {

        categoria: "MERCADO IMOBILIÁRIO",

        variantes: [

            {
                titulo:
                    "Vacância de imóveis comerciais atinge mínima histórica",

                descricao:
                    "Empresas voltam a ocupar escritórios, galpões e centros comerciais. Fundos imobiliários anunciam crescimento nas receitas.",

                impactos: {
                    rendaFixa: 0.1,
                    acoes: 1.5,
                    fiis: 7.5,
                    agro: 0.0
                }
            },

            {
                titulo:
                    "Vacância dispara em imóveis comerciais",

                descricao:
                    "Uma onda de fechamento de empresas aumenta a quantidade de imóveis desocupados e pressiona as receitas de diversos fundos imobiliários.",

                impactos: {
                    rendaFixa: 0.4,
                    acoes: -2.5,
                    fiis: -8.0,
                    agro: -0.5
                }
            }

        ]

    },


    {

        categoria: "AGRONEGÓCIO",

        variantes: [

            {
                titulo:
                    "Países asiáticos ampliam compras de alimentos",

                descricao:
                    "Novos contratos de exportação aumentam fortemente a demanda por produtos agrícolas.",

                impactos: {
                    rendaFixa: 0.1,
                    acoes: 1.5,
                    fiis: 0.5,
                    agro: 8.0
                }
            },

            {
                titulo:
                    "Embargo reduz exportações agrícolas",

                descricao:
                    "Um importante comprador internacional suspende temporariamente importações de diversos produtos.",

                impactos: {
                    rendaFixa: 0.2,
                    acoes: -1.5,
                    fiis: -0.5,
                    agro: -7.5
                }
            }

        ]

    },


    {

        categoria: "TECNOLOGIA",

        variantes: [

            {
                titulo:
                    "Nova tecnologia aumenta produtividade das empresas",

                descricao:
                    "Uma plataforma de automação reduz custos de grandes companhias e aumenta as expectativas de crescimento.",

                impactos: {
                    rendaFixa: 0.0,
                    acoes: 8.0,
                    fiis: 1.0,
                    agro: 2.5
                }
            },

            {
                titulo:
                    "Falha tecnológica paralisa grandes empresas",

                descricao:
                    "Um problema em sistemas digitais interrompe operações, pagamentos e serviços de diversas companhias durante vários dias.",

                impactos: {
                    rendaFixa: 0.4,
                    acoes: -6.0,
                    fiis: -1.5,
                    agro: -1.5
                }
            }

        ]

    },


    {

        categoria: "CIBERSEGURANÇA",

        variantes: [

            {
                titulo:
                    "Ataque digital é contido rapidamente",

                descricao:
                    "Especialistas conseguem impedir que uma tentativa de ataque contra instituições financeiras provoque perdas significativas.",

                impactos: {
                    rendaFixa: 0.1,
                    acoes: 2.5,
                    fiis: 0.5,
                    agro: 0.0
                }
            },

            {
                titulo:
                    "Mega-ataque digital atinge instituições financeiras",

                descricao:
                    "Sistemas de pagamentos ficam temporariamente indisponíveis e empresas precisam interromper operações.",

                impactos: {
                    rendaFixa: -1.0,
                    acoes: -7.5,
                    fiis: -2.5,
                    agro: -1.5
                }
            }

        ]

    },


    {

        categoria: "INFRAESTRUTURA",

        variantes: [

            {
                titulo:
                    "Plano nacional de infraestrutura é aprovado",

                descricao:
                    "Um grande pacote prevê investimentos em rodovias, ferrovias, energia e armazenamento. Empresas de vários setores revisam suas projeções.",

                impactos: {
                    rendaFixa: 0.0,
                    acoes: 5.0,
                    fiis: 4.0,
                    agro: 4.0
                }
            },

            {
                titulo:
                    "Projetos de infraestrutura são suspensos",

                descricao:
                    "Problemas orçamentários provocam o adiamento de obras previstas para transporte e logística.",

                impactos: {
                    rendaFixa: 0.3,
                    acoes: -3.5,
                    fiis: -2.0,
                    agro: -3.0
                }
            }

        ]

    },


    {

        categoria: "ECONOMIA GLOBAL",

        variantes: [

            {
                titulo:
                    "Economia mundial surpreende e acelera",

                descricao:
                    "Novos indicadores apontam crescimento do emprego, consumo e produção em diferentes países.",

                impactos: {
                    rendaFixa: -0.1,
                    acoes: 6.0,
                    fiis: 3.0,
                    agro: 4.0
                }
            },

            {
                titulo:
                    "Grandes economias entram em recessão",

                descricao:
                    "A queda do consumo e da produção aumenta o temor de uma desaceleração prolongada da economia mundial.",

                impactos: {
                    rendaFixa: 0.8,
                    acoes: -8.0,
                    fiis: -5.0,
                    agro: -4.5
                }
            }

        ]

    },


    {

        categoria: "LOGÍSTICA",

        variantes: [

            {
                titulo:
                    "Nova ferrovia reduz custos de transporte",

                descricao:
                    "Uma importante ligação ferroviária começa a operar, reduzindo o custo para transportar mercadorias e produtos agrícolas.",

                impactos: {
                    rendaFixa: 0.0,
                    acoes: 3.0,
                    fiis: 2.0,
                    agro: 5.5
                }
            },

            {
                titulo:
                    "Paralisação fecha importante corredor de exportação",

                descricao:
                    "Problemas logísticos impedem a circulação de mercadorias e provocam atrasos em exportações.",

                impactos: {
                    rendaFixa: 0.2,
                    acoes: -3.5,
                    fiis: -2.0,
                    agro: -6.0
                }
            }

        ]

    },


    {

        categoria: "CRISE INSTITUCIONAL",

        variantes: [

            {
                titulo:
                    "País fictício encerra crise política com acordo",

                descricao:
                    "Após semanas de instabilidade, governo, parlamento e oposição chegam a um acordo institucional. A percepção de risco diminui.",

                impactos: {
                    rendaFixa: 0.2,
                    acoes: 5.0,
                    fiis: 3.5,
                    agro: 2.0
                }
            },

            {
                titulo:
                    "Ruptura institucional gera crise em país fictício",

                descricao:
                    "Uma grave crise política provoca protestos, interrupções econômicas e forte aumento da incerteza nos mercados.",

                impactos: {
                    rendaFixa: -1.0,
                    acoes: -9.0,
                    fiis: -6.0,
                    agro: -4.0
                }
            }

        ]

    },


    {

        categoria: "CONSUMO",

        variantes: [

            {
                titulo:
                    "Confiança do consumidor dispara",

                descricao:
                    "Famílias aumentam gastos e empresas revisam para cima suas previsões de vendas para os próximos meses.",

                impactos: {
                    rendaFixa: -0.1,
                    acoes: 5.0,
                    fiis: 3.0,
                    agro: 1.0
                }
            },

            {
                titulo:
                    "Famílias reduzem consumo e empresas ficam preocupadas",

                descricao:
                    "O aumento do endividamento leva consumidores a cortar gastos. Empresas anunciam revisão de investimentos.",

                impactos: {
                    rendaFixa: 0.5,
                    acoes: -5.0,
                    fiis: -3.0,
                    agro: -1.5
                }
            }

        ]

    },


    {

        categoria: "ENERGIA",

        variantes: [

            {
                titulo:
                    "Nova fonte de energia reduz custos industriais",

                descricao:
                    "Uma inovação permite que grandes empresas diminuam significativamente suas despesas com energia.",

                impactos: {
                    rendaFixa: 0.0,
                    acoes: 5.5,
                    fiis: 1.5,
                    agro: 2.0
                }
            },

            {
                titulo:
                    "Crise energética aumenta custos das empresas",

                descricao:
                    "Problemas na geração de energia provocam aumento das tarifas e reduzem as margens de diversos setores.",

                impactos: {
                    rendaFixa: 0.5,
                    acoes: -5.5,
                    fiis: -2.0,
                    agro: -3.0
                }
            }

        ]

    },


    {

        categoria: "ESCÂNDALO CORPORATIVO",

        variantes: [

            {
                titulo:
                    "Auditoria confirma regularidade nas contas de grande empresa",

                descricao:
                    "Depois de rumores sobre problemas financeiros, uma auditoria independente conclui que não houve manipulação relevante dos resultados.",

                impactos: {
                    rendaFixa: 0.0,
                    acoes: 4.0,
                    fiis: 1.0,
                    agro: 0.5
                }
            },

            {
                titulo:
                    "Executivos são acusados de desviar recursos",

                descricao:
                    "Um escândalo corporativo provoca demissões, investigações e forte perda de confiança entre investidores.",

                impactos: {
                    rendaFixa: 0.3,
                    acoes: -8.5,
                    fiis: -2.0,
                    agro: -1.0
                }
            }

        ]

    }

];


/* =====================================================
   VARIÁVEIS
===================================================== */

let simulacao = [];

let historicoPerfis = {};

let slideAtual = 0;

let idSimulacao = "";


/* =====================================================
   ELEMENTOS HTML
===================================================== */

const mesIndicador =
    document.getElementById("mesIndicador");

const mesNome =
    document.getElementById("mesNome");

const categoriaEvento =
    document.getElementById("categoriaEvento");

const tituloEvento =
    document.getElementById("tituloEvento");

const descricaoEvento =
    document.getElementById("descricaoEvento");

const impactosMercado =
    document.getElementById("impactosMercado");

const cardsPerfis =
    document.getElementById("cardsPerfis");

const barraProgresso =
    document.getElementById("barraProgresso");

const contadorSlides =
    document.getElementById("contadorSlides");

const btnAnterior =
    document.getElementById("btnAnterior");

const btnProximo =
    document.getElementById("btnProximo");

const btnNova =
    document.getElementById("btnNova");

const slideMes =
    document.getElementById("slideMes");

const slideFinal =
    document.getElementById("slideFinal");

const rankingFinal =
    document.getElementById("rankingFinal");

const simulationId =
    document.getElementById("simulationId");


/* =====================================================
   FUNÇÕES AUXILIARES
===================================================== */

function numeroAleatorio(min, max) {

    return Math.random() * (max - min) + min;

}


function limitar(valor, minimo, maximo) {

    return Math.min(
        Math.max(valor, minimo),
        maximo
    );

}


function embaralhar(array) {

    const copia = [...array];

    for (
        let i = copia.length - 1;
        i > 0;
        i--
    ) {

        const j =
            Math.floor(
                Math.random() * (i + 1)
            );

        [
            copia[i],
            copia[j]
        ] = [
            copia[j],
            copia[i]
        ];

    }

    return copia;

}


function dinheiro(valor) {

    return new Intl.NumberFormat(
        "pt-BR",
        {
            style: "currency",
            currency: "BRL"
        }
    ).format(valor);

}


function percentual(valor) {

    const sinal =
        valor > 0
            ? "+"
            : "";

    return (
        sinal +
        valor.toFixed(2)
            .replace(".", ",") +
        "%"
    );

}


function classeVariacao(valor) {

    if (valor > 0.05) {
        return "positivo";
    }

    if (valor < -0.05) {
        return "negativo";
    }

    return "neutro";

}


function setaVariacao(valor) {

    if (valor > 0.05) {
        return "▲";
    }

    if (valor < -0.05) {
        return "▼";
    }

    return "●";

}


/* =====================================================
   CRIAR UMA NOVA SIMULAÇÃO
===================================================== */

function criarSimulacao() {

    idSimulacao =
        Math.random()
            .toString(36)
            .substring(2, 7)
            .toUpperCase();

    simulationId.textContent =
        "#" + idSimulacao;


    /*
        Seleciona 12 tipos de acontecimentos
        diferentes.
    */

    const eventosEscolhidos =
        embaralhar(eventos)
            .slice(0, 12);


    simulacao = eventosEscolhidos.map(
        evento => {

            /*
                Sorteia um dos possíveis
                desfechos.
            */

            const variante =
                evento.variantes[
                    Math.floor(
                        Math.random() *
                        evento.variantes.length
                    )
                ];


            /*
                Pequena oscilação normal
                do mercado.

                Isso impede que duas rodadas
                com notícias semelhantes tenham
                exatamente os mesmos resultados.
            */

            const ruido = {

                rendaFixa:
                    numeroAleatorio(
                        0.35,
                        0.75
                    ),

                acoes:
                    numeroAleatorio(
                        -1.5,
                        1.5
                    ),

                fiis:
                    numeroAleatorio(
                        -1.0,
                        1.0
                    ),

                agro:
                    numeroAleatorio(
                        -1.5,
                        1.5
                    )

            };


            const retornos = {};


            for (const ativo in ativos) {

                retornos[ativo] =
                    limitar(

                        variante
                            .impactos[ativo]
                        +
                        ruido[ativo],

                        -20,
                        20

                    );

            }


            return {

                categoria:
                    evento.categoria,

                titulo:
                    variante.titulo,

                descricao:
                    variante.descricao,

                retornos:
                    retornos

            };

        }
    );


    calcularPerfis();

}


/* =====================================================
   CALCULAR O PATRIMÔNIO DOS PERFIS
===================================================== */

function calcularPerfis() {

    historicoPerfis = {};


    for (
        const perfilId in perfis
    ) {

        historicoPerfis[perfilId] = {

            saldo:
                CAPITAL_INICIAL,

            meses:
                []

        };

    }


    simulacao.forEach(
        (mes, indice) => {

            for (
                const perfilId in perfis
            ) {

                const perfil =
                    perfis[perfilId];

                let retornoPerfil = 0;


                /*
                    Retorno da carteira =
                    soma dos retornos dos ativos
                    multiplicados pelo peso
                    de cada investimento.
                */

                for (
                    const ativo in
                    perfil.alocacao
                ) {

                    retornoPerfil +=

                        mes.retornos[ativo]
                        *
                        perfil.alocacao[ativo];

                }


                const saldoAnterior =
                    historicoPerfis[
                        perfilId
                    ].saldo;


                const novoSaldo =
                    saldoAnterior
                    *
                    (
                        1 +
                        retornoPerfil / 100
                    );


                historicoPerfis[
                    perfilId
                ].saldo =
                    novoSaldo;


                historicoPerfis[
                    perfilId
                ].meses.push({

                    mes:
                        indice,

                    retorno:
                        retornoPerfil,

                    saldo:
                        novoSaldo

                });

            }

        }
    );

}


/* =====================================================
   EXIBIR UM MÊS
===================================================== */

function mostrarMes(indice) {

    slideMes.classList.remove(
        "oculto"
    );

    slideFinal.classList.add(
        "oculto"
    );


    const mes =
        simulacao[indice];


    mesIndicador.textContent =
        `MÊS ${indice + 1} DE 12`;

    mesNome.textContent =
        meses[indice];

    categoriaEvento.textContent =
        mes.categoria;

    tituloEvento.textContent =
        mes.titulo;

    descricaoEvento.textContent =
        mes.descricao;


    barraProgresso.style.width =
        `${((indice + 1) / 12) * 100}%`;


    contadorSlides.textContent =
        `${indice + 1} / 12`;


    mostrarMercados(
        mes.retornos
    );


    mostrarPerfis(
        indice
    );


    btnAnterior.disabled =
        indice === 0;


    if (indice === 11) {

        btnProximo.textContent =
            "Ver balanço final →";

    }
    else {

        btnProximo.textContent =
            "Próximo mês →";

    }

}


/* =====================================================
   EXIBIR IMPACTOS NOS MERCADOS
===================================================== */

function mostrarMercados(retornos) {

    impactosMercado.innerHTML = "";


    for (
        const ativoId in ativos
    ) {

        const ativo =
            ativos[ativoId];

        const valor =
            retornos[ativoId];

        const classe =
            classeVariacao(valor);

        const seta =
            setaVariacao(valor);


        const card =
            document.createElement(
                "article"
            );


        card.className =
            "mercado-card";


        card.innerHTML = `

            <div class="mercado-icone">
                ${ativo.icone}
            </div>

            <h4>
                ${ativo.nome}
            </h4>

            <div class="variacao ${classe}">
                ${seta}
                ${percentual(valor)}
            </div>

        `;


        impactosMercado.appendChild(
            card
        );

    }

}


/* =====================================================
   EXIBIR PERFIS
===================================================== */

function mostrarPerfis(indice) {

    cardsPerfis.innerHTML = "";


    for (
        const perfilId in perfis
    ) {

        const perfil =
            perfis[perfilId];

        const resultado =
            historicoPerfis[
                perfilId
            ].meses[indice];


        const acumulado =

            (
                resultado.saldo
                /
                CAPITAL_INICIAL
                -
                1
            )
            *
            100;


        const card =
            document.createElement(
                "article"
            );


        card.className =
            "perfil-card";


        let alocacaoHTML = "";


        for (
            const ativoId in
            perfil.alocacao
        ) {

            const porcentagem =

                perfil.alocacao[
                    ativoId
                ]
                *
                100;


            alocacaoHTML += `

                <span>
                    ${ativos[ativoId].nome}:
                    ${porcentagem}%
                </span>

            `;

        }


        card.innerHTML = `

            <h3>
                ${perfil.nome}
            </h3>

            <p class="perfil-tipo">
                ${perfil.descricao}
            </p>

            <span class="saldo-label">
                Patrimônio atual
            </span>

            <div class="saldo">
                ${dinheiro(resultado.saldo)}
            </div>

            <div class="resultados-perfil">

                <div>

                    <small>
                        Resultado do mês
                    </small>

                    <strong
                        class="
                        ${classeVariacao(
                            resultado.retorno
                        )}
                        "
                    >
                        ${percentual(
                            resultado.retorno
                        )}
                    </strong>

                </div>


                <div>

                    <small>
                        Resultado acumulado
                    </small>

                    <strong
                        class="
                        ${classeVariacao(
                            acumulado
                        )}
                        "
                    >
                        ${percentual(
                            acumulado
                        )}
                    </strong>

                </div>

            </div>


            <div class="alocacao">

                ${alocacaoHTML}

            </div>

        `;


        cardsPerfis.appendChild(
            card
        );

    }

}


/* =====================================================
   BALANÇO FINAL
===================================================== */

function mostrarFinal() {

    slideMes.classList.add(
        "oculto"
    );

    slideFinal.classList.remove(
        "oculto"
    );


    mesIndicador.textContent =
        "12 MESES CONCLUÍDOS";

    mesNome.textContent =
        "Balanço final";


    barraProgresso.style.width =
        "100%";


    contadorSlides.textContent =
        "Resultado";


    btnProximo.style.display =
        "none";


    btnAnterior.disabled =
        false;


    const resultados = [];


    for (
        const perfilId in perfis
    ) {

        const dados =
            historicoPerfis[
                perfilId
            ];

        const ultimoMes =
            dados.meses[
                dados.meses.length - 1
            ];


        const retornoTotal =

            (
                ultimoMes.saldo
                /
                CAPITAL_INICIAL
                -
                1
            )
            *
            100;


        const melhorMes =
            Math.max(
                ...dados.meses.map(
                    item =>
                        item.retorno
                )
            );


        const piorMes =
            Math.min(
                ...dados.meses.map(
                    item =>
                        item.retorno
                )
            );


        resultados.push({

            perfilId:
                perfilId,

            nome:
                perfis[perfilId]
                    .nome,

            saldo:
                ultimoMes.saldo,

            retorno:
                retornoTotal,

            melhorMes:
                melhorMes,

            piorMes:
                piorMes

        });

    }


    resultados.sort(
        (a, b) =>
            b.saldo - a.saldo
    );


    rankingFinal.innerHTML = "";


    resultados.forEach(
        (resultado, indice) => {

            const card =
                document.createElement(
                    "article"
                );


            card.className =
                "ranking-card";


            if (indice === 0) {

                card.classList.add(
                    "primeiro"
                );

            }


            let medalha =
                `${indice + 1}º`;


            if (indice === 0) {
                medalha = "🥇 1º";
            }

            if (indice === 1) {
                medalha = "🥈 2º";
            }

            if (indice === 2) {
                medalha = "🥉 3º";
            }


            card.innerHTML = `

                <div class="posicao">
                    ${medalha}
                </div>

                <h3>
                    ${resultado.nome}
                </h3>

                <div class="valor-final">
                    ${dinheiro(
                        resultado.saldo
                    )}
                </div>

                <div
                    class="
                    retorno-final
                    ${classeVariacao(
                        resultado.retorno
                    )}
                    "
                >

                    ${percentual(
                        resultado.retorno
                    )}

                    no ano

                </div>


                <div class="estatisticas">

                    <span>
                        Capital inicial:
                        ${dinheiro(
                            CAPITAL_INICIAL
                        )}
                    </span>

                    <span>
                        Melhor mês:
                        ${percentual(
                            resultado.melhorMes
                        )}
                    </span>

                    <span>
                        Pior mês:
                        ${percentual(
                            resultado.piorMes
                        )}
                    </span>

                </div>

            `;


            rankingFinal.appendChild(
                card
            );

        }
    );

}


/* =====================================================
   NAVEGAÇÃO
===================================================== */

function atualizarTela() {

    btnProximo.style.display =
        "inline-block";


    if (slideAtual < 12) {

        mostrarMes(
            slideAtual
        );

    }
    else {

        mostrarFinal();

    }

}


btnProximo.addEventListener(
    "click",
    () => {

        if (slideAtual < 12) {

            slideAtual++;

            atualizarTela();

        }

    }
);


btnAnterior.addEventListener(
    "click",
    () => {

        if (slideAtual > 0) {

            slideAtual--;

            atualizarTela();

        }

    }
);


/* =====================================================
   NOVA SIMULAÇÃO
===================================================== */

btnNova.addEventListener(
    "click",
    () => {

        slideAtual = 0;

        criarSimulacao();

        atualizarTela();

    }
);


/* =====================================================
   CONTROLE PELO TECLADO

   Seta direita = próximo mês
   Seta esquerda = mês anterior
===================================================== */

document.addEventListener(
    "keydown",
    evento => {

        if (
            evento.key ===
            "ArrowRight"
        ) {

            if (
                slideAtual < 12
            ) {

                slideAtual++;

                atualizarTela();

            }

        }


        if (
            evento.key ===
            "ArrowLeft"
        ) {

            if (
                slideAtual > 0
            ) {

                slideAtual--;

                atualizarTela();

            }

        }

    }
);


/* =====================================================
   INICIAR
===================================================== */

criarSimulacao();

atualizarTela();