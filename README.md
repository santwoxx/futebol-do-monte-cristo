# Futebol do Monte Cristo

App para organizar o baba com os amigos: cadastrar jogadores, sortear times equilibrados, cronômetro por jogo e artilharia.

## Como usar

Abra o arquivo `index.html` no navegador (não precisa instalar nada, funciona no celular e no computador).

1. **Jogadores** — cadastre o elenco (nome, apelido, posição), dê a nota de **1 a 5 estrelas** e ligue "Veio hoje" para quem chegou no baba.
2. **Times** — escolha jogadores por time (3x3 até 7x7) e a quantidade de times (2, 3 ou 4), depois toque em **Sortear times agora**. Os mais fortes são distribuídos um em cada time para equilibrar. Quem sobra vira reserva.
3. **Jogo** — leve os times sorteados para a partida, aperte **Iniciar** no cronômetro (padrão **7 minutos**, com opções de 5, 10 e 15) e toque no nome de quem fez o gol para registrar. Dá para desfazer/apagar gols e finalizar a partida.
4. **Artilharia** — ranking de gols do dia e do histórico geral, com o pódio dos artilheiros. Ao finalizar um jogo, o vencedor fica e o próximo time entra (rodízio).

## Estrelas

Padrão do app, conforme combinado: **1 estrela = craque (mais forte)**, 2 = bom, 3 = regular, 4 = fraco, 5 = iniciante. Se preferir o estilo "5 estrelas = craque", dá para trocar na tela **Início** ("Quem é mais forte?") — os jogadores já cadastrados se ajustam automaticamente.

## Dados

Tudo fica salvo no navegador do aparelho (localStorage). Na tela **Início** há **Exportar backup** (arquivo `.json`) para guardar ou transferir para outro celular, e **Importar backup** para restaurar.

O app começa vazio, pronto para uso: cadastre o elenco em **Jogadores → Novo jogador** (como Adm) e marque quem veio no dia do baba.

## Acesso: visitante x Adm

- **Qualquer pessoa entra sem login** (modo visitante) e pode ver tudo em modo leitura: últimos jogos/babas, quantos gols cada jogador tem, ranking da artilharia, elenco com estrelas e os times sorteados.
- **Somente o Adm** pode editar: cadastrar jogadores, marcar presença, sortear times, usar o cronômetro, registrar e finalizar gols, e mexer no backup. Se um visitante tocar em um controle de edição, o app pede o login.
  - Usuário: `Adm1` · Senha: `jaca1227` (para trocar, edite `ADMIN_USER` e `ADMIN_PASS` no `index.html`).
  - O login fica salvo durante a sessão do navegador neste aparelho; toque em **Sair** no topo para voltar ao modo visitante.
- O layout é responsivo (celular e computador), com botões grandes para usar com o celular na mão durante o baba.

> Observação: os dados ficam salvos no navegador de cada aparelho. O login protege os controles de edição neste aparelho; para os amigos verem o ranking em outro aparelho, o Adm pode exportar o backup (aba Início, como Adm) e importar nesse aparelho.

## Instalar no celular (opcional)

Com o app aberto em um endereço web (hospedado), use "Adicionar à tela inicial" no menu do navegador. Ícone e cores estão em `icon.svg` e `manifest.webmanifest`.
