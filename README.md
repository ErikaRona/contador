# 💰 Gestor de Gastos Avanzado

Una aplicación web moderna y completa para gestionar tus finanzas personales con estadísticas detalladas y visualizaciones interactivas.

## 🚀 Características Principales

### ✨ Funcionalidades Básicas
- ✅ Configuración de presupuesto inicial
- ✅ Agregar, editar y eliminar gastos
- ✅ Categorización de gastos (Salud, Comida, Casa, Carro, Entretenimiento, Otros)
- ✅ Persistencia de datos con localStorage
- ✅ Interfaz responsiva con Bootstrap 5

### 📊 Estadísticas Generales
- **Total de Gastos**: Cantidad de transacciones registradas
- **Promedio**: Gasto promedio por transacción
- **Gasto Mayor**: El gasto más alto registrado
- **Gasto Menor**: El gasto más bajo registrado
- **Barra de Progreso**: Visualización del uso del presupuesto con colores dinámicos
  - Verde: < 50% gastado
  - Amarillo: 50-80% gastado
  - Rojo: > 80% gastado

### 📈 Estadísticas Detalladas
Haz clic en "Ver Detalle" para acceder a:

1. **Gráfico de Barras por Categoría**
   - Comparativa visual de gastos por categoría
   - Colores distintivos para cada categoría

2. **Top 5 Gastos Más Altos**
   - Ranking de los gastos más significativos
   - Incluye descripción, categoría y monto

3. **Desglose por Categoría**
   - Porcentaje de gasto por categoría
   - Barras de progreso animadas
   - Iconos representativos

4. **Métricas Adicionales**
   - **% Gastado**: Porcentaje del presupuesto utilizado
   - **Ahorro Potencial**: Dinero disponible restante
   - **Gasto Diario Promedio**: Promedio de gasto por día (base 30 días)
   - **Categoría Principal**: Categoría con mayor gasto

### 🎨 Características Avanzadas

#### 1. Gráfico de Gastos por Categoría (Chart.js)
- Gráfico tipo "doughnut" interactivo
- Muestra porcentajes y montos al pasar el mouse
- Actualización automática en tiempo real

#### 2. Filtrado en Tiempo Real
- Filtra gastos por categoría con un clic
- Botones visuales con estados activos

#### 3. Búsqueda de Gastos
- Busca gastos por descripción
- Resultados instantáneos mientras escribes

#### 4. Exportar a CSV
- Descarga todos tus gastos en formato CSV
- Incluye: Descripción, Monto, Categoría y Fecha
- Compatible con Excel y Google Sheets

#### 5. Modo Oscuro/Claro
- Alterna entre temas con un clic
- Preferencia guardada en localStorage
- Transiciones suaves entre temas

#### 6. Editar Gastos
- Modifica descripción y monto de gastos existentes
- Interfaz intuitiva con SweetAlert2

#### 7. Validación en Tiempo Real
- Feedback visual instantáneo en formularios
- Validación de montos y descripciones
- Prevención de gastos que excedan el presupuesto

#### 8. Animaciones Suaves
- Transiciones CSS elegantes
- Efectos hover en tarjetas
- Animaciones de entrada para nuevos elementos

#### 9. Alertas Elegantes (SweetAlert2)
- Confirmaciones para acciones destructivas
- Notificaciones de éxito
- Alertas informativas

#### 10. Gestión de Presupuesto
- Cambiar presupuesto en cualquier momento
- Resetear todos los gastos
- Validación de presupuesto disponible

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Estilos personalizados con variables CSS
- **JavaScript (ES6+)**: Programación funcional pura
- **Bootstrap 5**: Framework CSS responsivo
- **Bootstrap Icons**: Iconografía moderna
- **Chart.js**: Gráficos interactivos
- **SweetAlert2**: Alertas elegantes
- **localStorage**: Persistencia de datos

## 📦 Estructura del Proyecto

```
gastos/
│
├── index.html          # Estructura HTML
├── style.css           # Estilos personalizados
├── app.js             # Lógica de la aplicación
└── README.md          # Documentación
```

## 🎯 Principios de Programación

### Programación Funcional
- ✅ **Funciones Puras**: Sin efectos secundarios
- ✅ **Inmutabilidad**: No se mutan datos existentes
- ✅ **Arrow Functions**: Sintaxis moderna en todo el código
- ✅ **Sin Clases**: Solo funciones
- ✅ **Composición**: Funciones pequeñas y reutilizables

### Código Limpio
- ✅ Comentarios descriptivos
- ✅ Nombres de variables significativos
- ✅ Separación de responsabilidades
- ✅ Código modular y mantenible

## 🚀 Cómo Usar

1. **Abrir la Aplicación**
   - Abre `index.html` en tu navegador

2. **Configurar Presupuesto**
   - Ingresa tu presupuesto inicial
   - Haz clic en "Comenzar"

3. **Agregar Gastos**
   - Completa la descripción
   - Ingresa el monto
   - Selecciona una categoría
   - Haz clic en "Agregar Gasto"

4. **Gestionar Gastos**
   - **Editar**: Haz clic en el ícono de lápiz
   - **Eliminar**: Haz clic en el ícono de basura
   - **Buscar**: Usa la barra de búsqueda
   - **Filtrar**: Selecciona una categoría

5. **Ver Estadísticas**
   - Revisa las estadísticas generales en la parte superior
   - Haz clic en "Ver Detalle" para estadísticas avanzadas
   - Observa los gráficos interactivos

6. **Exportar Datos**
   - Haz clic en "Exportar CSV" en la barra superior
   - Descarga tu archivo CSV

7. **Cambiar Tema**
   - Haz clic en el ícono de luna/sol en la barra superior

## 🎨 Categorías Disponibles

| Categoría | Ícono | Color |
|-----------|-------|-------|
| Salud | ❤️ | Azul |
| Comida | 🥤 | Verde |
| Casa | 🏠 | Amarillo |
| Carro | 🚗 | Cyan |
| Entretenimiento | 🎮 | Rojo |
| Otros | ⋯ | Gris |

## 💾 Almacenamiento de Datos

Todos los datos se guardan automáticamente en `localStorage`:
- **Presupuesto**: Se mantiene entre sesiones
- **Gastos**: Array completo de transacciones
- **Tema**: Preferencia de modo oscuro/claro

## 🌐 Compatibilidad

- ✅ Chrome (recomendado)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Dispositivos móviles

## 📱 Responsive Design

La aplicación se adapta perfectamente a:
- 📱 Móviles (< 768px)
- 📱 Tablets (768px - 1024px)
- 💻 Desktop (> 1024px)

## 🔒 Seguridad

- No se envían datos a servidores externos
- Todos los datos se almacenan localmente
- No se requiere conexión a internet después de la carga inicial

## 🎓 Características Educativas

Este proyecto demuestra:
- Programación funcional en JavaScript
- Manipulación del DOM
- Gestión de estado
- Persistencia de datos
- Diseño responsivo
- Visualización de datos
- UX/UI modernas

## 📝 Notas Importantes

- El cálculo del "Gasto Diario Promedio" asume un período de 30 días
- Los datos se almacenan solo en tu navegador
- Limpiar el caché del navegador eliminará todos los datos
- No hay límite en la cantidad de gastos que puedes registrar

## 🤝 Contribuciones

Este es un proyecto educativo. Siéntete libre de:
- Agregar nuevas categorías
- Mejorar las estadísticas
- Añadir nuevas visualizaciones
- Optimizar el código

## 📄 Licencia

Proyecto de código abierto para fines educativos.

---

**Desarrollado con ❤️ usando HTML, CSS y JavaScript puro**
