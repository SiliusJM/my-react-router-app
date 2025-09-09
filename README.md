# React + TypeScript + Vite

# 🚀 React Router - SPA, SSR y Enrutamiento Avanzado

Este repositorio contiene ejemplos y explicaciones sobre **React Router** y conceptos clave para el desarrollo moderno con React.  
El objetivo es comprender y aplicar diferentes técnicas de **navegación, optimización y seguridad en rutas** dentro de aplicaciones React.

---

## 📖 Contenido

### Single Page Application (SPA) y Server Side Rendering (SSR) en React
- **SPA (Single Page Application):**  
  Una aplicación donde toda la navegación ocurre en el cliente, sin recargar la página completa. React Router permite manejar múltiples rutas en una sola aplicación, mejorando la experiencia del usuario.
- **SSR (Server Side Rendering):**  
  El renderizado ocurre en el servidor antes de enviar la página al cliente, lo que mejora el SEO y el rendimiento inicial. En React, se logra con frameworks como **Next.js**.

---

### Enrutamiento dinámico y navegación programática
- **Enrutamiento dinámico:**  
  Permite crear rutas basadas en parámetros variables. Ejemplo: `/usuarios/:id` para mostrar diferentes perfiles de usuario.
- **Navegación programática:**  
  Se realiza mediante código en lugar de enlaces directos. Con React Router se utiliza `useNavigate()` para redirigir a otra ruta tras un evento (como enviar un formulario).

---

### Rutas Anidadas y Lazy Loading en React
- **Rutas anidadas:**  
  Permiten organizar la navegación dentro de una jerarquía de componentes. Ejemplo: `/dashboard/ajustes`.
- **Lazy Loading:**  
  Carga diferida de componentes bajo demanda, mejorando el rendimiento al dividir el bundle principal.

---

### Rutas Protegidas, Redirecciones y Manejo de Errores
- **Rutas protegidas:**  
  Se restringe el acceso a ciertas páginas solo a usuarios autenticados (ejemplo: panel de administración).
- **Redirecciones:**  
  Envían automáticamente al usuario a otra ruta según ciertas condiciones, usando `<Navigate />`.
- **Manejo de errores:**  
  Permite mostrar páginas personalizadas para rutas inexistentes o errores en la navegación.

---
