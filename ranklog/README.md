# RankLog (nome provisório)

Tracker de VALORANT para PC, para publicar na Steam.

## Como rodar

```bash
npm install
npm run dev
```

Abra http://localhost:3000

## Telas

| Rota | Tela |
|---|---|
| `/` | Login |
| `/perfil` | Perfil: ranque, partidas, desde quando joga, partidas no ato |
| `/agentes` | Kills por agente |
| `/mapas` | Melhor e pior mapa, pior agente em cada mapa |
| `/mira` | Cabeça / peito / pernas e dicas |
| `/configuracoes` | Perfil público/bloqueado, sensibilidade, DPI, eDPI e retículas salvas |
| `/buscar` | Buscar jogadores do RankLog com perfil público |
| `/ranking` | Ranking oficial (Imortal e Radiante), por ato |
| `/partida` | Placar depois da partida (estatísticas só de quem usa o RankLog) |
| `/treino` | Treino de mira próprio (não usa a API da Riot) |
| `/privacidade` | Como o app usa os dados (rascunho) |

Por enquanto todas as telas usam **dados de exemplo** (`src/data/sample.ts`).
As configurações ficam salvas no próprio computador.

## Próximos passos

1. Pedir a chave de produção da Riot (developer.riotgames.com).
2. Criar o servidor que guarda a chave e conversa com a API oficial.
3. Trocar `src/data/sample.ts` pelos dados do servidor.
4. Trocar os ícones da valorant-api.com pelo conteúdo oficial (val-content-v1).
5. Empacotar para PC (Electron ou Tauri) e publicar na Steam.

## O que veio do template e o que saiu

Veio: Next.js + TypeScript + Sass, ESLint, Prettier e o uso da valorant-api.com para ícones.
Saiu: logos da Riot e do VALORANT, foto do autor, imagem de fundo e a fonte Druk (paga).

---

RankLog não é endossado pela Riot Games. VALORANT é marca registrada da Riot Games, Inc.
