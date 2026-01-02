# UrbanFix Peru

Sistema de reporte de incidencias urbanas basado en geolocalización.
Propiedad intelectual de **DataCraft Victory**.

## Descripción del Proyecto

UrbanFix Peru es una Aplicación de Página Única (SPA) diseñada para facilitar la recolección de datos ciudadanos mediante una interfaz gráfica basada en mapas. El objetivo del software es permitir al usuario final identificar coordenadas geográficas específicas y asociarlas con metadatos descriptivos (tipo de incidencia y detalle) en tiempo real.

Este proyecto ha sido desarrollado siguiendo patrones de diseño modernos, priorizando la modularidad del código y la optimización de recursos en el lado del cliente.

## Documentación Técnica de Desarrollo

A continuación se detalla el proceso de ingeniería e implementación llevado a cabo para la construcción de este prototipo funcional:

### 1. Inicialización y Entorno
El proyecto fue estructurado utilizando **Vite** como entorno de desarrollo para garantizar tiempos de carga reducidos y un manejo eficiente de módulos ES (ECMAScript). Se seleccionó la plantilla de **React** para la gestión del DOM virtual.

### 2. Arquitectura de Estilos (Tailwind CSS)
Se prescindió de hojas de estilo CSS convencionales para implementar **Tailwind CSS**. La configuración se realizó manualmente para resolver conflictos de versionado:
- Se generaron los archivos de configuración `tailwind.config.js` y `postcss.config.js`.
- Se definieron las directivas base en el archivo raíz `index.css`.
- Se estableció un sistema de diseño responsivo y el uso de capas de "Glassmorphism" para la interfaz de usuario.

### 3. Integración Geoespacial (Leaflet)
El núcleo de la aplicación reside en la implementación de **Leaflet** y **React-Leaflet**:
- Se configuró el proveedor de mapas (TileLayer) utilizando la API abierta de OpenStreetMap.
- Se desarrolló un componente lógico (`LocationSelector`) que utiliza el hook `useMapEvents`. Este componente intercepta las interacciones del puntero sobre el mapa para capturar las coordenadas exactas (latitud y longitud).
- Se implementó un sistema de marcadores dinámicos que renderizan visualmente la ubicación seleccionada por el usuario antes de confirmar el reporte.

### 4. Gestión de Estado y UI
La lógica de la interfaz se controla mediante **React Hooks** (`useState`):
- Gestión de la visibilidad de los formularios modales.
- Almacenamiento temporal de los datos del reporte antes de su envío.
- Renderizado condicional de componentes flotantes para maximizar el área visible del mapa.

## Requisitos de Instalación

Para ejecutar este proyecto en un entorno local, asegúrese de tener instalado Node.js.

1.  **Clonar el repositorio:**
    ```bash
    git clone [https://github.com/PatricKFER99/UrbanFix-Peru.git](https://github.com/PatricKFER99/UrbanFix-Peru.git)
    ```

2.  **Instalar dependencias:**
    Navegue al directorio del proyecto y ejecute la instalación de paquetes:
    ```bash
    cd UrbanFix-Peru
    npm install
    ```

3.  **Ejecución:**
    Inicie el servidor de desarrollo local:
    ```bash
    npm run dev
    ```

## Información del Autor

Este software ha sido desarrollado y diseñado por:

**Patrick Fernando Lopez Meza**
Fundador, **DataCraft Victory**.
Secretario de Asuntos Tecnológicos - Consejo Estudiantil 2026.
IESTP "Arturo Sabroso Montoya".

---
© 2026 DataCraft Victory. Todos los derechos reservados.
El uso de este código fuente para fines académicos o comerciales requiere la atribución correspondiente al autor original.