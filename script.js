'use strict';
/* Textos copiados do material de regras */
const RULES = {
 "espirito": [
  {
   "name": "Ódio Incontrolável",
   "text": "Quando entrar em morrendo, você não cai. Ao invés disso, você entra em um estado de fúria incontrolável e incessante. Uma vez por turno, obrigatoriamente, você deve causar dano a um ser, seja um aliado ou um inimigo. Quando o combate acabar, você cai no chão, morrendo de verdade dessa vez, e deve ser salvo em uma quantidade de turnos igual seu valor em Espírito. Essa habilidade tem uma duração igual a d4 + Espírito de turnos durante o combate."
  },
  {
   "name": "Controle Corporal",
   "text": "Após cair no chão em morrendo, você consegue realizar um teste de Fortitude/Espírito para agir uma vez no seu turno. Diferente de Ódio Incontrolável, você pode realizar quais ações desejar após ter sucesso no dado. O DT do teste é 4 + (Espírito x 1.5) e diminui em 1 a cada 2 turnos, caso você tenha sucesso. Ao falhar, a DT aumenta em 1."
  },
  {
   "name": "Quem decidiu isso?",
   "text": "Ao entrar em morrendo, você consegue recuperar 2d4 + Espírito/Fortitude PVs e remover a condição de Morrendo. Você se recusa a morrer tão cedo, e seu corpo continua funcionando. Claro, isso só se aplica se você ainda tiver um corpo. Funciona uma vez por sessão."
  },
  {
   "name": "Mania",
   "text": "Uma vez por cena, você consegue soltar uma quantidade de adrenalina no seu corpo capaz de matar alguém. Mas, você está acostumado a isso. Os seguintes efeitos se aplicam a você por 1d4 + Espírito turnos.\n\n- Vantagem em testes de Corpo\n- Imunidade aos efeitos de Enjoado, Tonto e Fraco.\n- +2m de Deslocamento."
  },
  {
   "name": "Além da Dor",
   "text": "Ao estar ferido gravemente, você pode escolher ignorar os efeitos do mesmo. Sangramentos, desmembramentos, desmaios e etc. por uma quantidade de turnos igual a Espírito x 2. Você só consegue ignorar os efeitos se a habilidade for ativada antes deles acontecerem, no caso de desmaios e nocautes. Em desmembramentos e outros efeitos similares, você ignora o dano de condições até a habilidade acabar.\nPorém, os efeitos retornam quando os turnos acabarem. Além disso, todo dano que você teria recebido, que não provém de ataques, são reduzidos pela metade quando Além da Dor acabar."
  },
  {
   "name": "Força Mental",
   "text": "Você recebe vantagem em testes contra tentativas de influenciar você, seja através de controle mental, manipulação social ou controle de implantes cerebrais através de ondas eletromagnéticas. Além disso, pode ter um sucesso por cena em testes de resistência mental."
  }
 ],
 "feats": {
  "Muay Thai": "O Muay Thai é uma modalidade de combate que utiliza um sistema de oito pontos de contato, sendo eles: Punhos, cotovelos, joelhos e pernas. Em confrontos próximos, é extremamente perigoso.\n\n- Seus ataques corpo-a-corpo passam a ser considerados armas letais.\n- Se estiver adjacente a um oponente, pode realizar um teste de Reflexos oposto para impedir uma ação dele. (Como recarregar uma arma, puxar algo do inventário e etc.)\n- Possui desvantagens para resistir a manobras.",
  "Jiu-Jitsu": "A modalidade do Jiu-Jitsu se concentra em dominar adversários através de agarrões e técnicas de submissão. Sua eficácia aumenta de forma considerável quando o praticante estabelece controle prático sobre o oponente.\n\n- Possui vantagens ao realizar manobras.\n- Aumenta o dado de dano em 1 contra oponentes agarrados/imobilizados.\n- Ao evitar um ataque corpo-a-corpo, pode realizar um teste de Reflexos oposto para tentar agarrar o inimigo.\n- Contra oponentes que não estejam agarrados, possui desvantagem.\n- Enquanto estiver de pé ou o seu oponente não estiver agarrado, reduz sua Defesa em 1.",
  "Boxe": "A modalidade do Boxe se concentra na utilização quase exclusiva dos punhos, também da movimentação defensiva e exploração da abertura dos alvos. Seus praticantes conseguem identificar oportunidades para contra-atacar sem se comprometer.\n\n- Aumenta 1 dado de dano de ataques desarmados.\n- Aumenta a esquiva do praticante em 2, e reduz sua Defesa em 2.\n- Possui vantagem em contra ataques, contanto que sejam desarmados.\n- Uma vez por rodada, pode sacrificar sua Ação Padrão para aumentar sua esquiva em 2 na próxima rodada.",
  "Kung Fu": "O Kung Fu é uma modalidade que engloba diversas tradições marciais chinesas, sendo uma esbelta mistura e demonstração de sua cultura. Seus movimentos coordenados exploram técnicas de defesa e ataques envolvendo o equilíbrio corporal e a movimentação do adversário.\n\n- Aumenta a Defesa em 2 e reduz a Esquiva em 1.\n- Aumenta o dano desarmado em 1 dado.\n- Possui vantagem ao resistir tentativas de desarme e manobras de imobilização.\n- Pode usar uma manobra defensiva para impor uma desvantagem no próximo ataque do alvo caso ele erre um ataque contra você.",
  "Capoeira Angolana": "Uma versão mais brutal e “suja” da capoeira regional, focada em golpes baixos e eficazes, mas ainda mantendo a malandragem de sua vertente regional.\n\n- Aumenta um dado de dano desarmado.\n- Ao acertar um golpe crítico, tem 20% de chance de deslocar um osso do oponente, deixando-o Lento por Corpo turnos e atordoado por 1.\n- Reduzindo seu dano pela metade, pode aumentar a chance de atordoar um oponente para 50%. (Par ou ímpar em 1d10)\n- Aumenta a Esquiva e a Defesa em 1.\n- Por 5 PA, você pode reduzir o dano de um ataque corpo-a-corpo pela metade ao ter sucesso em um teste de Fortitude DT 5.",
  "Capoeira Regional": "A vertente da capoeira mais conhecida no Brasil, focada em movimentos imprevisíveis, rápidos e que acertam como uma marreta. Os praticantes dessa arte marcial utilizam movimentos bruscos para confundir o oponente e criar aberturas.\n\n- Aumenta um dado de dano desarmado.\n- Ao acertar um golpe crítico, tem 30% de chance de deixar um inimigo atordoado por 1 turno.\n- Aumenta a Esquiva do praticante em 2.\n- Ao esquivar/defender um ataque, você pode se deslocar até metade do seu movimento em qualquer direção, somente uma vez por rodada.\n- Possui vantagem para resistir contra empurrões, desarmes ou tentativas de derrubada. Não acumula com outras vantagens.",
  "Kick-boxing": "Uma modalidade que combina técnicas de boxe com chutes, priorizando ataques contínuos, combinações e muita pressão sob o adversário. Seus praticantes conseguem sobrecarregar o oponente através de golpes consecutivos e força avassaladora.\n\n- Aumenta o nível de dano em 1, e após 3 golpes consecutivos, aumenta o dado de dano em 1, também, caso os golpes acertem.\n- Ataques críticos possuem 5% (20 em d20) de chance de nocautear o adversário.\n- Reduz a Esquiva em 2 e a Defesa em 1, porém adiciona RD igual a Corpo.",
  "Krav Maga": "Esse sistema de combate prioriza a neutralização rápida de ameaças, utilizando de técnicas agressivas que exploram vulnerabilidades e buscam encerrar confrontos de forma eficaz e agressiva.\n\n- Aumenta 1 dado de dano desarmado e 2 níveis.\n- Possui vantagem ao realizar manobras ofensivas, desarmes e qualquer tentativa de incapacitação.\n- Ao atacar um oponente que já tenha recebido dano, recebe uma vantagem por 1d4 turnos.\n- Caso um oponente tente agarrá-lo, pode realizar um contra-ataque.\n- Reduz a Esquiva em 2 e aumenta a Defesa em 1.",
  "Sanda": "Combinando técnicas de golpe, projeções e queda, os praticantes de Sanda utilizam ataques para desequilibrar e controlar a posição do oponente. Seus praticantes são capazes de alternar entre ataques diretos e manobras de controle.\n\n- Recebe RD 5 contra ataques corpo-a-corpo e 2 contra outros ataques.\n- Aumenta o dano desarmado em 1 dado e 1 nível.\n- Ao esquivar ou defender um ataque, você consegue realizar uma técnica de projeção ou de queda, deixando o adversário caído por 1d4 turnos caso ele falhe em um teste de Reflexos oposto.\n- Possui desvantagem ao resistir a manobras de imobilização.",
  "MMA": "Você pode escolher 2 vantagens de outras lutas que conheça, porém, deve escolher também 2 desvantagens. Não pode ser usado com Lutas de Maestria.\n\nAo gastar 3 pontos de perícia adicionais, pode escolher mais uma vantagem e desvantagem.\n\nVantagens que aumentem nível ou dado de dano só acumulam até 2 de cada.",
  "Dedução": "Você consegue analisar a cena para garantir vantagem em um atributo e desvantagem em outro, sacrificando certa parte de sua estratégia para ampliar outra e sair no topo. Pode comunicar para os seus aliados para garantir a mesma vantagem.",
  "Raciocínio Rápido": "Seu cérebro é acelerado, e o mundo em torno de você se torna slow-mo por alguns segundos, como se você estivesse em um filme de ação.\nUma vez por cena, você pode reduzir a execução de uma rolagem de Mente em um.",
  "História": "Você obteve diversos conhecimentos sobre história, através de livros ou arquivos online antes da internet sumir, se tornado sua própria biblioteca. Uma vez por cena, você pode realizar um teste de Percepção/Investigação para saber se já viu algo parecido antes e receber uma pista.",
  "Simulação": "A sua mente roda a milhão. Você consegue simular cenários e prever como as coisas irão se sair, como se fosse uma máquina. Uma vez por cena, você pode realizar um teste de Tática para simular a situação atual e, caso tenha sucesso, recebe vantagem no próximo ataque.",
  "Moldar Cognição": "Sua mente é mais resistente que a dos outros, se tornando uma fortaleza (quase) impenetrável. Uma quantidade de vezes igual a seu nível em Mente dividido por 2, você pode negar um dano de integridade.",
  "Mapeamento Emocional": "Mapeando as emoções das pessoas, você consegue descobrir e desvendar mistérios sobre elas. Uma quantidade de vezes por cena igual ao seu nível de Persona + Mente você pode rolar um dado e, caso tenha sucesso, uma pista sobre o alvo será revelada para você com base no que você consegue observar sobre seus maneirismos e comportamento.",
  "Mente Inabalável": "Você ganha vantagem para resistir efeitos mentais e se torna imune a efeitos causados por alvos que tenham 2 níveis de Mente abaixo do seu. Você, também, consegue suprir suas emoções e ignorar uma condição de Insanidade uma vez por cena, mas a próxima cura de Integridade que receber é cortada pela metade.",
  "Estado de Calmaria": "Uma vez por cena, você pode entrar em um estado de calmaria mental absoluta. O que significa que você ganha vantagem em todos os testes de ataque e defesa (caso tenha) e pode ignorar testes opostos que causariam condições mentais. Se torna imune a condições de Insanidade enquanto estiver com este modo ativo. 1d6 para decidir quantos turnos ficará com esse modo. Após esse estado acabar, você realiza um teste de Espírito. Em uma falha, recebe 1d10 dano de Integridade, ignorando insanidade.",
  "Controle de Narrativa": "Você se conta uma mentira tantas vezes que ela se torna verdade para você. Recebe 2 vantagens em testes que envolvem mentir e enganar. Uma vez por cena, você pode ter sucesso imediato em um teste mencionado acima, porém, você acredita fielmente na mentira e recebe 1d4 dano de Integridade. Ser um mentiroso sujo não é algo bom. Pelo menos, não costumava ser.",
  "Leitura de Microexpressões": "Você consegue perceber pequenas movimentações nos músculos faciais das pessoas, e consegue deduzir o que elas estão sentindo de forma razoavelmente precisa, através de estudos sobre padrões comportamentais que você já teve.\n\nGanha vantagens em testes de Intuição e Influência (em certas ocasiões) e +1 em duas perícias de Persona de sua escolha.",
  "Pressão Espiritual": "Você consegue pressionar um alvo, seja através de sua reputação tenebrosa ou simplesmente pela sua postura intimidante ou bizarra, fazendo qualquer um tremer de pavor contra você.\n\nVocê realiza um teste de Intimidação contra o alvo, caso tenha sucesso, ele revelará uma pista relevante para a situação de vocês. Só pode ser usado em certas situações.",
  "Exploração Mental": "Com seus conhecimentos, você consegue manipular alvos com uma maestria assustadora. Você pode realizar um teste de Persuasão e, caso tenha sucesso, o alvo aumenta 1 nível de relação automaticamente. Não pode aumentar de aliado para leal, nem de rival para desprezo. O alvo começa a te perceber e te enxergar de uma forma melhor, seja por um pequeno gesto, como entregar uma lata extra de comida ou garrafa d'água, ou por incluir ele em uma conversa ou situação social.",
  "Presença Inofensiva": "Suprimindo sua presença, você se torna alguém mais “inofensivo”, se portando como indefeso ou simplesmente alguém que não apresenta nenhuma ameaça. Você ganha vantagem em testes de Iniciativa quando o combate se inicia de forma “surpresa”. Você também ganha vantagem em testes de Influência que envolvem enganar.",
  "Presença Ofensiva": "Se impondo às pessoas ao seu redor, você se torna uma figura mais intimidante e imponente, se portando como alguém que deve ser temido, como alguém que está presente somente para machucar. Você ganha vantagem em testes de Iniciativa quando o combate se inicia de forma esperada e vantagem em testes de Influência que envolvem intimidação.",
  "Hierarquia Calibrada": "Realizando um teste de Influência e tendo um sucesso, todos os NPCs da cena estão suscetíveis a te seguir e seguir seus comandos. Narrativamente, você pode ter feito isso por intimidação ou por persuasão. Sendo ou um tirano maligno, intimidante e brutal, ou uma pessoa alegre e fácil de conversar, você consegue convencer os outros a te seguir.",
  "Little Star": "Uma boa comunicação é invejada por muitos, mas uma péssima comunicação é odiada por todos. Com uma habilidade e talento impressionante para encher linguiça e manter uma conversa viva por fios, você enche a mente do alvo de informações inúteis e conversas sem nexo e consegue causar uma desvantagem em uma perícia comum qualquer. Efetividade depende da interpretação.",
  "Eu Conheço um Cara": "No tempo que você esteve vivo, durante ou antes do Apocalipse, você fez muitos amigos (e inimigos). De qualquer forma, você ainda sim fez muitas conexões. Uma vez por missão, você pode contatar uma das suas conexões e receber um auxílio. Depende da situação."
 },
 "classText": {
  "Sobrevivente": "Um humano comum sem muitas especializações, sendo apenas uma pessoa qualquer com conhecimento geral básico. Concede treinamento em 2 perícias de sua escolha.",
  "Atirador": "Experiente com armas de fogo ou de arremesso, você se tornou uma peça essencial em muitos grupos de sobreviventes por aí. Aumenta 1 nível em Pontaria e Precisão e reduz o custo de armas de fogo pela metade.",
  "Peso Pesado": "Você, através de mutações, implantes ou exercício, se tornou um verdadeiro colosso. Ganha +3 PV total e +2 PV por nível em Corpo. Com um corpo pesado, você se torna uma máquina imparável no combate, no campo de guerra e em todo lugar.",
  "Médico": "Através de uma faculdade de medicina, livros ou tutoriais no YouTube, você se tornou um médico experiente, sabendo lidar muito bem com a anatomia humana. Sua cura tem um nível e um dado a mais.",
  "Operador": "Como um operador, você se torna especialista em missões gerais, sendo útil tanto para ataque quanto para infiltração e defesa. Garante +1 em Pontaria ou Violência e Tática ou Sobrevivência. Sua Defesa ou Esquiva aumenta em 1. Três vezes por cena, você pode motivar um aliado para garantir +1 no próximo teste que ele realizar.",
  "Especialista": "Tendo experiência com múltiplas tarefas e profissões te tornou alguém versátil e inteligente, facilmente se adaptando à diversas tarefas. Você, uma vez por turno, pode realizar um teste de perícia que não é treinado como se fosse, gastando 3 PA para realizar o teste. Você recebe treinamento em 3 perícias adicionais. Só pode ser usado em situações específicas.",
  "Pesquisador": "Sendo extremamente inteligente e especializado em pesquisar e estudar, você é fundamental na exploração e até mesmo em alguns combates. Você recebe vantagem em uma perícia de Mente de sua escolha, desde que não seja utilizada para ataques, e treinamento em duas perícias extras. Pode trocar as duas perícias adicionais por um grau a mais em uma perícia que já seja treinado, somente perícias de Mente.",
  "Caçador": "Experiente em perseguir, esconder e matar de forma silenciosa, você é um monstro no apocalipse. O ápice dos sobreviventes. Uma vez por cena, pode marcar um alvo, garantindo um bônus de +1 em ataques e margem de crítico reduzida em 1 contra o alvo. Tem vantagem em testes de Percepção ou Furtividade.",
  "Mecânico": "Tempos difíceis precisam de pessoas fortes, e você é forte. No apocalipse, veículos e próteses modificadas se tornaram comuns, e alguém precisa arrumá-las de vez em quando. Aumenta seu grau de treinamento de Tecnologia em 1 e te permite consertar próteses como se fossem parte do corpo. Pode reativar próteses, veículos, geradores ou dispositivos eletrônicos danificados por 3 PA e um teste de Tecnologia. Dispositivos reativados funcionam normalmente pelo resto da cena, necessitando de um reparo completo após a cena.",
  "Mutante": "Seja através de radiação, experimentos no seu corpo, ou só uma sorte (ou azar?) extremo, seu corpo é diferente dos outros humanos. Essa origem deve ser aprovada pelo mestre. Escolher esta origem significa aceitar o fardo de mutações no seu corpo, com consequências imprevisíveis. Tem desvantagem em testes de Persona, excluindo Intimidação. Recebe +1 PV por nível de Corpo e pode escolher entre 3 habilidades;",
  "Ciberhumano": "Desde um corpo impresso até um corpo mecânico totalmente modificado, você se adaptou ao apocalipse de forma industrial e moderna, com um pingo de humanidade perdida. Escolha duas modificações corporais para ter (somente uma delas pode aumentar um atributo). Escolha, também, duas da lista abaixo. Essa origem deve ser aprovada pelo mestre."
 },
 "subText": {
  "Carniçal": "Acostumado a comer restos e passar fome, você consegue ficar 1 dia sem comer. Toda comida te sacia por 2 dias ao invés de um. Consegue se alimentar de comida estragada sem ter penalidades. Cura 1d3 ao se alimentar pela primeira vez no dia e tem vantagem em testes contra envenenamento, caso sejam de Fortitude.",
  "Vagante": "Acostumado a perambular e explorar por aí, você consegue receber loot melhor de rolagens de Investigação. Uma vez por cena, você consegue aumentar um grau de um teste de Investigação. (Falha > Sucesso > Crítico)",
  "Esperto": "Por ter uma experiência maior conversando, seja através de publicidade, palestras, trabalhos fora do país ou outros, você consegue desenrolar uma conversa de forma mais descontraída. Pode ser treinado em 1 perícia extra de Persona e ter uma habilidade de Persona.",
  "Franco Atirador": "Experiente com armas de longo alcance, como rifles e snipers. Aumenta a distância de ataques por armas de fogo em 1 e reduz a margem de crítico de armas de longa distância por 1.",
  "Breacher Tático": "Profissional com escopetas e arrombamento, você se torna alguém essencial em situações de infiltração. Sua margem de crítico com escopetas é reduzida em um e você causa o dobro de dano em objetos quando utiliza escopetas.",
  "Fuzileiro": "Altamente qualificado com fuzis e metralhadoras, você se torna um pilar em missões de ataque. Sua margem de crítico com fuzis e metralhadoras é reduzida em 1 e, por 6 PA, você pode realizar um ataque adicional que causa metade do dano.",
  "Juggernaut": "Através de uma armadura ou exoesqueleto pesado e denso, você se torna a própria arma. Seus socos tem mais um dado e nível de ataque e recebe RD igual a Corpo x 3. Infelizmente depende da sua armadura. Seu movimento é reduzido em 3m. Sua armadura começa a perder RD após uma quantidade de ataques igual ao seu valor de Corpo, e perde 1 RD por turno.",
  "Deformado": "Em um mundo repleto de radiação, monstros e animais selvagens, você se adaptou a isso, se tornando um ser terrível, porém forte. Ganha +2 PV por nível em Corpo e todos seus ataques corpo-a-corpo tem sua margem de crítico reduzido em 1. Seus instintos violentos desprezam armas de fogo, tendo um prejuízo de -1 em todas rolagens com arma de fogo. Escolha entre 3 opções;",
  "Pernas Grandes": "Recebe +2m de Deslocamento e ignora desvantagens de movimento que não sejam imobilização. Suas pernas são grossas e se movem com uma eficiência assustadora, parecendo uma máquina, ou um animal.",
  "Músculos Densos": "Seus ataques corpo-a-corpo causam um dado de dano extra. Seus músculos são robustos e sólidos, sendo mais semelhantes a placas metálicas do que carne humana.",
  "Couraça Natural": "Recebe RD igual ao dobro do seu nível em Corpo. Sua pele é dura e resistente, parecendo uma camada de metal fina.",
  "Monstruoso": "Um deformado que passou dos limites de seu corpo. Você se assemelha mais à uma criatura grotesca e vil do que a um ser humano comum. Tem desvantagem em todos os testes de Persona, exceto Intimidação, que possui vantagem. Recebe +1 PV por nível de Corpo e tem sua margem de crítico de ataques corpo-a-corpo reduzida em 2. Suas mãos grandes e tortas tem dificuldade em segurar armas, causando uma desvantagem toda vez que atirar com uma, também possui um prejuízo de -1 com armas de fogo. Pode escolher entre as 3 opções a seguir;",
  "Corpo Amaldiçoado": "Seus músculos se desenvolveram e cresceram de forma anormal e grotesca. Concede +1 em Violência e rolagens de dano de Corpo.",
  "Forma Predadora": "Seus sentidos aguçados e corpo mais forte são idênticos ao de um predador natural, garantindo bônus de +1 em Percepção e Reflexos e imunidade a ataques surpresa.",
  "Fortaleza Viva": "Seu corpo, coberto de placas ósseas debaixo da pele, ganha uma resistência absurda. Obtém RD igual ao seu valor de Corpo que não pode ser ignorado. Garante, também, vantagem em testes de resistência de venenos e toxinas.",
  "Biólogo": "Experiente com animais, também, agora você consegue curar e ajudar animais. Te garante vantagem em testes de Adestramento e animais geralmente não te atacam. Uma vez por cena, pode gastar 2 PA para ter sucesso crítico automático em um teste de Adestramento.",
  "Especialista em Anatomia": "Focando somente na anatomia humana, você consegue remover alguém do estado de morrendo sem testes extras. Também, pode realizar um teste de Medicina para causar 1d6 de dano a mais após analisar as fraquezas de um alvo. Pode falar essas fraquezas para um aliado para fazer com que seu ataque cause 1d4 a mais.",
  "Especialista em Mecabiologia": "Sendo um cientista louco, entusiasta de tecnologia ou um fã de sci-fi, você obteve experiência extrema com próteses e implantes mecânicos. Você consegue “curar” e arrumar próteses, e pode pegar uma prótese da loja por 75% de seu preço original. Tem resistência à psicose cibernética. Uma vez por cena, pode realizar um teste de Medicina ou Tecnologia e gastar 2 PA para reativar uma prótese danificada com um teste de Medicina ou Tecnologia. Próteses reativadas duram uma cena, precisando ser tratadas depois.",
  "Veterano": "Após vivenciar horrores em guerras e combates, sua mente se tornou mais resistente. Te garante a capacidade de reduzir um dano de Integridade pela metade (0 caso for 1) e você pode escolher somar Violência ou Precisão em qualquer ataque que realizar (não pode ser mudado).",
  "Especialista em Explosivos": "Te deixa utilizar e modificar explosivos sem necessitar da habilidade de mesmo nome. Todo dano provindo de explosivos causa ⅓ de dano a menos e você recebe RD igual ao seu nível de Tática contra explosivos. Todo explosivo seu ignora RD igual ao seu nível de Tecnologia +1.",
  "Tática Furtiva": "Sendo especializado em infiltração ou furtividade, você recebe um bônus de +1 em Furtividade ou Percepção, inimigos tem -1 para perceber você e você pode escolher entre 2 habilidades;",
  "Sombra Viva": "Você é lendário e necessário em missões furtivas. Recebe vantagem em um teste de Furtividade por cena e realiza um teste normal de Furtividade após atacar, ao invés de ter uma desvantagem.",
  "Recon Total": "Com seus olhos treinados perfeitamente para missões de reconhecimento, você se torna um localizador portátil. Recebe uma vantagem em Percepção por cena e tem direito a realizar um teste de Percepção para detectar ataques surpresa (não pode ser realizado com vantagem).",
  "Engenhoqueiro": "Experiente com, bom, tudo, você consegue improvisar uma ferramenta simples por cena. Recebe um bônus de +1 em Tecnologia. Uma vez por cena, também, pode improvisar uma armadilha, como alarme, explosivo e etc, com sucata adequada, claro. Testes de Tecnologia envolvendo reparos simples recebem vantagem. Todas armadilhas improvisadas causam dano reduzido.",
  "Faz-Tudo": "Sendo o ápice do Especialista, recebe treinamento em duas perícias adicionais, podendo escolher uma perícia para aumentar um grau de treinamento. Pode usar a habilidade de Especialista uma vez por cena sem custo de PA.",
  "Armamentista": "Após passar sua vida toda utilizando a mesma arma, ela quase fala com você. Você consegue sentir a Espírito dela. Escolha uma arma específica, você recebe um bônus de +1 no ataque com ela e pode somar seu valor de Mente no dano de um ataque gastando 2 PA, pode ser usado uma vez por turno e uma quantidade de vezes igual a metade do seu valor de mente.",
  "Xenobiologia": "Estudando as formas de vida presentes no apocalipse, você obteve conhecimento extenso sobre sua biologia e comportamentos. Aumenta seu grau de treinamento de Ciências em 1 e, pode realizar um teste de Ciências para analisar uma criatura e ajudar seus aliados, garantindo +1 de Defesa por 1d4 turnos contra a criatura.",
  "Entusiasta do Oculto": "Após desenvolver um interesse e curiosidade sobre o oculto, você começou a estudar as artes ocultas e assuntos que aterrorizam pessoas comuns. Seu grau de treinamento em Conhecimentos Ocultos aumenta em 1, e pode realizar testes para identificar fenômenos paranormais e receber uma evidência crucial sobre sua origem, natureza e efeitos no caso de um sucesso.",
  "Cientista": "Obcecado por ciências da natureza, você se tornou alguém experiente e intelectual, uma peça fundamental para pesquisas e análises demoradas. Aumenta seu grau de treinamento de ciências em 1 e permite analisar amostras para determinar sua composição. Pode, também, fabricar químicos e compostos diversos, como explosivos, venenos, compostos simples, medicinas, solventes, combustíveis ou outros não especificados, no quesito do mestre. A complexidade, tempo de preparo e materiais necessários para fabricação são decididos pelo mestre e pelas circunstâncias.",
  "Predador": "Uma quantidade de vezes por cena igual ao seu nível em Mente (arredondado para baixo), pode realizar um teste de Intimidação contra a Espírito/Fortitude de um alvo para fazer com que ele não consiga se movimentar na sua próxima ação. Aumenta um grau de treinamento em Intimidação ou Atletismo.",
  "Mutilador Noturno": "Focado na caça noturna, seja com um machado ou uma besta, você se adaptou a noite e sua escuridão sem fim. Não possui desvantagens em testes de Mente em escuridão parcial e soma seu grau de treinamento de Precisão em ataques feitos em ambientes escuros.",
  "Caçador de Monstros": "Após viver tempo o suficiente no apocalipse, você conseguiu se adaptar às formas de vidas demoníacas que existem nele. Recebe +1 em ataques contra criaturas maiores que você e, caso passe um turno completo analisando uma criatura, seus ataques ignoram RD igual seu grau de treinamento em Violência. Aumenta seu grau de treinamento de Ciências ou Pontaria e Violência ou Sobrevivência em 1.",
  "Sucateiro": "Acostumado a trabalhar em ferros velhos, você se tornou excepcional em arrancar o máximo de sucata possível de veículos e outros eletrônicos. Você consegue uma quantidade de sucata extra igual ao seu grau de treinamento em Tecnologia quando desmonta dispositivos (eficácia varia). Também, pode criar eletrônicos novos a partir da sucata. Complexidade, tempo de preparo e disponibilidade de criação são determinadas pelo mestre.",
  "Cibercirurgião": "O apocalipse trouxe consigo a abundância de próteses e modificações corporais extremas, e alguém precisa manter elas de pé quando a medicina não consegue. Uma vez por cena de descanso ou investigação, você pode modificar a prótese de um personagem para fazer com que o mesmo receba um bônus de +1 pelos próximos 1d4 turnos quando for utilizar sua prótese. Pode ser aplicado para combate ou uso geral, devendo escolher um dos dois.",
  "Engenheiro de Campo": "Focado em combate, seja por experiência militar ou guerras clandestinas, você se tornou apto em consertar dispositivos eletrônicos sob pressão, sendo essencial em combate. Uma vez por cena, pode forçar uma prótese, gerador, veículo ou dispositivo eletrônico à funcionar sem necessitar de um teste, porém, no fim da cena o dispositivo quebra e precisa do dobro de recursos para consertá-lo. Consegue consertar eletrônicos danificados como uma Ação de Leveza gastando 6 PA e realizando um teste de tecnologia. Dispositivos consertados por essa habilidade necessitam um reparo completo antes dessa habilidade ser utilizada novamente.",
  "Ossos de Aço": "Recebe RD igual a 2 e +1 PV por nível. Uma vez por cena, pode escolher evitar uma condição extrema que seja imposta em você.",
  "Garras Naturais": "Tendo unhas maiores ou crescimentos ósseos que saem das pontas dos seus dedos, seus ataques são grotescos. Em um crítico corpo-a-corpo, causa sangramento leve em um alvo. Seus ataques corpo-a-corpo causam um nível de dano a mais. Não pode ser utilizado com soco inglês.",
  "Velocista": "Com pernas e músculos mais adaptador para correr, seu corpo se torna uma máquina na corrida. Soma seu valor de Corpo no seu deslocamento e aumenta mais um grau de treinamento em Atletismo/Acrobacia ou Levantamento/Iniciativa, podendo escolher somente 2.",
  "Aberração": "Você é um monstro, feio e terrível, e todos ao seu redor tem nojo ou medo de você. Você ganha mais uma vantagem em testes de Intimidação e mais uma desvantagem em Persona. Toda vez que sofrer uma condição, ganhe uma vantagem em testes opostos contra o ser que te causou essa condição por 1d4 turnos. Pode ser ativado uma quantidade de vezes igual ao seu grau de treinamento em Violência. Vantagens obtidas através dessa habilidade não se acumulam.",
  "Parasita": "Toda vez que infligir sangramento em um alvo, cura uma quantidade de PVs igual ao seu nível em Corpo. Essa habilidade pode ser ativa somente uma vez por alvo, por cena. Você sente prazer em ver o sangue escorrer e isso faz o seu próprio fluir pelo seu corpo de forma acelerada. Consumir sangue te permite curar 1d3 de PVs e pode servir de alimento em situações precárias.",
  "Quimera": "Toda vez que um dia começar, jogue um d6. O dado irá decidir sua mutação para o dia. Uma vez por sessão, pode jogar o dado novamente, trocando sua mutação. A lista de vantagens (e desvantagens) é decidida pelo mestre e pode ou não ser compartilhada. Toda vez que um jogador decide realizar o teste novamente, a mutação escolhida não pode ser a mesma. Realizar o teste novamente faz com que você perca todos os efeitos da mutação descartada.",
  "Colosso": "O apocalipse não te fez inteligente, te fez forte. A dor praticamente não existe para você, mas você não é imortal. Escolha uma perícia de Corpo para ter vantagem e outra diferente para aumentar seu grau de treinamento. Você ganha RD igual ao seu nível de Corpo, e perde deslocamento no mesmo valor. Não pode ser utilizado com Velocista e a RD não acumula com Ossos de Aço. Uma vez por cena, pode fazer com que um ataque crítico efetuado contra você seja um ataque normal. Criaturas menores tem desvantagem para te moverem contra sua Espírito.",
  "Pele Sintética": "Com uma pele feita de uma mistura de fibra de carbono e diversos metais e plásticos, ela se torna mais resistente. Garante RD 2 e imunidade a condições de ataques elétricos (como nocaute e o dano extra do Trovador). Sua pele é gelada ao toque, o que causa aversão natural de outras formas de vida.",
  "Coração Frígido": "Uma bomba de líquido no lugar de um coração. Uma vez por cena, pode instantaneamente parar um sangramento causado em você. Tem vantagem para resistir aos efeitos causados por dor ou ataques físicos. Seu pulso é fraco e torna diagnósticos médicos mais difíceis.",
  "Braços de Pistão": "Um pistão mecânico implantado no seu braço. Feio e grande, porém altamente eficaz. Aumenta 1 dado do seu dano corpo-a-corpo. São enormes e te dão desvantagem em operar itens “delicados” e em um teste de Persona da escolha do mestre.",
  "Estabilizadores Corporais": "Dispositivos de ponta instalados no seu corpo que servem para estabilizar ele e tornar mais difícil (não impossível) derrubá-lo. Ganha vantagem em testes de Acrobacia e Atletismo e aumenta o grau de treinamento de uma dessas perícias.",
  "Esqueleto Metálico": "Uma cirurgia horrível foi feita em você para te tornar mais resistente e forte. Garante +2 PV por Corpo e vantagem em uma perícia de Corpo de sua escolha. As cicatrizes da operação são horríveis e espalhadas pelo seu corpo. Você não consegue nadar tão bem devido ao seu peso aumentado.",
  "Pulmões Biomecânicos": "Par substituto para seus pulmões que te deixa imune a toxinas e efeitos aéreos. Seus pulmões fazem um chiado alto quando prende sua respiração ou quando se esforça muito.",
  "Modelo Ótico Combativo": "Par de olhos modificados que foram implantados em lugar dos seus originais. Te garante visão noturna e vantagem em uma perícia de Mente. Luzes muito fortes podem danificar o visor, causando desvantagem em Mente. Seus olho"
 },
 "chimera": [
  "+3 RD e vantagem em testes opostos físicos",
  "+2 PV por Corpo e vantagem em testes de resistência",
  "+3m deslocamento e vantagem em Atletismo ou Acrobacia",
  "+1 dado de dano físico e +1 PV por Corpo",
  "+1 grau de treinamento em uma perícia de ataque e uma de resistência",
  "+1 classe de tamanho, RD igual a Corpo e vantagem em Corpo"
 ],
 "mutanteNote": "Mutante, assim como outras classes, também possui subclasses, apesar de já ser boa o suficiente por si só.",
 "classIntro": "Abaixo, estão algumas classes e arquétipos que você pode escolher ter, se encaixando em padrões comuns de RPGs. Você pode escolher uma classe para ter e uma subclasse. Cada classe possui uma subclasse que te garante bônus e vantagens. O mestre pode limitar as classes de uma mesa dependendo da campanha.",
 "items": [
  {
   "name": "Braço Biomecânico",
   "price": 8,
   "note": "",
   "desc": "Uma prótese mecânica que substitui um braço perdido ou arrancado de propósito. Aumenta 1 em Corpo e garante algumas vantagens narrativas ou em testes. Não pode ser arrancado por explosões ou impactos."
  },
  {
   "name": "Chip Cerebral",
   "price": 8,
   "note": "",
   "desc": "Uma prótese mecânica que substitui parte do seu cérebro para conceder mais 1 ponto em Mente ou Persona e garante vantagens narrativas ou em testes. Caso seja afetado por um PEM, realize um teste de Espírito. No evento de uma falha, você desmaia por 1d4 horas. Te torna imune a ser nocauteado."
  },
  {
   "name": "Exoesqueleto Metálico",
   "price": 8,
   "note": "",
   "desc": "Algo que se assemelha a uma “armadura” metálica que cobre a parte superior do seu corpo. Pode ser usado com lutas e pode ser usado no combate corpo-a-corpo para aumentar 1 dado de dano e garante RD igual aos seus Pontos de Defesa. Caso tenha 2 de Corpo e este item, você pode carregar um Escudo Pesado."
  },
  {
   "name": "Medula Mecânica",
   "price": 8,
   "note": "",
   "desc": "Um implante mecânico diretamente na sua medula óssea. Envia sinais nervosos elétricos diretamente para o seu cérebro de forma mais rápida que seu corpo conseguiria naturalmente. Aumenta seu grau de treinamento em Reflexos em 1 e te garante vantagem no mesmo."
  },
  {
   "name": "Pernas com Propulsão",
   "price": 8,
   "note": "",
   "desc": "Pernas com um sistema de propulsão a jato que servem para pulos mais altos, vôo curto e velocidade maior. Aumenta seu deslocamento em 3m, grau de treinamento em Reflexos e te torna imune a terreno difícil."
  },
  {
   "name": "Prótese Ocular Avançada",
   "price": 6,
   "note": "",
   "desc": "Uma lente fina e extremamente avançada que reside no seu olho, podendo ter diversas funções como: visão noturna, visão de calor, interfaces customizadas e mais. Pode ser desativada com um PEM."
  },
  {
   "name": "Prótese Ocular Comum",
   "price": 6,
   "note": "",
   "desc": "Modificação ocular que conecta seu olho ao seu cérebro de forma mais direta, pulando alguns tecidos redundantes. Aumenta a velocidade com que seu cérebro é capaz de processar informações recebidas via ocular. Aumenta seu grau de treinamento em Reflexos/Percepção/Investigação em 1."
  },
  {
   "name": "Detector de Ameaças",
   "price": 6,
   "note": "",
   "desc": "Através de implantes na sua pele que detectam movimentos, você se torna capaz de perceber movimentos em curta distância, te tornando imune à condição de Desprevenido e aumentando sua esquiva em 2."
  },
  {
   "name": "Implante de Impulso Reflexivo",
   "price": 4,
   "note": "",
   "desc": "Através de uma pequena placa mãe metálica instalada no seu tronco encefálico e conectada pela sua medula, seus reflexos aumentam e sua velocidade de reação se torna sobre-humano.\nAumenta seu grau de treinamento em Reflexos em dois graus."
  },
  {
   "name": "Cyberdeck",
   "price": 4,
   "note": "",
   "desc": "Uma prótese de braço que possui uma tela de tamanho médio, e que pode ser usada para se conectar em dispositivos, portas digitais, computadores e qualquer outra tecnologia que receba ondas. Ao tentar se conectar a um sistema simples, realize um teste de Tecnologia DT 6. Em um sucesso, você se conecta com sucesso. Em uma falha, você deve esperar um turno antes de tentar novamente."
  },
  {
   "name": "Alimentos",
   "price": 2,
   "note": "",
   "desc": "Um engradado de água ou de comida enlatada. Garante 2 refeições completas, incluindo água e alimento."
  },
  {
   "name": "Armamento Leve",
   "price": 3,
   "note": "",
   "desc": "Uma pistola, um revólver ou uma lâmina improvisada. Para ver o dano/efeitos das armas veja a lista que será mostrada abaixo."
  },
  {
   "name": "Armamento Pesado",
   "price": 5,
   "note": "",
   "desc": "Rifles de assaltos, metralhadoras, marretas de demolição, etc. A lista de armas disponíveis está um pouco abaixo desta seção."
  },
  {
   "name": "Veículo",
   "price": 6,
   "note": "",
   "desc": "Um veículo modificado para durar tempos e tempos no Apocalipse. Um veículo reforçado/armado custa 2 Pontos a mais. Qualquer modificação extra não especificada custa 2 ou mais Pontos."
  },
  {
   "name": "Combustível",
   "price": 2,
   "note": "",
   "desc": "Querosene, gasolina, diesel, qualquer forma de combustível que foi encontrada antes do mundo ir a merda."
  },
  {
   "name": "Kit de Perícia",
   "price": 2,
   "note": "",
   "desc": "Pode ser usado, uma vez por sessão, para permitir um jogador a realizar um teste de perícia como se fosse treinado nela. Não pode ser usado em algumas perícias."
  },
  {
   "name": "Lockpick",
   "price": 1,
   "note": "",
   "desc": "Pode ser gasto para ter um sucesso imediato para arrombar uma fechadura ou mantê-lo no inventário para receber vantagem em qualquer teste para arrombar fechaduras."
  },
  {
   "name": "Kit de Primeiros Socorros",
   "price": 3,
   "note": "",
   "desc": "Um kit de primeiros socorros, com tesouras, esparadrapo, gaze, entre outros, que pode ser utilizado 3 vezes para realizar testes de medicina com vantagem. Caso seja usado, pode curar 3d4 + Medicina Pontos de Vida."
  },
  {
   "name": "Bandoleira",
   "price": 3,
   "note": "",
   "desc": "Uma bandoleira prática e confiável. Escolha 3 itens no seu inventário, esses 3 itens agora podem ser empunhados e armazenados como uma ação bônus."
  },
  {
   "name": "Mochila Militar",
   "price": 4,
   "note": "",
   "desc": "Aumenta seu espaço de carga em 8. Tem um compartimento falso no fundo que pode ser utilizado para esconder 4 itens de carga baixa, como sucata, munições, comida, água e etc."
  },
  {
   "name": "Sucata",
   "price": 1,
   "note": "",
   "desc": "Uma pilha de metal, plástico e materiais misteriosos que foram salvos antes de serem reciclados. Certas melhorias e itens necessitam de uma quantidade específica de sucata para serem realizados."
  },
  {
   "name": "Escudo",
   "price": 3,
   "note": "",
   "desc": "Concede a habilidade de bloquear um ataque, reduzindo seu dano pela metade. Também, caso tenha 3 pontos em Mente, treinamento em Reflexos e Precisão, pode bloquear, também, ataques a distância de armas de disparo. A quantidade de vezes que você pode utilizar essa habilidade é igual ao seu valor em Mente. (válido para as duas)"
  },
  {
   "name": "Armadura Leve",
   "price": 5,
   "note": "",
   "desc": "Reduz o dano recebido em 4. Reduz seu deslocamento em 2m. Aumenta sua defesa em 2. Causa desvantagens em Perícias de Luta."
  },
  {
   "name": "Armadura Pesada",
   "price": 7,
   "note": "",
   "desc": "Reduz o dano recebido em 8. Porém, reduz sua esquiva em 3 e seu deslocamento em 4m. Aumenta sua defesa em 3. Te torna incapaz de usar Perícias de Luta que façam uso de suas pernas/sejam de alta mobilidade."
  },
  {
   "name": "Explosivo Improvisado",
   "price": 5,
   "note": "",
   "desc": "Um explosivo comumente utilizado por terroristas para causar choque e reações negativas. Causa 3d8 de dano e tem 50% de chance de arrancar um membro. Caso o alvo esteja em uma distância maior que 3 metros, reduz o dano pela metade, evita a condição, porém causa sangramento variável. O alvo pode realizar um teste de Reflexos ou Fortitude para escapar ou reduzir o dano pela metade.\n(Desastre - Forte\nFalha - Médio\nSucesso - Evita)"
  },
  {
   "name": "Explosivo Plástico",
   "price": 6,
   "note": "Requer Treinamento em Explosivos",
   "desc": "Um explosivo utilizado pelas forças armadas, manufaturado de forma profissional e segura. Causa 5d6 de dano e aumenta a área efetiva para 6 metros. O alvo, também, pode realizar um teste de Reflexos ou Fortitude para escapar ou reduzir o dano pela metade."
  },
  {
   "name": "KitKat",
   "price": 1,
   "note": "",
   "desc": "Um KitKat ordinário que você encontrou antes do mundo acabar. Ou durante, se procurou nos lugares certos. Uma relíquia durante o apocalipse, sendo um item relativamente raro. Cura 1d4 PVs. Limite de 4."
  },
  {
   "name": "Cicatrizante Químico",
   "price": 2,
   "note": "",
   "desc": "Pequena garrafa com um bico de spray que ejeta um líquido gelado anti-inflamatório e coagulante. Cura 2d4 + Medicina e pode ser utilizado como Ação de Leveza."
  },
  {
   "name": "Cicatrizante Inflamável",
   "price": 2,
   "note": "",
   "desc": "Uma garrafa com uma mistura de líquidos horríveis disparada de um bico de metal. Fogo. Ele cicatriza a partir da dor. Impede sangramento médio e cura 2d4 + Violência PVs."
  },
  {
   "name": "Corda",
   "price": 1,
   "note": "",
   "desc": "Entrelaçado de fibras resistente e usado para diversos fins, como amarrar um machado, uma pessoa, uma árvore, um carro...\nTem 15 metros de comprimento."
  },
  {
   "name": "Kit de Ferramentas",
   "price": 3,
   "note": "",
   "desc": "Caixa metálica que armazena diversos itens que podem ser utilizados para inúmeros fins, consiste de um martelo, uma parafusadeira, uma chave inglesa, parafusos e pregos, etc."
  },
  {
   "name": "Gancho de Metal",
   "price": 6,
   "note": "",
   "desc": "Um gancho com uma ponta que estende conectado a uma corda, pode ser utilizado para escalar ou fixado em um haste conectado ao chão para ser utilizado de tirolesa."
  },
  {
   "name": "Granada P.E.M",
   "price": 7,
   "note": "",
   "desc": "Pequeno dispositivo que se assemelha a uma granada de luz, só que ao invés de disparar luz, dispara um pulso eletromagnético que serve para desativar tecnologias inimigas, contanto que sejam capazes de receber essas ondas. Afeta uma área de 4 metros. O alvo tem direito a um teste de Tecnologia ou de Fortitude para evitar o efeito."
  },
  {
   "name": "Gerador P.E.M",
   "price": 8,
   "note": "",
   "desc": "Tem os mesmo efeitos da granada, porém, contínuo e em uma área maior. Afeta uma área de 150m e requer duas mãos livres para carregar. Pesa 300kg. Um luxo durante o apocalipse, mas pode te ajudar de formas que você nunca iria imaginar. O alvo tem direito a um teste de Tecnologia ou Fortitude para resistir."
  },
  {
   "name": "Traje Hazmat",
   "price": 4,
   "note": "",
   "desc": "Traje amarelo e com um visor transparente na cabeça. Usado para sobreviver em áreas contaminadas por radiação. Evita dano por radiação e evita a condição Envenenado por Radiação."
  },
  {
   "name": "Medidor Geiger",
   "price": 3,
   "note": "",
   "desc": "Pequeno dispositivo de cor variável que mede a intensidade da radiação presente no local. Ao entrar em um local com radiação, o dispositivo começa a apitar. O pior pesadelo de qualquer ser humano é ouvir um som contínuo desse aparelho."
  },
  {
   "name": "Escudo Pesado",
   "price": 10,
   "note": "",
   "desc": "Um escudo feito com aço sólido e alguns dos metais mais pesados e resistentes que pode ser encontrado. Contém, também, camadas de cerâmica, kevlar, borracha, sorbothane, UHWMPE, tudo isso em uma estrutura de “colmeia” feita para ser a maneira perfeita de absorver impactos. Caso esteja em cobertura total atrás do escudo, se torna imune a dano provindo de armas de fogo e reduz todo o dano de armas explosivas para ¼. Requer 3 de força para carregar, pesa 300kg. Precisa ser carregado com as duas mãos e pode ser montado no chão."
  },
  {
   "name": "Rádio",
   "price": 2,
   "note": "",
   "desc": "Um rádio comum capaz de receber e emitir diversos tipos de ondas. Pode ser modificado da forma que desejar."
  },
  {
   "name": "Skate",
   "price": 3,
   "note": "",
   "desc": "Skate comum encontrado por aí. Dobra seu deslocamento. (Requer treinamento em Acrobacia)"
  },
  {
   "name": "Granada",
   "price": 3,
   "note": "",
   "desc": "Uma granada que explode (impossível) poucos segundos após um pequeno pino metálico ser removido. Dispara milhares de fragmentos de metal que rasgam e cortam tudo no seu caminho. Um alvo deve realizar um teste de Fortitude ou Reflexos para evitar metade do dano ou evitar o dano completo (caso possível). No evento de uma granada explodir em distância adjacente a um alvo, tem 50% (par ou ímpar em 1d10) de chance de desmembrar o mesmo. Causa 4d6 de dano. O alvo tem direito a um teste de Reflexos ou Fortitude para escapar ou reduzir o dano pela metade. (Limite: 3)"
  },
  {
   "name": "Sertralina",
   "price": 1,
   "note": "",
   "desc": "Cartela de antidepressivo pesado… Possui 30 comprimidos brancos pequenos. Cada comprimido cura 1 ponto de Integridade, e tomar demais pode ter efeitos contrários, ou outros efeitos que você não espera…"
  },
  {
   "name": "Radioshield-X",
   "price": 4,
   "note": "",
   "desc": "Uma pílula que contém diversos agentes químicos que buscam neutralizar e repor todos os componentes radioativos presentes no seu corpo. Não previne as condições da radiação, somente o dano que ela causa."
  },
  {
   "name": "Molotov",
   "price": 4,
   "note": "",
   "desc": "Garrafa de álcool ou outro material inflamável com um pedaço de tecido na ponta que pode ser aceso para causar um pequeno incêndio em uma área de 2m. Causa 3d4 por turno que o alvo está na área."
  },
  {
   "name": "Granada de Luz",
   "price": 5,
   "note": "",
   "desc": "Um dispositivo pequeno que causa um flash de luz branca que deixa qualquer alvo que esteja olhando em direção ao mesmo cego por 1 turno. Todo alvo tem direito a um teste de Reflexos para fechar os olhos antes da granada explodir."
  },
  {
   "name": "Thermavanta MK.III",
   "price": 8,
   "note": "",
   "desc": "Visor semi-digital que tem diversos modos, varia entre proteção solar, visão termal, visão noturna e pode ser usado como óculos de grau também. Tem funções como zoom e se assemelha a um “celular”. Tem vantagem em testes de Reflexos que envolvam visão. É afetado por PEMs."
  },
  {
   "name": "Escudo Plasmático",
   "price": 6,
   "note": "",
   "desc": "Um pequeno disco metálico com uma máquina menor ainda dentro que produz uma espécie de energia tangível. Concede a habilidade de reduzir o dano em ⅓ e gerar uma pequena explosão quando um ataque te acerta. Causa 1d8 de dano que ignora RD, apenas em ataques corpo-a-corpo. Tem as mesmas funções de um escudo comum."
  },
  {
   "name": "Granada de Plasma",
   "price": 9,
   "note": "",
   "desc": "Uma esfera metálica com diversos poros ao redor de sua estrutura. Cada poro explode em energia pura e causa 6d6 de dano. Um ser que é morto por essa granada tem a quantidade de turnos que sobrevive em morrendo reduzido em 1."
  },
  {
   "name": "Roupa Ghillie",
   "price": 6,
   "note": "",
   "desc": "Manto coberto de folhas, lixo ou qualquer outra coisa que te ajude a camuflar bem em ambientes urbanos. Garante uma vantagem para se esconder e, caso o inimigo não tenha Percepção, Investigação ou Intuição treinado você ganha +2 no teste."
  },
  {
   "name": "VacPack",
   "price": 10,
   "note": "",
   "desc": "Uma VacPack é uma tecnologia lendária de exploração interplanetária, uma arma que tem a capacidade de sugar e armazenar itens de variados tamanhos. Pode, também, disparar uma onda de energia cinética que consegue empurrar um alvo (caso falhe em um teste de Atletismo). Em questão de mecânica, dobra seu inventário. Porém, a VacPack é pesada demais para carregar e necessita 2 níveis em Corpo."
  },
  {
   "name": "Drone",
   "price": 7,
   "note": "",
   "desc": "Um drone multifuncional que pode ser utilizado tanto para ofensiva quanto para defensiva. Este drone vem em 2 versões, sendo elas:\nOfensiva: Montado com uma torreta Sentinela™, da linha Unidade de Proteção (cortesia de M. LTDA+). Causa 1d3 x 1d4 de dano e tem um alcance extremo. Tem locomoção de 8m por turno e, caso deseje, a arma pode ser trocada por uma de calibre pesado, a Bastião™, que é, em sua essência, uma escopeta militar com alcance curto e extremamente pesada, o que diminui o alcance para curto e a movimentação para 4m, porém, aumenta o dano para 2d8 e necessita uma recarga. Possui 30 PVs. Por padrão, o drone consome sua Ação Comum para agir, mas, gastando 4 PA, ele age sem gastar sua ação. O drone tem +2 em ataques e soma seu valor de Pontaria pela metade. Possui 3 espaços de inventário.\nDefensiva: Montado com 2 pequenos braços mecânicos, este drone defensivo consegue segurar um escudo, absorver impactos, e explorar. Para testes, este drone consta como tendo 1 nível em Corpo. Possui 45 de PV, deslocamento de 9m, 8 de RD, e, uma vez por cena, pode bloquear um ataque, porém recebe o dobro do dano, evitando com que o usuário receba. Possui visão térmica e tem +2 em todos os testes de investigação, somando metade do valor de perícia do usuário. Possui 7 espaços de inventário.\nTodos os drones possuem uma I.A que aprende e conversa com o usuário conforme é utilizada. A I.A pode apresentar erros e comportamentos inesperados."
  },
  {
   "name": "Scanner",
   "price": 5,
   "note": "",
   "desc": "Um scanner eletrônico com uma I.A embutida que consegue analisar e aprender. Usado para observar materiais e analisar amostras do ambiente, conseguindo detectar infecções, formas de vida indesejadas e elementos específicos. Garante bônus em testes de Investigação/Percepção. A I.A não é perfeita e pode cometer erros."
  },
  {
   "name": "EpiPen",
   "price": 2,
   "note": "",
   "desc": "Uma caneta com adrenalina que serve para te manter de pé por tempo extra. Pode ser usado para providenciar 1d4 PVs temporários que somem após 1d4 turnos ou como uma reação após receber um ataque letal para não morrer. Usos adicionais têm efeitos imprevisíveis."
  },
  {
   "name": "Besouro™",
   "price": 5,
   "note": "",
   "desc": "Tecnologia militar de vigilância de M. LTDA+, um pequeno besouro metálico com cerca de 6cm de tamanho, possui uma câmera de alta definição e microfone embutido para coleta de dados."
  },
  {
   "name": "Camosuit",
   "price": 8,
   "note": "",
   "desc": "Roupa que possui tecnologia de ponta para disfarce. Utiliza um sistema baseado em camaleões para trocar de cor e se adaptar ao ambiente. Ao ficar parado por mais de 2 turnos no mesmo lugar, recebe +1 de Furtividade que acumula. A cada 4 turnos, realiza um teste de Tecnologia. O dispositivo pode errar às vezes."
  },
  {
   "name": "Âncora Portátil",
   "price": 7,
   "note": "",
   "desc": "Um dispositivo que atira um pino de metal longo, capaz de perfurar metal, concreto e pedras. Usado para escalar, amarrar animais, carros e etc. Se aplicado corretamente, consegue aguentar pesos de até 6.5 toneladas. Uso indevido deste produto (como caça ilegal de formas de vida classe colosso ou maior) é considerado um crime hediondo e punível com prisão e multas."
  },
  {
   "name": "Sistema de Produtividade Ampliada™",
   "price": 4,
   "note": "",
   "desc": "Um pequeno chip implantado no seu cérebro que elimina certos hormônios e libera hormônios positivos no seu cérebro, aumentando sua produtividade geral e bem estar. Aumenta 2 PA total por grau de treinamento em Fortitude."
  },
  {
   "name": "Explosivo Autônomo, Inteligente e Portátil™",
   "price": 8,
   "note": "",
   "desc": "Um E.A.I.P é uma pequena esfera explosiva que consegue reconhecer e diferenciar alvos de inimigos, distinguindo perfeitamente entre eles. Causa 5d6 de dano e explode somente sobre rígidas diretrizes. Tem deslocamento de 6m e pode ser controlado remotamente."
  },
  {
   "name": "Cota de Malha",
   "price": 3,
   "note": "",
   "desc": "Emaranhado de ferro feito para proteger contra cortes e impactos. Concede 3 de RD contra ataques corpo-a-corpo."
  },
  {
   "name": "Dispositivo Thermite",
   "price": 6,
   "note": "",
   "desc": "O dispositivo thermite é um pequeno tubo com um primer na ponta, recheado com térmita, um pó feito com magnésio e óxido férrico.\nAo ativar o primer, a substância entra em ignição e é despejada pela ponta do tubo, causando 4d6 de dano. Além de derreter pessoas, também derrete metal, concreto e outras substâncias."
  }
 ],
 "sets": [
  {
   "name": "Conjunto de Operações Especiais",
   "price": 12,
   "desc": "Um conjunto completo e perfeito para o apocalipse. Caso um player escolha este item, pode escolher 3 da lista abaixo;",
   "list": [
    "Pistola",
    "Fuzil de Assalto",
    "Kit de Primeiros Socorros x2",
    "Thermavanta MK.III",
    "Escudo",
    "Roupa Ghillie",
    "Molotov x2",
    "Granada x2",
    "Gancho de Metal",
    "Cicatrizante Químico/Inflamável x2"
   ]
  },
  {
   "name": "Conjunto de Próteses",
   "price": 12,
   "desc": "Um conjunto perfeito caso você queira ser um ciborgue perfeito para combate ou qualquer outro fim. Apenas UM dos itens do conjunto pode aumentar atributo, mas ainda sim dando as vantagens comuns. Você pode escolher 3 próteses.",
   "list": [
    "Braço Biomecânico x2",
    "Chip Cerebral",
    "Medula Mecânica",
    "Prótese Ocular Comum",
    "Prótese Ocular Avançada",
    "Exoesqueleto Metálico",
    "Pernas com Propulsão x2",
    "Cyberdeck",
    "Implante de Impulso Reflexivo",
    "Detector de Ameaças"
   ]
  },
  {
   "name": "Conjunto de Rato Corporativo",
   "price": 12,
   "desc": "Sendo um ratinho de grandes corporações, como a Morning ou a M. LTDA+, você obteve alguns favores de executivos e grandes nomes das corporações. Você pode escolher 4 itens.",
   "list": [
    "Camosuit",
    "Besouro™",
    "E.I.A.P™",
    "Sistema de Produtividade Ampliada™",
    "Âncora Portátil",
    "EpiPen x3",
    "Scanner",
    "Drone",
    "VacPack",
    "Granada de Plasma",
    "Thermavanta MK.III",
    "Escudo Plasmático"
   ]
  }
 ]
};

/* ===== Dados e regras ===== */
const ATTRS = { corpo: 'Corpo', mente: 'Mente', persona: 'Persona', espirito: 'Espírito' };
const POOLS = ['corpo', 'mente', 'persona'];
const BASE_POINTS = 4;          // pontos de atributo na criação
const MAX_TRAIN = 5;
const START_PC = 12;            // Pontos de Compra
const START_PH = 6;             // Pontos de Habilidade

const slug = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const SKILL_NAMES = {
  corpo: ['Atletismo', 'Acrobacia', 'Luta Improvisada', 'Levantamento', 'Furtividade', 'Fortitude', 'Precisão', 'Violência', 'Iniciativa'],
  mente: ['Atualidades', 'Ciências', 'Pilotagem', 'Percepção', 'Investigação', 'Medicina', 'Tecnologia', 'Sobrevivência', 'Reflexos', 'Tática', 'Conhecimentos Ocultos', 'Pontaria'],
  persona: ['Influência', 'Intuição', 'Adestramento', 'Performance', 'Crime']
};
const SKILLS = {};
for (const p of POOLS) for (const n of SKILL_NAMES[p]) SKILLS[slug(n)] = { id: slug(n), name: n, pool: p };

const POINTS = { corpo: [4, 4, 5, 5, 5], mente: [4, 5, 5, 6, 6], persona: [4, 3, 6, 3, 0] };
const FREE = { corpo: 2, mente: 3, persona: 2 };   // treinos grátis do nível 0 (permanentes)

/* Perícias de Atributo e de Maestria */
const sk = (id, min = 1) => ({ skill: id, min });
const at = (id, min = 1) => ({ attr: id, min });
const FEAT_GROUPS = [
  { key: 'atr-corpo', title: 'Perícias de Atributo: Corpo', sub: 'Perícia de Luta', pool: 'corpo', type: 'atributo', cost: 2, list: [
    ['Muay Thai'], ['Jiu-Jitsu', [sk('precisao')]], ['Boxe'], ['Kung Fu'], ['Capoeira Angolana', [sk('violencia', 2)]],
    ['Capoeira Regional', [sk('acrobacia')]], ['Kick-boxing', [sk('violencia', 2)]] ] },
  { key: 'mae-corpo', title: 'Perícias de Maestria: Corpo', sub: 'Lutas de Maestria', pool: 'corpo', type: 'maestria', cost: 3, list: [
    ['Krav Maga', [sk('sobrevivencia'), sk('violencia', 2)]], ['Sanda', [sk('precisao'), sk('violencia', 2)]], ['MMA', [{ lutas: 4 }]] ] },
  { key: 'atr-mente', title: 'Perícias de Atributo: Mente', sub: 'Perícias de Teoria', pool: 'mente', type: 'atributo', cost: 2, list: [
    ['Dedução', [at('persona')]], ['Raciocínio Rápido', [sk('reflexos')]], ['História'], ['Simulação', [sk('tatica')]],
    ['Moldar Cognição', [at('mente', 2)]], ['Mapeamento Emocional', [at('persona')]] ] },
  { key: 'mae-mente', title: 'Perícias de Maestria: Mente', sub: 'Maestrias Mentais', pool: 'mente', type: 'maestria', cost: 3, list: [
    ['Mente Inabalável'],
    ['Estado de Calmaria', [{ any: [sk('fortitude'), at('espirito')] }, { any: [sk('reflexos'), sk('tatica')] }, at('mente', 3)]],
    ['Controle de Narrativa'] ] },
  { key: 'atr-persona', title: 'Perícias de Atributo: Persona', sub: 'Perícias de Carisma', pool: 'persona', type: 'atributo', cost: 2, list: [
    ['Leitura de Microexpressões', [at('persona', 2)]], ['Pressão Espiritual', [at('mente')]], ['Exploração Mental'],
    ['Presença Inofensiva', [sk('influencia')]], ['Presença Ofensiva', [sk('influencia')]], ['Hierarquia Calibrada', [sk('influencia')]],
    ['Little Star'], ['Eu Conheço um Cara'] ] }
];
const FEATS = {};
for (const g of FEAT_GROUPS) g.list = g.list.map(([name, req = []]) => {
  const f = { id: slug(name), name, req, pool: g.pool, type: g.type, cost: g.cost, group: g.key, desc: RULES.feats[name] };
  FEATS[f.id] = f;
  return f.id;
});
const LUTAS = FEAT_GROUPS[0].list;

/* Efeitos numéricos de cada estilo de luta (só valem para o estilo "em uso") */
const STYLE_FX = {
  'boxe': { esq: 2, def: -2, die: 1 },
  'kung-fu': { def: 2, esq: -1, die: 1 },
  'capoeira-angolana': { def: 1, esq: 1, die: 1 },
  'capoeira-regional': { esq: 2, die: 1 },
  'kick-boxing': { esq: -2, def: -1, level: 1, rdCorpo: true },
  'krav-maga': { esq: -2, def: 1, die: 1, level: 2 },
  'sanda': { die: 1, level: 1 }
};

/* Vantagens e desvantagens disponíveis para o MMA */
const A = (text, fx = {}) => ({ t: 'adv', text, fx });
const D = (text, fx = {}) => ({ t: 'dis', text, fx });
const MMA_TABLE = {
  'muay-thai': [A('Seus ataques corpo-a-corpo passam a ser considerados armas letais.'),
    A('Se estiver adjacente a um oponente, pode realizar um teste de Reflexos oposto para impedir uma ação dele. (Como recarregar uma arma, puxar algo do inventário e etc.)'),
    D('Possui desvantagens para resistir a manobras.')],
  'jiu-jitsu': [A('Possui vantagens ao realizar manobras.'), A('Aumenta o dado de dano em 1 contra oponentes agarrados/imobilizados.', { die: 1, cond: true }),
    A('Ao evitar um ataque corpo-a-corpo, pode realizar um teste de Reflexos oposto para tentar agarrar o inimigo.'),
    D('Contra oponentes que não estejam agarrados, possui desvantagem.'), D('Enquanto estiver de pé ou o seu oponente não estiver agarrado, reduz sua Defesa em 1.')],
  'boxe': [A('Aumenta 1 dado de dano de ataques desarmados.', { die: 1 }), A('Aumenta a esquiva do praticante em 2', { esq: 2 }),
    A('Possui vantagem em contra ataques, contanto que sejam desarmados.'),
    A('Uma vez por rodada, pode sacrificar sua Ação Padrão para aumentar sua esquiva em 2 na próxima rodada.'), D('Reduz sua Defesa em 2.', { def: -2 })],
  'kung-fu': [A('Aumenta a Defesa em 2', { def: 2 }), A('Aumenta o dano desarmado em 1 dado.', { die: 1 }),
    A('Possui vantagem ao resistir tentativas de desarme e manobras de imobilização.'),
    A('Pode usar uma manobra defensiva para impor uma desvantagem no próximo ataque do alvo caso ele erre um ataque contra você.'), D('Reduz a Esquiva em 1.', { esq: -1 })],
  'capoeira-angolana': [A('Aumenta um dado de dano desarmado.', { die: 1 }),
    A('Ao acertar um golpe crítico, tem 20% de chance de deslocar um osso do oponente, deixando-o Lento por Corpo turnos e atordoado por 1.'),
    A('Reduzindo seu dano pela metade, pode aumentar a chance de atordoar um oponente para 50%. (Par ou ímpar em 1d10)'),
    A('Aumenta a Esquiva e a Defesa em 1.', { def: 1, esq: 1 }),
    A('Por 5 PA, você pode reduzir o dano de um ataque corpo-a-corpo pela metade ao ter sucesso em um teste de Fortitude DT 5.')],
  'capoeira-regional': [A('Aumenta um dado de dano desarmado.', { die: 1 }), A('Ao acertar um golpe crítico, tem 30% de chance de deixar um inimigo atordoado por 1 turno.'),
    A('Aumenta a Esquiva do praticante em 2.', { esq: 2 }),
    A('Ao esquivar/defender um ataque, você pode se deslocar até metade do seu movimento em qualquer direção, somente uma vez por rodada.'),
    A('Possui vantagem para resistir contra empurrões, desarmes ou tentativas de derrubada. Não acumula com outras vantagens.')],
  'kick-boxing': [A('Aumenta o nível de dano em 1, e após 3 golpes consecutivos, aumenta o dado de dano em 1, também, caso os golpes acertem.', { level: 1, die: 1, cond: true }),
    A('Ataques críticos possuem 5% (20 em d20) de chance de nocautear o adversário.'), A('Adiciona RD igual a Corpo.', { rdCorpo: true }),
    D('Reduz a Esquiva em 2 e a Defesa em 1', { esq: -2, def: -1 })]
};

/* Espírito */
const ESP_ABILITIES = RULES.espirito;

/* Loja */
const CAT = {
  'Próteses e Implantes': ['Braço Biomecânico', 'Chip Cerebral', 'Exoesqueleto Metálico', 'Medula Mecânica', 'Pernas com Propulsão', 'Prótese Ocular Avançada', 'Prótese Ocular Comum', 'Detector de Ameaças', 'Implante de Impulso Reflexivo', 'Cyberdeck', 'Sistema de Produtividade Ampliada™'],
  'Armamentos': ['Armamento Leve', 'Armamento Pesado'],
  'Explosivos': ['Explosivo Improvisado', 'Explosivo Plástico', 'Granada', 'Granada P.E.M', 'Granada de Luz', 'Granada de Plasma', 'Molotov', 'Dispositivo Thermite', 'Explosivo Autônomo, Inteligente e Portátil™'],
  'Proteção': ['Escudo', 'Escudo Pesado', 'Escudo Plasmático', 'Armadura Leve', 'Armadura Pesada', 'Cota de Malha', 'Traje Hazmat', 'Roupa Ghillie', 'Camosuit'],
  'Consumíveis': ['Alimentos', 'Combustível', 'Kit de Primeiros Socorros', 'KitKat', 'Cicatrizante Químico', 'Cicatrizante Inflamável', 'Sertralina', 'Radioshield-X', 'EpiPen'],
  'Tecnologia': ['Gerador P.E.M', 'Medidor Geiger', 'Rádio', 'Thermavanta MK.III', 'VacPack', 'Drone', 'Scanner', 'Besouro™', 'Âncora Portátil'],
  'Equipamentos': ['Kit de Perícia', 'Lockpick', 'Bandoleira', 'Mochila Militar', 'Sucata', 'Corda', 'Kit de Ferramentas', 'Gancho de Metal', 'Veículo', 'Skate']
};
const ITEMS = {};
for (const it of RULES.items) ITEMS[it.name] = { ...it };
const meta = (n, o) => Object.assign(ITEMS[n], o);
const PROSTHESES = ['Braço Biomecânico', 'Chip Cerebral', 'Medula Mecânica', 'Prótese Ocular Comum', 'Prótese Ocular Avançada', 'Exoesqueleto Metálico', 'Pernas com Propulsão', 'Cyberdeck', 'Implante de Impulso Reflexivo', 'Detector de Ameaças'];
meta('Braço Biomecânico', { attr: ['corpo'] });
meta('Chip Cerebral', { attr: ['mente', 'persona'] });
meta('Medula Mecânica', { train: { reflexos: 1 }, adv: ['reflexos'] });
meta('Pernas com Propulsão', { train: { reflexos: 1 }, desl: 3 });
meta('Prótese Ocular Comum', { pick: ['reflexos', 'percepcao', 'investigacao'] });
meta('Detector de Ameaças', { esq: 2 });
meta('Implante de Impulso Reflexivo', { train: { reflexos: 2 } });
meta('Exoesqueleto Metálico', { toggle: true, meleeDie: 1 });
meta('Armadura Leve', { toggle: true, armor: true, def: 2, desl: -2, rd: 4 });
meta('Armadura Pesada', { toggle: true, armor: true, def: 3, esq: -3, desl: -4, rd: 8 });
meta('Skate', { toggle: true, off: true, needs: 'acrobacia' });
meta('Explosivo Plástico', { needs: 'explosivos', roll: [['Dano', '5d6']] });
meta('Explosivo Improvisado', { roll: [['Dano', '3d8']] });
meta('Granada', { limit: 3, uses: 1, roll: [['Dano', '4d6']] });
meta('Molotov', { roll: [['Dano por turno', '3d4']] });
meta('Dispositivo Thermite', { roll: [['Dano', '4d6']] });
meta('Granada de Plasma', { roll: [['Dano', '6d6']] });
meta('Explosivo Autônomo, Inteligente e Portátil™', { roll: [['Dano', '5d6']] });
meta('Escudo Plasmático', { roll: [['Explosão', '1d8']] });
meta('Kit de Primeiros Socorros', { uses: 3, roll: [['Cura', '3d4', 'medicina']] });
meta('KitKat', { limit: 4, uses: 1, roll: [['Cura', '1d4']] });
meta('Cicatrizante Químico', { roll: [['Cura', '2d4', 'medicina']] });
meta('Cicatrizante Inflamável', { roll: [['Cura', '2d4', 'violencia']] });
meta('Sertralina', { uses: 30 });
meta('Alimentos', { uses: 2 });
meta('Lockpick', { uses: 1 });
meta('EpiPen', { roll: [['PV temporários', '1d4'], ['Duração (turnos)', '1d4']] });
meta('Cyberdeck', { check: 'tecnologia' });
meta('Drone', { variants: ['Ofensivo', 'Defensivo'] });
const DRONE_ROLLS = [['Sentinela™', '1d3x1d4'], ['Bastião™', '2d8']];

/* Conjuntos: traduz cada linha do catálogo em opções selecionáveis */
const SET_ALIAS = { 'Pistola': null, 'Fuzil de Assalto': null, 'E.I.A.P™': 'Explosivo Autônomo, Inteligente e Portátil™' };
const SETS = RULES.sets.map(s => ({
  name: s.name, price: s.price, desc: s.desc,
  choose: /4 itens/.test(s.desc) ? 4 : 3,
  oneAttr: /aumentar atributo/.test(s.desc),
  options: s.list.map(line => {
    const m = line.match(/^(.*?)(?: x(\d+))?$/);
    const label = m[1].trim(), qty = +(m[2] || 1);
    const items = label === 'Cicatrizante Químico/Inflamável' ? ['Cicatrizante Químico', 'Cicatrizante Inflamável']
      : [label in SET_ALIAS ? (SET_ALIAS[label] || label) : label];
    return { line, items, qty };
  })
}));

/* ===== Loja de Habilidades =====
   O catálogo ainda não foi fornecido. Acrescente as habilidades aqui, no formato:
   { id: 'treinamento-explosivos', name: 'Treinamento em Explosivos', price: 2, desc: 'texto exato',
     uses: 'opcional', repeatable: false,
     requires: [ { attr: 'corpo', min: 1 }, { skill: 'precisao', min: 1 }, { ability: 'outro-id' }, { cls: 'Médico' }, { sub: 'Vagante' } ],
     bonus: { defesa: 0, esquiva: 0, desl: 0, pv: 0, pa: 0, rd: 0, attr: {}, train: {}, roll: {}, adv: [] } }
   O id 'treinamento-explosivos' libera a compra do Explosivo Plástico. */
const ABILITIES = [];

/* ===== Origens ===== */
const CLASSES = {
  'Sobrevivente': ['Carniçal', 'Vagante', 'Esperto'],
  'Atirador': ['Franco Atirador', 'Breacher Tático', 'Fuzileiro'],
  'Peso Pesado': ['Juggernaut', 'Deformado', 'Monstruoso'],
  'Médico': ['Biólogo', 'Especialista em Anatomia', 'Especialista em Mecabiologia'],
  'Operador': ['Veterano', 'Especialista em Explosivos', 'Tática Furtiva'],
  'Especialista': ['Engenhoqueiro', 'Faz-Tudo', 'Armamentista'],
  'Pesquisador': ['Xenobiologia', 'Entusiasta do Oculto', 'Cientista'],
  'Caçador': ['Predador', 'Mutilador Noturno', 'Caçador de Monstros'],
  'Mecânico': ['Sucateiro', 'Cibercirurgião', 'Engenheiro de Campo'],
  'Mutante': ['Aberração', 'Parasita', 'Quimera', 'Colosso'],
  'Ciberhumano': []
};
const APPROVAL = ['Mutante', 'Ciberhumano'];
const CYBER_LIST = ['Pele Sintética', 'Coração Frígido', 'Braços de Pistão', 'Estabilizadores Corporais', 'Esqueleto Metálico', 'Pulmões Biomecânicos', 'Modelo Ótico Combativo'];
const all = p => SKILL_NAMES[p].map(slug);
const ALL_SKILLS = Object.keys(SKILLS);

/* Escolhas pedidas por cada classe/subclasse. n = quantidade; opts = ids de perícia ou [valor, rótulo] */
function classChoices(c) {
  const { cls, sub, cfg } = c.origin, out = [];
  const add = (key, label, opts, n = 1) => out.push({ key, label, opts, n });
  if (cls === 'Sobrevivente') add('sobTreino', 'Treinamento em 2 perícias', ALL_SKILLS, 2);
  if (cls === 'Operador') {
    add('opA', '+1 em', ['pontaria', 'violencia']); add('opB', '+1 em', ['tatica', 'sobrevivencia']);
    add('opDef', '+1 em', [['def', 'Defesa'], ['esq', 'Esquiva']]);
  }
  if (cls === 'Especialista') add('espTreino', 'Treinamento em 3 perícias adicionais', ALL_SKILLS, 3);
  if (cls === 'Pesquisador') {
    add('pesqAdv', 'Vantagem em uma perícia de Mente (não usada para ataques)', all('mente').filter(s => s !== 'pontaria'));
    add('pesqModo', 'Perícias extras', [['duas', 'Treinamento em duas perícias'], ['grau', 'Um grau a mais em perícia de Mente já treinada']]);
    if (cfg.pesqModo === 'duas') add('pesqTreino', 'Treinamento em duas perícias', ALL_SKILLS, 2);
    if (cfg.pesqModo === 'grau') add('pesqGrau', 'Perícia de Mente já treinada', all('mente'));
  }
  if (cls === 'Caçador') add('cacAdv', 'Vantagem em', ['percepcao', 'furtividade']);
  if (cls === 'Mutante') {
    add('mutHab', 'Habilidade de Mutante', ['Ossos de Aço', 'Garras Naturais', 'Velocista'].map(x => [x, x]));
    if (cfg.mutHab === 'Velocista') add('veloc', 'Um grau de treinamento (escolha 2)', ['atletismo', 'acrobacia', 'levantamento', 'iniciativa'], 2);
  }
  if (cls === 'Ciberhumano') {
    add('mods', 'Modificações corporais (2; só uma pode aumentar atributo)', PROSTHESES.map(x => [x, x]), 2);
    (cfg.mods || []).forEach((m, i) => {
      if (m === 'Chip Cerebral') add('modAttr' + i, `Chip Cerebral (${i + 1}): atributo`, [['mente', 'Mente'], ['persona', 'Persona']]);
      if (m === 'Prótese Ocular Comum') add('modSkill' + i, `Prótese Ocular Comum (${i + 1}): perícia`, ITEMS[m].pick);
    });
    add('cyber', 'Escolha duas', CYBER_LIST.map(x => [x, x]), 2);
    const has = x => (cfg.cyber || []).includes(x);
    if (has('Estabilizadores Corporais')) add('estab', 'Estabilizadores: aumentar treinamento de', ['acrobacia', 'atletismo']);
    if (has('Esqueleto Metálico')) add('esqAdv', 'Esqueleto Metálico: vantagem em', all('corpo'));
    if (has('Modelo Ótico Combativo')) add('oticoAdv', 'Modelo Ótico: vantagem em', all('mente'));
  }
  if (sub === 'Esperto') {
    add('espertoTreino', 'Treinamento em 1 perícia extra de Persona', all('persona'));
    add('espertoHab', 'Uma habilidade de Persona (sem custo; requisitos valem)', FEAT_GROUPS[4].list.map(id => [id, FEATS[id].name]));
  }
  if (sub === 'Deformado') add('defOpt', 'Escolha 1', ['Pernas Grandes', 'Músculos Densos', 'Couraça Natural'].map(x => [x, x]));
  if (sub === 'Monstruoso') add('monOpt', 'Escolha 1', ['Corpo Amaldiçoado', 'Forma Predadora', 'Fortaleza Viva'].map(x => [x, x]));
  if (sub === 'Veterano') add('vetSoma', 'Somar nos ataques (não pode ser mudado)', ['violencia', 'precisao']);
  if (sub === 'Tática Furtiva') {
    add('furtB', '+1 em', ['furtividade', 'percepcao']);
    add('furtHab', 'Habilidade', ['Sombra Viva', 'Recon Total'].map(x => [x, x]));
  }
  if (sub === 'Faz-Tudo') { add('fazTreino', 'Treinamento em duas perícias adicionais', ALL_SKILLS, 2); add('fazGrau', 'Aumentar um grau de', ALL_SKILLS); }
  if (sub === 'Predador') add('predT', 'Aumentar um grau de treinamento em', [['atletismo', 'Atletismo'], ['intimidacao', 'Intimidação (anotação)']]);
  if (sub === 'Caçador de Monstros') { add('cmA', 'Um grau em', ['ciencias', 'pontaria']); add('cmB', 'Um grau em', ['violencia', 'sobrevivencia']); }
  if (sub === 'Quimera') {
    if (cfg.quimera === 3) add('q3', 'Vantagem em', ['atletismo', 'acrobacia']);
    if (cfg.quimera === 5) { add('q5a', 'Grau em perícia de ataque', ['luta-improvisada', 'precisao', 'violencia', 'pontaria']); add('q5b', 'Grau em perícia de resistência', ['fortitude', 'reflexos']); }
  }
  if (sub === 'Colosso') { add('colAdv', 'Vantagem em uma perícia de Corpo', all('corpo')); add('colTreino', 'Aumentar treinamento de outra', all('corpo').filter(s => s !== cfg.colAdv)); }
  return out;
}
/* ===== Estado e armazenamento ===== */
const KEY = 'ficha.v1.char.';
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + '-' + d(1e9));
let C = null;                 // personagem aberto

function blank(name) {
  return {
    id: uid(), name, updated: Date.now(),
    attr: { corpo: 0, mente: 0, persona: 0, espirito: 0 },
    ledger: { corpo: [], mente: [], persona: [] },
    adv: {}, esp: { mode: '', pericia: '', hab: '' },
    notes: { hab: '', atr: '', pes: '' },
    mma: [], micro: ['', ''], style: '',
    pc: START_PC, inv: [], attacks: [],
    ph: START_PH, abilities: [],
    origin: { cls: '', sub: '', cfg: {} },
    ui: { tab: 'atributos', invOpen: false, atkOpen: false },
    notice: []
  };
}

/* Completa e saneia um personagem salvo ou importado */
function normalize(raw) {
  if (!raw || typeof raw !== 'object' || !raw.attr) throw new Error('Arquivo não é uma ficha válida.');
  const b = blank(String(raw.name || 'Sem nome'));
  const c = { ...b, ...raw };
  const obj = (k) => { c[k] = { ...b[k], ...(raw[k] && typeof raw[k] === 'object' ? raw[k] : {}) }; };
  ['attr', 'ledger', 'adv', 'esp', 'notes', 'origin', 'ui'].forEach(obj);
  c.id = String(c.id || b.id); c.name = String(c.name || 'Sem nome');
  let left = BASE_POINTS;
  for (const a in ATTRS) { const v = Math.max(0, Math.min(left, Math.floor(+c.attr[a]) || 0)); c.attr[a] = v; left -= v; }
  for (const p of POOLS) c.ledger[p] = (Array.isArray(c.ledger[p]) ? c.ledger[p] : []).filter(e => e && (e.t === 'up' ? SKILLS[e.id]?.pool === p : e.t === 'feat' ? FEATS[e.id]?.pool === p : e.t === 'mmax' && p === 'corpo'));
  for (const k in c.adv) c.adv[k] = Math.max(0, Math.floor(+c.adv[k]) || 0);
  for (const k of ['inv', 'attacks', 'abilities', 'mma', 'micro', 'notice']) if (!Array.isArray(c[k])) c[k] = b[k];
  c.inv = c.inv.filter(e => e && typeof e === 'object').map(e => ({ ...e, uid: String(e.uid || uid()), qty: Math.max(1, Math.floor(+e.qty) || 1), used: Math.max(0, Math.floor(+e.used) || 0), opt: e.opt || {} }))
    .filter(e => e.kind === 'manual' || ITEMS[e.item] || e.item in SET_ALIAS);
  c.attacks = c.attacks.filter(a => a && parseDice(a.dmg)).map(a => ({ ...a, uid: String(a.uid || uid()) }));
  c.pc = Math.max(0, Math.floor(+c.pc) || 0); c.ph = Math.max(0, Math.floor(+c.ph) || 0);
  if (!CLASSES[c.origin.cls]) c.origin = { cls: '', sub: '', cfg: {} };
  else { if (!CLASSES[c.origin.cls].includes(c.origin.sub)) c.origin.sub = ''; c.origin.cfg = c.origin.cfg || {}; }
  return c;
}

const Store = {
  list() {
    const out = [];
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k.startsWith(KEY)) try { out.push(normalize(JSON.parse(localStorage.getItem(k)))); } catch { /* entrada corrompida: ignora, sem apagar */ }
      }
    } catch { warnStorage(); }
    return out.sort((a, b) => b.updated - a.updated);
  },
  get(id) { try { const s = localStorage.getItem(KEY + id); return s ? normalize(JSON.parse(s)) : null; } catch { warnStorage(); return null; } },
  put(c) { c.updated = Date.now(); try { localStorage.setItem(KEY + c.id, JSON.stringify(c)); return true; } catch { warnStorage(); return false; } },
  del(id) { try { localStorage.removeItem(KEY + id); } catch { warnStorage(); } }
};
function warnStorage() { const w = $('#storageWarn'); if (w) w.hidden = false; }

/* ===== Dados (Web Crypto, sem viés) ===== */
function d(sides) {
  const limit = Math.floor(0x100000000 / sides) * sides, buf = new Uint32Array(1);
  do crypto.getRandomValues(buf); while (buf[0] >= limit);
  return (buf[0] % sides) + 1;
}
/* Aceita somas de termos: 2d6+3, 4d10-2, 1d8+1d4. "x" multiplica dois dados (drone). */
function parseDice(expr) {
  const s = String(expr || '').replace(/\s+/g, '').toLowerCase();
  if (!/^\d*d\d+(x\d*d\d+)?([+-](\d*d\d+|\d+))*$/.test(s)) return null;
  const terms = []; let dice = 0;
  for (const m of s.matchAll(/([+\-x]?)(\d*d\d+|\d+)/g)) {
    const op = m[1] || '+';
    if (m[2].includes('d')) {
      const [n, f] = m[2].split('d'); const count = n === '' ? 1 : +n, sides = +f;
      if (count < 1 || count > 100 || sides < 2 || sides > 1000) return null;
      dice += count; terms.push({ op, count, sides });
    } else { if (+m[2] > 100000) return null; terms.push({ op, flat: +m[2] }); }
  }
  return dice && dice <= 200 ? terms : null;
}
function rollDice(expr) {
  const terms = parseDice(expr); if (!terms) return null;
  let total = 0; const faces = []; let mod = 0;
  for (const t of terms) {
    if (t.flat !== undefined) { const v = t.op === '-' ? -t.flat : t.flat; total += v; mod += v; continue; }
    const rs = Array.from({ length: t.count }, () => d(t.sides));
    rs.forEach(v => faces.push({ v, sides: t.sides }));
    const sum = rs.reduce((a, b) => a + b, 0);
    total = t.op === 'x' ? total * sum : t.op === '-' ? total - sum : total + sum;
  }
  return { faces, mod, total, product: terms.some(t => t.op === 'x') };
}

/* ===== Cálculos ===== */
const half = lvl => lvl >= 1 ? Math.max(1, Math.floor(lvl / 2)) : 0;
const baseLevel = (c, id) => c.ledger[SKILLS[id].pool].filter(e => e.t === 'up' && e.id === id).length;

/* Custo de cada entrada: os primeiros N "nível 1" de cada atributo usam o treino grátis */
function costs(c, pool) {
  const seen = {}; let free = FREE[pool];
  return c.ledger[pool].map(e => {
    if (e.t === 'feat') return FEATS[e.id].cost;
    if (e.t === 'mmax') return 3;
    seen[e.id] = (seen[e.id] || 0) + 1;
    if (seen[e.id] > 1) return 2;
    return free > 0 ? (free--, 0) : 1;
  });
}
const spent = (c, pool) => costs(c, pool).reduce((a, b) => a + b, 0);
const freeLeft = (c, pool) => Math.max(0, FREE[pool] - new Set(c.ledger[pool].filter(e => e.t === 'up').map(e => e.id)).size);
const budget = (pool, attr) => POINTS[pool].slice(0, Math.max(0, attr)).reduce((a, b) => a + b, 0);
const owns = (c, id) => c.ledger[FEATS[id].pool].some(e => e.t === 'feat' && e.id === id) || (c.origin.sub === 'Esperto' && c.origin.cfg.espertoHab === id);
const ownsAbility = (c, id) => c.abilities.some(a => a.id === id);

function compute(c) {
  const R = { attrBonus: { corpo: [], mente: [], persona: [], espirito: [] }, train: {}, roll: {}, adv: {},
    def: [], esq: [], desl: [], rd: [], pv: [], pa: [], meleeDie: [], meleeFlat: [], notes: [] };
  const push = (map, id, src, n) => { if (SKILLS[id]) (map[id] ||= []).push({ src, n }); };
  const tr = (id, src, n = 1) => push(R.train, id, src, n);
  const ro = (id, src, n = 1) => push(R.roll, id, src, n);
  const av = (id, src) => push(R.adv, id, src, 1);
  const num = (k, src, n) => { if (n) R[k].push({ src, n }); };

  /* Equipamentos */
  let armorOn = false, skate = false, exo = false, produt = false;
  for (const e of c.inv) {
    const it = ITEMS[e.item]; if (!it || e.kind === 'manual') continue;
    const q = e.qty, src = e.item;
    if (it.attr && !e.opt.noAttr) {
      const a = it.attr.length > 1 ? (it.attr.includes(e.opt.attr) ? e.opt.attr : it.attr[0]) : it.attr[0];
      R.attrBonus[a].push({ src, n: q });
    }
    if (it.train) for (const s in it.train) tr(s, src, it.train[s] * q);
    if (it.pick) tr(it.pick.includes(e.opt.skill) ? e.opt.skill : it.pick[0], src, q);
    if (it.adv) it.adv.forEach(s => av(s, src));
    if (e.item === 'Sistema de Produtividade Ampliada™') produt = true;
    if (it.toggle && !e.on) continue;
    if (it.armor) { if (armorOn) continue; armorOn = true; num('def', src, it.def); num('esq', src, it.esq); num('desl', src, it.desl); num('rd', src, it.rd); continue; }
    if (e.item === 'Skate') skate = true;
    if (e.item === 'Exoesqueleto Metálico') { exo = true; num('meleeDie', src, 1); }
    if (it.desl) num('desl', src, it.desl * q);
    if (it.esq) num('esq', src, it.esq * q);
  }

  /* Habilidades compradas */
  for (const owned of c.abilities) {
    const b = ABILITIES.find(x => x.id === owned.id)?.bonus; if (!b) continue;
    const src = owned.name;
    for (const a in b.attr || {}) R.attrBonus[a]?.push({ src, n: b.attr[a] });
    for (const s in b.train || {}) tr(s, src, b.train[s]);
    for (const s in b.roll || {}) ro(s, src, b.roll[s]);
    (b.adv || []).forEach(s => av(s, src));
    for (const [k, to] of [['defesa', 'def'], ['esquiva', 'esq'], ['desl', 'desl'], ['pv', 'pv'], ['pa', 'pa'], ['rd', 'rd']]) num(to, src, b[k]);
  }

  const total = list => list.reduce((a, b) => a + b.n, 0);
  const A = {}; for (const a in ATTRS) A[a] = c.attr[a] + total(R.attrBonus[a]);
  R.A = A;

  /* Classe e subclasse */
  const { cls, sub, cfg } = c.origin, K = A.corpo;
  const picks = key => [].concat(cfg[key] || []).filter(Boolean);
  const trainPicks = (key, src) => picks(key).forEach(s => tr(s, src));
  if (cls === 'Sobrevivente') trainPicks('sobTreino', cls);
  if (cls === 'Atirador') { tr('pontaria', cls); tr('precisao', cls); }
  if (cls === 'Peso Pesado') { num('pv', 'Peso Pesado', 3 + 2 * K); }
  if (cls === 'Operador') {
    [...picks('opA'), ...picks('opB')].forEach(s => ro(s, cls));
    if (cfg.opDef) num(cfg.opDef, cls, 1);
  }
  if (cls === 'Especialista') trainPicks('espTreino', cls);
  if (cls === 'Pesquisador') {
    picks('pesqAdv').forEach(s => av(s, cls));
    if (cfg.pesqModo === 'duas') trainPicks('pesqTreino', cls);
    if (cfg.pesqModo === 'grau') trainPicks('pesqGrau', cls);
  }
  if (cls === 'Caçador') picks('cacAdv').forEach(s => av(s, cls));
  if (cls === 'Mecânico') tr('tecnologia', cls);
  let ossosRD = 0, colossoRD = 0;
  if (cls === 'Mutante') {
    num('pv', 'Mutante', K);
    if (cfg.mutHab === 'Ossos de Aço') { ossosRD = 2; num('pv', 'Ossos de Aço', K); }
    if (cfg.mutHab === 'Velocista') { num('desl', 'Velocista', K); trainPicks('veloc', 'Velocista'); }
  }
  if (cls === 'Ciberhumano') {
    const has = x => picks('cyber').includes(x);
    if (has('Pele Sintética')) num('rd', 'Pele Sintética', 2);
    if (has('Braços de Pistão')) num('meleeDie', 'Braços de Pistão', 1);
    if (has('Estabilizadores Corporais')) { av('acrobacia', 'Estabilizadores'); av('atletismo', 'Estabilizadores'); trainPicks('estab', 'Estabilizadores'); }
    if (has('Esqueleto Metálico')) { num('pv', 'Esqueleto Metálico', 2 * K); picks('esqAdv').forEach(s => av(s, 'Esqueleto Metálico')); }
    if (has('Modelo Ótico Combativo')) picks('oticoAdv').forEach(s => av(s, 'Modelo Ótico'));
  }
  if (sub === 'Esperto') trainPicks('espertoTreino', sub);
  if (sub === 'Juggernaut' && cfg.armadura !== false) { num('rd', sub, 3 * K); num('desl', sub, -3); }
  if (sub === 'Deformado') {
    num('pv', sub, 2 * K);
    if (cfg.defOpt === 'Pernas Grandes') num('desl', cfg.defOpt, 2);
    if (cfg.defOpt === 'Músculos Densos') num('meleeDie', cfg.defOpt, 1);
    if (cfg.defOpt === 'Couraça Natural') num('rd', cfg.defOpt, 2 * K);
  }
  if (sub === 'Monstruoso') {
    num('pv', sub, K);
    if (cfg.monOpt === 'Corpo Amaldiçoado') { ro('violencia', cfg.monOpt); num('meleeFlat', cfg.monOpt, 1); }
    if (cfg.monOpt === 'Forma Predadora') { ro('percepcao', cfg.monOpt); ro('reflexos', cfg.monOpt); }
    if (cfg.monOpt === 'Fortaleza Viva') num('rd', cfg.monOpt, K);
  }
  if (sub === 'Biólogo') av('adestramento', sub);
  if (sub === 'Tática Furtiva') picks('furtB').forEach(s => ro(s, sub));
  if (sub === 'Engenhoqueiro') ro('tecnologia', sub);
  if (sub === 'Faz-Tudo') { trainPicks('fazTreino', sub); trainPicks('fazGrau', sub); }
  if (sub === 'Xenobiologia' || sub === 'Cientista') tr('ciencias', sub);
  if (sub === 'Entusiasta do Oculto') tr('conhecimentos-ocultos', sub);
  if (sub === 'Predador') trainPicks('predT', sub);
  if (sub === 'Caçador de Monstros') { trainPicks('cmA', sub); trainPicks('cmB', sub); }
  if (sub === 'Quimera') {
    const q = cfg.quimera, src = 'Quimera';
    if (q === 1) num('rd', src, 3);
    if (q === 2) num('pv', src, 2 * K);
    if (q === 3) { num('desl', src, 3); picks('q3').forEach(s => av(s, src)); }
    if (q === 4) { num('meleeDie', src, 1); num('pv', src, K); }
    if (q === 5) { trainPicks('q5a', src); trainPicks('q5b', src); }
    if (q === 6) { num('rd', src, K); all('corpo').forEach(s => av(s, src)); }
  }
  if (sub === 'Colosso' && cfg.mutHab !== 'Velocista') {
    picks('colAdv').forEach(s => av(s, sub)); trainPicks('colTreino', sub);
    colossoRD = K; num('desl', sub, -K);
  }
  if (colossoRD || ossosRD) num('rd', colossoRD >= ossosRD ? 'Colosso' : 'Ossos de Aço', Math.max(colossoRD, ossosRD));

  /* Espírito */
  if (c.esp.mode === 'resist') { av('fortitude', 'Espírito'); R.espAdv = true; }
  if (c.esp.mode === 'pericia' && SKILLS[c.esp.pericia]) av(c.esp.pericia, 'Espírito');

  /* Níveis efetivos (nunca acima de 5) */
  R.lvl = {}; for (const id in SKILLS) R.lvl[id] = Math.min(MAX_TRAIN, baseLevel(c, id) + total(R.train[id] || []));

  /* Requisitos */
  const reqOk = r => r.skill ? R.lvl[r.skill] >= r.min : r.attr ? A[r.attr] >= r.min : r.any ? r.any.some(reqOk) : false;
  const reqText = r => r.skill ? (r.min > 1 ? `${r.min} níveis em ${SKILLS[r.skill].name}` : `Treinamento em ${SKILLS[r.skill].name}`)
    : r.attr ? `${ATTRS[r.attr]} ${r.min} ou mais` : r.any.map(reqText).join(' ou ');
  R.feat = {};
  const evalFeat = f => {
    const list = f.req.filter(r => !r.lutas).map(r => ({ ok: reqOk(r), text: reqText(r) }));
    const need = f.req.find(r => r.lutas);
    if (need) {
      const n = LUTAS.filter(id => owns(c, id) && R.feat[id].ok).length;
      list.push({ ok: n >= need.lutas, text: `Conhecer ${need.lutas} Perícias de Luta diferentes (${n}/${need.lutas})` });
      const other = ['krav-maga', 'sanda'].filter(id => owns(c, id));
      list.push({ ok: !other.length, text: 'Não pode ser usado com Lutas de Maestria' });
    }
    if ((f.id === 'krav-maga' || f.id === 'sanda') && owns(c, 'mma')) list.push({ ok: false, text: 'Não pode ser combinado com MMA' });
    return { ok: list.every(x => x.ok), list };
  };
  Object.values(FEATS).forEach(f => { R.feat[f.id] = evalFeat(f); });

  /* MMA */
  const extra = c.ledger.corpo.some(e => e.t === 'mmax');
  const slots = extra ? 3 : 2;
  const known = LUTAS.filter(id => owns(c, id) && R.feat[id].ok);
  const opts = known.flatMap(id => MMA_TABLE[id].map((o, i) => ({ ...o, key: id + ':' + i, style: id })));
  const chosen = c.mma.map(k => opts.find(o => o.key === k)).filter(Boolean);
  const nA = chosen.filter(o => o.t === 'adv').length, nD = chosen.filter(o => o.t === 'dis').length;
  const sumFx = k => chosen.reduce((a, o) => a + (o.fx[k] || 0), 0);
  R.mma = { slots, extra, known, opts, chosen, nA, nD, complete: nA === slots && nD === slots, die: sumFx('die'), level: sumFx('level') };

  /* Estilo em uso */
  let style = null;
  if (c.style && FEATS[c.style] && owns(c, c.style) && R.feat[c.style].ok) {
    if (c.style !== 'mma') style = { name: FEATS[c.style].name, ...STYLE_FX[c.style] };
    else if (R.mma.complete) {
      style = { name: 'MMA', def: 0, esq: 0, die: 0, level: 0 };
      for (const o of chosen) {
        style.def += o.fx.def || 0; style.esq += o.fx.esq || 0;
        if (!o.fx.cond) { style.die += o.fx.die || 0; style.level += o.fx.level || 0; }
        if (o.fx.rdCorpo) style.rdCorpo = true;
      }
      style.die = Math.min(2, style.die); style.level = Math.min(2, style.level);
    }
  }
  R.style = style;
  if (style) { num('def', style.name, style.def); num('esq', style.name, style.esq); if (style.rdCorpo) num('rd', style.name, K); }

  /* Microexpressões: +1 em duas perícias de Persona */
  if (owns(c, 'leitura-de-microexpressoes') && R.feat['leitura-de-microexpressoes'].ok)
    [...new Set(c.micro)].forEach(s => SKILLS[s]?.pool === 'persona' && ro(s, 'Microexpressões'));

  if (produt) num('pa', 'Produtividade Ampliada', 2 * R.lvl.fortitude);

  /* Estatísticas derivadas */
  const stat = (base, mods, extraMods = []) => {
    const parts = [...extraMods, ...mods];
    return { base, parts, value: base + total(parts) };
  };
  const fh = half(R.lvl.fortitude), rh = half(R.lvl.reflexos);
  const S = {
    defesa: stat(Math.ceil(2 + K * 1.5), R.def, fh ? [{ src: 'Fortitude', n: fh }] : []),
    esquiva: stat(Math.ceil(2 * (A.mente * 2)), R.esq, rh ? [{ src: 'Reflexos', n: rh }] : []),
    pv: stat(14 + K * 6, R.pv),
    pa: stat(K * 12, R.pa),
    ve: stat(2 + A.mente * 2, []),
    desl: stat(5 + K * 1.5, R.desl)
  };
  S.defesa.value = Math.max(0, S.defesa.value);
  S.esquiva.value = Math.max(0, S.esquiva.value);
  S.desl.value = Math.max(0, S.desl.value);
  if (skate) { S.desl.parts.push({ src: 'Skate', x: 2 }); S.desl.value *= 2; }
  if (exo) R.rd.push({ src: 'Exoesqueleto', n: S.defesa.value });
  S.rd = { base: 0, parts: R.rd, value: total(R.rd) };
  R.S = S;

  /* Dado de dano */
  const count = K >= 3 ? 2 : 1;
  const fmt = (n, flat) => `${n}d4${flat ? (flat > 0 ? '+' : '') + flat : ''}`;
  R.die = { main: fmt(count, K), lines: [] };
  const mDice = total(R.meleeDie), mFlat = total(R.meleeFlat);
  if (mDice || mFlat) R.die.lines.push({ label: 'Corpo a corpo', expr: fmt(count + mDice, K + mFlat), src: [...R.meleeDie, ...R.meleeFlat].map(x => x.src) });
  if (style?.die) R.die.lines.push({ label: `Desarmado (${style.name})`, expr: fmt(count + mDice + style.die, K + mFlat), src: [style.name, ...R.meleeDie.map(x => x.src)] });
  R.die.level = style?.level || 0;
  return R;
}

/* Pontos ganhos pelo atributo diminuíram: desfaz as compras mais recentes (LIFO) */
function reconcile(c) {
  const before = {}; for (const id in SKILLS) before[id] = baseLevel(c, id);
  const lost = [];
  for (const p of POOLS) {
    const max = budget(p, compute(c).A[p]), list = c.ledger[p], removed = [];
    while (list.length && spent(c, p) > max) removed.push(list.pop());
    /* devolve o que ainda couber, para nunca remover além do necessário */
    for (let i = removed.length - 1; i >= 0; i--) {
      const e = removed[i];
      if (e.t === 'mmax' && !list.some(x => x.t === 'feat' && x.id === 'mma')) continue;
      list.push(e);
      if (spent(c, p) > max) list.pop(); else removed.splice(i, 1);
    }
    for (const e of removed) if (e.t !== 'up') lost.push(e.t === 'mmax' ? 'MMA: vantagem extra removida' : `${FEATS[e.id].name} removida`);
  }
  for (const id in SKILLS) { const now = baseLevel(c, id); if (now < before[id]) lost.push(`${SKILLS[id].name}: nível ${before[id]} → ${now}`); }
  if (!c.ledger.corpo.some(e => e.t === 'mmax')) trimMMA(c, 2);
  return lost;
}
function trimMMA(c, slots) {
  const seen = { adv: 0, dis: 0 };
  c.mma = c.mma.filter(k => { const [s, i] = k.split(':'); const t = MMA_TABLE[s]?.[+i]?.t; return t && ++seen[t] <= slots; });
}
/* ===== Interface ===== */
const TABS = [['atributos', 'Atributos'], ['pericias', 'Perícias'], ['classes', 'Classes e Subclasses'], ['inventario', 'Inventário'], ['loja', 'Loja'], ['habilidades', 'Habilidades']];
const UI = { open: new Set(), flash: '', itemForm: null, atkForm: null, setPick: {}, prev: {} };

/* Efeitos decorativos; o atraso negativo mantém a animação contínua entre atualizações */
function fx(kind) {
  if (!kind || kind === 'corpo') return '';
  const n = kind === 'mente' ? 14 : kind === 'persona' ? 8 : 3;
  const now = performance.now() / 1000;
  let h = '<span class="fx" aria-hidden="true">';
  for (let i = 0; i < n; i++) {
    const dur = kind === 'espirito' ? 16 + i * 5 : 7 + (i * 3.7) % 8;
    h += `<i style="left:${(i * 61.8 + 7) % 94}%;top:${(i * 37.3 + 11) % 90}%;animation-duration:${dur}s;animation-delay:-${((now + i * 2.3) % dur).toFixed(2)}s">${kind === 'persona' ? '!' : ''}</i>`;
  }
  return h + '</span>';
}
const panel = (theme, inner, cls = '') => `<section class="panel t-${theme} ${cls}">${fx(theme)}<div class="body">${inner}</div></section>`;
const btn = (act, label, data = {}, o = {}) => `<button type="button" class="btn ${o.cls || ''}" data-act="${act}" ${Object.entries(data).map(([k, v]) => `data-${k}="${esc(v)}"`).join(' ')} ${o.disabled ? 'disabled' : ''} ${o.title ? `title="${esc(o.title)}" aria-label="${esc(o.title)}"` : ''}>${label}</button>`;
const details = (key, summary, body, cls = '') => `<details class="${cls}" data-key="${esc(key)}" ${UI.open.has(key) ? 'open' : ''}><summary>${summary}</summary><div class="inside">${body}</div></details>`;
const signed = n => (n > 0 ? '+' : '') + n;
const srcText = list => list.map(x => x.x ? `×${x.x} ${x.src}` : `${signed(x.n)} ${x.src}`).join(' · ');

/* ---------- Atributos ---------- */
const STATS = [['defesa', 'Defesa', '', '2 + Corpo × 1,5 (cima) + metade de Fortitude'], ['esquiva', 'Esquiva', '', '2 × (Mente × 2) + metade de Reflexos'],
  ['pv', 'Pontos de Vida', 'PV', '14 + Corpo × 6'], ['pa', 'Pontos de Ação', 'PA', 'Corpo × 12'], ['ve', 'Valor de Especialização', 'VE', '2 + Mente × 2'], ['desl', 'Deslocamento', 'm', '5 + Corpo × 1,5']];

function changed(key, value) {
  const was = UI.prev[key]; UI.prev[key] = value;
  return was !== undefined && was !== value ? 'bump' : '';
}
function viewAtributos(R) {
  const left = BASE_POINTS - Object.values(C.attr).reduce((a, b) => a + b, 0);
  const cards = Object.entries(ATTRS).map(([a, name]) => {
    const bonus = R.attrBonus[a];
    return panel(a, `<h3>${name}</h3><div class="big ${changed('a' + a, R.A[a])}">${R.A[a]}</div>
      <p class="small">${bonus.length ? `Base ${C.attr[a]} · ${esc(srcText(bonus))}` : '&nbsp;'}</p>
      <div class="pm">${btn('attr', '−', { a, v: -1 }, { disabled: C.attr[a] <= 0, title: 'Diminuir ' + name })}${btn('attr', '+', { a, v: 1 }, { disabled: left <= 0, title: 'Aumentar ' + name })}</div>`, 'attr');
  }).join('');
  const stats = STATS.map(([k, name, unit, formula]) => {
    const s = R.S[k];
    return `<div class="stat"><h4>${name}</h4><div class="val ${changed(k, s.value)}">${s.value}<small>${unit}</small></div><p class="small">${formula}</p>${s.parts.length ? `<p class="small bonus">${esc(srcText(s.parts))}</p>` : ''}</div>`;
  }).join('') + (R.S.rd.parts.length ? `<div class="stat"><h4>RD</h4><div class="val">${R.S.rd.value}</div><p class="small bonus">${esc(srcText(R.S.rd.parts))}</p></div>` : '')
    + `<div class="stat"><h4>Dado de Dano</h4><div class="val ${changed('die', R.die.main)}">${R.die.main}</div>${btn('die', 'Rolar dano', { expr: R.die.main, label: 'Dado de Dano' })}</div>`;
  return `<div class="row between"><h2>Atributos Primários</h2><span class="points">Pontos restantes: <b>${left}</b> / ${BASE_POINTS}</span></div>
    <div class="grid attrs">${cards}</div>
    <div class="row end">${btn('resetAttr', 'Resetar atributos', {}, { cls: 'danger' })}</div>
    <h2>Estatísticas Derivadas</h2><div class="grid stats">${stats}</div>`;
}

/* ---------- Perícias ---------- */
function advBox(id) {
  const n = C.adv[id] || 0;
  return `<span class="adv ${n ? 'on' : ''}"><span>Vantagem</span>${btn('adv', '−', { id, v: -1 }, { disabled: !n, title: 'Menos vantagem' })}<b>${n}</b>${btn('adv', '+', { id, v: 1 }, { title: 'Mais vantagem' })}</span>`;
}
function skillRow(R, id) {
  const s = SKILLS[id], base = baseLevel(C, id), lvl = R.lvl[id], pool = s.pool;
  const left = budget(pool, R.A[pool]) - spent(C, pool);
  const next = base === 0 ? (freeLeft(C, pool) ? 0 : 1) : 2;
  const flat = (R.roll[id] || []).reduce((a, b) => a + b.n, 0);
  const sources = [...(R.train[id] || []).map(x => `treino ${signed(x.n)} ${x.src}`), ...(R.roll[id] || []).map(x => `bônus ${signed(x.n)} ${x.src}`), ...(R.adv[id] || []).map(x => `vantagem: ${x.src}`)];
  return `<li class="skill"><div class="sname"><strong>${s.name}</strong><span class="small">${lvl === 0 ? 'Destreinado' : lvl === 1 ? 'Treinado' : 'Nível ' + lvl} · bônus +${lvl + flat}</span>
      <span class="pips" aria-label="Nível ${lvl} de 5">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= base ? 'on' : i <= lvl ? 'gift' : ''}"></i>`).join('')}</span></div>
    <div class="pm">${btn('train', '−', { id, v: -1 }, { disabled: !base, title: 'Reduzir treino' })}<b>${lvl}</b>${btn('train', '+', { id, v: 1 }, { disabled: lvl >= MAX_TRAIN || next > left, title: next ? `Aumentar (custa ${next})` : 'Usar treino grátis' })}</div>
    ${advBox(id)}${btn('check', '🎲 Rolar', { id }, { cls: 'roll' })}
    ${sources.length ? `<p class="small bonus wide">${esc(sources.join(' · '))}</p>` : ''}</li>`;
}
function poolHead(R, pool) {
  const max = budget(pool, R.A[pool]), left = max - spent(C, pool), free = freeLeft(C, pool);
  return `<span class="points">Pontos de Perícia: <b>${left}</b> / ${max}</span><span class="points">Treinos grátis: <b>${free}</b> / ${FREE[pool]}</span>`;
}
function viewPericias(R) {
  const skills = POOLS.map(p => panel(p, `<div class="row between"><h2>${ATTRS[p]}</h2><div class="row">${poolHead(R, p)}</div></div>
    ${p === 'corpo' ? damageBox(R) : ''}<ul class="skills">${all(p).map(id => skillRow(R, id)).join('')}</ul>`, 'cat')).join('');
  return `<div class="row between"><h2>Perícias</h2>${btn('resetSkills', 'Resetar perícias', {}, { cls: 'danger' })}</div>
    <p class="small">Clique em + para treinar. Os treinos grátis são usados primeiro.</p>${skills}${viewEspirito(R)}
    ${FEAT_GROUPS.map(g => viewGroup(R, g)).join('')}`;
}
function damageBox(R) {
  return `<div class="damage"><div><span class="small">Dado de Dano</span> <b>${R.die.main}</b></div>${btn('die', 'Rolar dano', { expr: R.die.main, label: 'Dado de Dano' })}
    ${R.die.lines.map(l => `<div><span class="small">${esc(l.label)}</span> <b>${l.expr}</b></div>${btn('die', 'Rolar', { expr: l.expr, label: l.label })}`).join('')}
    ${R.die.level ? `<p class="small wide">+${R.die.level} nível de dano (${esc(R.style.name)}): aplicar conforme o mestre.</p>` : ''}</div>`;
}
function viewEspirito(R) {
  const E = R.A.espirito, m = C.esp.mode;
  const fort = R.lvl.fortitude + (R.roll.fortitude || []).reduce((a, b) => a + b.n, 0);
  const res = [['fortitude', 'Fortitude', fort, R.adv.fortitude], ['espirito', 'Espírito', E, R.espAdv ? [1] : null]].map(([id, name, bonus, a]) =>
    `<li class="skill"><div class="sname"><strong>${name}</strong><span class="small">Resistência · bônus +${bonus}${a ? ' · vantagem permanente' : ''}</span></div>${advBox(id)}${btn('check', '🎲 Rolar', { id }, { cls: 'roll' })}</li>`).join('');
  const modes = [['resist', 'Opção A', 'Vantagem em testes de resistência (Fortitude e Espírito)'], ['pericia', 'Opção B', 'Vantagem em uma Perícia'], ['hab', 'Opção C', 'Uma Habilidade Especial']]
    .map(([v, t, sub]) => `<button type="button" class="choice ${m === v ? 'sel' : ''}" data-act="espMode" data-v="${v}" aria-pressed="${m === v}"><b>${t}</b><span>${sub}</span></button>`).join('');
  let body = '';
  if (m === 'pericia') body = `<div class="chips">${ALL_SKILLS.map(id => `<button type="button" class="chip t-${SKILLS[id].pool} ${C.esp.pericia === id ? 'sel' : ''}" data-act="espSkill" data-id="${id}" aria-pressed="${C.esp.pericia === id}">${SKILLS[id].name}</button>`).join('')}</div>`;
  if (m === 'hab') body = `<div class="grid cards">${ESP_ABILITIES.map(h => `<button type="button" class="choice ability ${C.esp.hab === h.name ? 'sel' : ''}" data-act="espHab" data-v="${esc(h.name)}" aria-pressed="${C.esp.hab === h.name}"><b>${esc(h.name)}</b><span>${esc(h.text)}</span></button>`).join('')}</div>`;
  return panel('espirito', `<h2>Espírito</h2><p class="small">Escolha uma das três opções.</p><ul class="skills">${res}</ul><div class="grid three">${modes}</div>${body}`, 'cat');
}
function viewGroup(R, g) {
  const left = budget(g.pool, R.A[g.pool]) - spent(C, g.pool);
  const boxes = g.list.map(id => {
    const f = FEATS[id], st = R.feat[id], has = owns(C, id);
    const gift = C.origin.sub === 'Esperto' && C.origin.cfg.espertoHab === id && !C.ledger[f.pool].some(e => e.t === 'feat' && e.id === id);
    const state = has ? (st.ok ? 'owned' : 'invalid') : (!st.ok || left < f.cost ? 'locked' : '');
    const status = has ? (st.ok ? (gift ? '✔ Concedida pela subclasse' : '✔ Adquirida') : '⚠ Inválida: requisito não atendido') : !st.ok ? 'Indisponível' : left < f.cost ? 'Pontos insuficientes' : 'Disponível';
    const unmet = st.list.filter(x => !x.ok).map(x => x.text);
    const reqs = st.list.length ? `<ul class="reqs">${st.list.map(x => `<li class="${x.ok ? 'ok' : 'no'}">${x.ok ? '✔' : '✖'} ${esc(x.text)}</li>`).join('')}</ul>` : '<p class="small">Sem requisitos.</p>';
    let extra = '';
    const isStyle = LUTAS.includes(id) || g.key === 'mae-corpo';
    if (has && st.ok && isStyle) extra += btn('style', C.style === id ? '★ Estilo em uso (desativar)' : 'Usar este estilo', { id }, { cls: C.style === id ? 'active' : '' });
    if (id === 'mma' && has) extra += mmaUI(R, left);
    if (id === 'leitura-de-microexpressoes' && has && st.ok) extra += `<div class="row">${[0, 1].map(i => `<label class="small">+1 em <select data-change="micro" data-i="${i}"><option value="">—</option>${all('persona').map(s => `<option value="${s}" ${C.micro[i] === s ? 'selected' : ''} ${C.micro[1 - i] === s ? 'disabled' : ''}>${SKILLS[s].name}</option>`).join('')}</select></label>`).join('')}</div>`;
    const armorWarn = has && isStyle && C.inv.some(e => e.on && ITEMS[e.item]?.armor) ? `<p class="warn">Armadura equipada: verifique a restrição dela para Perícias de Luta.</p>` : '';
    const action = gift ? '' : has ? btn('featRemove', `Remover (devolve ${f.cost})`, { id }) : btn('featBuy', `Adquirir (${f.cost} pontos)`, { id }, { cls: 'primary', disabled: !st.ok || left < f.cost });
    return details('feat-' + id, `<span class="fname">${esc(f.name)}</span><span class="tag">${f.cost} pts</span><span class="status">${status}</span>${unmet.length ? `<span class="unmet">Falta: ${esc(unmet.join('; '))}</span>` : ''}`,
      `<p class="desc">${esc(f.desc)}</p>${reqs}${armorWarn}<div class="row">${action}</div>${extra}`, `feat ${state}`);
  }).join('');
  return panel(g.pool, `<div class="row between head-${g.type}"><h2>${g.type === 'maestria' ? '✦ ' : ''}${g.title}</h2><span class="points">Pontos de Perícia (${ATTRS[g.pool]}): <b>${left}</b></span></div><h3>${g.sub}</h3><div class="feats">${boxes}</div>`, `cat ${g.type}`);
}
function mmaUI(R, left) {
  const M = R.mma;
  const col = (t, title, n) => `<div><h4>${title} (${n}/${M.slots})</h4>${M.opts.filter(o => o.t === t).map(o => {
    const on = C.mma.includes(o.key);
    const over = (o.fx.die && M.die + o.fx.die > 2) || (o.fx.level && M.level + o.fx.level > 2);
    return `<label class="pick ${on ? 'sel' : ''}"><input type="checkbox" data-change="mma" data-k="${o.key}" ${on ? 'checked' : ''} ${!on && (n >= M.slots || over) ? 'disabled' : ''}><span><b>${esc(FEATS[o.style].name)}:</b> ${esc(o.text)}${!on && over ? ' <em>(limite de 2 aumentos)</em>' : ''}</span></label>`;
  }).join('') || '<p class="small">Nenhuma disponível nos estilos conhecidos.</p>'}</div>`;
  return `<div class="mma"><p class="${M.complete ? 'small' : 'warn'}">${M.complete ? 'Seleção completa.' : `Escolha ${M.slots} vantagens e ${M.slots} desvantagens. O MMA só tem efeito com a seleção completa.`} Aumentos: dado ${M.die}/2, nível ${M.level}/2.</p>
    ${M.extra ? btn('mmaExtra', 'Remover vantagem extra (devolve 3)', {}) : btn('mmaExtra', 'Vantagem e desvantagem extra (3 pontos)', {}, { disabled: left < 3 })}
    <div class="grid two">${col('adv', 'Vantagens', M.nA)}${col('dis', 'Desvantagens', M.nD)}</div></div>`;
}

/* ---------- Classes ---------- */
const optPairs = opts => opts.map(o => Array.isArray(o) ? o : [o, SKILLS[o].name]);
function viewClasses() {
  const { cls, sub, cfg } = C.origin;
  const pickCls = Object.keys(CLASSES).map(n => `<button type="button" class="choice ${cls === n ? 'sel' : ''}" data-act="cls" data-v="${n}" aria-pressed="${cls === n}"><b>${n}</b><span>${esc(RULES.classText[n])}</span>
    <em>${CLASSES[n].length ? 'Subclasses: ' + CLASSES[n].join(', ') : 'Sem subclasses'}${APPROVAL.includes(n) ? ' · precisa de aprovação do mestre' : ''}</em></button>`).join('');
  let detail = '';
  if (cls) {
    const subs = CLASSES[cls].map(n => `<button type="button" class="choice ${sub === n ? 'sel' : ''}" data-act="sub" data-v="${n}" aria-pressed="${sub === n}"><b>${n}</b><span>${esc(RULES.subText[n])}</span></button>`).join('');
    const choices = classChoices(C).map(ch => {
      const vals = [].concat(cfg[ch.key] ?? []);
      const selects = Array.from({ length: ch.n }, (_, i) => `<select data-change="cfg" data-key="${ch.key}" data-i="${i}" data-n="${ch.n}" aria-label="${esc(ch.label)}"><option value="">— escolher —</option>${optPairs(ch.opts).map(([v, l]) => {
        const dup = vals.some((x, j) => j !== i && x === v) && ch.key !== 'mods';
        return `<option value="${esc(v)}" ${vals[i] === v ? 'selected' : ''} ${dup ? 'disabled' : ''}>${esc(l)}</option>`;
      }).join('')}</select>`).join('');
      const texts = vals.filter(v => RULES.subText[v]).map(v => `<p class="desc small"><b>${esc(v)}:</b> ${esc(RULES.subText[v])}</p>`).join('');
      return `<div class="field"><label>${esc(ch.label)}</label><div class="row">${selects}</div>${texts}</div>`;
    }).join('');
    let special = '';
    if (sub === 'Juggernaut') special = `<label class="pick"><input type="checkbox" data-change="armadura" ${cfg.armadura !== false ? 'checked' : ''}><span>Armadura/exoesqueleto do Juggernaut ativo (RD Corpo × 3, deslocamento −3m)</span></label>`;
    if (sub === 'Quimera') special = `<div class="field"><p>${esc(RULES.mutanteNote)}</p><ol class="chimera">${RULES.chimera.map((t, i) => `<li class="${cfg.quimera === i + 1 ? 'sel' : ''}">${esc(t)}</li>`).join('')}</ol>
      ${btn('quimera', cfg.quimera ? 'Jogar o d6 novamente (1×/sessão)' : 'Jogar 1d6 da mutação do dia', {}, { cls: 'primary' })}</div>`;
    if (sub === 'Colosso' && cfg.mutHab === 'Velocista') special = '<p class="warn">Colosso não pode ser utilizado com Velocista: os efeitos de Colosso estão desativados.</p>';
    if (cls === 'Atirador') special += '<p class="small">Na Loja, armamentos que sejam armas de fogo podem ser comprados pela metade do custo.</p>';
    if (sub === 'Especialista em Mecabiologia') special += `<p class="small">Na Loja, uma prótese pode ser comprada por 75% do preço${C.inv.some(e => e.mecabio) ? ' (já usado)' : ''}.</p>`;
    detail = `<h2>${cls}</h2><p>${esc(RULES.classText[cls])}</p>
      ${CLASSES[cls].length ? `<h3>Subclasse ${sub ? '' : '<span class="warn">— escolha uma</span>'}</h3><div class="grid three">${subs}</div>` : ''}
      ${choices ? `<h3>Escolhas</h3>${choices}` : ''}${special}<p class="small">Bônus numéricos são aplicados automaticamente; efeitos situacionais ficam como lembrete no texto acima.</p>
      ${btn('clsClear', 'Remover classe', {}, { cls: 'danger' })}`;
  }
  return `<h2>Origens</h2><p class="small">${esc(RULES.classIntro)}</p><div class="grid cards">${pickCls}</div>${detail ? panel('neutral', detail, 'cat') : ''}`;
}

/* ---------- Loja ---------- */
function needsOk(R, need) {
  if (!need) return '';
  if (need === 'acrobacia') return R.lvl.acrobacia >= 1 ? '' : 'Requer treinamento em Acrobacia';
  return C.origin.sub === 'Especialista em Explosivos' || ownsAbility(C, 'treinamento-explosivos') ? '' : 'Requer Treinamento em Explosivos (subclasse Especialista em Explosivos ou habilidade de mesmo nome)';
}
const stock = name => C.inv.filter(e => e.item === name).reduce((a, e) => a + e.qty - (ITEMS[name]?.limit ? e.used : 0), 0);
function priceOptions(name) {
  const it = ITEMS[name], out = [{ mode: '', price: it.price, label: 'Comprar' }];
  if (C.origin.cls === 'Atirador' && /^Armamento/.test(name)) out.push({ mode: 'fogo', price: Math.ceil(it.price / 2), label: 'Comprar arma de fogo' });
  if (C.origin.sub === 'Especialista em Mecabiologia' && PROSTHESES.includes(name) && !C.inv.some(e => e.mecabio)) out.push({ mode: 'meca', price: Math.ceil(it.price * .75), label: 'Comprar a 75%' });
  return out;
}
function optSelects(name, prefix, data = {}) {
  const it = ITEMS[name]; if (!it) return '';
  const sel = (k, pairs) => `<select data-opt="${esc(prefix)}" data-k="${k}" ${data.change ? `data-change="${data.change}" data-uid="${esc(data.uid)}"` : ''} aria-label="Opção de ${esc(name)}">${pairs.map(([v, l]) => `<option value="${v}" ${data.value?.[k] === v ? 'selected' : ''}>${l}</option>`).join('')}</select>`;
  if (it.attr?.length > 1) return sel('attr', it.attr.map(a => [a, '+1 ' + ATTRS[a]]));
  if (it.pick) return sel('skill', it.pick.map(s => [s, SKILLS[s].name]));
  if (it.variants) return sel('variant', it.variants.map(v => [v, v]));
  return '';
}
function viewLoja(R) {
  const cats = Object.entries(CAT).map(([cat, names]) => details('cat-' + cat, `<span class="fname">${cat}</span><span class="tag">${names.length}</span>`,
    `<div class="grid cards">${names.map(n => {
      const it = ITEMS[n], need = needsOk(R, it.needs), full = it.limit && stock(n) >= it.limit;
      const buys = priceOptions(n).map(o => btn('buy', `${o.label} (${o.price})`, { n, mode: o.mode }, { cls: 'primary', disabled: !!need || full || C.pc < o.price })).join('');
      const why = need || (full ? `Limite de ${it.limit} atingido` : C.pc < Math.min(...priceOptions(n).map(o => o.price)) ? 'Pontos de Compra insuficientes' : '');
      return `<article class="card"><h4>${esc(n)} <span class="tag">${it.price} pts</span></h4>${it.note ? `<p class="warn">${esc(it.note)}</p>` : ''}<p class="desc">${esc(it.desc)}</p>
        ${stock(n) ? `<p class="small bonus">No inventário: ${stock(n)}</p>` : ''}${optSelects(n, 'buy:' + n)}<div class="row">${buys}</div>${why ? `<p class="warn">${esc(why)}</p>` : ''}</article>`;
    }).join('')}</div>`, 'cat-fold')).join('');
  const sets = SETS.map((s, si) => {
    const pick = UI.setPick[si];
    let body = `<p class="desc">${esc(s.desc)}</p>`;
    if (!pick) body += `<p class="small">${esc(s.options.map(o => o.line).join(' · '))}</p>${btn('setStart', `Comprar conjunto (${s.price})`, { si }, { cls: 'primary', disabled: C.pc < s.price })}${C.pc < s.price ? '<p class="warn">Pontos de Compra insuficientes</p>' : ''}`;
    else {
      const count = pick.size;
      body += `<p><b>Selecionados: ${count} / ${s.choose}</b></p>` + s.options.map((o, oi) => {
        const on = pick.has(oi);
        const full = o.items.some(n => ITEMS[n]?.limit && stock(n) + o.qty > ITEMS[n].limit);
        const extra = o.items.length > 1 ? Array.from({ length: o.qty }, (_, k) => `<select data-opt="set:${si}:${oi}" data-k="item${k}" aria-label="Variante ${k + 1}">${o.items.map(n => `<option>${n}</option>`).join('')}</select>`).join('') : optSelects(o.items[0], `set:${si}:${oi}`);
        return `<div class="pick ${on ? 'sel' : ''}"><label><input type="checkbox" data-change="setOpt" data-si="${si}" data-oi="${oi}" ${on ? 'checked' : ''} ${!on && (count >= s.choose || full) ? 'disabled' : ''}> <span>${esc(o.line)}</span></label>${on ? extra : ''}</div>`;
      }).join('') + (s.oneAttr ? '<p class="small">Apenas uma peça do conjunto aumenta atributo; as demais mantêm os outros efeitos.</p>' : '')
        + `<div class="row">${btn('setConfirm', `Confirmar (${s.price} pts)`, { si }, { cls: 'primary', disabled: count !== s.choose || C.pc < s.price })}${btn('setCancel', 'Cancelar', { si })}</div>`;
    }
    return `<article class="card"><h4>${esc(s.name)} <span class="tag">${s.price} pts</span></h4>${body}</article>`;
  }).join('');
  return `<div class="row between sticky"><h2>Loja de Equipamentos</h2><span class="points huge">Pontos de Compra: <b>${C.pc}</b></span></div>
    <h3>Conjuntos</h3><div class="grid cards">${sets}</div><h3>Itens</h3>${cats}`;
}

/* ---------- Inventário e ataques ---------- */
const KIND = { loja: 'Comprado', conjunto: 'Conjunto', manual: 'Manual', classe: 'Classe' };
function itemCard(R, e) {
  const it = ITEMS[e.item], manual = e.kind === 'manual';
  const name = manual ? e.name : e.item;
  const desc = manual ? e.desc : it ? it.desc : 'Arma de conjunto. O material de regras não descreve esta arma nem define seu dano.';
  let uses = '';
  if (it?.uses) {
    const max = it.uses * e.qty, used = Math.min(e.used, max);
    uses = `<p class="small">Usos restantes: <b>${max - used}</b> / ${max}</p><div class="uses">${Array.from({ length: max }, (_, i) => `<input type="checkbox" data-change="use" data-uid="${esc(e.uid)}" data-i="${i}" ${i < used ? 'checked' : ''} aria-label="Uso ${i + 1}">`).join('')}</div>`;
  }
  const rolls = [];
  const lvl = s => R.lvl[s] + (R.roll[s] || []).reduce((a, b) => a + b.n, 0);
  for (const [label, expr, addSkill] of it?.roll || []) rolls.push([label, addSkill && lvl(addSkill) ? `${expr}+${lvl(addSkill)}` : expr]);
  if (e.item === 'Drone' && e.opt.variant !== 'Defensivo') rolls.push(...DRONE_ROLLS);
  const actions = rolls.map(([label, expr]) => btn('die', `🎲 ${label} ${expr}`, { expr, label: `${name}: ${label}` })).join('')
    + (it?.check ? btn('check', '🎲 Teste de Tecnologia (DT 6)', { id: it.check }) : '');
  const notes = [];
  if (e.item === 'Escudo Pesado') { const ok = R.A.corpo >= 3 || (R.A.corpo >= 2 && C.inv.some(x => x.item === 'Exoesqueleto Metálico')); if (!ok) notes.push('Corpo insuficiente para carregar (3, ou 2 com Exoesqueleto).'); }
  if (e.item === 'VacPack' && R.A.corpo < 2) notes.push('Requer 2 níveis em Corpo para carregar.');
  if (e.item === 'Mochila Militar') notes.push(`Espaço de carga: +${8 * e.qty}.`);
  if (e.item === 'VacPack') notes.push('Dobra o inventário.');
  if (e.opt.noAttr) notes.push('Não aumenta atributo (restrição do conjunto ou da classe).');
  if (it?.attr && !e.opt.noAttr) notes.push(`Bônus aplicado: +${e.qty} ${ATTRS[it.attr.length > 1 ? e.opt.attr || it.attr[0] : it.attr[0]]}.`);
  const fixed = e.kind === 'classe';
  if (manual && UI.itemForm === e.uid) return `<article class="card">${itemForm(e)}</article>`;
  return `<article class="card item k-${e.kind}"><h4>${esc(name)} <span class="tag">${KIND[e.kind] || ''}</span></h4><p class="desc">${esc(desc)}</p>
    ${notes.map(n => `<p class="small bonus">${esc(n)}</p>`).join('')}
    ${it?.toggle ? `<label class="pick"><input type="checkbox" data-change="equip" data-uid="${esc(e.uid)}" ${e.on ? 'checked' : ''}><span>${it.armor ? 'Equipada' : 'Em uso'}</span></label>` : ''}
    ${!fixed ? optSelects(e.item, 'inv:' + e.uid, { change: 'itemOpt', uid: e.uid, value: e.opt }) : ''}${uses}<div class="row">${actions}</div>
    ${fixed ? '' : `<div class="row between"><span class="qty">Qtd. ${btn('qty', '−', { uid: e.uid, v: -1 }, { title: 'Remover uma unidade' })}<b>${e.qty}</b>${btn('qty', '+', { uid: e.uid, v: 1 }, { disabled: !manual, title: manual ? 'Adicionar uma unidade' : 'Compre na Loja' })}</span>
      <span class="row">${manual ? btn('itemEdit', 'Editar', { uid: e.uid }) : ''}${btn('itemRemove', 'Remover', { uid: e.uid }, { cls: 'danger' })}</span></div>`}</article>`;
}
function itemForm(e) {
  return `<form data-form="item" data-uid="${esc(e?.uid || '')}"><label>Nome do Item<input name="name" required maxlength="80" value="${esc(e?.name || '')}"></label>
    <label>Descrição do Item<textarea name="desc" rows="3">${esc(e?.desc || '')}</textarea></label>
    <div class="row"><button class="btn primary">${e ? 'Salvar' : 'Adicionar'}</button>${btn('itemCancel', 'Cancelar')}</div></form>`;
}
function atkForm(a) {
  return `<form class="card" data-form="atk" data-uid="${esc(a?.uid || '')}"><label>Nome do Ataque<input name="name" required maxlength="80" value="${esc(a?.name || '')}"></label>
    <label>Descrição<textarea name="desc" rows="3">${esc(a?.desc || '')}</textarea></label>
    <label>Dano<input name="dmg" required placeholder="ex.: 2d6+3" value="${esc(a?.dmg || '')}"></label><p class="warn" data-error hidden></p>
    <div class="row"><button class="btn primary">Salvar ataque</button>${btn('atkCancel', 'Cancelar')}</div></form>`;
}
function fold(key, label, body) {
  const open = C.ui[key];
  return `<button type="button" class="fold ${open ? 'open' : ''}" data-act="fold" data-k="${key}" aria-expanded="${open}">${label}<span>${open ? '▲' : '▼'}</span></button><div class="folded" ${open ? '' : 'hidden'}>${body}</div>`;
}
function viewInventario(R) {
  const inv = `<div class="row">${btn('itemAdd', 'Adicionar Item', {}, { cls: 'primary' })}</div>${UI.itemForm === 'new' ? itemForm() : ''}
    <div class="grid cards">${C.inv.map(e => itemCard(R, e)).join('') || '<p class="small">Inventário vazio.</p>'}</div>`;
  const atk = `<div class="row">${btn('atkAdd', 'Criar Ataque', {}, { cls: 'primary' })}</div>${UI.atkForm === 'new' ? atkForm() : ''}
    <div class="grid cards">${C.attacks.map(a => UI.atkForm === a.uid ? atkForm(a) : `<article class="card"><h4>${esc(a.name)} <span class="tag">${esc(a.dmg)}</span></h4><p class="desc">${esc(a.desc)}</p>
      <div class="row">${btn('die', '🎲 Rolar Dano', { expr: a.dmg, label: a.name }, { cls: 'primary' })}${btn('atkEdit', 'Editar', { uid: a.uid })}${btn('atkDelete', 'Excluir', { uid: a.uid }, { cls: 'danger' })}</div></article>`).join('') || '<p class="small">Nenhum ataque criado.</p>'}</div>`;
  return fold('invOpen', `Inventário (${C.inv.length})`, inv) + fold('atkOpen', `Ataques (${C.attacks.length})`, atk);
}

/* ---------- Habilidades ---------- */
function abilityMissing(R, a) {
  return (a.requires || []).filter(r => !(r.attr ? R.A[r.attr] >= r.min : r.skill ? R.lvl[r.skill] >= r.min : r.ability ? ownsAbility(C, r.ability) : r.cls ? C.origin.cls === r.cls : r.sub ? C.origin.sub === r.sub : false))
    .map(r => r.attr ? `${ATTRS[r.attr]} ${r.min}` : r.skill ? `${SKILLS[r.skill].name} ${r.min}` : r.ability ? (ABILITIES.find(x => x.id === r.ability)?.name || r.ability) : r.cls || r.sub);
}
function viewHabilidades(R) {
  const shop = ABILITIES.map(a => {
    const miss = abilityMissing(R, a), has = ownsAbility(C, a.id) && !a.repeatable;
    return `<article class="card ${has ? 'owned' : ''}"><h4>${esc(a.name)} <span class="tag">${a.price} PH</span></h4><p class="desc">${esc(a.desc)}</p>
      ${a.requires?.length ? `<p class="${miss.length ? 'warn' : 'small'}">${miss.length ? 'Falta: ' + esc(miss.join(', ')) : 'Pré-requisitos atendidos'}</p>` : ''}
      ${btn('abBuy', has ? 'Adquirida' : 'Comprar', { id: a.id }, { cls: 'primary', disabled: has || miss.length > 0 || C.ph < a.price })}${!has && C.ph < a.price ? '<p class="warn">Pontos de Habilidade insuficientes</p>' : ''}</article>`;
  }).join('') || '<p class="empty">O catálogo de habilidades ainda não foi cadastrado. Os pontos ficam guardados até lá.</p>';
  const mine = C.abilities.map((o, i) => {
    const a = ABILITIES.find(x => x.id === o.id);
    const miss = a ? abilityMissing(R, a) : [];
    return `<article class="card owned"><h4>${esc(o.name)}</h4><p class="desc">${esc(o.desc)}</p>${o.uses ? `<p class="small">${esc(o.uses)}</p>` : ''}${miss.length ? `<p class="warn">Requisito perdido: ${esc(miss.join(', '))}</p>` : ''}${btn('abRemove', 'Remover (sem reembolso)', { i }, { cls: 'danger' })}</article>`;
  }).join('') || '<p class="small">Nenhuma habilidade comprada.</p>';
  const box = (k, title, hint) => `<label class="note">${title}<textarea data-note="${k}" rows="8" placeholder="${hint}">${esc(C.notes[k])}</textarea></label>`;
  return `<div class="row between"><h2>Loja de Habilidades</h2><span class="points huge">Pontos de Habilidade: <b>${C.ph}</b> / ${START_PH}</span></div>
    <div class="grid cards">${shop}</div><h3>Habilidades adquiridas</h3><div class="grid cards">${mine}</div>
    <h2>Anotações</h2><div class="grid three notes">${box('hab', 'Habilidades', 'Habilidades, técnicas e poderes…')}${box('atr', 'Habilidades de Atributo', 'Características obtidas pelos atributos…')}${box('pes', 'Anotações pessoais', 'Lembretes, história, o que quiser…')}</div>`;
}

const VIEWS = { atributos: viewAtributos, pericias: viewPericias, classes: viewClasses, inventario: viewInventario, loja: viewLoja, habilidades: viewHabilidades };

/* ---------- Render ---------- */
function render() {
  if (!C) return renderMenu();
  const R = compute(C), tab = VIEWS[C.ui.tab] ? C.ui.tab : 'atributos';
  $('#menu').hidden = true; $('#sheet').hidden = false;
  if (document.activeElement !== $('#charName')) $('#charName').value = C.name;
  $('#tabs').innerHTML = TABS.map(([k, l]) => `<button type="button" role="tab" class="tab ${k === tab ? 'sel' : ''}" aria-selected="${k === tab}" data-act="tab" data-v="${k}">${l}</button>`).join('');
  $('#notice').innerHTML = C.notice.length ? `<div class="alert" role="alert"><b>Pontos retirados: compras mais recentes desfeitas</b><ul>${C.notice.map(n => `<li>${esc(n)}</li>`).join('')}</ul>${btn('dismiss', 'Entendi')}</div>` : '';
  $('#view').innerHTML = VIEWS[tab](R);
}
function renderMenu() {
  $('#sheet').hidden = true; $('#menu').hidden = false;
  const list = Store.list();
  $('#charList').innerHTML = list.map(c => {
    const A = compute(c).A;
    return `<li class="entry"><button type="button" class="open" data-act="open" data-id="${esc(c.id)}"><strong>${esc(c.name)}</strong><span>Corpo ${A.corpo} · Mente ${A.mente} · Persona ${A.persona} · Espírito ${A.espirito}${c.origin.cls ? ' · ' + esc(c.origin.sub || c.origin.cls) : ''}</span></button>
      <div class="row">${btn('rename', 'Renomear', { id: c.id })}${btn('export', 'Exportar', { id: c.id })}${btn('delete', 'Excluir', { id: c.id }, { cls: 'danger' })}</div></li>`;
  }).join('') || '<li class="small center">Nenhum personagem salvo ainda.</li>';
}
/* ===== Ações ===== */
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2600);
}
/* Salva, aplica a regra LIFO e redesenha */
function commit(msg) {
  const lost = reconcile(C);
  if (lost.length) C.notice = lost;
  Store.put(C); render();
  if (msg) toast(msg);
}

/* ---------- Diálogo de confirmação ---------- */
let timer = null;
function ask({ title, body, ok = 'Confirmar', wait = 0, input }, done) {
  const dlg = $('#modal'), yes = $('#mOk'), field = $('#mInput');
  clearInterval(timer);
  $('#mTitle').textContent = title; $('#mBody').textContent = body;
  field.hidden = input === undefined; field.value = input ?? '';
  let left = wait;
  const label = () => { yes.textContent = wait ? `${ok} (${left})` : ok; yes.disabled = left > 0; };
  label();
  if (wait) timer = setInterval(() => { left--; label(); if (left <= 0) clearInterval(timer); }, 1000);
  const close = () => { clearInterval(timer); dlg.hidden = true; yes.onclick = $('#mNo').onclick = null; };
  yes.onclick = () => { if (left > 0) return; close(); done(field.value); };
  $('#mNo').onclick = close;
  dlg.hidden = false;
  (input === undefined ? $('#mNo') : field).focus();
}

/* ---------- Animação de dados ---------- */
let rollSeq = 0;
function showRoll(title, faces, detail, total, chosen = -1) {
  const box = $('#roller'), seq = ++rollSeq;
  box.hidden = false;
  $('#rTitle').textContent = title; $('#rDetail').textContent = ''; $('#rTotal').textContent = '…';
  const dice = $('#rDice');
  dice.innerHTML = faces.map(f => `<span class="die rolling">${d(f.sides)}<small>d${f.sides}</small></span>`).join('');
  const els = [...dice.children];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let ticks = calm ? 0 : 9;
  (function spin() {
    if (seq !== rollSeq) return;
    if (ticks-- > 0) { els.forEach((el, i) => { el.firstChild.textContent = d(faces[i].sides); }); return setTimeout(spin, 65); }
    els.forEach((el, i) => { el.firstChild.textContent = faces[i].v; el.classList.remove('rolling'); if (chosen >= 0) el.classList.add(i === chosen ? 'chosen' : 'dropped'); });
    $('#rDetail').textContent = detail; $('#rTotal').textContent = total;
  })();
}
function skillCheck(id) {
  const R = compute(C);
  const isEsp = id === 'espirito';
  const name = isEsp ? 'Espírito' : SKILLS[id].name;
  const bonus = isEsp ? R.A.espirito : R.lvl[id] + (R.roll[id] || []).reduce((a, b) => a + b.n, 0);
  const adv = (C.adv[id] || 0) > 0 || (isEsp ? R.espAdv : !!R.adv[id]);
  const rolls = adv ? [d(8), d(8)] : [d(8)];
  const best = Math.max(...rolls);
  const detail = `${adv ? `Vantagem: dados ${rolls[0]} e ${rolls[1]}, escolhido ${best}` : `Dado: ${best}`} · bônus +${bonus} · total ${best} + ${bonus} = ${best + bonus}`;
  showRoll(`Teste de ${name}`, rolls.map(v => ({ v, sides: 8 })), detail, best + bonus, adv ? rolls.indexOf(best) : -1);
}
function damageRoll(label, expr) {
  const r = rollDice(expr); if (!r) return toast('Expressão de dano inválida.');
  const list = r.faces.map(f => `${f.v} (d${f.sides})`).join(r.product ? ' × ' : ', ');
  showRoll(`${label} — ${expr}`, r.faces, `Dados: ${list}${r.mod ? ` · modificador ${signed(r.mod)}` : ''} · total ${r.total}`, r.total);
}

/* ---------- Inventário ---------- */
function addItem(name, kind, opt = {}, qty = 1, extra = {}) {
  const it = ITEMS[name];
  const key = e => [e.item, e.kind, e.opt.attr || '', e.opt.skill || '', e.opt.variant || '', !!e.opt.noAttr, !!e.mecabio].join('|');
  const entry = { uid: uid(), item: name, kind, qty, used: 0, opt, ...extra };
  if (it?.toggle) entry.on = !it.off && !(it.armor && C.inv.some(e => e.on && ITEMS[e.item]?.armor));
  const same = C.inv.find(e => e.kind !== 'manual' && e.kind !== 'classe' && key(e) === key(entry));
  if (same && kind !== 'classe') same.qty += qty; else C.inv.push(entry);
}
const readOpts = prefix => Object.fromEntries([...document.querySelectorAll(`[data-opt="${CSS.escape(prefix)}"]`)].map(s => [s.dataset.k, s.value]));

/* Modificações corporais do Ciberhumano viram itens ligados à classe */
function syncClassItems() {
  const old = C.inv.filter(e => e.kind === 'classe');
  C.inv = C.inv.filter(e => e.kind !== 'classe');
  if (C.origin.cls !== 'Ciberhumano') return;
  let attrUsed = false;
  (C.origin.cfg.mods || []).forEach((name, i) => {
    if (!ITEMS[name]) return;
    const opt = {};
    if (C.origin.cfg['modAttr' + i]) opt.attr = C.origin.cfg['modAttr' + i];
    if (C.origin.cfg['modSkill' + i]) opt.skill = C.origin.cfg['modSkill' + i];
    if (ITEMS[name].attr) { if (attrUsed) opt.noAttr = true; attrUsed = true; }
    const prev = old.find(e => e.uid === 'cls-' + i && e.item === name);
    addItem(name, 'classe', opt, 1, { uid: 'cls-' + i });
    if (prev) Object.assign(C.inv.at(-1), { used: prev.used, on: prev.on });
  });
}

const actions = {
  /* menu */
  create() { ask({ title: 'Novo personagem', body: 'Qual é o nome?', ok: 'Criar', input: 'Novo personagem' }, n => { C = blank(n.trim() || 'Novo personagem'); Store.put(C); resetUI(); render(); }); },
  open({ id }) { const c = Store.get(id); if (!c) return toast('Não foi possível abrir.'); C = c; resetUI(); render(); window.scrollTo(0, 0); },
  rename({ id }) { const c = Store.get(id); ask({ title: 'Renomear personagem', body: 'Novo nome:', ok: 'Salvar', input: c.name }, n => { c.name = n.trim() || c.name; Store.put(c); renderMenu(); }); },
  delete({ id }) { const c = Store.get(id); ask({ title: 'Excluir personagem', body: `"${c.name}" será apagado deste navegador. Essa ação não pode ser desfeita.`, ok: 'Excluir' }, () => { Store.del(id); renderMenu(); toast('Personagem excluído.'); }); },
  export({ id }) { download(Store.get(id).name, { app: 'ficha-rpg', version: 1, characters: [Store.get(id)] }); },
  exportAll() { const l = Store.list(); if (!l.length) return toast('Nada para exportar.'); download('todos os personagens', { app: 'ficha-rpg', version: 1, characters: l }); },
  import() { $('#importFile').click(); },
  /* ficha */
  back() { Store.put(C); C = null; render(); },
  save() { if (Store.put(C)) toast('Personagem salvo.'); },
  tab({ v }) { C.ui.tab = v; Store.put(C); render(); },
  dismiss() { C.notice = []; Store.put(C); render(); },
  attr({ a, v }) {
    const next = C.attr[a] + +v, used = Object.values(C.attr).reduce((x, y) => x + y, 0);
    if (next < 0 || (+v > 0 && used >= BASE_POINTS)) return;
    C.attr[a] = next; commit();
  },
  resetAttr() {
    ask({ title: 'Redefinir atributos?', body: 'Seus Atributos e Perícias serão redefinidos. Os quatro atributos voltam a 0, e os investimentos em Perícias que dependiam dos pontos deles serão removidos.', wait: 5 },
      () => { C.attr = { corpo: 0, mente: 0, persona: 0, espirito: 0 }; commit('Atributos redefinidos.'); });
  },
  resetSkills() {
    ask({ title: 'Redefinir Perícias?', body: 'Seus Atributos e Perícias serão redefinidos nesta parte: todos os treinos, Perícias de Atributo e de Maestria e contadores de vantagem serão apagados e os pontos voltam ao total. Os valores dos atributos são mantidos.', wait: 5 },
      () => { C.ledger = { corpo: [], mente: [], persona: [] }; C.adv = {}; C.mma = []; C.micro = ['', '']; C.style = ''; C.notice = []; commit('Perícias redefinidas.'); });
  },
  train({ id, v }) {
    const s = SKILLS[id], list = C.ledger[s.pool];
    if (+v < 0) { const i = list.map(e => e.t === 'up' && e.id === id).lastIndexOf(true); if (i >= 0) list.splice(i, 1); }
    else {
      const R = compute(C); if (R.lvl[id] >= MAX_TRAIN) return;
      list.push({ t: 'up', id });
      if (spent(C, s.pool) > budget(s.pool, R.A[s.pool])) { list.pop(); return toast('Pontos insuficientes.'); }
    }
    commit();
  },
  adv({ id, v }) { C.adv[id] = Math.max(0, (C.adv[id] || 0) + +v); commit(); },
  check({ id }) { skillCheck(id); },
  die({ expr, label }) { damageRoll(label, expr); },
  espMode({ v }) { C.esp.mode = C.esp.mode === v ? '' : v; commit(); },
  espSkill({ id }) { C.esp.pericia = C.esp.pericia === id ? '' : id; commit(); },
  espHab({ v }) { C.esp.hab = C.esp.hab === v ? '' : v; commit(); },
  featBuy({ id }) {
    const f = FEATS[id], R = compute(C);
    if (owns(C, id) || !R.feat[id].ok || budget(f.pool, R.A[f.pool]) - spent(C, f.pool) < f.cost) return;
    C.ledger[f.pool].push({ t: 'feat', id }); commit(`${f.name} adquirida.`);
  },
  featRemove({ id }) {
    const f = FEATS[id];
    C.ledger[f.pool] = C.ledger[f.pool].filter(e => !(e.t === 'feat' && e.id === id) && !(id === 'mma' && e.t === 'mmax'));
    if (id === 'mma') C.mma = [];
    if (C.style === id) C.style = '';
    commit(`${f.name} removida.`);
  },
  style({ id }) { C.style = C.style === id ? '' : id; commit(); },
  mmaExtra() {
    const R = compute(C);
    if (R.mma.extra) { C.ledger.corpo = C.ledger.corpo.filter(e => e.t !== 'mmax'); trimMMA(C, 2); }
    else if (owns(C, 'mma') && R.feat.mma.ok && budget('corpo', R.A.corpo) - spent(C, 'corpo') >= 3) C.ledger.corpo.push({ t: 'mmax' });
    commit();
  },
  cls({ v }) {
    if (C.origin.cls === v) return;
    const go = () => { C.origin = { cls: v, sub: '', cfg: {} }; syncClassItems(); commit(`Classe: ${v}.`); };
    if (C.origin.cls) ask({ title: 'Trocar de classe?', body: 'A subclasse e as escolhas da classe atual serão removidas.', ok: 'Trocar' }, go); else go();
  },
  sub({ v }) {
    if (!CLASSES[C.origin.cls]?.includes(v) || C.origin.sub === v) return;
    const base = Object.fromEntries(Object.entries(C.origin.cfg).filter(([k]) => /^(sobTreino|op|espTreino|pesq|cacAdv|mutHab|veloc)/.test(k)));
    C.origin.sub = v; C.origin.cfg = base; commit();
  },
  clsClear() { ask({ title: 'Remover classe?', body: 'Os bônus da classe e da subclasse deixam de valer.', ok: 'Remover' }, () => { C.origin = { cls: '', sub: '', cfg: {} }; syncClassItems(); commit(); }); },
  quimera() {
    let v; do v = d(6); while (v === C.origin.cfg.quimera);
    C.origin.cfg.quimera = v; ['q3', 'q5a', 'q5b'].forEach(k => delete C.origin.cfg[k]);
    commit(); showRoll('Mutação do dia', [{ v, sides: 6 }], RULES.chimera[v - 1], v);
  },
  buy({ n, mode }) {
    const R = compute(C), it = ITEMS[n], o = priceOptions(n).find(x => x.mode === mode);
    if (!it || !o || C.pc < o.price || needsOk(R, it.needs) || (it.limit && stock(n) >= it.limit)) return;
    const opt = readOpts('buy:' + n);
    C.pc -= o.price; addItem(n, 'loja', opt, 1, mode === 'meca' ? { mecabio: true } : {}); commit(`${n} adicionado ao inventário (−${o.price}).`);
  },
  setStart({ si }) { if (C.pc >= SETS[si].price) { UI.setPick[si] = new Set(); render(); } },
  setCancel({ si }) { delete UI.setPick[si]; render(); },
  setConfirm({ si }) {
    const s = SETS[si], pick = UI.setPick[si];
    if (!pick || pick.size !== s.choose || C.pc < s.price) return;
    const chosen = [...pick].map(oi => ({ o: s.options[oi], opt: readOpts(`set:${si}:${oi}`) }));
    let attrUsed = false; C.pc -= s.price;
    for (const { o, opt } of chosen) for (let k = 0; k < o.qty; k++) {
      const name = o.items.length > 1 ? opt['item' + k] : o.items[0];
      const extra = o.items.length > 1 ? {} : { ...opt };
      if (s.oneAttr && ITEMS[name]?.attr) { if (attrUsed) extra.noAttr = true; attrUsed = true; }
      addItem(name, 'conjunto', extra);
    }
    delete UI.setPick[si]; commit(`${s.name} adicionado ao inventário.`);
  },
  fold({ k }) { C.ui[k] = !C.ui[k]; Store.put(C); render(); },
  itemAdd() { UI.itemForm = 'new'; render(); $('[data-form="item"] input')?.focus(); },
  itemEdit({ uid: u }) { UI.itemForm = u; render(); },
  itemCancel() { UI.itemForm = null; render(); },
  qty({ uid: u, v }) {
    const e = C.inv.find(x => x.uid === u); if (!e) return;
    if (+v < 0 && e.qty <= 1) return actions.itemRemove({ uid: u });
    e.qty += +v;
    const uses = ITEMS[e.item]?.uses; if (uses) e.used = Math.min(e.used, uses * e.qty);
    commit();
  },
  itemRemove({ uid: u }) {
    const e = C.inv.find(x => x.uid === u); if (!e) return;
    ask({ title: 'Remover item?', body: `"${e.name || e.item}" sairá do inventário e seus bônus deixam de valer.${e.kind === 'manual' ? '' : ' Os Pontos de Compra não são devolvidos.'}`, ok: 'Remover' },
      () => { C.inv = C.inv.filter(x => x.uid !== u); commit('Item removido.'); });
  },
  atkAdd() { UI.atkForm = 'new'; render(); $('[data-form="atk"] input')?.focus(); },
  atkEdit({ uid: u }) { UI.atkForm = u; render(); },
  atkCancel() { UI.atkForm = null; render(); },
  atkDelete({ uid: u }) { const a = C.attacks.find(x => x.uid === u); ask({ title: 'Excluir ataque?', body: `"${a.name}" será apagado.`, ok: 'Excluir' }, () => { C.attacks = C.attacks.filter(x => x.uid !== u); commit('Ataque excluído.'); }); },
  abBuy({ id }) {
    const a = ABILITIES.find(x => x.id === id);
    if (!a || C.ph < a.price || (!a.repeatable && ownsAbility(C, id)) || abilityMissing(compute(C), a).length) return;
    C.ph -= a.price; C.abilities.push({ id, name: a.name, desc: a.desc, uses: a.uses || '' }); commit(`${a.name} adquirida.`);
  },
  abRemove({ i }) { ask({ title: 'Remover habilidade?', body: 'Os bônus dela deixam de valer. Os pontos não são devolvidos.', ok: 'Remover' }, () => { C.abilities.splice(+i, 1); commit(); }); }
};

const changes = {
  cfg({ key, i, n }, el) {
    const cfg = C.origin.cfg;
    if (+n > 1) { const arr = Array.from({ length: +n }, (_, j) => (cfg[key] || [])[j] || ''); arr[+i] = el.value; cfg[key] = arr; }
    else cfg[key] = el.value;
    if (key === 'colAdv' && cfg.colTreino === el.value) delete cfg.colTreino;
    syncClassItems(); commit();
  },
  armadura(_, el) { C.origin.cfg.armadura = el.checked; commit(); },
  micro({ i }, el) { C.micro[+i] = el.value; commit(); },
  mma({ k }, el) { C.mma = C.mma.filter(x => x !== k); if (el.checked) C.mma.push(k); commit(); },
  setOpt({ si, oi }, el) {
    /* mantém as opções já escolhidas ao redesenhar */
    const keep = [...document.querySelectorAll(`[data-opt^="set:${si}:"]`)].map(s => [s.dataset.opt, s.dataset.k, s.value]);
    const set = UI.setPick[si]; el.checked ? set.add(+oi) : set.delete(+oi); render();
    for (const [o, k, v] of keep) { const s = $(`[data-opt="${o}"][data-k="${k}"]`); if (s) s.value = v; }
  },
  use({ uid: u, i }, el) {
    const e = C.inv.find(x => x.uid === u); if (!e) return;
    const max = ITEMS[e.item].uses * e.qty;
    e.used = Math.max(0, Math.min(max, el.checked ? +i + 1 : +i)); commit();
  },
  equip({ uid: u }, el) {
    const e = C.inv.find(x => x.uid === u); if (!e) return;
    if (el.checked && ITEMS[e.item].armor) C.inv.forEach(x => { if (ITEMS[x.item]?.armor) x.on = false; });
    e.on = el.checked; commit();
  },
  itemOpt({ uid: u, k }, el) { const e = C.inv.find(x => x.uid === u); if (e) { e.opt[k] = el.value; commit(); } }
};

function resetUI() { UI.open.clear(); UI.itemForm = UI.atkForm = null; UI.setPick = {}; UI.prev = {}; $('#roller').hidden = true; rollSeq++; }
function download(name, data) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
  a.download = `ficha ${name.replace(/[^\p{L}\p{N} ._-]/gu, '')}.json`;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
/* Importar sempre cria personagens novos: nunca sobrescreve um existente */
function importText(text) {
  try {
    const data = JSON.parse(text);
    const list = Array.isArray(data.characters) ? data.characters : [data];
    const parsed = list.map(normalize);
    for (const c of parsed) { if (Store.get(c.id)) c.name += ' (importado)'; c.id = uid(); Store.put(c); }
    renderMenu(); toast(`${parsed.length} personagem(ns) importado(s).`);
  } catch (err) { toast('Falha ao importar: arquivo inválido.'); }
}

/* ===== Eventos ===== */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (el && !el.disabled) actions[el.dataset.act]?.({ ...el.dataset }, el);
});
document.addEventListener('change', e => {
  const el = e.target.closest('[data-change]');
  if (el) changes[el.dataset.change]?.({ ...el.dataset }, el);
});
document.addEventListener('input', e => {
  if (!C) return;
  if (e.target.dataset.note) { C.notes[e.target.dataset.note] = e.target.value; Store.put(C); }
  if (e.target.id === 'charName') { C.name = e.target.value.trim() || 'Sem nome'; Store.put(C); }
});
document.addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, data = Object.fromEntries(new FormData(f)), u = f.dataset.uid;
  const name = data.name.trim();
  if (!name) return;
  if (f.dataset.form === 'item') {
    const cur = C.inv.find(x => x.uid === u);
    if (cur) Object.assign(cur, { name, desc: data.desc });
    else C.inv.push({ uid: uid(), kind: 'manual', item: '', name, desc: data.desc, qty: 1, used: 0, opt: {} });
    UI.itemForm = null; commit('Item salvo.');
  }
  if (f.dataset.form === 'atk') {
    const dmg = data.dmg.replace(/\s+/g, '').toLowerCase();
    if (!parseDice(dmg) || dmg.includes('x')) { const w = $('[data-error]', f); w.hidden = false; w.textContent = 'Dano inválido. Use algo como 1d4, 2d6+3 ou 4d10-2.'; return; }
    const cur = C.attacks.find(x => x.uid === u);
    if (cur) Object.assign(cur, { name, desc: data.desc, dmg });
    else C.attacks.push({ uid: uid(), name, desc: data.desc, dmg });
    UI.atkForm = null; commit('Ataque salvo.');
  }
});
document.addEventListener('toggle', e => { const k = e.target.dataset?.key; if (k) e.target.open ? UI.open.add(k) : UI.open.delete(k); }, true);
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (!$('#modal').hidden) $('#mNo').click(); else $('#roller').hidden = true; } });
$('#rClose').addEventListener('click', () => { $('#roller').hidden = true; });
$('#mInput').addEventListener('keydown', e => { if (e.key === 'Enter') $('#mOk').click(); });
$('#importFile').addEventListener('change', async e => { const file = e.target.files[0]; if (file) importText(await file.text()); e.target.value = ''; });
/* A mesma ficha alterada em outra aba: recarrega em vez de sobrescrever */
window.addEventListener('storage', e => {
  if (!e.key?.startsWith(KEY)) return;
  if (!C) return renderMenu();
  if (e.key === KEY + C.id) { C = Store.get(C.id); render(); }
});
render();
