import { Logger } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'
import { AppModule } from './app.module'

const PORT = process.env.PORT ?? '3000'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  const config = new DocumentBuilder()
    .setTitle('Bank Kata')
    .setDescription('Plantilla para la realización de la Bank Kata con NestJS')
    .setVersion('1.0')
    .addTag('kata')
    .build()

  const documentFactory = () => SwaggerModule.createDocument(app, config)
  SwaggerModule.setup('api', app, documentFactory)

  const port = Number(PORT)

  await app.listen(port, () => {
    Logger.log(`Listening at http://localhost:${port}`)
    Logger.log(`Swagger listening at http://localhost:${port}/api`)
  })
}
bootstrap()
