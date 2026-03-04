# 🚀 Antigravity Orchestration

Este proyecto está orquestado por **Google Antigravity**, una plataforma de desarrollo agéntico que coordina múltiples agentes de IA especializados.

## 📋 Agentes Activos

| Agente | Rol | Responsabilidades |
|--------|-----|-------------------|
| `frontend` | Frontend Developer | UI/UX, componentes, state management |
| `backend` | Backend Developer | Supabase, DB, APIs, auth |
| `qa` | QA Engineer | Testing, performance, accesibilidad |
| `deploy` | DevOps Engineer | Vercel, CI/CD, monitoring |

## 🎯 Estado Actual

### Pendientes Prioritarios (Sprint 1)

**Backend:**
- [ ] Configurar `.env.local` con credenciales de Supabase
- [ ] Ejecutar `supabase_setup.sql` en la instancia de Supabase
- [ ] Configurar storage bucket `products`

**Frontend:**
- [ ] Crear página `/product/[slug].tsx`
- [ ] Implementar edición de productos en admin
- [ ] Completar funcionalidad de checkout

**QA:**
- [ ] Tests de componentes principales
- [ ] Validar responsive breakpoints
- [ ] Audit de accesibilidad

**Deploy:**
- [ ] Configurar proyecto en Vercel
- [ ] Setup de environment variables
- [ ] Deploy inicial

## 🔧 Comandos Útiles

```bash
# Desarrollo local
npm run dev

# Build de producción
npm run build

# Start en producción
npm start

# Linting
npm run lint
```

## 📁 Estructura del Proyecto

```
vestite-a-tu-estilo-app/
├── .antigravity/          # Configuración de orquestación AI
├── app/
│   ├── admin/            # Panel administrativo
│   ├── product/          # Páginas de producto (pendiente)
│   ├── layout.tsx
│   └── page.tsx          # Home
├── components/           # Componentes reutilizables
├── context/             # Contextos de React (Cart)
├── lib/                 # Utilidades (Supabase client)
├── types/               # TypeScript types
└── supabase_setup.sql   # Schema de base de datos
```

## 🔐 Environment Variables

Crear `.env.local` con:

```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

## 📊 Milestones

1. **MVP Funcional** - 2026-03-11
2. **Checkout Completo** - 2026-03-18

---

*Orquestado por Antigravity | Última actualización: 2026-03-04*
