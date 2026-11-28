// Traduções do site. A chave é o texto em português.
// Texto sem tradução aparece em português.

type Entry = { en: string; es: string }

export const translations: Record<string, Entry> = {
  // ----- Menu e geral -----
  Menu: { en: 'Menu', es: 'Menú' },
  Perfil: { en: 'Profile', es: 'Perfil' },
  'Buscar jogador': { en: 'Find player', es: 'Buscar jugador' },
  Ranking: { en: 'Leaderboard', es: 'Clasificación' },
  Agentes: { en: 'Agents', es: 'Agentes' },
  Mapas: { en: 'Maps', es: 'Mapas' },
  Mira: { en: 'Aim', es: 'Puntería' },
  'Treino de mira': { en: 'Aim training', es: 'Entrenamiento de puntería' },
  'Treino bolinhas': { en: 'Ball training', es: 'Entrenamiento de bolas' },
  'Treino robôs': { en: 'Robot training', es: 'Entrenamiento de robots' },
  'Análise IA': { en: 'AI analysis', es: 'Análisis IA' },
  Configurações: { en: 'Settings', es: 'Ajustes' },
  Sair: { en: 'Log out', es: 'Salir' },
  'Dados de exemplo': { en: 'Sample data', es: 'Datos de ejemplo' },
  Privacidade: { en: 'Privacy', es: 'Privacidad' },
  'RankLog não é endossado pela Riot Games. VALORANT é marca registrada da Riot Games, Inc.':
    {
      en: 'RankLog is not endorsed by Riot Games. VALORANT is a registered trademark of Riot Games, Inc.',
      es: 'RankLog no está respaldado por Riot Games. VALORANT es una marca registrada de Riot Games, Inc.'
    },
  'RankLog não é endossado pela Riot Games e não reflete as opiniões da Riot Games ou de qualquer pessoa envolvida na produção ou gestão de propriedades da Riot Games. VALORANT é marca registrada da Riot Games, Inc.':
    {
      en: "RankLog isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. VALORANT is a registered trademark of Riot Games, Inc.",
      es: 'RankLog no está respaldado por Riot Games y no refleja las opiniones de Riot Games ni de nadie involucrado oficialmente en la producción o gestión de propiedades de Riot Games. VALORANT es una marca registrada de Riot Games, Inc.'
    },

  // ----- Login -----
  'Seu ranque, suas partidas e seus melhores mapas em um só lugar.': {
    en: 'Your rank, your matches and your best maps in one place.',
    es: 'Tu rango, tus partidas y tus mejores mapas en un solo lugar.'
  },
  'Entrar com a conta Riot': {
    en: 'Sign in with Riot account',
    es: 'Iniciar sesión con cuenta Riot'
  },
  'Ao conectar sua conta Riot, o seu perfil e as suas estatísticas de VALORANT ficam visíveis para outros usuários do RankLog. Você pode deixar o perfil privado ou desconectar a conta quando quiser.':
    {
      en: 'By linking your Riot account, your profile and VALORANT stats become visible to other RankLog users. You can make your profile private or unlink your account at any time.',
      es: 'Al vincular tu cuenta Riot, tu perfil y tus estadísticas de VALORANT serán visibles para otros usuarios de RankLog. Puedes hacer tu perfil privado o desvincular tu cuenta cuando quieras.'
    },
  'Saiba mais': { en: 'Learn more', es: 'Más información' },

  // ----- Perfil -----
  'Cartão do jogador': { en: 'Player card', es: 'Tarjeta de jugador' },
  'Título equipado:': { en: 'Equipped title:', es: 'Título equipado:' },
  '[título do jogador]': { en: '[player title]', es: '[título del jugador]' },
  'Conta conectada pela Riot': {
    en: 'Account linked via Riot',
    es: 'Cuenta vinculada con Riot'
  },
  'Ranque atual': { en: 'Current rank', es: 'Rango actual' },
  'Ascendente 1': { en: 'Ascendant 1', es: 'Ascendente 1' },
  'Da última partida competitiva': {
    en: 'From your last competitive match',
    es: 'De tu última partida competitiva'
  },
  'Partidas jogadas': { en: 'Matches played', es: 'Partidas jugadas' },
  'Todas as filas registradas': {
    en: 'All recorded queues',
    es: 'Todas las colas registradas'
  },
  'Jogando desde': { en: 'Playing since', es: 'Jugando desde' },
  'Primeira partida encontrada:': {
    en: 'First match found:',
    es: 'Primera partida encontrada:'
  },
  'Partidas neste ato': { en: 'Matches this act', es: 'Partidas en este acto' },
  '[nome do ato atual]': {
    en: '[current act name]',
    es: '[nombre del acto actual]'
  },
  'Últimas partidas': { en: 'Recent matches', es: 'Últimas partidas' },
  Agente: { en: 'Agent', es: 'Agente' },
  Resultado: { en: 'Result', es: 'Resultado' },
  Placar: { en: 'Score', es: 'Marcador' },
  'Ver placar →': { en: 'View scoreboard →', es: 'Ver marcador →' },
  'Ver kills por agente →': {
    en: 'View kills by agent →',
    es: 'Ver kills por agente →'
  },
  'Ver desempenho nos mapas →': {
    en: 'View map performance →',
    es: 'Ver rendimiento en mapas →'
  },
  Vitória: { en: 'Victory', es: 'Victoria' },
  Derrota: { en: 'Defeat', es: 'Derrota' },
  'há 2 horas': { en: '2 hours ago', es: 'hace 2 horas' },
  ontem: { en: 'yesterday', es: 'ayer' },

  // ----- Agentes -----
  'Kills por agente': { en: 'Kills by agent', es: 'Kills por agente' },
  'Somando todas as partidas registradas, do maior pro menor.': {
    en: 'Across all recorded matches, from most to least.',
    es: 'Sumando todas las partidas registradas, de mayor a menor.'
  },
  Partidas: { en: 'Matches', es: 'Partidas' },
  Kills: { en: 'Kills', es: 'Kills' },
  Total: { en: 'Total', es: 'Total' },
  Duelista: { en: 'Duelist', es: 'Duelista' },
  Controlador: { en: 'Controller', es: 'Controlador' },
  Iniciador: { en: 'Initiator', es: 'Iniciador' },
  Sentinela: { en: 'Sentinel', es: 'Centinela' },

  // ----- Mapas -----
  'Taxa de vitória em cada mapa e o agente com que você menos ganha nele.': {
    en: 'Win rate on each map and the agent you win the least with there.',
    es: 'Tasa de victorias en cada mapa y el agente con el que menos ganas en él.'
  },
  'Mapa em que você mais ganha': {
    en: 'Your best map',
    es: 'Mapa en el que más ganas'
  },
  'Mapa em que você menos ganha': {
    en: 'Your worst map',
    es: 'Mapa en el que menos ganas'
  },
  'de vitória': { en: 'win rate', es: 'de victorias' },
  partidas: { en: 'matches', es: 'partidas' },
  Mapa: { en: 'Map', es: 'Mapa' },
  'Taxa de vitória': { en: 'Win rate', es: 'Tasa de victorias' },
  'Pior agente no mapa': {
    en: 'Worst agent on map',
    es: 'Peor agente en el mapa'
  },
  'Pior agente: só entram agentes com pelo menos 3 partidas no mapa.': {
    en: 'Worst agent: only agents with at least 3 matches on the map count.',
    es: 'Peor agente: solo cuentan agentes con al menos 3 partidas en el mapa.'
  },

  // ----- Mira -----
  'Onde seus tiros acertam, nas últimas 20 partidas.': {
    en: 'Where your shots land, over the last 20 matches.',
    es: 'Dónde impactan tus disparos en las últimas 20 partidas.'
  },
  Cabeça: { en: 'Head', es: 'Cabeza' },
  Peito: { en: 'Body', es: 'Cuerpo' },
  Pernas: { en: 'Legs', es: 'Piernas' },
  'Taxa de HS por partida': {
    en: 'HS rate per match',
    es: 'Tasa de HS por partida'
  },
  '20 partidas atrás': { en: '20 matches ago', es: 'Hace 20 partidas' },
  'Última partida': { en: 'Last match', es: 'Última partida' },
  'O que melhorar': { en: 'What to improve', es: 'Qué mejorar' },
  'Mira mais alta': { en: 'Aim higher', es: 'Apunta más alto' },
  '{n}% dos seus tiros vão no peito. Deixe a mira na altura da cabeça enquanto anda, pra não precisar subir na hora do tiro.':
    {
      en: "{n}% of your shots hit the body. Keep your crosshair at head level while moving so you don't have to flick up when shooting.",
      es: '{n}% de tus disparos van al cuerpo. Mantén la mira a la altura de la cabeza mientras te mueves para no tener que subirla al disparar.'
    },
  'Menos tiro no pé': {
    en: 'Fewer leg shots',
    es: 'Menos disparos a las piernas'
  },
  '{n}% nas pernas costuma vir de spray longo. De longe, atire em toques ou rajadas curtas.':
    {
      en: '{n}% leg shots usually comes from long sprays. At range, tap or burst fire.',
      es: '{n}% en las piernas suele venir de ráfagas largas. De lejos, dispara a toques o ráfagas cortas.'
    },
  'Sua meta: {n}% de HS': {
    en: 'Your goal: {n}% HS',
    es: 'Tu meta: {n}% de HS'
  },
  'O app acompanha sua evolução partida a partida.': {
    en: 'The app tracks your progress match by match.',
    es: 'La app sigue tu evolución partida a partida.'
  },
  'Treinar mira agora →': {
    en: 'Train aim now →',
    es: 'Entrenar puntería ahora →'
  },

  // ----- Buscar -----
  'Veja o perfil de quem usa o RankLog e deixou o perfil público.': {
    en: 'See the profiles of RankLog users with a public profile.',
    es: 'Mira el perfil de quienes usan RankLog y tienen el perfil público.'
  },
  'Nome#tag': { en: 'Name#tag', es: 'Nombre#tag' },
  Jogador: { en: 'Player', es: 'Jugador' },
  Ranque: { en: 'Rank', es: 'Rango' },
  HS: { en: 'HS', es: 'HS' },
  'K/D': { en: 'K/D', es: 'K/D' },
  'Agente principal': { en: 'Main agent', es: 'Agente principal' },
  'Ninguém encontrado. A pessoa pode não usar o RankLog ou ter bloqueado o perfil.':
    {
      en: 'No one found. This player may not use RankLog or may have a private profile.',
      es: 'No se encontró a nadie. Puede que esa persona no use RankLog o tenga el perfil bloqueado.'
    },
  'Só aparecem jogadores que conectaram a conta Riot no RankLog e não bloquearam o perfil.':
    {
      en: 'Only players who linked their Riot account to RankLog and kept their profile public are shown.',
      es: 'Solo aparecen jugadores que vincularon su cuenta Riot a RankLog y no bloquearon su perfil.'
    },

  // ----- Ranking -----
  'Ranking oficial': {
    en: 'Official leaderboard',
    es: 'Clasificación oficial'
  },
  'Os melhores jogadores da região (Imortal e Radiante), direto da Riot.': {
    en: 'The best players in the region (Immortal and Radiant), straight from Riot.',
    es: 'Los mejores jugadores de la región (Inmortal y Radiante), directo de Riot.'
  },
  'Ato atual': { en: 'Current act', es: 'Acto actual' },
  'Ato anterior': { en: 'Previous act', es: 'Acto anterior' },
  'Dois atos atrás': { en: 'Two acts ago', es: 'Hace dos actos' },
  RR: { en: 'RR', es: 'RR' },
  Vitórias: { en: 'Wins', es: 'Victorias' },
  'Dados de exemplo para “{act}”. No app final, vêm do ranking oficial da Riot.':
    {
      en: 'Sample data for “{act}”. In the final app, this comes from Riot’s official leaderboard.',
      es: 'Datos de ejemplo para “{act}”. En la app final vienen de la clasificación oficial de Riot.'
    },

  // ----- Partida -----
  'Placar da partida que já terminou.': {
    en: 'Scoreboard of a finished match.',
    es: 'Marcador de una partida ya terminada.'
  },
  'Seu time': { en: 'Your team', es: 'Tu equipo' },
  'Time inimigo': { en: 'Enemy team', es: 'Equipo enemigo' },
  'K/D/A': { en: 'K/D/A', es: 'K/D/A' },
  'Perfil bloqueado': { en: 'Private profile', es: 'Perfil bloqueado' },
  'Não usa o RankLog': { en: "Doesn't use RankLog", es: 'No usa RankLog' },
  'Ranque e estatísticas aparecem só para quem conectou a conta no RankLog e não bloqueou o perfil. Nada é mostrado durante a partida.':
    {
      en: 'Rank and stats are only shown for players who linked their account to RankLog and kept their profile public. Nothing is shown during a match.',
      es: 'El rango y las estadísticas solo aparecen para quienes vincularon su cuenta a RankLog y no bloquearon su perfil. No se muestra nada durante la partida.'
    },

  // ----- Privacidade -----
  'Como o RankLog usa os seus dados.': {
    en: 'How RankLog uses your data.',
    es: 'Cómo usa RankLog tus datos.'
  },
  'O que coletamos:': { en: 'What we collect:', es: 'Qué recopilamos:' },
  'quando você conecta a sua conta Riot, recebemos o seu Riot ID e os dados das suas partidas de VALORANT pela API oficial da Riot. As configurações e os treinos de mira que você salva também ficam guardados.':
    {
      en: "when you link your Riot account, we receive your Riot ID and your VALORANT match data through Riot's official API. The settings and aim training you save are stored too.",
      es: 'cuando vinculas tu cuenta Riot, recibimos tu Riot ID y los datos de tus partidas de VALORANT a través de la API oficial de Riot. Los ajustes y entrenamientos de puntería que guardas también se almacenan.'
    },
  'Quem pode ver:': { en: 'Who can see it:', es: 'Quién puede verlo:' },
  'ao conectar a conta, o seu perfil fica público para outros usuários do RankLog. Você pode deixar o perfil privado a qualquer momento em Configurações do jogo.':
    {
      en: 'once you link your account, your profile is public to other RankLog users. You can make it private at any time in Game settings.',
      es: 'al vincular la cuenta, tu perfil es público para otros usuarios de RankLog. Puedes hacerlo privado en cualquier momento en Ajustes del juego.'
    },
  'O que nunca fazemos:': {
    en: 'What we never do:',
    es: 'Lo que nunca hacemos:'
  },
  'não mostramos dados de ninguém durante uma partida, não lemos a memória do jogo e não vendemos os seus dados.':
    {
      en: "we never show anyone's data during a match, we don't read game memory and we don't sell your data.",
      es: 'no mostramos datos de nadie durante una partida, no leemos la memoria del juego y no vendemos tus datos.'
    },
  'Desconectar:': { en: 'Unlinking:', es: 'Desvincular:' },
  'você pode desconectar a sua conta Riot quando quiser. Ao desconectar, seus dados deixam de aparecer no RankLog.':
    {
      en: 'you can unlink your Riot account whenever you want. Once unlinked, your data no longer appears on RankLog.',
      es: 'puedes desvincular tu cuenta Riot cuando quieras. Al hacerlo, tus datos dejan de aparecer en RankLog.'
    },
  'Rascunho. Este texto será revisado antes do lançamento.': {
    en: 'Draft. This text will be reviewed before launch.',
    es: 'Borrador. Este texto se revisará antes del lanzamiento.'
  },

  // ----- Configurações -----
  'Configurações do jogo': { en: 'Game settings', es: 'Ajustes del juego' },
  'Guarde sua sensibilidade e suas retículas pra nunca mais perder.': {
    en: 'Save your sensitivity and crosshairs so you never lose them.',
    es: 'Guarda tu sensibilidad y tus miras para no perderlas nunca.'
  },
  'Salvar configurações': { en: 'Save settings', es: 'Guardar ajustes' },
  'Salvo ✓': { en: 'Saved ✓', es: 'Guardado ✓' },
  'Idioma do site': { en: 'Site language', es: 'Idioma del sitio' },
  'O idioma fica salvo neste computador.': {
    en: 'Your language is saved on this computer.',
    es: 'El idioma se guarda en este ordenador.'
  },
  'Privacidade do perfil': {
    en: 'Profile privacy',
    es: 'Privacidad del perfil'
  },
  'Seu perfil está público: outros usuários do RankLog podem ver seu ranque e suas estatísticas.':
    {
      en: 'Your profile is public: other RankLog users can see your rank and stats.',
      es: 'Tu perfil es público: otros usuarios de RankLog pueden ver tu rango y tus estadísticas.'
    },
  'Seu perfil está bloqueado: ninguém além de você vê seus dados.': {
    en: 'Your profile is private: no one but you can see your data.',
    es: 'Tu perfil está bloqueado: nadie más que tú ve tus datos.'
  },
  Público: { en: 'Public', es: 'Público' },
  Bloqueado: { en: 'Private', es: 'Bloqueado' },
  Sensibilidade: { en: 'Sensitivity', es: 'Sensibilidad' },
  'DPI do mouse': { en: 'Mouse DPI', es: 'DPI del ratón' },
  'Sensibilidade no jogo': {
    en: 'In-game sensitivity',
    es: 'Sensibilidad en el juego'
  },
  'Sensibilidade com zoom': {
    en: 'Scoped sensitivity',
    es: 'Sensibilidad con zoom'
  },
  'Polling rate (Hz)': { en: 'Polling rate (Hz)', es: 'Polling rate (Hz)' },
  eDPI: { en: 'eDPI', es: 'eDPI' },
  'Calculado sozinho: DPI × sensibilidade. É o número que você usa pra comparar sua sensibilidade com a de outros jogadores.':
    {
      en: "Calculated automatically: DPI × sensitivity. It's the number you use to compare your sensitivity with other players.",
      es: 'Se calcula solo: DPI × sensibilidad. Es el número para comparar tu sensibilidad con la de otros jugadores.'
    },
  'Salvar retícula': { en: 'Save crosshair', es: 'Guardar mira' },
  '+ Salvar retícula': { en: '+ Save crosshair', es: '+ Guardar mira' },
  Nome: { en: 'Name', es: 'Nombre' },
  'Ex.: Principal': { en: 'E.g.: Main', es: 'Ej.: Principal' },
  'Código da retícula': { en: 'Crosshair code', es: 'Código de la mira' },
  'Cole aqui o código copiado no jogo': {
    en: 'Paste the code copied from the game',
    es: 'Pega aquí el código copiado del juego'
  },
  'No jogo: Configurações › Retícula › Exportar código. Depois é só colar aqui.':
    {
      en: 'In game: Settings › Crosshair › Export code. Then just paste it here.',
      es: 'En el juego: Ajustes › Mira › Exportar código. Luego solo pégalo aquí.'
    },
  'Minhas retículas': { en: 'My crosshairs', es: 'Mis miras' },
  Principal: { en: 'Main', es: 'Principal' },
  'Ponto pequeno': { en: 'Small dot', es: 'Punto pequeño' },
  Copiar: { en: 'Copy', es: 'Copiar' },
  Copiado: { en: 'Copied', es: 'Copiado' },
  Apagar: { en: 'Delete', es: 'Borrar' },
  'Copiar código da retícula {n}': {
    en: 'Copy crosshair code {n}',
    es: 'Copiar código de la mira {n}'
  },
  'Apagar retícula {n}': { en: 'Delete crosshair {n}', es: 'Borrar mira {n}' },

  // ----- Treino 2D -----
  'Clique nos alvos o mais rápido que conseguir. Errar o clique conta como erro.':
    {
      en: 'Click the targets as fast as you can. Missing a click counts as a miss.',
      es: 'Haz clic en los objetivos lo más rápido posible. Fallar un clic cuenta como error.'
    },
  'Funciona sem a API da Riot': {
    en: 'Works without the Riot API',
    es: 'Funciona sin la API de Riot'
  },
  Flick: { en: 'Flick', es: 'Flick' },
  Precisão: { en: 'Accuracy', es: 'Precisión' },
  Aquecimento: { en: 'Warm-up', es: 'Calentamiento' },
  'Alvos médios. Treina a mira rápida de um ponto a outro.': {
    en: 'Medium targets. Trains fast aim from one point to another.',
    es: 'Objetivos medianos. Entrena la puntería rápida de un punto a otro.'
  },
  'Alvos pequenos, como a cabeça de longe. Treina o tiro certeiro.': {
    en: 'Small targets, like a head at range. Trains precise shots.',
    es: 'Objetivos pequeños, como una cabeza de lejos. Entrena el disparo preciso.'
  },
  'Alvos grandes e partida curta, pra antes de jogar.': {
    en: 'Big targets and a short round, for before you play.',
    es: 'Objetivos grandes y ronda corta, para antes de jugar.'
  },
  Tempo: { en: 'Time', es: 'Tiempo' },
  'Acertos / erros': { en: 'Hits / misses', es: 'Aciertos / errores' },
  'Precisão · reação média': {
    en: 'Accuracy · avg reaction',
    es: 'Precisión · reacción media'
  },
  'Novo recorde nesse modo!': {
    en: 'New record in this mode!',
    es: '¡Nuevo récord en este modo!'
  },
  'Escolha um modo e aperte começar.': {
    en: 'Choose a mode and press start.',
    es: 'Elige un modo y pulsa empezar.'
  },
  Começar: { en: 'Start', es: 'Empezar' },
  'Jogar de novo': { en: 'Play again', es: 'Jugar de nuevo' },
  Data: { en: 'Date', es: 'Fecha' },
  Modo: { en: 'Mode', es: 'Modo' },
  Acertos: { en: 'Hits', es: 'Aciertos' },
  Erros: { en: 'Misses', es: 'Errores' },
  Reação: { en: 'Reaction', es: 'Reacción' },
  'Nenhum treino ainda.': {
    en: 'No training yet.',
    es: 'Aún no hay entrenamientos.'
  },
  'Nenhum treino ainda. Seus resultados ficam salvos aqui.': {
    en: 'No training yet. Your results are saved here.',
    es: 'Aún no hay entrenamientos. Tus resultados se guardan aquí.'
  },

  // ----- Treino 3D -----
  'Uma bolinha por vez, pulando pela parede. Se demorar, ela some.': {
    en: 'One ball at a time, jumping around the wall. Take too long and it disappears.',
    es: 'Una bola a la vez, saltando por la pared. Si tardas, desaparece.'
  },
  'Robôs andando de um lado pro outro. Cabeça mata com 1 tiro.': {
    en: 'Robots walking side to side. A headshot kills in 1 shot.',
    es: 'Robots caminando de un lado a otro. Un tiro a la cabeza mata.'
  },
  'Bolinha grande. Fica 3 s na tela e demora um pouco pra reaparecer.': {
    en: 'Big ball. Stays on screen for 3 s and takes a moment to reappear.',
    es: 'Bola grande. Queda 3 s en pantalla y tarda un poco en reaparecer.'
  },
  'Bolinha média. Fica 1,9 s na tela.': {
    en: 'Medium ball. Stays on screen for 1.9 s.',
    es: 'Bola mediana. Queda 1,9 s en pantalla.'
  },
  'Bolinha pequena (ou do tamanho que você escolher). Fica menos de 1 s e reaparece na hora.':
    {
      en: 'Small ball (or the size you choose). Stays less than 1 s and reappears instantly.',
      es: 'Bola pequeña (o del tamaño que elijas). Queda menos de 1 s y reaparece al instante.'
    },
  '2 robôs andando devagar. Corpo: 2 tiros.': {
    en: '2 robots walking slowly. Body: 2 shots.',
    es: '2 robots caminando despacio. Cuerpo: 2 tiros.'
  },
  '3 robôs em velocidade média. Corpo: 2 tiros.': {
    en: '3 robots at medium speed. Body: 2 shots.',
    es: '3 robots a velocidad media. Cuerpo: 2 tiros.'
  },
  '3 robôs rápidos que mudam de direção do nada. Corpo: 3 tiros.': {
    en: '3 fast robots that change direction suddenly. Body: 3 shots.',
    es: '3 robots rápidos que cambian de dirección de repente. Cuerpo: 3 tiros.'
  },
  Dificuldade: { en: 'Difficulty', es: 'Dificultad' },
  Fácil: { en: 'Easy', es: 'Fácil' },
  Médio: { en: 'Medium', es: 'Medio' },
  Difícil: { en: 'Hard', es: 'Difícil' },
  Arma: { en: 'Weapon', es: 'Arma' },
  Rifle: { en: 'Rifle', es: 'Rifle' },
  Pistola: { en: 'Pistol', es: 'Pistola' },
  Revólver: { en: 'Revolver', es: 'Revólver' },
  'Tamanho da bolinha': { en: 'Ball size', es: 'Tamaño de la bola' },
  'Coloque a mesma sensibilidade que você usa no VALORANT.': {
    en: 'Use the same sensitivity you use in VALORANT.',
    es: 'Pon la misma sensibilidad que usas en VALORANT.'
  },
  Volume: { en: 'Volume', es: 'Volumen' },
  Perdidas: { en: 'Missed balls', es: 'Perdidas' },
  Abates: { en: 'Kills', es: 'Bajas' },
  Nível: { en: 'Level', es: 'Nivel' },
  Histórico: { en: 'History', es: 'Historial' },
  '{a} acertos · {b} erros': {
    en: '{a} hits · {b} misses',
    es: '{a} aciertos · {b} errores'
  },
  '{n} perdidas': { en: '{n} missed balls', es: '{n} perdidas' },
  '{n} abates': { en: '{n} kills', es: '{n} bajas' },
  'Precisão {p}% · tempo médio de reação {ms} ms': {
    en: 'Accuracy {p}% · average reaction time {ms} ms',
    es: 'Precisión {p}% · tiempo medio de reacción {ms} ms'
  },
  'Carregando o treino 3D…': {
    en: 'Loading 3D training…',
    es: 'Cargando entrenamiento 3D…'
  },
  'O treino lê o movimento “cru” do mouse e usa o mesmo cálculo de sensibilidade e campo de visão (103°) do jogo. Use o botão ⛶ para tela cheia.':
    {
      en: 'Training reads raw mouse movement and uses the same sensitivity math and field of view (103°) as the game. Use the ⛶ button for full screen.',
      es: 'El entrenamiento lee el movimiento “crudo” del ratón y usa el mismo cálculo de sensibilidad y campo de visión (103°) del juego. Usa el botón ⛶ para pantalla completa.'
    },
  Pausado: { en: 'Paused', es: 'En pausa' },
  'Clique para travar o mouse': {
    en: 'Click to lock the mouse',
    es: 'Haz clic para bloquear el ratón'
  },
  'Depois clique de novo para começar.': {
    en: 'Then click again to start.',
    es: 'Luego haz clic otra vez para empezar.'
  },
  'Depois clique de novo para continuar.': {
    en: 'Then click again to continue.',
    es: 'Luego haz clic otra vez para continuar.'
  },
  'Teclas 1, 2 e 3 trocam a arma. ESC pausa.': {
    en: 'Keys 1, 2 and 3 switch weapons. ESC pauses.',
    es: 'Las teclas 1, 2 y 3 cambian el arma. ESC pausa.'
  },
  'Tela cheia': { en: 'Full screen', es: 'Pantalla completa' },
  'Sair da tela cheia': {
    en: 'Exit full screen',
    es: 'Salir de pantalla completa'
  },

  // ----- Análise IA -----
  'Um relatório do seu jogo e do seu treino, com o que melhorar.': {
    en: 'A report on your games and your training, with what to improve.',
    es: 'Un informe de tus partidas y tu entrenamiento, con qué mejorar.'
  },
  Prévia: { en: 'Preview', es: 'Vista previa' },
  Resumo: { en: 'Summary', es: 'Resumen' },
  'HS no jogo': { en: 'In-game HS', es: 'HS en el juego' },
  'Tendência de HS': { en: 'HS trend', es: 'Tendencia de HS' },
  'Precisão no treino': {
    en: 'Training accuracy',
    es: 'Precisión en entrenamiento'
  },
  'Reação no treino': {
    en: 'Training reaction',
    es: 'Reacción en entrenamiento'
  },
  'Treinos feitos': { en: 'Trainings done', es: 'Entrenamientos hechos' },
  'Pontos fortes': { en: 'Strengths', es: 'Puntos fuertes' },
  'Plano de treino de hoje': {
    en: "Today's training plan",
    es: 'Plan de entrenamiento de hoy'
  },
  'Nada por aqui ainda.': {
    en: 'Nothing here yet.',
    es: 'Nada por aquí todavía.'
  },
  'Mapa forte: {map}': { en: 'Strong map: {map}', es: 'Mapa fuerte: {map}' },
  'Você vence {rate}% das partidas nesse mapa. Use o que funciona nele nos outros mapas.':
    {
      en: 'You win {rate}% of matches on this map. Bring what works there to other maps.',
      es: 'Ganas el {rate}% de las partidas en este mapa. Usa lo que funciona ahí en otros mapas.'
    },
  'Melhor agente: {agent}': {
    en: 'Best agent: {agent}',
    es: 'Mejor agente: {agent}'
  },
  'Média de {kpm} abates por partida com esse agente.': {
    en: 'Average of {kpm} kills per match with this agent.',
    es: 'Media de {kpm} bajas por partida con este agente.'
  },
  'Headshot subindo': { en: 'Headshots going up', es: 'Headshots en aumento' },
  'Sua taxa de HS subiu {n} pontos nas últimas 10 partidas.': {
    en: 'Your HS rate went up {n} points over the last 10 matches.',
    es: 'Tu tasa de HS subió {n} puntos en las últimas 10 partidas.'
  },
  'Mira na altura da cabeça': {
    en: 'Crosshair at head level',
    es: 'Mira a la altura de la cabeza'
  },
  'Só {head}% dos seus tiros acertam a cabeça e {body}% vão no peito. A mira está baixa na hora do duelo.':
    {
      en: 'Only {head}% of your shots hit the head and {body}% hit the body. Your crosshair is too low in duels.',
      es: 'Solo el {head}% de tus disparos da en la cabeza y el {body}% en el cuerpo. Tu mira está baja en los duelos.'
    },
  'Muito tiro na perna': {
    en: 'Too many leg shots',
    es: 'Demasiados tiros a las piernas'
  },
  '{legs}% dos tiros vão nas pernas. Isso costuma vir de spray longo de longe. Atire em rajadas curtas.':
    {
      en: '{legs}% of your shots hit the legs. This usually comes from long sprays at range. Fire in short bursts.',
      es: 'El {legs}% de los tiros van a las piernas. Suele venir de ráfagas largas de lejos. Dispara en ráfagas cortas.'
    },
  'Mapa fraco: {map}': { en: 'Weak map: {map}', es: 'Mapa débil: {map}' },
  'Você vence só {rate}% em {map}, e o seu pior agente lá é {agent}. Teste outro agente nesse mapa.':
    {
      en: 'You only win {rate}% on {map}, and your worst agent there is {agent}. Try another agent on this map.',
      es: 'Solo ganas el {rate}% en {map}, y tu peor agente ahí es {agent}. Prueba otro agente en ese mapa.'
    },
  'Reação lenta no treino': {
    en: 'Slow reaction in training',
    es: 'Reacción lenta en el entrenamiento'
  },
  'Em média {n} bolinhas somem antes de você atirar. Treine no modo Fácil até zerar as perdidas.':
    {
      en: 'On average {n} balls disappear before you shoot. Train on Easy until you miss none.',
      es: 'En promedio {n} bolas desaparecen antes de que dispares. Entrena en Fácil hasta no perder ninguna.'
    },
  'Precisão em alvo andando': {
    en: 'Accuracy on moving targets',
    es: 'Precisión con objetivos en movimiento'
  },
  'Sua precisão contra robôs andando é {acc}%. Acompanhe o alvo antes de atirar.':
    {
      en: 'Your accuracy against walking robots is {acc}%. Track the target before shooting.',
      es: 'Tu precisión contra robots en movimiento es {acc}%. Sigue al objetivo antes de disparar.'
    },
  'Aquecimento (5 min)': { en: 'Warm-up (5 min)', es: 'Calentamiento (5 min)' },
  'Treino bolinhas no Fácil, só com a pistola, buscando zero perdidas.': {
    en: 'Ball training on Easy, pistol only, aiming for zero missed balls.',
    es: 'Entrenamiento de bolas en Fácil, solo con pistola, buscando cero perdidas.'
  },
  'Cabeça (5 min)': { en: 'Headshots (5 min)', es: 'Cabeza (5 min)' },
  'Treino robôs no Médio mirando só na cabeça. Meta: {target}% de HS.': {
    en: 'Robot training on Medium, aiming only for the head. Goal: {target}% HS.',
    es: 'Entrenamiento de robots en Medio apuntando solo a la cabeza. Meta: {target}% de HS.'
  },
  'Velocidade (5 min)': { en: 'Speed (5 min)', es: 'Velocidad (5 min)' },
  'Treino bolinhas no Difícil. Diminua o tamanho da bolinha quando passar de 70% de precisão.':
    {
      en: 'Ball training on Hard. Make the ball smaller once you pass 70% accuracy.',
      es: 'Entrenamiento de bolas en Difícil. Reduce el tamaño de la bola cuando pases del 70% de precisión.'
    },
  'Faça alguns treinos para a análise ficar mais completa:': {
    en: 'Do a few training sessions to make the analysis more complete:',
    es: 'Haz algunos entrenamientos para que el análisis sea más completo:'
  },
  'Prévia: por enquanto o relatório é montado por regras a partir dos seus números. No app final, uma IA vai ler suas partidas e seus treinos e escrever um relatório personalizado.':
    {
      en: 'Preview: for now the report is built from rules based on your numbers. In the final app, an AI will read your matches and training and write a personalized report.',
      es: 'Vista previa: por ahora el informe se arma con reglas a partir de tus números. En la app final, una IA leerá tus partidas y entrenamientos y escribirá un informe personalizado.'
    }
}
