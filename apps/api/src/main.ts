import 'dotenv/config';

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { envConfig } from './config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(envConfig.FORGEID_PORT, () => {
    console.log(`Server running on port ${envConfig.FORGEID_PORT}`);
  });
}
bootstrap();
