import { setDefaultAutoSelectFamilyAttemptTimeout } from 'node:net';
setDefaultAutoSelectFamilyAttemptTimeout(5000);
import type { IncomingMessage, ServerResponse } from 'node:http';
import { createNestApp } from './app.setup';

type RequestHandler = (req: IncomingMessage, res: ServerResponse) => void;

let cachedHandlerPromise: Promise<RequestHandler> | undefined;

async function getHandler(): Promise<RequestHandler> {
  const app = await createNestApp();
  await app.init();
  return app.getHttpAdapter().getInstance() as RequestHandler;
}

export default async function handler(
  req: IncomingMessage,
  res: ServerResponse,
): Promise<void> {
  cachedHandlerPromise ??= getHandler().catch((error: unknown) => {
    cachedHandlerPromise = undefined;
    throw error;
  });
  const requestHandler = await cachedHandlerPromise;
  requestHandler(req, res);
}
