import { setDefaultAutoSelectFamilyAttemptTimeout } from 'node:net';
setDefaultAutoSelectFamilyAttemptTimeout(5000);
import { ConfigService } from '@nestjs/config';
import { createNestApp } from './app.setup';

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
