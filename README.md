# Futebol Monte Cristo · Adventistas Monte Cristo

App do baba organizado pela **Igreja Adventista do Sétimo Dia de Monte Cristo** (Itabuna - BA): cadastrar jogadores, sortear times equilibrados, cronômetro por jogo, placar e artilharia.

## Como usar

Abra o arquivo `index.html` no navegador (não precisa instalar nada, funciona no celular e no computador).

1. **Jogadores** — cadastre o elenco (nome, apelido, posição), dê a nota de **1 a 5 estrelas** e ligue "Veio" para quem chegou no baba. Toque no lápis para editar ou apagar um jogador.
2. **Times** — escolha jogadores por time (3x3 até 7x7) e a quantidade de times (2, 3 ou 4), depois toque em **Sortear times agora**. Os mais fortes são distribuídos um em cada time para equilibrar. Quem sobra vira reserva. Dá para **compartilhar os times no WhatsApp**.
3. **Jogo** — leve os times sorteados para a partida, aperte **Iniciar** no cronômetro (padrão **7 minutos**, com opções de 5, 10 e 15) e toque no nome de quem fez o gol. No fim do tempo o app **apita (som de apito de juiz)** e vibra. Dá para desfazer/apagar gols e finalizar a partida.
4. **Artilharia** — ranking de gols do dia e do histórico geral, com pódio. O resumo do dia (resultados + artilharia) pode ser compartilhado no WhatsApp.

### Rodízio
Ao finalizar um jogo, **Próximo jogo** faz o vencedor ficar (no empate, fica o time que já estava em campo). Entra o time que está **esperando há mais tempo**, então com 3 ou 4 times todo mundo joga. Com só 2 times, as reservas formam um time novo; se faltar gente, ele é completado com quem perdeu.

### Cronômetro
- Se a página recarregar ou o celular travar no meio do jogo, o cronômetro **continua de onde estava**.
- A tela do celular **fica acesa** enquanto o cronômetro corre.
- **+1 min** e "Continuar jogando" valem só para o jogo atual; a duração padrão não muda.
- O botão de alto-falante liga/desliga o som do apito.

## Estrelas

Padrão do app: **1 estrela = craque (mais forte)**, 2 = bom, 3 = regular, 4 = fraco, 5 = iniciante. Se preferir "5 estrelas = craque", troque na tela **Início** ("Quem é mais forte?"). Só o Adm vê as estrelas.

## Dados

Tudo fica salvo no navegador do aparelho (localStorage). Na tela **Início** (como Adm) há **Exportar backup** (arquivo `.json`) para guardar ou passar para outro celular, e **Importar backup** para restaurar.

## Acesso: visitante x Adm

- **Qualquer pessoa entra sem login** (modo visitante) e vê tudo em modo leitura: jogos, gols, artilharia, elenco e times sorteados.
- **Somente o Adm** pode editar: cadastrar jogadores, marcar presença, sortear times, usar o cronômetro, registrar e finalizar gols, e mexer no backup.
  - Usuário: `Adm1` · Senha: `jaca1227` (para trocar, edite `ADMIN_USER` e `ADMIN_PASS` no `index.html`).
  - O login fica salvo durante a sessão do navegador; toque em **Sair** no topo para voltar ao modo visitante.

> Os dados ficam no aparelho de quem usa. Para os amigos verem o ranking em outro celular, use os botões de **Compartilhar** (WhatsApp) ou passe o backup.

## Instalar no celular e usar sem internet

Endereço do app: **https://santwoxx.github.io/futebol-do-monte-cristo/**

- No celular aparece o aviso **Instale o app no celular** no Início (e o botão **Instalar o app** no rodapé).
- **Android (Chrome):** o botão abre o instalador do próprio Chrome, com as capturas de tela do app.
- **iPhone, Samsung Internet, Firefox:** o app mostra o passo a passo certo para cada navegador (no iPhone: Compartilhar → Adicionar à Tela de Início).
- **Aberto pelo Instagram/Facebook:** o app avisa para abrir no Chrome/Safari antes, porque o navegador de dentro desses apps não instala.
- A janela de instalação tem **Copiar** e **Enviar link** para mandar no grupo do WhatsApp.
- Segurando o ícone instalado (Android) aparecem atalhos para **Jogo**, **Times** e **Artilharia**.
- Depois de aberto uma vez, o app **funciona offline** no campo (arquivo `sw.js`). Já instalado, os avisos de instalar somem.

As janelas (login, jogador, confirmação, instalação) viram uma gaveta que sobe de baixo no celular: fecham no **X**, tocando fora, puxando para baixo ou no botão **Voltar** do Android.

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | O app inteiro (tela, estilo e lógica) |
| `logo.svg` | Logo da igreja (Adventistas Monte Cristo) em vetor, usada no topo, na abertura e no rodapé |
| `icon.svg`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png` | Ícones do app (logo da igreja + bola) |
| `manifest.webmanifest` | Nome, cores, ícones, atalhos e capturas para instalar no celular |
| `screenshots/` | Capturas de tela mostradas no instalador do Android/Chrome (dados de demonstração) |
| `sw.js` | Faz o app abrir sem internet quando hospedado (ao publicar versão nova, troque o número em `CACHE`) |

A logo foi redesenhada em vetor a partir do perfil da igreja. Para usar o arquivo oficial, substitua `logo.svg` (ou coloque um `logo.png` e troque as referências a `logo.svg` no `index.html` e no `sw.js`).
