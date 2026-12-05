# Apresentação do Projeto NoobToDev

## Visão geral

O **NoobToDev** é uma aplicação web educacional voltada ao aprendizado de programação. O estudante cria uma conta, realiza login, percorre trilhas organizadas em módulos e lições e resolve desafios para ganhar XP e acompanhar seu progresso.

### Arquitetura

```text
Angular (interface)
        ↓ chamadas HTTP /api
NestJS (API e regras de negócio)
        ↓ Prisma ORM
PostgreSQL (persistência)
```

### Tecnologias

- **Frontend:** Angular, TypeScript, Angular Router, Reactive Forms, RxJS e Bootstrap.
- **Backend:** NestJS, TypeScript, JWT, Passport, bcrypt e class-validator.
- **Banco de dados:** PostgreSQL e Prisma ORM.
- **Testes:** Jest no backend e Vitest no frontend.

### Principais funcionalidades

- Cadastro e autenticação de usuários.
- Trilhas, módulos e lições organizados em sequência.
- Desafios de escolha única, ordenação e escrita de código.
- Validação das respostas no servidor.
- Registro de tentativas, desbloqueio de lições e ganho de XP.
- Perfil do estudante com resumo de progresso.
- Área administrativa para gerenciamento de usuários e conteúdo.

---

## Divisão da apresentação entre 5 pessoas

A divisão abaixo pode ser adaptada aos nomes reais da equipe. O responsável por cada área deve apresentar o conceito, demonstrar uma parte visual ou técnica e indicar os arquivos principais envolvidos.

| Pessoa | Responsabilidade principal | Parte da apresentação |
|---|---|---|
| Pessoa 1 | Visão geral, produto e integração | Contexto do projeto, objetivo, arquitetura e demonstração completa |
| Pessoa 2 | Frontend e experiência do usuário | Telas Angular, rotas, formulários e navegação |
| Pessoa 3 | API, autenticação e segurança | Endpoints NestJS, login, JWT, permissões e validações |
| Pessoa 4 | Banco de dados e regras de aprendizagem | Prisma, PostgreSQL, conteúdo, progresso, tentativas e XP |
| Pessoa 5 | Administração, testes e demonstração final | Área administrativa, qualidade, execução e fechamento |

---

# Pessoa 1 — Visão geral do projeto e integração

## Objetivo da apresentação

Apresentar o problema resolvido pelo NoobToDev, o público-alvo e como todas as partes do sistema se comunicam.

## Contribuições

- Definir o objetivo educacional da aplicação.
- Explicar o fluxo geral de uso:
  1. Usuário se cadastra ou realiza login.
  2. Navega pelas trilhas.
  3. Resolve lições e desafios.
  4. Recebe XP e acompanha o progresso.
- Apresentar a arquitetura frontend, backend e banco de dados.
- Demonstrar o projeto executando as principais funcionalidades.
- Orientar a equipe sobre o roteiro da apresentação.

## Atribuições técnicas

- Visão geral do repositório.
- Integração entre Angular e NestJS.
- Configuração da API e das variáveis de ambiente.
- Revisão geral das funcionalidades antes da apresentação.

## Arquivos para mostrar

- [`README.md`](README.md)
- [`docs/visao-geral.md`](docs/visao-geral.md)
- [`frontend/src/app/app.routes.ts`](frontend/src/app/app.routes.ts)
- [`backend/src/app.module.ts`](backend/src/app.module.ts)

## Perguntas que pode responder

- Qual é o objetivo do projeto?
- Como o frontend se comunica com o backend?
- Qual tecnologia é responsável por cada camada?
- Como funciona o fluxo principal do usuário?

---

# Pessoa 2 — Frontend e experiência do usuário

## Objetivo da apresentação

Demonstrar as telas, componentes e a interação feita em Angular.

## Contribuições

- Implementação e organização das páginas da aplicação.
- Tela de cadastro e login.
- Tela de trilhas com módulos e lições.
- Tela de lições com explicação e desafios.
- Tela de perfil com XP e progresso.
- Navegação entre as páginas e tratamento de erros.
- Interceptor HTTP e proteção de rotas.

## Atribuições técnicas

- Componentes standalone do Angular.
- Rotas públicas e protegidas.
- Serviços para chamadas à API.
- Models TypeScript usados pela interface.
- Guards e interceptors.
- Estilos CSS e layout responsivo.

## Arquivos para mostrar

- [`frontend/src/app/features/auth/login/login.component.ts`](frontend/src/app/features/auth/login/login.component.ts)
- [`frontend/src/app/features/auth/register/register.component.ts`](frontend/src/app/features/auth/register/register.component.ts)
- [`frontend/src/app/features/trilha/trilha-page.component.ts`](frontend/src/app/features/trilha/trilha-page.component.ts)
- [`frontend/src/app/features/licao/licao-page.component.ts`](frontend/src/app/features/licao/licao-page.component.ts)
- [`frontend/src/app/features/perfil/perfil-page.component.ts`](frontend/src/app/features/perfil/perfil-page.component.ts)
- [`frontend/src/app/services/`](frontend/src/app/services)
- [`frontend/src/app/core/auth.guard.ts`](frontend/src/app/core/auth.guard.ts)

## Demonstração sugerida

1. Abrir a tela de login.
2. Realizar cadastro ou entrar com uma conta.
3. Navegar pelas trilhas disponíveis.
4. Abrir uma lição e responder um desafio.
5. Abrir o perfil e mostrar o progresso.

## Perguntas que pode responder

- Como o Angular organiza os componentes?
- Como o frontend chama a API?
- Como a interface impede acesso não autorizado?
- Como os dados retornados pelo backend são exibidos?

---

# Pessoa 3 — Backend, autenticação e segurança

## Objetivo da apresentação

Explicar a API do projeto, a autenticação dos usuários e as regras de autorização.

## Contribuições

- Configuração da aplicação NestJS.
- Implementação dos controllers e módulos da API.
- Cadastro e autenticação de usuários.
- Geração e validação de JWT.
- Hash de senha com bcrypt.
- Validação dos dados recebidos pelos DTOs.
- Proteção de rotas e diferenciação entre estudante e administrador.

## Atribuições técnicas

- Inicialização da aplicação e configuração de CORS.
- Estratégia JWT.
- Guards de autenticação e autorização.
- Services com regras de negócio.
- Padrão modular do NestJS.

## Arquivos para mostrar

- [`backend/src/main.ts`](backend/src/main.ts)
- [`backend/src/app.setup.ts`](backend/src/app.setup.ts)
- [`backend/src/auth/auth.service.ts`](backend/src/auth/auth.service.ts)
- [`backend/src/auth/auth.controller.ts`](backend/src/auth/auth.controller.ts)
- [`backend/src/auth/jwt.strategy.ts`](backend/src/auth/jwt.strategy.ts)
- [`backend/src/auth/roles.guard.ts`](backend/src/auth/roles.guard.ts)
- [`backend/src/users/`](backend/src/users)

## Demonstração sugerida

1. Enviar uma requisição de cadastro ou login.
2. Mostrar que o backend devolve um token JWT.
3. Usar uma rota protegida com o token.
4. Mostrar a separação de acesso entre estudante e administrador.

## Perguntas que pode responder

- Por que a senha não é armazenada em texto puro?
- Como o JWT identifica o usuário?
- Onde são validados os dados enviados pela interface?
- Qual é a diferença entre estudante e administrador?

---

# Pessoa 4 — Banco de dados e regras de aprendizagem

## Objetivo da apresentação

Explicar como o conteúdo e o progresso dos estudantes são armazenados e avaliados.

## Contribuições

- Modelagem das entidades do sistema.
- Criação do schema Prisma e das migrações.
- Organização de linguagens, trilhas, módulos e lições.
- Registro de desafios e alternativas.
- Avaliação das tentativas.
- Controle de progresso e XP.
- Seed com dados iniciais.

## Atribuições técnicas

- PostgreSQL como banco de dados relacional.
- Prisma ORM para consultas e relacionamentos.
- Entidades de usuário, conteúdo e progresso.
- Respostas armazenadas em JSON quando necessárias.
- Restrições, índices e relações entre tabelas.

## Arquivos para mostrar

- [`backend/prisma/schema.prisma`](backend/prisma/schema.prisma)
- [`backend/src/trilhas/trilhas.service.ts`](backend/src/trilhas/trilhas.service.ts)
- [`backend/src/licoes/licoes.service.ts`](backend/src/licoes/licoes.service.ts)
- [`backend/src/desafios/desafios.service.ts`](backend/src/desafios/desafios.service.ts)
- [`backend/src/progress/progress.service.ts`](backend/src/progress/progress.service.ts)
- [`backend/src/perfil/perfil.service.ts`](backend/src/perfil/perfil.service.ts)

## Demonstração sugerida

1. Mostrar uma linguagem ligada a trilhas, módulos e lições.
2. Explicar a relação entre lição e desafio.
3. Enviar uma resposta correta e mostrar o resultado.
4. Explicar como o banco registra a tentativa e o XP.

## Perguntas que pode responder

- Como o sistema representa trilhas e lições?
- Como o desafio informa se a resposta está correta?
- Onde o progresso é persistido?
- Como o XP é calculado e armazenado?

---

# Pessoa 5 — Administração, testes e demonstração final

## Objetivo da apresentação

Mostrar as funcionalidades administrativas, a qualidade do projeto e conduzir o fechamento da demonstração.

## Contribuições

- Implementação dos endpoints administrativos.
- Manutenção de usuários e conteúdo.
- Organização dos testes automatizados.
- Validação dos módulos alterados.
- Demonstração do processo de execução e build.
- Preparação do roteiro final e das perguntas.

## Atribuições técnicas

- Controllers e services de administração.
- Testes unitários de backend com Jest.
- Testes da interface com Vitest.
- Build do frontend e do backend.
- Documentação e execução do projeto.

## Arquivos para mostrar

- [`backend/src/admin/admin.controller.ts`](backend/src/admin/admin.controller.ts)
- [`backend/src/admin/admin.service.ts`](backend/src/admin/admin.service.ts)
- [`backend/src/desafios/desafios.service.spec.ts`](backend/src/desafios/desafios.service.spec.ts)
- [`backend/src/licoes/licoes.service.spec.ts`](backend/src/licoes/licoes.service.spec.ts)
- [`frontend/src/app/features/licao/licao-page.component.spec.ts`](frontend/src/app/features/licao/licao-page.component.spec.ts)
- [`docs/deploy-vercel.md`](docs/deploy-vercel.md)

## Demonstração sugerida

1. Mostrar o conteúdo ou usuário administrativo disponível.
2. Executar os testes da área responsável.
3. Mostrar o projeto sendo iniciado em ambiente local.
4. Retomar brevemente todas as funcionalidades apresentadas.
5. Concluir com os próximos passos do projeto.

## Perguntas que pode responder

- Como o projeto é testado?
- Como um administrador mantém o conteúdo?
- Como o projeto é executado localmente?
- Quais são os próximos passos?

---

## Roteiro completo para a apresentação

### 1. Introdução — Pessoa 1

Tempo sugerido: 2 a 3 minutos.

- Apresentar o nome e o objetivo do projeto.
- Explicar o problema que o projeto pretende resolver.
- Mostrar a arquitetura geral.

### 2. Interface — Pessoa 2

Tempo sugerido: 4 a 5 minutos.

- Mostrar o Angular em execução.
- Demonstrar login, cadastro, trilhas, lições e perfil.
- Explicar os componentes e services utilizados.

### 3. API e segurança — Pessoa 3

Tempo sugerido: 3 a 4 minutos.

- Explicar os módulos do NestJS.
- Mostrar autenticação, JWT e validação.
- Demonstrar uma requisição protegida.

### 4. Dados e aprendizagem — Pessoa 4

Tempo sugerido: 4 a 5 minutos.

- Apresentar o diagrama conceitual do banco.
- Explicar trilhas, lições, desafios e tentativas.
- Mostrar a relação entre resposta correta, progresso e XP.

### 5. Administração e testes — Pessoa 5

Tempo sugerido: 3 a 4 minutos.

- Demonstrar a área administrativa.
- Mostrar e executar os testes disponíveis.
- Finalizar com as principais conclusões.

Tempo total sugerido: **16 a 21 minutos**.

---

## Possível texto de abertura

> O NoobToDev é uma plataforma web criada para apoiar iniciantes no aprendizado de programação. O projeto organiza o conteúdo em trilhas e lições, permite que o estudante responda desafios e calcula automaticamente o progresso e os pontos de experiência. O sistema é dividido em três grandes partes: a interface desenvolvida em Angular, a API desenvolvida em NestJS e o banco de dados PostgreSQL acessado por meio do Prisma ORM.

## Possível texto de encerramento

> Concluindo, o NoobToDev integra interface, regras de negócio, autenticação e persistência em uma aplicação completa. A arquitetura modular permite adicionar novas linguagens, tipos de desafios e recursos educacionais. Como próximos passos, podemos ampliar os testes, a área administrativa e recursos como atividade diária, ranking e conquistas.

## Próximos passos do projeto

- Ampliar os tipos de desafios.
- Implementar ranking semanal.
- Expandir atividade diária e conquistas.
- Criar testes end-to-end.
- Melhorar acessibilidade e responsividade.
- Adicionar monitoramento e CI/CD.

## Observação

As atribuições foram propostas de acordo com os módulos existentes no repositório. Os nomes reais das cinco pessoas devem ser preenchidos antes da apresentação. Antes de afirmar que uma funcionalidade está concluída, demonstrá-la ou validar os testes correspondentes.
