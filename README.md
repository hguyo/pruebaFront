# Guía de Uso del Framework Playwright
Este proyecto utiliza el framework Playwright para pruebas automatizadas. El proyecto está estructurado en TypeScript y utiliza Playwright para la automatización de navegadores.

Se ha rediseñado para mantener el uso de Playwright lo más limpio y natural posible, facilitando la escritura y mantenimiento de las pruebas.

## Estructura del Proyecto

La estructura del proyecto es la siguiente:

- `src/playwright/locators`: Directorio para los localizadores de elementos.
- `src/playwright/pages`: Directorio para las clases de páginas.
- `src/playwright/steps`: Directorio para los pasos de las pruebas.
- `src/resources/features`: Directorio para los archivos de características (features) de Cucumber.
- `src/resources/fixtures`: Directorio de recursos de data json
- `./playwright.config.ts`: Archivo de configuración de Playwright.
- `./playwright.env`: Archivo de configuración de variables de entorno para Playwright.


## Instalación de Dependencias
Instala las dependencias necesarias para el proyecto ejecutando:

```bash
npm install
```

## Instalación de Navegadores
Instala las dependencias de navegadores soportados

```bash
npx playwright install
```

## Configuración de Browser
El archivo de configuración de Playwright `playwright.config.ts` define los proyectos y dispositivos a utilizar en las pruebas. Configure lo necesario para su uso; el proyecto por defecto viene configurado con Chromium.

Aquí hay un ejemplo de configuración:

```ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] }
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    {
      name: 'Microsoft Edge',
      use: { ...devices['Desktop Edge'], channel: 'msedge' },
    },
    {
      name: 'Google Chrome',
      use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    }
  ]
```

Esta configuración permite ejecutar pruebas en múltiples navegadores, asegurando que tu aplicación funcione correctamente en diferentes entornos. Puedes ajustar o agregar más navegadores según tus necesidades específicas.

## Configuración de Entorno

El archivo `playwright.env` contiene las variables de entorno necesarias para la ejecución de las pruebas. Asegúrate de configurar las variables adecuadamente antes de ejecutar las pruebas.

Cada nueva variable de entorno debe seguir el formato basado en el entorno correspondiente: `INTE`, `CERT`, `PROD`. 

A continuación, se muestra un ejemplo de cómo definir estas variables en el archivo `playwright.env`:

```env
INTE_BASEURL=https://inte.example.com
INTE_PATH=/api/v1
INTE_KEY=your-integration-key

CERT_BASEURL=https://certi.example.com
CERT_PATH=/api/v1
CERT_KEY=your-certification-key

PROD_BASEURL=https://prod.example.com
PROD_PATH=/api/v1
PROD_KEY=your-production-key
```

**Nota:** Puedes definir las variables `STAGING` y `CI` sin utilizar el formato mencionado anteriormente para simplificar su uso en la terminal. Esto permite ejecutar las pruebas en diferentes entornos de manera más directa.

## Ejecución del Proyecto
```bash
  # Ejecución de todos los test
  npm run test

  # Ejecución por tags 
  npm run test -- --grep @loginFallido
  npm run test -- --grep "@login|@some"

  # Ejecución por ambientes
  npm run test -- --grep @login --project firefox
  npm run test -- --grep @login --project chromium

  # Ejecución por entornos
  STAGING=INTE npm run test
  STAGING=CERT npm run test
  STAGING=PROD npm run test

  # Ejecución y subida a qmetry 
  npm run test -- --grep @login --trace off && npm run upload -- --task="TEST-2208"
```

## Cucumber Uploader

```bash
npm run upload -- --task="<IssueId>"
```

Para ejecutar el ciclo de pruebas en QMetry, es necesario ejecutar las pruebas desactivado el trace, configurar los parámetros en el archivo `playwright.env` y establecer ciertas opciones en la consola.

| Campos | Descricón | Por Defecto |
|--------|-----------| -------|
| [APIKEY](https://id.atlassian.com/manage-profile/security/api-tokens) | Token de acceso a Jira | - |
| EMAIL | Correo asociado a su cuenta de Jira | - |
| [ACCOUNT_ID](https://innovacionpacifico.atlassian.net/rest/api/3/myself) | ID del su perfil en Jira | - |
| PROJECT_ID | Indicar el ID del project en JIRA | - |
| COMPONENT | Nombre del componente (API/Microservicio) | - |
| QUARTER | Indicar el quarter actual a trabajar | Q1 |
| SPRINT | Nombre exacto del sprint en Jira | Sprint 1 |
| SQUAD |  Nombre del equipo asignado | - |
| AMBIENTE | Ambiente de ejecución (opciones: Integration, Certification, Production) | Integration |
| ENTORNO | Entorno de ejecución (opciones: Chrome, Edge, Firefox, etc) | Chrome |
| PRIORITY | Prioridad del ciclo  | Medium |

**Notas:**
- Si un campo tiene un valor por defecto y no necesitas modificarlo, no es necesario incluirlo en playwright.env.
- Define un campo solo si deseas personalizar su valor (ejemplo: cambiar "Q1" por "Q2").
- Incluir un campo con su valor por defecto no afecta la funcionalidad, pero es innecesario.
- Si usas una versión inferior a **2.0.1**, se recomienda copiar todo el directorio util, actualizar playwright.json y copiar playwright.env.

## Requerido en Github

Al subir tu automatización al repositorio correspondiente, asegúrate de:

1. Eliminar o dejar vacío los campos APIKEY y EMAIL en config.properties.
2. Completar el ACCOUNT_ID

Si no cumples con estas reglas, tu Pull Request no será aprobado para master. 🚀

## Storage State
Para el uso de storage en automatizaciones que requieran guardar la sesión, modifica `playwright.config.ts` y agrega `storageState` con el siguiente valor `./target/state/storage.json`.

Ejemplo de configuración en `playwright.config.ts`:

```ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: './target/state/storage.json'
      }
    }
  ]
});
```

En la definición de los steps, utiliza la misma ruta para definir la ruta de guardado del estado de la sesión:

```ts
await page.context().storageState({ path: './target/state/storage.json' })
```

Esto asegurará que el estado de la sesión se guarde y se reutilice en las pruebas posteriores, facilitando la automatización de flujos que requieren autenticación persistente.

## Reportes & Trace
Los reportes de las pruebas se generan en el directorio `target/playwright-reports`. Puedes abrir los reportes generados utilizando el siguiente comando:

```bash
npx playwright show-report target/playwright-reports/
```

Los reportes incluyen automáticamente el trace de las pruebas. Si necesitas compartir el trace con un desarrollador, ubica el archivo de trace correspondiente en la carpeta `target/generated-test-sources` y proporciona las instrucciones para levantar el trace en su ordenador.

Para abrir un trace específico, el desarrollador puede utilizar el siguiente comando:

```bash
npx playwright show-trace path/to/trace.zip
```

Asegúrate de reemplazar path/to/trace.zip con la ruta real del archivo de trace que deseas compartir.