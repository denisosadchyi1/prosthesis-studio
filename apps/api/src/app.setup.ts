import type { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import { SESSION_COOKIE } from './auth/session.service';
import { HttpErrorFilter } from './common/http-error.filter';
import type { AppConfig } from './config/app-config';

/** HTTP wiring shared by `main.ts` and the e2e tests, so tests exercise the real pipeline. */
export function configureApp(app: NestExpressApplication, config: AppConfig): void {
  app.setGlobalPrefix('api');
  // Secure cookies imply the app is served over HTTPS; on plain-HTTP local setups HSTS and
  // upgrade-insecure-requests would break the Swagger UI assets.
  const httpsOnly = config.cookie.secure;
  app.use(
    helmet({
      hsts: httpsOnly,
      contentSecurityPolicy: { directives: { upgradeInsecureRequests: httpsOnly ? [] : null } },
    }),
  );
  app.use(cookieParser());
  app.useGlobalFilters(new HttpErrorFilter());

  if (config.trustProxy) app.set('trust proxy', 1);
  if (config.corsOrigins.length > 0) {
    app.enableCors({ origin: config.corsOrigins, credentials: true });
  }

  const document = SwaggerModule.createDocument(
    app,
    new DocumentBuilder()
      .setTitle('Prosthesis Configurator API')
      .setDescription('Accounts, saved prosthesis designs and their thumbnails.')
      .setVersion('1.0.0')
      .addCookieAuth(SESSION_COOKIE)
      .build(),
  );
  SwaggerModule.setup('api/docs', app, document, { jsonDocumentUrl: 'api/docs-json' });
}
