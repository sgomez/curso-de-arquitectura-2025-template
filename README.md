# Kata de Cuenta Bancaria

Este repositorio contiene la plantilla base para desarrollar la Bank Kata utilizando NestJS y Prisma. El objetivo de la kata es modelar los movimientos de una cuenta corriente y generar estados de cuenta basados en depósitos y retiros. El enfoque está en la lógica de dominio y en practicar un diseño limpio que separa datos persistidos de vistas calculadas.

- **Depositar dinero:** registrar montos positivos que incrementan la cuenta.
- **Retirar dinero:** validar fondos suficientes y registrar montos negativos.
- **Generar extractos:** ordenar transacciones por fecha y producir saldos acumulados sin persistirlos.

La aplicación ya incluye la infraestructura necesaria (NestJS y Prisma) para que te concentres en implementar los casos de uso y las pruebas de aceptación.

## Estructura del proyecto

- `src/` aloja el código de la aplicación NestJS (módulos, controladores, servicios).
- `prisma/` contiene el esquema `schema.prisma` y las migraciones iniciales.
- `test/` agrupa las pruebas end-to-end con Vitest.
- `generated/` se crea automáticamente al generar el cliente de Prisma.

## Scripts disponibles

- `npm run start` inicia la aplicación en modo estándar.
- `npm run start:dev` levanta el servidor con recarga automática.
- `npm run start:prod` ejecuta la versión compilada desde `dist/`.
- `npm run build` transpila el proyecto.
- `npm run format` aplica las reglas de Ultracite y `npm run lint` valida el estilo.
- `npm run test`, `npm run test:watch`, `npm run test:e2e`, `npm run test:cov` ejecutan las suites de pruebas con Vitest.
- `npm run prisma:migrate` aplica las migraciones al esquema de Prisma.
- `npm run prisma:generate` regenera el cliente de Prisma si cambias el esquema.

## Instalación

1. Verifica los requisitos mínimos: Node.js 20+ y npm 10+.
2. Clona el repositorio y entra en el directorio del proyecto.
3. Instala dependencias con `npm install`.
4. Ajusta la cadena de conexión en `.env` si necesitas usar otra base de datos.
5. Inicializa la base de datos ejecutando `npm run prisma:migrate`. Esto crea el archivo SQLite y asegura que el esquema esté al día.
6. Arranca la aplicación con `npm run start:dev` y comienza a implementar la lógica de la kata.

Las migraciones iniciales y la generación del cliente se encuentran incluidas, por lo que solo tendrás que regenerar artefactos cuando modifiques el esquema de Prisma.

## Próximos pasos sugeridos

- Diseña los casos de uso principales (depositar, retirar, imprimir extracto).
- Implementa las pruebas de aceptación fuera adentro (primero e2e, luego unidades).
- Extiende el esquema de Prisma si en una fase posterior necesitas entidades adicionales.

¡Disfruta la kata y mantén el enfoque en la claridad del dominio!***
