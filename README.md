# 👗 Vestite a tu Estilo

E-commerce de moda uruguayo con diseño premium y orquestación AI mediante **Google Antigravity**.

## 🚀 Quick Start

```bash
# 1. Inicializar proyecto
powershell -ExecutionPolicy Bypass -File scripts/init.ps1

# 2. Configurar variables de entorno
# Editar .env.local con tus credenciales de Supabase

# 3. Ejecutar en desarrollo
npm run dev
```

## 📋 Prerrequisitos

- Node.js 18+
- Cuenta en [Supabase](https://supabase.com)
- Cuenta en [Vercel](https://vercel.com) (para deploy)

## 🤖 Antigravity Orchestration

Este proyecto está orquestado por múltiples agentes de IA especializados:

| Agente | Responsabilidad |
|--------|----------------|
| Frontend | UI/UX, componentes, responsive |
| Backend | Supabase, DB, APIs |
| QA | Testing, performance, accesibilidad |
| Deploy | Vercel, CI/CD, monitoring |

📖 Ver [`ANTIGRAVITY.md`](./ANTIGRAVITY.md) para detalles.

## 📁 Estructura

```
├── app/
│   ├── admin/          # Panel administrativo
│   ├── product/[slug]/ # Página de producto
│   ├── layout.tsx
│   └── page.tsx        # Home
├── components/         # Componentes reutilizables
├── context/           # React contexts (Cart)
├── lib/               # Utilidades (Supabase)
├── scripts/           # Scripts de inicialización
└── types/             # TypeScript types
```

## 🔧 Scripts Disponibles

```bash
npm run dev      # Desarrollo
npm run build    # Build producción
npm start        # Start producción
npm run lint     # Linting
```

## 📊 Estado del Proyecto

- **Progreso:** 21% completo
- **Próximo Milestone:** MVP Funcional (2026-03-11)

📋 Ver [`TODO.md`](./TODO.md) para el roadmap completo.

## 🔐 Environment Variables

Crear `.env.local` con:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

## 📚 Recursos

- [Next.js Docs](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Antigravity Guide](https://antigravity.im)

---

*Hecho con ❤️ en Uruguay | Orquestado por Antigravity*
