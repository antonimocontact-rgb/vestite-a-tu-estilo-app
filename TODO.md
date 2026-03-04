# 📋 TODO - Vestite a tu Estilo

*Última actualización: 2026-03-04*

## 🔥 Prioridad Alta (Sprint 1 - MVP)

### Backend
- [ ] **Configurar Supabase**
  - [ ] Crear proyecto en Supabase
  - [ ] Ejecutar `supabase_setup.sql`
  - [ ] Crear bucket `products` en Storage
  - [ ] Configurar RLS policies
- [ ] **Environment Variables**
  - [ ] Copiar `.env.local.example` a `.env.local`
  - [ ] Agregar `NEXT_PUBLIC_SUPABASE_URL`
  - [ ] Agregar `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### Frontend
- [x] ~~Página de producto `/product/[slug]`~~ ✅ COMPLETADO
- [ ] **Carrito de compras**
  - [ ] Página de carrito `/cart`
  - [ ] Modal de carrito (opcional)
  - [ ] Persistencia en localStorage
- [ ] **Checkout**
  - [ ] Formulario de envío
  - [ ] Integración de pagos (MercadoPago/Stripe)
  - [ ] Confirmación de pedido
- [ ] **Admin Panel**
  - [ ] Edición de productos
  - [ ] Carga de imágenes
  - [ ] Gestión de variantes (talle/color)

### QA
- [ ] Tests de componentes
- [ ] Validar responsive
- [ ] Audit de accesibilidad

## 📅 Prioridad Media (Sprint 2)

### Features
- [ ] User accounts (login/registro)
- [ ] Historial de pedidos
- [ ] Wishlist
- [ ] Búsqueda avanzada
- [ ] Filtros por categoría/talle/precio

### Performance
- [ ] Lazy loading de imágenes
- [ ] Code splitting
- [ ] Optimizar Lighthouse score

## 🚀 Prioridad Baja (Sprint 3+)

### Marketing
- [ ] Newsletter signup
- [ ] Cupones de descuento
- [ ] Programa de referidos

### Analytics
- [ ] Google Analytics
- [ ] Facebook Pixel
- [ ] Hotjar

---

## 📊 Progreso

| Área | Completado | Total | % |
|------|-----------|-------|---|
| Frontend | 5 | 12 | 42% |
| Backend | 1 | 8 | 12% |
| QA | 0 | 5 | 0% |
| Deploy | 0 | 4 | 0% |
| **Total** | **6** | **29** | **21%** |

---

*Orquestado por Antigravity*
