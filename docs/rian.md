# O que foi feito

Mudei o visual das páginas de login, cadastro e perfil para um tema escuro e coloquei a logo do site. A lógica dos componentes não mudou. Só o perfil ganhou código novo no TypeScript.

## Visual

- Fonte **Fredoka** (Google Fonts), carregada no `index.html`.
- Paleta escura em variáveis CSS no `:host` de cada componente:

| Variável | Valor | Uso |
| --- | --- | --- |
| `--bg` | `#13123c` | Fundo da página |
| `--card-bg` | `#1e1b57` | Fundo dos cards |
| `--card-border` | `#322f85` | Borda dos cards e inputs |
| `--chip-bg` | `#2a2668` | Chips e barras |
| `--text-soft` | `#c4c0f0` | Textos secundários |
| `--yellow` | `#ffc83d` | Destaques |
| `--blue` | `#2563eb` | Botão, avatar e progresso |

- Efeito 3D nos cards e botões com `box-shadow` sólida embaixo.
- Layouts com CSS grid, adaptados para tela pequena.

## Logo

- Troquei o selo amarelo "NoobToDev" pela logo no login e no cadastro.
- Removi o fundo branco da imagem (fundo transparente).
- As letras brancas de "NOOB" sumiam junto com o fundo, então refiz à mão. A letra "B" ficou mais simples que a original.

## Login

- Layout em duas colunas: logo, título, subtítulo e chips à esquerda; card de login à direita.
- Chips: "Ganhe XP", "Sequência diária" e "Projetos de portfólio".

## Cadastro

- Mesmo layout do login.
- À esquerda, a lista "Três missões para começar" com três passos numerados.

## Perfil

- Barra superior escura com "Voltar à trilha", XP e "Sair".
- Tirei o card branco e as classes do Bootstrap. O layout agora é grid próprio.
- Card do usuário com avatar, selo de nível (NV), nome, e-mail e XP.
- Três cards de estatísticas e card de progresso por trilha com barra própria.
- Nova seção "Conquistas" com cadeado (bloqueada) e estrela (desbloqueada).

No `perfil-page.component.ts` adicionei dois `computed`:

- `nivel`: 1 nível a cada 100 XP.
- `conquistas`: "Primeira lição" e "Trilha completa" usam dados reais. "Sequência de 3 dias" e "Primeiro projeto" ficam sempre bloqueadas por enquanto.

## Arquivos

- HTML e CSS do login
- HTML e CSS do cadastro
- `perfil-page.component.html`, `.css` e `.ts`
- `Logo_Pagina_Site.png`
- `index.html` (link da fonte)
