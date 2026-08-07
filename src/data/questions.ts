import type { Question } from "../types";

/**
 * Banco de preguntas de entrevistas.
 *
 * Notas de modelado:
 * - Una pregunta puede pertenecer a varias categorías.
 * - Las "follow ups" son preguntas normales referenciadas por su id desde
 *   la pregunta padre, por lo que también aparecen en sus propias categorías.
 * - Preguntas que se repetían en el documento original (CORS, JWT) se
 *   unificaron en una sola pregunta con múltiples categorías.
 */
export const questions: Question[] = [
  // ── Fundamentos / OOP / JS core ─────────────────────────────────────────
  { id: "oop", text: "¿Qué es la programación orientada a objetos?", categories: ["fundamentos"] },
  {
    id: "abstract-vs-interface",
    text: "¿Diferencias entre una clase abstracta e interfaces en OOP?",
    categories: ["fundamentos", "typescript"],
  },
  {
    id: "git-merge-vs-rebase",
    text: "¿Diferencias entre git merge y git rebase?",
    categories: ["fundamentos"],
  },
  { id: "what-is-api", text: "¿Qué es un API?", categories: ["fundamentos", "backend"] },
  {
    id: "restful",
    text: "¿Qué es un API RESTful?",
    categories: ["backend", "fundamentos"],
    followUps: ["rest-vs-soap"],
  },
  {
    id: "rest-vs-soap",
    text: "¿Diferencias entre REST y SOAP?",
    categories: ["backend"],
  },
  {
    id: "idempotencia",
    text: "¿Qué es la idempotencia en un API RESTful?",
    categories: ["backend"],
  },
  {
    id: "rest-vs-graphql",
    text: "¿Diferencia entre REST y GraphQL?",
    categories: ["backend"],
  },
  { id: "solid", text: "¿Qué es SOLID?", categories: ["arquitectura", "fundamentos"] },
  {
    id: "race-condition",
    text: "¿Qué es una race condition?",
    categories: ["fundamentos", "node"],
    followUps: ["avoid-race-condition"],
  },
  {
    id: "avoid-race-condition",
    text: "¿Cómo podemos evitar una race condition?",
    categories: ["fundamentos", "node"],
  },
  {
    id: "let-var-const",
    text: "¿Diferencias entre let, var y const?",
    categories: ["frontend", "fundamentos"],
  },
  {
    id: "event-loop-js",
    text: "¿Cómo funciona el event loop y el call stack en JavaScript?",
    categories: ["frontend", "fundamentos"],
  },
  {
    id: "hoisting",
    text: "¿Qué es el hoisting y cómo afecta a la declaración de variables y funciones?",
    categories: ["frontend", "fundamentos"],
  },
  {
    id: "closures",
    text: "¿Cómo funcionan los closures y qué problemas reales ayudan a resolver?",
    categories: ["frontend", "fundamentos"],
  },
  {
    id: "design-patterns-known",
    text: "¿Qué patrones de diseño conoces? (pregunta abierta)",
    categories: ["arquitectura"],
  },
  {
    id: "design-patterns-categories",
    text: "¿Cuáles son las categorías de patrones de diseño?",
    categories: ["arquitectura"],
  },
  {
    id: "repository-factory",
    text: "¿Cómo usarías el patrón repository y factory?",
    categories: ["arquitectura"],
  },
  {
    id: "async-vs-sync",
    text: "¿Cuál es la diferencia entre programación asíncrona y síncrona?",
    categories: ["fundamentos", "node"],
    followUps: ["when-async-sync"],
  },
  {
    id: "when-async-sync",
    text: "¿Cuándo usarías cada una (asíncrona vs síncrona)?",
    categories: ["fundamentos", "node"],
  },
  {
    id: "this-js",
    text: "¿Qué es el this en JavaScript y cómo cambia dependiendo del contexto?",
    categories: ["frontend", "fundamentos"],
  },
  {
    id: "bind-call-apply",
    text: "Explica bind, call y apply.",
    categories: ["frontend", "fundamentos"],
  },
  {
    id: "instanceof",
    text: "¿Cómo funciona el operador instanceof y qué limitaciones tiene?",
    categories: ["frontend", "fundamentos"],
  },
  {
    id: "iife",
    text: "¿Qué es una IIFE (Immediately Invoked Function Expression)?",
    categories: ["frontend", "fundamentos"],
    followUps: ["iife-use-cases"],
  },
  {
    id: "iife-use-cases",
    text: "¿Cuándo usarías una IIFE y cuándo preferirías otra alternativa moderna?",
    categories: ["frontend", "fundamentos"],
  },
  {
    id: "web-protocols",
    text: "¿Cuáles son los protocolos web más comunes y para qué se usa cada uno?",
    categories: ["fundamentos", "frontend", "backend"],
  },
  {
    id: "type-vs-interface",
    text: "¿Diferencia entre un type y una interface?",
    categories: ["typescript"],
  },
  {
    id: "typescript-unknown",
    text: "¿Qué es unknown en TypeScript y en qué casos lo usarías en lugar de any?",
    categories: ["typescript"],
  },

  // ── Frontend ────────────────────────────────────────────────────────────
  {
    id: "css-in-js",
    text: "¿Qué diferencia hay entre CSS-in-JS (ej. styled-components) y CSS tradicional?",
    categories: ["frontend"],
  },
  { id: "code-splitting", text: "¿Qué es el code splitting?", categories: ["frontend"] },
  { id: "tree-shaking", text: "¿Qué es el tree shaking?", categories: ["frontend"] },
  {
    id: "separation-of-concerns",
    text: "¿Qué significa separación de preocupaciones (separation of concerns)?",
    categories: ["frontend", "arquitectura"],
  },
  {
    id: "presentational-container",
    text: "¿Qué diferencia hay entre componentes presentacionales y contenedores?",
    categories: ["frontend", "react"],
  },
  {
    id: "display-none",
    text: "¿Qué problemas puede ocasionar ocultar elementos con display: none?",
    categories: ["frontend"],
  },
  {
    id: "protect-frontend-data",
    text: "¿Cómo protegerías datos sensibles en el lado del frontend? (pregunta abierta)",
    categories: ["frontend"],
  },
  { id: "xss", text: "¿Qué es un XSS?", categories: ["frontend"], followUps: ["xss-prevention"] },
  {
    id: "xss-prevention",
    text: "¿Qué prácticas de seguridad aplicarías para prevenir ataques XSS en una aplicación web?",
    categories: ["frontend", "backend"],
  },
  { id: "csrf", text: "¿Qué es un CSRF?", categories: ["frontend", "backend"] },
  { id: "csp", text: "¿Qué es un CSP (Content Security Policy)?", categories: ["frontend"] },
  {
    id: "bundle-vs-transpiler",
    text: "¿Cuál es la diferencia entre un bundler y un transpiler?",
    categories: ["frontend"],
  },
  {
    id: "template-vs-reactive-form",
    text: "¿Qué diferencia hay entre template driven forms y reactive forms?",
    categories: ["angular"],
  },
  {
    id: "tailwind-sass-cssmodules",
    text: "¿Qué diferencias hay entre usar Tailwind, Sass y CSS Modules?",
    categories: ["frontend"],
  },
  {
    id: "ssr",
    text: "¿Qué es server side rendering (SSR)?",
    categories: ["frontend"],
    followUps: ["ssr-hydration"],
  },
  {
    id: "ssr-hydration",
    text: "¿Qué es la hydration en SSR y qué problemas comunes pueden ocurrir?",
    categories: ["frontend", "react"],
  },
  {
    id: "controlled-uncontrolled",
    text: "¿Qué son los controlled components y uncontrolled components?",
    categories: ["react", "frontend"],
  },
  { id: "portals", text: "¿Qué son los portales y para qué se usan?", categories: ["react"] },
  {
    id: "useref-vs-state",
    text: "¿Diferencias entre useRef y state?",
    categories: ["react"],
    followUps: ["useref-state-cases"],
  },
  {
    id: "useref-state-cases",
    text: "¿En qué casos se utilizaría cada uno (useRef vs state)?",
    categories: ["react"],
  },
  { id: "dom", text: "¿Qué es el DOM?", categories: ["frontend"] },
  { id: "virtual-dom", text: "¿Qué es el virtual DOM?", categories: ["frontend", "react"] },
  {
    id: "react-reconciliation",
    text: "¿Qué es el proceso de reconciliación en React y cómo impacta el renderizado?",
    categories: ["react", "frontend"],
    followUps: ["react-fiber"],
  },
  {
    id: "react-fiber",
    text: "¿Qué es React Fiber y qué mejoras introduce sobre el reconciliador anterior?",
    categories: ["react", "frontend"],
  },
  { id: "synthetic-events", text: "¿Qué son los eventos sintéticos?", categories: ["react"] },
  { id: "hooks", text: "¿Qué son los hooks y para qué sirven?", categories: ["react"] },
  { id: "shadow-dom", text: "¿Qué es el shadow DOM?", categories: ["frontend"] },
  { id: "prop", text: "¿Qué es una prop?", categories: ["react", "frontend"] },
  {
    id: "context-vs-redux",
    text: "¿Qué es la Context API y cuándo usarla en lugar de Redux?",
    categories: ["react"],
  },
  { id: "dispatch", text: "¿Qué es dispatch?", categories: ["react"] },
  { id: "thunk", text: "¿Qué es un thunk?", categories: ["react"] },
  { id: "lazy-loading", text: "¿Qué es lazy loading?", categories: ["frontend", "react"] },
  {
    id: "memoization",
    text: "¿Qué es la memoization?",
    categories: ["frontend", "fundamentos"],
  },
  {
    id: "usememo-usecallback",
    text: "¿Qué es useMemo y useCallback?",
    categories: ["react"],
  },
  {
    id: "react-profiler-api",
    text: "¿Qué es la API de React Profiler y cómo la usarías para identificar cuellos de botella?",
    categories: ["react", "frontend"],
  },
  {
    id: "hoc",
    text: "¿Qué son los High Order Components (HOC)?",
    categories: ["react"],
  },
  { id: "prop-drilling", text: "¿Qué es el prop drilling?", categories: ["react"] },
  { id: "tdd", text: "¿Qué es TDD?", categories: ["fundamentos"] },
  { id: "mock", text: "¿Qué es un mock?", categories: ["fundamentos"] },
  {
    id: "cors",
    text: "¿Qué es CORS?",
    categories: ["frontend", "backend", "node"],
  },
  {
    id: "jwt",
    text: "¿Qué es un JWT?",
    categories: ["frontend", "backend", "node"],
  },
  {
    id: "commonjs-es6",
    text: "¿Qué es CommonJS y ES6 (módulos)?",
    categories: ["node", "frontend", "fundamentos"],
  },

  // ── Node ────────────────────────────────────────────────────────────────
  {
    id: "streams",
    text: "¿Qué es un stream?",
    categories: ["node"],
    followUps: ["stream-types", "transform-streams"],
  },
  { id: "stream-types", text: "¿Cuáles son los tipos de stream?", categories: ["node"] },
  { id: "transform-streams", text: "¿Qué son los transform streams?", categories: ["node"] },
  {
    id: "observables-vs-promises",
    text: "¿Diferencia entre observables y promesas?",
    categories: ["node", "frontend"],
  },
  {
    id: "promise-all-settled",
    text: "¿Diferencias entre Promise.all y Promise.allSettled?",
    categories: ["node", "frontend", "fundamentos"],
  },
  { id: "event-emitter", text: "¿Qué son los event emitters?", categories: ["node"] },
  { id: "currying", text: "¿Qué es el currying?", categories: ["node", "fundamentos"] },
  {
    id: "map-vs-weakmap",
    text: "¿Diferencias entre Map y WeakMap?",
    categories: ["node", "fundamentos"],
  },
  { id: "nodejs", text: "¿Qué es Node.js?", categories: ["node"] },
  { id: "process-nexttick", text: "¿Qué es process.nextTick?", categories: ["node"] },
  { id: "repl", text: "¿Qué es REPL?", categories: ["node"] },
  { id: "clustering", text: "¿Qué es el clustering en Node?", categories: ["node"] },
  { id: "thread-pool", text: "¿Qué es el thread pool?", categories: ["node"] },
  {
    id: "io",
    text: "¿Qué significa I/O (entrada/salida)?",
    categories: ["node", "fundamentos"],
  },
  {
    id: "concurrency-vs-parallelism",
    text: "¿Concurrencia vs paralelismo?",
    categories: ["node", "fundamentos"],
  },
  {
    id: "garbage-collector",
    text: "¿Cómo funciona el garbage collector?",
    categories: ["node", "fundamentos"],
    followUps: ["js-has-gc"],
  },
  {
    id: "js-has-gc",
    text: "¿Tiene Node.js / JavaScript garbage collector?",
    categories: ["node", "fundamentos"],
  },
  { id: "module-exports", text: "¿Qué hace module.exports?", categories: ["node"] },
  {
    id: "node-buffer",
    text: "¿Qué es un Buffer en Node.js y en qué escenarios conviene usarlo?",
    categories: ["node"],
  },
  {
    id: "libuv",
    text: "¿Qué es libuv y qué hace en Node?",
    categories: ["node"],
  },
  {
    id: "thread-vs-cluster",
    text: "¿Cuál es la diferencia entre un thread y un cluster?",
    categories: ["node"],
  },
  { id: "oauth", text: "¿Qué es OAuth?", categories: ["node", "backend"] },
  {
    id: "event-loop-node",
    text: "¿Cómo funciona el event loop en Node.js? (no el del browser)",
    categories: ["node"],
  },
  {
    id: "require-vs-import",
    text: "¿Cuál es la diferencia entre require e import?",
    categories: ["node", "fundamentos"],
  },
  {
    id: "child-process",
    text: "¿Qué son spawn, exec y fork del módulo child_process?",
    categories: ["node"],
  },
  {
    id: "node-performance",
    text: "¿Cómo analizarías y mejorarías la performance de una aplicación en Node.js?",
    categories: ["node", "arquitectura"],
  },

  // ── Bases de datos ────────────────────────────────────────────────────────
  {
    id: "db-index",
    text: "¿Qué es un índice?",
    categories: ["databases"],
    followUps: ["db-index-when", "db-index-avoid"],
  },
  {
    id: "db-index-when",
    text: "¿Cuándo necesitamos un índice?",
    categories: ["databases"],
  },
  {
    id: "db-index-avoid",
    text: "¿Cuándo evitarías tener múltiples índices en una tabla?",
    categories: ["databases"],
  },

  // ── System design (preguntas de Deel) ─────────────────────────────────────
  {
    id: "sd-employees-departments",
    text: "Necesitas un modelo relacional para Employees y Departments. Un empleado pertenece a un departamento; un departamento puede tener múltiples empleados. ¿Qué tablas y columnas crearías?",
    categories: ["system-design", "databases"],
    followUps: ["sd-employees-departments-many"],
  },
  {
    id: "sd-employees-departments-many",
    text: "Cambia el requerimiento: un empleado puede pertenecer a múltiples departamentos y por cada uno debe tener un porcentaje de asignación. ¿Qué cambiarías en tu modelo?",
    categories: ["system-design", "databases"],
    followUps: ["sd-departments-without-employees"],
  },
  {
    id: "sd-departments-without-employees",
    text: "Escribe una query SQL para listar todos los departamentos sin empleados.",
    categories: ["databases", "system-design"],
  },
  {
    id: "sd-endpoint-timeout",
    text: "Tu sistema de monitoreo alerta que un endpoint hace timeout. Ese endpoint consulta la base de datos y devuelve datos para un dashboard. ¿Cómo resolverías el problema?",
    categories: ["system-design", "databases"],
  },
  {
    id: "sd-pdf-service",
    text: "Debes construir un servicio que permita subir un PDF y devuelva un JSON con todos sus datos. Cuentas con 2 APIs: data-extractor (dado un PDF y su tipo, devuelve los datos en JSON) y type-extractor (dado un PDF devuelve su tipo). A alto nivel, ¿cómo sería tu solución?",
    categories: ["system-design"],
  },
  {
    id: "topics-vs-queues",
    text: "¿Cuándo usarías un sistema de topics y cuándo un sistema de queues?",
    categories: ["system-design", "arquitectura"],
  },
  {
    id: "fire-and-forget",
    text: "¿Qué es el patrón fire-and-forget?",
    categories: ["system-design", "arquitectura"],
  },
  {
    id: "long-polling",
    text: "¿Qué es long polling y en qué escenarios de system design lo elegirías frente a WebSockets o SSE?",
    categories: ["system-design", "backend"],
  },
];

export const questionMap: Record<string, Question> = Object.fromEntries(
  questions.map((q) => [q.id, q])
);
