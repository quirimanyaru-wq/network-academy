# Lista de verificación para lanzar Network Academy al mercado

Estado: **23 de diciembre de 2026**
Sitio: https://quirimanyaru-wq.github.io/network-academy/
Repo: https://github.com/quirimanyaru-wq/network-academy

## Resumen

**Lo que ya está listo:** los 3 cursos completos (169 lecciones con texto, quiz y
recursos), progreso con localStorage, buscador, enlaces, 39 guiones de video, la web
publicada en HTTPS.

**Lo que falta para venderlo de verdad** no es contenido ni código: es
**cobrar, poner tu nombre y cumplir la ley**. Eso es lo que hay escrito abajo, separado
en "bloquea" y "no bloquea".

---

## LO QUE BLOQUEA LANZAR AL MERCADO

### 1. No hay forma de cobrar (lo más grande)

| Falta | Dónde se ve | Esfuerzo |
|---|---|---|
| **Precios**: no existe precio definido, ni página de precios | El enlace "Precios" del footer no hace nada | decisión tuya |
| **Checkout / pasarela de pago** (Stripe, Wompi, Mercado Pago, Lemon Squeezy…) | No hay ningún código de pago | 1 día con una plataforma de venta; 3–5 días si se integra a mano |
| **Cuentas de usuario** | Solo hay `localStorage` del navegador. No hay login ni sincronización | 2–4 días si se monta backend |
| **Dar acceso tras pagar**: quién puede ver el curso | No existe | va con la pasarela |

> Atajo realista para empezar hoy: **no construir un backend**. Vender con una
> plataforma de venta (Gumroad / Lemon Squeezy / Stripe Payment Links / Hotmart) y
> entregar el enlace del curso tras el pago. El progreso sigue siendo local. Eso
> resuelve cobrar en una tarde. Las cuentas de estudiante son una mejora posterior.

### 2. No hay identidad ni contacto

| Falta | Dónde se ve |
|---|---|
| **Instructor real**: los tres cursos dicen "Mesa Network Academy" | `data.js` |
| **NIT y razón social**: dice `NIT 900.xxx.xxx-x` | Footer (`components.jsx`) |
| **Email de contacto / soporte** | No existe en ninguna parte |
| **Datos del responsable** para el tratamiento de datos | No existen |

Esto es de **relleno de 10 minutos** en cuanto tengas los datos. Sin ellos no se puede
cobrar ni responder por la ley del consumidor.

### 3. No hay marco legal

| Falta | Por qué importa |
|---|---|
| **Términos y condiciones** | El footer tiene un enlace "Términos" muerto |
| **Política de privacidad** (Ley 1581 de 2012 y Decreto 1377 de 2013) | Hay formularios o datos? aunque hoy solo `localStorage`, la ley aplica a los datos de clientes |
| **Política de devoluciones** | Estatuto del Consumidor (Ley 1480 de 2011): derecho de retracto de 5 días hábiles en ventas a distancia |
| **Consentimiento de cookies** | Solo si se añade analítica |
| **Aviso "no es asesoría financiera"** en la web | Los cursos de bolsa lo mencionan en la bienvenida del video, pero no en la web. En Colombia asesorar en inversión es actividad regulada |
| **Facturación electrónica** (DIAN) | Si facturas a tu nombre / empresa |
| **Revisión de derechos de autor** | El contenido resume y cita libros de Cava, Graham, Lynch, Ogden… conviene que un abogado lo revise antes de venderlo |

### 4. La barra de demo y el "Prototipo"

Hoy la web lleva una barra que dice: *"Prototipo interno. El nombre del instructor,
el NIT, los certificados, la comunidad y los precios son marcadores de
posición: no hay cuentas ni cobros reales."*

Para lanzar al mercado hay que **quitarla**, pero solo se puede quitar cuando
resuelvas los puntos 2 y 3. Si se quita antes, la web afirmaría cosas falsas.
El `<title>` y la meta description también dicen "Prototipo".

---

## LO QUE NO BLOQUEA (es mejora)

| Cosa | Estado | Nota |
|---|---|---|
| **Videos** | 0 de 39 producidos | El reproductor funciona; los guiones están hechos. El texto ya da el curso completo. No bloquea vender, se añade después |
| **Recursos** | 40 de 519 con URL real; 479 con etiqueta "próximamente" | No hay ningún PDF |
| **Certificado verificable** | No existe, marcado "próximamente" | No prometerlo hasta que exista |
| **Comunidad** | No existe | Ídem |
| **Reseñas** | Vacío a propósito | Solo cuando haya alumnos reales |
| **Dominio propio** | Hoy es `quirimanyaru-wq.github.io/network-academy` | Opcional; un dominio cuesta ~US$12/año |
| **Favicon** | No hay | 5 minutos |
| **Open Graph / Twitter card** | No hay (no se ve bonito al compartir) | 15 minutos |
| **Analítica** (Plausible, GA4) | No hay | Sin esto no sabrás si alguien entra |
| **Rendimiento** | `content.js` pesa 983 KB y Babel compila en el navegador | Funciona, pero carga lenta en móvil |
| **Sitemap / robots** | No hay | 5 minutos |

---

## ORDEN RECOMENDADO

### Fase 1 — día 1: lo que solo necesitas escribir
1. Nombre real del instructor (y su bio).
2. NIT, razón social, email de soporte.
3. Quitar la barra de demo y cambiar el título/meta.
4. Publicar Términos, Privacidad y Devoluciones (aunque sea una primera versión).

→ Con esto la web deja de ser un prototipo y ya se puede enseñar.

### Fase 2 — semana 1: cobrar
5. Poner precios.
6. Elegir una pasarela / plataforma de venta y conectarla (sin backend propio).
7. Definir qué pasa tras pagar (enlace o ventana de acceso).

### Fase 3 — después: extras
8. Piloto de video (1 guion) → decidir plataforma → 39 videos.
9. Cuentas e inicio de sesión, certificados, más recursos.

---

## Fuentes legales (por si las consultas)

- Ley 1480 de 2011 (Estatuto del Consumidor) — retracto en ventas a distancia.
- Ley 1581 de 2012 y Decreto 1377 de 2013 — protección de datos personales.
- Ley 1273 de 2009 — delitos informáticos.
- DIAN — facturación electrónica.
- Superintendencia de Industria y Comercio — protección al consumidor.
