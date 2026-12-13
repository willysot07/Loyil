# Lista de espera — instalación (≈10 minutos, $0)

## Qué incluye
- `dist/index.html`, `dist/styles.css`, `dist/script.js`: sección nueva "05 — Lista de espera", enlace "Lista" en el menú y redes de LOYILSOUL y LOYILFUT.
- `functions/api/waitlist.js`: recibe el correo y lo guarda.
- `functions/api/waitlist-export.js`: descarga los registros en CSV.

Los correos se guardan en tu propia cuenta de Cloudflare, sin servicios de terceros.

## Pasos
1. **Copia los archivos a tu repo** respetando las carpetas (`dist/` y `functions/` van en la raíz del repo, al lado de `README.md`). Haz commit y push.
2. **Crea el almacenamiento:** en el dashboard de Cloudflare ve a Workers & Pages → KV → crea un namespace llamado `loyil-waitlist`.
3. **Conéctalo al sitio:** Workers & Pages → tu proyecto de Pages → Settings → Bindings → Add → KV namespace. En "Variable name" escribe exactamente `WAITLIST` y elige `loyil-waitlist`. (Fuente: developers.cloudflare.com/pages/functions/bindings/)
4. **Crea un token para descargar los correos:** en Settings → Variables and Secrets agrega `ADMIN_TOKEN` con una cadena larga y aleatoria (guárdala).
5. **Vuelve a desplegar** el proyecto para que el binding tome efecto.
6. **Prueba:** abre tu sitio, registra un correo de prueba y descarga el CSV en `https://TU-DOMINIO/api/waitlist-export?token=TU_TOKEN`.

## Importante
- Las Functions solo corren si el proyecto de Pages está conectado a tu repo de GitHub (o se despliega con Wrangler). Si subiste la carpeta `dist` arrastrándola manualmente, las Functions no se incluyen.
- Si el binding no está configurado, el formulario muestra el mensaje de error y manda a la gente a tus DMs. No se pierde nada, pero tampoco se guarda.
- **Redes:** los enlaces asumen `@loyilsoul` y `@loyilfut` en Instagram y TikTok. Confirma que estén escritos igual.
- **Privacidad:** el texto "Usaremos tu correo solo para avisarte de este drop" es una promesa que tienes que cumplir. En México se espera un aviso de privacidad cuando recoges datos personales; conviene que lo revise un abogado o tu agencia (no soy abogado).
- El token del CSV va en la dirección web; usa uno largo y no lo compartas.
- Los límites del plan gratuito de Cloudflare KV no los verifiqué; revísalos en su documentación antes de un lanzamiento grande.
