## 1. Visão geral

Arquivo: frontend/src/app/app.routes.ts  
O que mostrar: Rotas lazy-loaded e proteção das páginas de aprendizagem.

```ts
export const routes: Routes = [
  { path: '', redirectTo: '/trilha', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'register',
    loadComponent: () => import('./features/auth/register/register.component').then((m) => m.RegisterComponent),
  },
  {
    path: 'trilha',
    canActivate: [authGuard],
    loadComponent: () => import('./features/trilha/trilha-page.component').then((m) => m.TrilhaPageComponent),
  },
  // ...
  {
    path: '**',
    loadComponent: () => import('./features/not-found/not-found.component').then((m) => m.NotFoundComponent),
  },
];
```

Arquivo: backend/src/app.module.ts  
O que mostrar: Módulos que compõem a aplicação NestJS.

```ts
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    AdminModule,
    UsersModule,
    LessonsModule,
    TrilhasModule,
    LicoesModule,
    DesafiosModule,
    PerfilModule,
  ],
})
export class AppModule {}
```

## 2. Frontend

Arquivo: frontend/src/app/features/auth/login/login.component.ts  
O que mostrar: Formulário de login e validadores de e-mail e senha.

```ts
  private readonly fb = inject(FormBuilder);
  readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    senha: ['', [Validators.required]],
  });
```

Arquivo: frontend/src/app/features/auth/register/register.component.ts  
O que mostrar: Validadores de nome, e-mail e senha no cadastro.

```ts
  private readonly fb = inject(FormBuilder);
  readonly form = this.fb.nonNullable.group({
    nome: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    senha: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(12)]],
  });
```

Arquivo: frontend/src/app/features/licao/licao-page.component.ts  
O que mostrar: Montagem do payload de resposta para escolha única, ordenação e código e envio ao serviço.

```ts
    const payload =
      (desafio.tipo === 'ESCOLHA_UNICA' ||
        desafio.tipo === 'ENCONTRAR_ERRO') &&
      typeof resposta === 'number'
        ? { opcaoId: resposta }
        : desafio.tipo === 'ORDENACAO' && Array.isArray(resposta)
          ? { ordem: resposta }
          : desafio.tipo === 'ESCRITA_CODIGO' && typeof resposta === 'string'
            ? { codigo: resposta }
            : desafio.tipo === 'COMPLETAR_LACUNAS' &&
                typeof resposta === 'string'
              ? { respostaTexto: resposta }
              : null;
    if (!payload) {
      return;
    }
    this.licoesService
      .verificarResposta(desafio.id, payload)
      .pipe(takeUntilDestroyed(this.destroyRef))
    // ...
```

Arquivo: frontend/src/app/services/licoes.service.ts  
O que mostrar: Requisição HTTP POST para enviar uma resposta à API.

```ts
  verificarResposta(idDesafio: number, resposta: RespostaDesafio): Observable<RespostaResultado> {
    this.submitting.set(true);
    this.error.set(null);

    return this.http
      .post<RespostaResultado>(`${API_BASE_URL}/desafios/${idDesafio}/respostas`, resposta)
    // ...
```

Arquivo: frontend/src/app/core/auth.guard.ts  
O que mostrar: Guard completo que redireciona usuários não autenticados.

```ts
export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.isAuthenticated() ? true : router.createUrlTree(['/login']);
};
```

Arquivo: frontend/src/app/core/auth.interceptor.ts  
O que mostrar: Inclusão do Bearer nas chamadas à API e logout ao receber 401.

```ts
  const authReq = req.clone({
    setHeaders: {
      Authorization: `Bearer [OCULTO]`,
    },
  });

  return next(authReq).pipe(
    catchError((error: unknown) => {
      if (error instanceof HttpErrorResponse && error.status === 401) {
        authService.logout();
      }
      return throwError(() => error);
    }),
  );
```

Arquivo: frontend/src/app/features/perfil/perfil-page.component.ts  
O que mostrar: Valores computados de nível e conquistas do perfil.

```ts
  readonly nivel = computed(() => Math.floor((this.perfil()?.xpTotal ?? 0) / 100) + 1);

  readonly conquistas = computed(() => {
    const p = this.perfil();
    const trilhas = p?.trilhas ?? [];

    return [
      { titulo: 'Primeira lição', ok: (p?.licoesConcluidas ?? 0) >= 1 },
      { titulo: 'Sequência de 3 dias', ok: false },
      { titulo: 'Primeiro projeto', ok: false },
      { titulo: 'Trilha completa', ok: trilhas.length > 0 && trilhas.every((t) => t.percentual === 100) },
    ];
  });
```

## 3. API e segurança

Arquivo: backend/src/app.setup.ts  
O que mostrar: Configuração de CORS e `ValidationPipe` global usada pela inicialização da API.

```ts
export function configureApp(app: INestApplication): INestApplication {
  const config = app.get(ConfigService);

  // Valida os DTOs e descarta campos que não foram declarados
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  const rawOrigin = config.get<string>(
    'FRONTEND_ORIGIN',
    'http://localhost:4200',
  );
  const origins = rawOrigin
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean);

  app.enableCors({
    origin: origins.length <= 1 ? (origins[0] ?? false) : origins,
  });

  return app;
}
```

Arquivo: backend/src/main.ts  
O que mostrar: Inicialização do servidor e validação da porta configurada.

```ts
async function bootstrap() {
  const app = await createNestApp();
  const config = app.get(ConfigService);

  const port = Number(config.get('PORT') ?? 3000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT deve ser um número entre 1 e 65535.');
  }

  await app.listen(port);
}
void bootstrap();
```

Arquivo: backend/src/auth/auth.service.ts  
O que mostrar: Cadastro com senha protegida por hash bcrypt.

```ts
  async register(dto: RegisterDto) {
    const email = dto.email.trim().toLowerCase();

    const existente = await this.prisma.usuario.findUnique({
      where: { email },
      select: { id: true },
    });
    if (existente) {
      throw new ConflictException('Este e-mail já está cadastrado.');
    }

    const senhaHash = await bcrypt.hash(dto.senha, 10);
    return this.prisma.usuario.create({
      data: { nome: dto.nome.trim(), email, senhaHash },
      select: this.publicSelect,
    });
  }
```

Arquivo: backend/src/auth/auth.service.ts  
O que mostrar: Verificação da senha e geração do JWT no login.

```ts
  async login(dto: LoginDto) {
    const email = dto.email.trim().toLowerCase();
    const usuario = await this.prisma.usuario.findUnique({
      where: { email },
      select: { ...this.publicSelect, senhaHash: true },
    });

    const senhaCorreta = usuario
      ? await bcrypt.compare(dto.senha, usuario.senhaHash)
      : false;

    if (!usuario || !senhaCorreta) {
      throw new UnauthorizedException('E-mail ou senha incorretos.');
    }

    const accessToken = await this.jwt.signAsync({
      sub: usuario.id,
      papel: usuario.papel,
    });
    // ...
```

Arquivo: backend/src/auth/jwt.strategy.ts  
O que mostrar: Estratégia completa de leitura e validação do JWT.

```ts
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(config: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: config.getOrThrow<string>('JWT_SECRET'),
    });
  }

  // O que for devolvido aqui fica disponível em req.user
  validate(payload: { sub: number; papel: string }) {
    return { id: payload.sub, papel: payload.papel };
  }
}

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
```

Arquivo: backend/src/auth/roles.guard.ts  
O que mostrar: Guard principal de papéis autorizado pelo metadado da rota.

```ts
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const roles = this.reflector.getAllAndOverride<Papel[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!roles?.length) {
      return true;
    }

    const request = context.switchToHttp().getRequest<{
      user?: { papel?: Papel };
    }>();
    return (
      request.user?.papel !== undefined && roles.includes(request.user.papel)
    );
  }
}
```

Arquivo: backend/src/auth/roles.decorator.ts  
O que mostrar: Decorador `Roles` que armazena os papéis aceitos como metadados.

```ts
export const ROLES_KEY = 'roles';
export const Roles = (...roles: Papel[]) => SetMetadata(ROLES_KEY, roles);
```

Arquivo: backend/src/auth/auth.controller.ts  
O que mostrar: Endpoints de registro e login.

```ts
  @Post('register')
  async register(@Body() dto: RegisterDto) {
    return this.auth.register(dto);
  }

// ...
  @Post('login')
  @HttpCode(200)
  async login(@Body() dto: LoginDto) {
    return this.auth.login(dto);
  }
```

Arquivo: backend/src/admin/admin.controller.ts  
O que mostrar: Rota administrativa sob proteção do decorador de papel ADMIN.

```ts
@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Papel.ADMIN)
export class AdminController {
  constructor(private readonly admin: AdminService) {}

  @Get('linguagens')
  async listarLinguagens() {
    return this.admin.listarLinguagens();
  }
  // ...
```

## 4. Banco de dados e regras de aprendizagem

Arquivo: backend/prisma/schema.prisma  
O que mostrar: Enumeração dos papéis de usuário.

```prisma
enum Papel {
  ESTUDANTE
  ADMIN
}
```

Arquivo: backend/prisma/schema.prisma  
O que mostrar: Tipos de desafio disponíveis.

```prisma
enum TipoDesafio {
  ESCOLHA_UNICA
  ORDENACAO
  ESCRITA_CODIGO
  COMPLETAR_LACUNAS
  ENCONTRAR_ERRO
}
```

Arquivo: backend/prisma/schema.prisma  
O que mostrar: Estados de uma lição no progresso.

```prisma
enum StatusLicao {
  DISPONIVEL
  BLOQUEADA
  CONCLUIDA
}
```

Arquivo: backend/prisma/schema.prisma  
O que mostrar: Dados e relações de usuário com progresso e tentativas.

```prisma
model Usuario {
  id           Int      @id @default(autoincrement())
  nome         String
  email        String   @unique
  senhaHash    String   @map("senha_hash")
  papel        Papel    @default(ESTUDANTE)
  xpTotal      Int      @default(0) @map("xp_total")
  criadoEm     DateTime @default(now()) @map("criado_em")
  atualizadoEm DateTime @updatedAt @map("atualizado_em")

  progressos ProgressoLicao[]
  tentativas Tentativa[]
  atividades AtividadeDiaria[]
  conquistas UsuarioConquista[]

  @@map("usuarios")
}
```

Arquivo: backend/prisma/schema.prisma  
O que mostrar: Linguagens disponíveis e suas trilhas.

```prisma
model Linguagem {
  id    Int     @id @default(autoincrement())
  nome  String
  slug  String  @unique
  ativa Boolean @default(true)

  trilhas Trilha[]

  @@map("linguagens")
}
```

Arquivo: backend/prisma/schema.prisma  
O que mostrar: Trilha vinculada a uma linguagem e seus módulos.

```prisma
model Trilha {
  id          Int    @id @default(autoincrement())
  linguagemId Int    @map("linguagem_id")
  titulo      String
  ordem       Int

  linguagem Linguagem @relation(fields: [linguagemId], references: [id], onDelete: Cascade)
  modulos   Modulo[]

  @@unique([linguagemId, ordem])
  @@map("trilhas")
}
```

Arquivo: backend/prisma/schema.prisma  
O que mostrar: Módulo vinculado a uma trilha e suas lições.

```prisma
model Modulo {
  id       Int    @id @default(autoincrement())
  trilhaId Int    @map("trilha_id")
  titulo   String
  ordem    Int

  trilha Trilha  @relation(fields: [trilhaId], references: [id], onDelete: Cascade)
  licoes Licao[]

  @@unique([trilhaId, ordem])
  @@map("modulos")
}
```

Arquivo: backend/prisma/schema.prisma  
O que mostrar: Conteúdo didático e desafios que compõem uma lição.

```prisma
model Licao {
  id               Int       @id @default(autoincrement())
  moduloId         Int       @map("modulo_id")
  titulo           String
  ordem            Int
  publicada        Boolean   @default(false)
  tipo             TipoLicao @default(CONTEUDO)
  explicacao       String?   @db.Text
  exemploCodigo    String?   @map("exemplo_codigo") @db.Text
  exemploResultado String?   @map("exemplo_resultado") @db.Text

  modulo     Modulo           @relation(fields: [moduloId], references: [id], onDelete: Cascade)
  desafios   Desafio[]
  progressos ProgressoLicao[]

  @@unique([moduloId, ordem])
  @@map("licoes")
}
```

Arquivo: backend/prisma/schema.prisma  
O que mostrar: Desafio, opções, tentativas e relação opcional de revisão.

```prisma
model Desafio {
  id          Int         @id @default(autoincrement())
  licaoId     Int         @map("licao_id")
  tipo        TipoDesafio
  enunciado   String      @db.Text
  explicacao  String?     @db.Text
  dica        String?     @db.Text
  // Configuração específica do tipo (ex.: código inicial de um editor)
  conteudo    Json?
  revisaoDeId Int?        @map("revisao_de_id")
  // Valor inicial de exemplo; ajustar conforme a regra de pontuação do grupo
  pontos      Int         @default(10)
  ordem       Int

  licao         Licao       @relation(fields: [licaoId], references: [id], onDelete: Cascade)
  opcoes        Opcao[]
  tentativas    Tentativa[]
  revisaoOrigem Desafio?    @relation("RevisaoQuestao", fields: [revisaoDeId], references: [id], onDelete: SetNull)
  revisoes      Desafio[]   @relation("RevisaoQuestao")

  @@unique([licaoId, ordem])
  @@index([revisaoDeId])
  @@map("desafios")
}
```

Arquivo: backend/prisma/schema.prisma  
O que mostrar: Opções de desafio e os dados de correção de escolha ou ordenação.

```prisma
model Opcao {
  id             Int     @id @default(autoincrement())
  desafioId      Int     @map("desafio_id")
  texto          String
  // Escolha única: marca a opção correta
  correta        Boolean @default(false)
  // Ordenação: posição que o bloco ocupa na sequência correta
  posicaoCorreta Int?    @map("posicao_correta")

  desafio Desafio @relation(fields: [desafioId], references: [id], onDelete: Cascade)

  @@index([desafioId])
  @@map("opcoes")
}
```

Arquivo: backend/prisma/schema.prisma  
O que mostrar: Progresso, XP e conclusão de uma lição por usuário.

```prisma
model ProgressoLicao {
  id          Int         @id @default(autoincrement())
  usuarioId   Int         @map("usuario_id")
  licaoId     Int         @map("licao_id")
  status      StatusLicao @default(DISPONIVEL)
  xpGanho     Int         @default(0) @map("xp_ganho")
  concluidaEm DateTime?   @map("concluida_em")

  usuario Usuario @relation(fields: [usuarioId], references: [id], onDelete: Cascade)
  licao   Licao   @relation(fields: [licaoId], references: [id], onDelete: Restrict)

  @@unique([usuarioId, licaoId])
  @@index([licaoId])
  @@map("progresso_licao")
}
```

Arquivo: backend/prisma/schema.prisma  
O que mostrar: Resposta enviada, resultado e data de cada tentativa.

```prisma
model Tentativa {
  id        Int      @id @default(autoincrement())
  usuarioId Int      @map("usuario_id")
  desafioId Int      @map("desafio_id")
  // Escolha única: id da opção; ordenação: lista de ids na ordem enviada
  resposta  Json
  acertou   Boolean
  criadaEm  DateTime @default(now()) @map("criada_em")

  usuario Usuario @relation(fields: [usuarioId], references: [id], onDelete: Cascade)
  desafio Desafio @relation(fields: [desafioId], references: [id], onDelete: Restrict)

  @@index([usuarioId, desafioId])
  @@index([desafioId])
  @@map("tentativas")
}
```

Arquivo: backend/prisma/schema.prisma  
O que mostrar: DER com as entidades solicitadas, chaves e relações declaradas no schema.

```mermaid
erDiagram
  Usuario {
    int id PK
    string nome
    string email
    Papel papel
    int xpTotal
  }
  Linguagem {
    int id PK
    string nome
    string slug
    boolean ativa
  }
  Trilha {
    int id PK
    int linguagemId FK
    string titulo
    int ordem
  }
  Modulo {
    int id PK
    int trilhaId FK
    string titulo
    int ordem
  }
  Licao {
    int id PK
    int moduloId FK
    string titulo
    int ordem
    boolean publicada
    TipoLicao tipo
  }
  Desafio {
    int id PK
    int licaoId FK
    int revisaoDeId FK
    TipoDesafio tipo
    int pontos
    int ordem
  }
  Opcao {
    int id PK
    int desafioId FK
    string texto
    boolean correta
    int posicaoCorreta
  }
  ProgressoLicao {
    int id PK
    int usuarioId FK
    int licaoId FK
    StatusLicao status
    int xpGanho
  }
  Tentativa {
    int id PK
    int usuarioId FK
    int desafioId FK
    boolean acertou
    datetime criadaEm
  }
  Linguagem ||--o{ Trilha : possui
  Trilha ||--o{ Modulo : possui
  Modulo ||--o{ Licao : possui
  Licao ||--o{ Desafio : contem
  Desafio ||--o{ Opcao : possui
  Usuario ||--o{ ProgressoLicao : registra
  Licao ||--o{ ProgressoLicao : recebe
  Usuario ||--o{ Tentativa : realiza
  Desafio ||--o{ Tentativa : recebe
  Desafio o|--o{ Desafio : revisaoOrigem
```

Arquivo: backend/src/progress/progress.service.ts  
O que mostrar: Cálculo do estado de lições e bloqueio das próximas até a conclusão.

```ts
  calculateLessonStates<T extends LessonProgressState>(
    lessons: readonly T[],
  ): Array<LessonWithState<T>> {
    let previousCompleted = true;

    return lessons.map((lesson) => {
      const completed = lesson.progressos[0]?.status === StatusLicao.CONCLUIDA;
      const status = completed
        ? StatusLicao.CONCLUIDA
        : previousCompleted
          ? StatusLicao.DISPONIVEL
          : StatusLicao.BLOQUEADA;

      previousCompleted = status === StatusLicao.CONCLUIDA;
      return { lesson, status };
    });
  }
```

Arquivo: backend/src/desafios/desafios.service.ts  
O que mostrar: Registro da tentativa dentro da transação.

```ts
        const acertouAntes = evaluation.acertou
          ? Boolean(
              await transaction.tentativa.findFirst({
                where: { usuarioId, desafioId, acertou: true },
                select: { id: true },
              }),
            )
          : false;
        const xpGanho = this.progress.shouldGrantXp(
          evaluation.acertou,
          acertouAntes,
        )
          ? desafio.pontos
          : 0;
```

Arquivo: backend/src/desafios/desafios.service.ts  
O que mostrar: Registro da tentativa dentro da transação.

```ts
        await transaction.tentativa.create({
          data: {
            usuarioId,
            desafioId,
            resposta: answer as Prisma.InputJsonValue,
            acertou: evaluation.acertou,
          },
        });
```

Arquivo: backend/src/desafios/desafios.service.ts  
O que mostrar: Persistência transacional do progresso e XP acumulado na lição.

```ts
        await transaction.progressoLicao.upsert({
          where: {
            usuarioId_licaoId: { usuarioId, licaoId: desafio.licao.id },
          },
          create: {
            usuarioId,
            licaoId: desafio.licao.id,
            status,
            xpGanho,
            concluidaEm,
          },
          update: {
            status,
            xpGanho: { increment: xpGanho },
            concluidaEm,
          },
        });
```

Arquivo: backend/src/desafios/desafios.service.ts  
O que mostrar: Atualização transacional do XP total do usuário.

```ts
        const usuario = await transaction.usuario.update({
          where: { id: usuarioId },
          data: { xpTotal: { increment: xpGanho } },
          select: { xpTotal: true },
        });
```

Arquivo: backend/src/progress/progress.service.ts  
O que mostrar: Regra que concede XP somente se a resposta está correta e ainda não havia sido acertada.

```ts
  shouldGrantXp(acertou: boolean, acertouAntes: boolean): boolean {
    return acertou && !acertouAntes;
  }
```

Arquivo: backend/src/progress/progress.service.ts  
O que mostrar: Avaliação de escolha única pela opção selecionada e sua correção.

```ts
// ...
      const selecionada = opcoes.find(({ id }) => id === resposta.opcaoId);
      if (!selecionada) {
        throw new BadRequestException(
          'A opção informada não pertence a este desafio.',
        );
      }

      const correta = opcoes.find(({ correta: isCorrect }) => isCorrect);
      if (!correta) {
        throw new BadRequestException(
          'O desafio não possui uma opção correta configurada.',
        );
      }

      return {
        acertou: selecionada.correta,
        respostaCorreta: { opcaoId: correta.id },
      };
// ...
```

Arquivo: backend/src/progress/progress.service.ts  
O que mostrar: Comparação da sequência enviada com a ordem correta configurada.

```ts
// ...
    const ordemCorreta = ordenadas.map(({ id }) => id);
    return {
      acertou: resposta.ordem.every((id, index) => id === ordemCorreta[index]),
      respostaCorreta: { ordem: ordemCorreta },
    };
// ...
```

## 5. Administração, testes e execução

Arquivo: backend/src/admin/admin.service.ts  
O que mostrar: Exclusão de lição condicionada à ausência de progresso e tentativas.

```ts
  async excluirLicao(id: number) {
    await this.checkHistory({ licaoId: id }, { desafio: { licaoId: id } });
    return this.run(
      () => this.prisma.licao.delete({ where: { id } }),
      'delete',
      'Lição',
    );
  }
```

Arquivo: backend/src/admin/admin.service.ts  
O que mostrar: Verificação de histórico que retorna conflito HTTP 409.

```ts
  private async checkHistory(
    progressWhere: Prisma.ProgressoLicaoWhereInput,
    attemptWhere: Prisma.TentativaWhereInput,
  ) {
    const [progresso, tentativa] = await Promise.all([
      this.prisma.progressoLicao.findFirst({
        where: progressWhere,
        select: { id: true },
      }),
      this.prisma.tentativa.findFirst({
        where: attemptWhere,
        select: { id: true },
      }),
    ]);
    if (progresso || tentativa) {
      throw new ConflictException(
        'O conteúdo não pode ser removido porque já possui progresso ou tentativas.',
      );
    }
  }
```

Arquivo: backend/src/desafios/desafios.service.spec.ts  
O que mostrar: Teste que garante que um acerto já registrado não concede XP novamente.

```ts
  it('não concede novamente XP para uma resposta correta já registrada', async () => {
    const { service, transaction } = criarService(true);

    const resposta = await service.responder(7, desafioId, { opcaoId: 30 });

    expect(transaction.usuario.update).toHaveBeenCalledWith({
      where: { id: 7 },
      data: { xpTotal: { increment: 0 } },
      select: { xpTotal: true },
    });
    expect(resposta.xpGanho).toBe(0);
    expect(resposta.licao?.xpGanho).toBe(10);
  });
```

Arquivo: frontend/src/app/features/licao/licao-page.component.spec.ts  
O que mostrar: Teste do template com material didático, desafio e barra de ações.

```ts
  it('mostra material didático e desafio na mesma tela', () => {
    const text = fixture.nativeElement.textContent;
    expect(text).toContain('HTML organiza o conteúdo através de elementos');
    expect(text).toContain('Qual tag cria o título principal de uma página?');
    expect(fixture.nativeElement.querySelector('.action-bar')).not.toBeNull();
  });
```

Arquivo: backend/package.json  
O que mostrar: Scripts de construção, execução, testes e banco de dados do backend.

```json
"scripts": {
  "build": "nest build",
  "vercel-build": "prisma generate && nest build",
  "postinstall": "prisma generate",
  "deploy": "nest deploy",
  "format": "prettier --write \"src/**/*.ts\" \"test/**/*.ts\"",
  "start": "nest start",
  "start:dev": "nest start --watch",
  "start:debug": "nest start --debug --watch",
  "start:prod": "node dist/main",
  "lint": "oxlint --type-aware src/ test/",
  "test": "node --experimental-vm-modules ./node_modules/jest/bin/jest.js",
  "test:watch": "node --experimental-vm-modules ./node_modules/jest/bin/jest.js --watch",
  "test:cov": "node --experimental-vm-modules ./node_modules/jest/bin/jest.js --coverage",
  "test:debug": "node --inspect-brk --experimental-vm-modules -r tsconfig-paths/register -r ts-node/register node_modules/.bin/jest --runInBand",
  "test:e2e": "node --experimental-vm-modules ./node_modules/jest/bin/jest.js --config ./test/jest-e2e.json",
  "db:generate": "prisma generate",
  "db:migrate": "prisma migrate dev",
  "db:migrate:deploy": "prisma migrate deploy",
  "db:seed": "prisma db seed"
}
```

Arquivo: frontend/package.json  
O que mostrar: Scripts Angular para servir, construir e executar testes no frontend.

```json
"scripts": {
  "ng": "ng",
  "start": "ng serve",
  "build": "ng build",
  "vercel-build": "ng build && node scripts/set-api-url.mjs",
  "watch": "ng build --watch --configuration development",
  "test": "vitest run",
  "test:watch": "vitest"
}
```

Arquivo: backend/vercel.json  
O que mostrar: Configuração completa da implantação Vercel do backend.

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "version": 2,
  "buildCommand": "npm run vercel-build",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/api"
    }
  ],
  "functions": {
    "api/index.js": {
      "includeFiles": "dist/**"
    }
  }
}
```

Arquivo: frontend/vercel.json  
O que mostrar: Configuração completa da implantação Vercel do frontend e fallback SPA.

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "buildCommand": "npm run vercel-build",
  "outputDirectory": "dist/frontend/browser",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

## Arquivos não encontrados

Nenhum. Todos os arquivos solicitados foram encontrados no repositório.
