
# Prototipo PLD/FT – Aplicación de Ciencia de Datos y Modelos de Lenguaje

> **Prototipo de Aplicación de Ciencia de Datos y Modelos de Lenguaje para la Prevención de Lavado de Dinero en México**

Este proyecto corresponde al **prototipo web** descrito en la tesis desarrollada por  
**Brandon Venegas Cervantes – Universidad Autónoma de Ciudad Juárez (UACJ)**.  
Su objetivo es construir una herramienta interactiva que permita a analistas del área de **Prevención de Lavado de Dinero y Financiamiento al Terrorismo (PLD/FT)** consultar información consolidada de listas oficiales nacionales e internacionales, apoyándose en un **modelo de lenguaje (LLM)** para generar resúmenes y análisis contextuales.

---

## Descripción General

El sistema integra tres componentes principales:

1. **ETL y Ciencia de Datos (Backend / API):**  
   Procesa y consolida fuentes oficiales (UIF, OFAC, ONU, etc.) en una base de datos centralizada.

2. **Interfaz Web (Frontend):**  
   Desarrollada con **React + Vite + Tailwind CSS**, permite:
   - Buscar personas o entidades.
   - Visualizar resultados con indicadores de riesgo.
   - Consultar detalles de las listas en las que aparece.
   - Interactuar con un asistente IA que interpreta y resume los hallazgos.

3. **Modelo de Lenguaje (LLM):**  
   Analiza la información consolidada y responde consultas contextuales del usuario  
   (basado en ChatGPT u otro modelo compatible con API REST).

---

## Tecnologías Principales

| Capa | Tecnología | Descripción |
|------|-------------|--------------|
| Frontend | **React 18 + Vite** | Framework moderno para SPA de alto rendimiento. |
| Estilos | **Tailwind CSS v4** | Librería de utilidades para diseño rápido y responsive. |
| Iconografía | **lucide-react** | Conjunto de íconos SVG reactivos y accesibles. |
| Backend (futuro)** | **FastAPI (Python)** | API REST para consultas y conexión con el modelo de IA. |
| Despliegue (futuro)** | **AWS EC2 + S3 + RDS** | Infraestructura en la nube para hosting y datos. |

---

## Instalación y Montaje del Entorno

### Clonar el repositorio

```bash
git clone https://github.com/BrandonVC214858/pld-ft-frontend.git
cd pld-ft-frontend
```

### Instalar dependencias

```bash
npm install
```

> Si Tailwind no se inicializa correctamente, asegúrate de tener Node.js ≥ 18  
> y ejecuta:  
> `npm install -D tailwindcss @tailwindcss/postcss postcss`

### Ejecutar el entorno de desarrollo

```bash
npm run dev
```

La aplicación se ejecutará normalmente en  
`http://localhost:5173/`

---

## Estructura del Proyecto

```plaintext
pld-ft-frontend/
├── public/               # Recursos estáticos
├── src/
│   ├── App.jsx           # Interfaz principal del prototipo
│   ├── index.css         # Estilos base con Tailwind
│   ├── main.jsx          # Punto de entrada React
│   └── components/       # (Opcional) Componentes modulares futuros
├── package.json          # Configuración del proyecto
├── postcss.config.js     # Configuración PostCSS (v4)
├── tailwind.config.js    # Configuración opcional Tailwind
└── README.md             # Documentación del proyecto
```

---

## Flujo de Uso

1. El analista abre la aplicación web.  
2. Realiza una **búsqueda por nombre, alias o identificador**.  
3. El sistema consulta las listas consolidadas y muestra los resultados clasificados por **nivel de riesgo**.  
4. El usuario selecciona una entidad y obtiene:
   - **Resumen automático** (generado por el modelo LLM).  
   - **Detalles y fuentes de las listas** donde aparece.  
5. Desde el panel lateral, el analista puede **interactuar con el asistente IA**, solicitando explicaciones o resúmenes específicos.

---

## Próximas Integraciones

- Conexión directa con la API de FastAPI para resultados reales.
- Almacenamiento y visualización de relaciones (grafo de vínculos).
- Sistema de autenticación de usuarios (roles/analistas/admin).
- Generación automática de reportes PDF con hallazgos clave.

---

## Créditos

Proyecto desarrollado como parte de la tesis de licenciatura:

> **“Prototipo de Aplicación de Ciencia de Datos y Modelos de Lenguaje para la Prevención de Lavado de Dinero en México”**  
> Autor: *Brandon Venegas Cervantes*  
> Universidad Autónoma de Ciudad Juárez (UACJ)  
> Instituto de Ingeniería y Tecnología – Departamento de Ingeniería Eléctrica y Computación
