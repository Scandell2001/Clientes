/* Idioma de la app: español (por defecto) e inglés. Traduce el texto en pantalla con un diccionario;
   lo que no esté en el diccionario se queda en español. */
const LANGK='cliente-idioma',LANGNO='cliente-idioma-no';
let LANG='es';try{LANG=localStorage.getItem(LANGK)==='en'?'en':'es'}catch(e){}
const EN={
'Inicio':'Home','Pedidos':'Orders','Pagos':'Payments','Novedades':'News','Cuenta':'Account','Actualizar':'Refresh','Deshacer':'Undo',
'Sesión bloqueada':'Session locked','Escribe tu PIN para seguir.':'Enter your PIN to continue.','Desbloquear':'Unlock','Salir de mi cuenta':'Log out',
'Hola':'Hello','Para ti hoy':'For you today','📝 Actualiza tus datos':'📝 Update your details','Por pagar':'To pay','Tus compras':'Your purchases','Tu fondo':'Your fund','Ver movimientos':'View activity',
'Hacer un pedido':'Place an order','Mis pedidos':'My orders','Formas de pago':'Payment methods','Pagar':'Pay','Pedidos en curso':'Orders in progress','Pendiente':'Pending',
'Escribir por WhatsApp':'Message us on WhatsApp','Llamar a la tienda':'Call the store','Archivados':'Archived','Recientes':'Recent','Todavía no hay novedades.':'No news yet.','Aquí verás los cambios de tus pedidos.':'Changes to your orders will show up here.',
'Mi cuenta':'My account','📝 Mis datos y dirección':'📝 My details and address','Faltan datos: tócalo para completarlos':'Missing details: tap to complete them','Dirección, teléfono, correo y apodo':'Address, phone, email and nickname',
'📍 Mis direcciones':'📍 My addresses','Guarda varias y elige una en cada pedido':'Save several and pick one for each order','🔭 Lo que viene':'🔭 Coming soon','Lo nuevo y lo que estamos preparando':"What's new and what we're preparing",
'🔐 Seguridad y PIN':'🔐 Security and PIN','Bloquear mi cuenta cuando salgo de la app':'Lock my account when I leave the app','Nunca':'Never','A los 30 segundos':'After 30 seconds','Al minuto':'After 1 minute','A los 5 minutos':'After 5 minutes','A los 15 minutos':'After 15 minutes','Bloquear ahora':'Lock now',
'🎂 Mi cumpleaños':'🎂 My birthday','Día':'Day','Mes':'Month','Año (opcional)':'Year (optional)','Guardar mi cumpleaños':'Save my birthday',
'enero':'January','febrero':'February','marzo':'March','abril':'April','mayo':'May','junio':'June','julio':'July','agosto':'August','septiembre':'September','octubre':'October','noviembre':'November','diciembre':'December',
'Color, tamaño y estilo de letra':'Color, size and font style','🎨 Personalizar mi app':'🎨 Customize my app','Comunidad':'Community','Unirme al grupo de WhatsApp':'Join the WhatsApp group','Ahí te avisamos de cambios y novedades especiales.':'We post updates and special news there.',
'Invitar a un amigo':'Invite a friend','Comparte la app y el grupo por WhatsApp con quien quieras.':'Share the app and the group on WhatsApp with anyone you like.','🎁 Invita y gana':'🎁 Invite and earn','Ver mis premios y niveles':'See my rewards and levels',
'Tienda':'Store','Cómo cuidamos tus datos':'How we protect your data','Privacidad y términos':'Privacy and terms','Cuánto cuesta y cuánto tarda':'What it costs and how long it takes','Tarifas y tiempos de envío':'Shipping rates and times',
'Errores, ideas, quejas o preguntas':'Bugs, ideas, complaints or questions','Enviar un comentario o reporte':'Send a comment or report','Buscar actualización':'Check for updates',
'Cuéntanos qué quieres. No se compra nada hasta que lo aprobemos.':"Tell us what you want. Nothing is bought until we approve it.",'Artículos':'Items','Pago':'Payment','Enviar':'Send',
'¿En qué provincia estás?':'Which province are you in?','Elige tu provincia':'Choose your province','Próximamente: La Habana.':'Coming soon: Havana.','¿Por dónde quieres hacer este pedido?':'Which branch should handle this order?',
'Automático, según mi provincia':'Automatic, based on my province','Directo con la tienda':'Directly with the store','Si eliges una sucursal, tus próximos pedidos seguirán pasando por ella.':'If you pick a branch, your next orders will keep going through it.',
'Artículo':'Item','Nombre del artículo':'Item name','Enlace del artículo':'Item link','Otra':'Other','Cantidad':'Quantity','Nombre de la tienda (opcional)':'Store name (optional)','¿Tu artículo tiene especificaciones?':'Does your item have specifications?','(talla, color, modelo…)':'(size, color, model…)','Sí':'Yes','No':'No',
'Añadir una foto (opcional)':'Add a photo (optional)','+ Añadir otro artículo':'+ Add another item','¿Cómo vas a pagar?':'How will you pay?','Marca uno o más métodos. Tu factura solo mostrará los que elijas.':'Tick one or more methods. Your invoice will only show the ones you choose.',
'Efectivo USD':'Cash USD','Efectivo CUP':'Cash CUP','Transferencia CUP':'Transfer CUP','Sin cargos adicionales':'No extra fees','Algo más que quieras decirnos (opcional)':'Anything else you want to tell us (optional)',
'Quiero que me detallen el peso de cada artículo en la factura de envío':'I want the weight of each item detailed on the shipping invoice','Si no la marcas, verás el peso total de tu paquete.':"If you don't tick it, you'll see your package's total weight.",
'Cancelar':'Cancel','Siguiente':'Next','Atrás':'Back','Ej.: Zapatillas deportivas':'E.g.: Running shoes','Mis direcciones':'My addresses',
'Guarda dónde quieres recibir tus pedidos. Al hacer un pedido eliges una, y la atiende la sucursal de esa provincia.':'Save where you want to receive your orders. When you place an order you pick one, and the branch in that province handles it.',
'Aún no tienes direcciones.':"You don't have any addresses yet.",'Completa «Mis datos» o añade una.':'Complete «My details» or add one.','+ Añadir dirección':'+ Add address','Volver a mi cuenta':'Back to my account','Editar':'Edit','Quitar':'Remove','Hacer principal':'Make main','Principal':'Main',
'Lo que viene':'Coming soon','Lo que ya puedes usar y en lo que estamos trabajando. Te avisamos en Novedades cuando algo nuevo esté listo.':"What you can already use and what we're working on. We'll tell you in News when something new is ready.",'✅ Ya disponible':'✅ Available now','⏳ En camino':'⏳ On the way',
'📍 Mis direcciones ':'📍 My addresses','🌍 Registro desde otros países':'🌍 Sign up from other countries','Tu país, su prefijo y tu bandera.':'Your country, its dialing code and your flag.','⭐ Niveles VIP, VIP Pro y Socio':'⭐ VIP, VIP Pro and Partner levels','Sube de nivel con tus compras y tus amigos activos.':'Level up with your purchases and your active friends.',
'⚖️ Peso detallado':'⚖️ Detailed weight','Pide el peso de cada artículo en tu factura de envío.':'Ask for each item’s weight on your shipping invoice.','🤝 Comisión para Socios':'🤝 Partner commission','Si eres Socio, ganas el 10% de la ganancia por las compras de tus amigos, en tu Fondo.':"If you're a Partner, you earn 10% of the profit from your friends' purchases, added to your Fund.",
'📱 Tus datos no se pierden':'📱 Your data is not lost','Registro, datos y pedidos a medias se conservan.':'Half-finished sign-ups, details and orders are kept.','🌐 App en inglés':'🌐 App in English','Cuenta → Idioma. Español e inglés, con sugerencia según tu país.':'Account → Language. Spanish and English, with a suggestion based on your country.',
'💬 Notas traducidas':'💬 Translated notes','Lo que escribas en otro idioma llega traducido a la tienda.':'What you write in another language reaches the store translated.','💳 Pagos desde el extranjero':'💳 Payments from abroad','PayPal primero, y quién paga por ti en Cuba.':'PayPal first, and who pays for you in Cuba.',
'🔦 Tutorial guiado':'🔦 Guided tutorial','La app te enseña cada parte paso a paso.':'The app shows you each part step by step.','Mis datos':'My details','Provincia':'Province','Municipio':'Municipality','Reparto o barrio':'Neighborhood','Calle':'Street','Entre qué calles (o esquina)':'Between which streets (or corner)','Número de la casa':'House number','Código postal':'Postal code','Opcional':'Optional',
'¿Cómo te gusta que te llamemos? (apodo)':'What should we call you? (nickname)','Correo':'Email','Guardar mis datos':'Save my details','📱 Mi teléfono':'📱 My phone','Pedir cambio de teléfono':'Request phone change','Teléfono nuevo':'New phone','¿Por qué lo cambias?':'Why are you changing it?','Enviar solicitud':'Send request','Tu municipio':'Your municipality',
'Es dinero que dejaste en la tienda. Se descuenta cuando lo aplican a una factura.':'This is money you left with the store. It is deducted when applied to an invoice.','Aún no hay movimientos.':'No activity yet.','Volver a pagos':'Back to payments',
'Cada amigo que traes te da premios, y él también gana uno de bienvenida.':'Every friend you bring earns you rewards, and they get a welcome reward too.','Amigos':'Friends','Activos':'Active','Bonos para usar':'Bonuses to use','Tu descuento':'Your discount','Invitar por WhatsApp':'Invite on WhatsApp','Copiar mi enlace':'Copy my link','💰 Qué ganas':'💰 What you earn',
'🏅 Niveles y requisitos':'🏅 Levels and requirements','Activo':'Active','Ventajas de los Socios':'Partner perks','⭐ Programa VIP':'⭐ VIP program','Ventajas:':'Perks:','Mis solicitudes':'My requests','Aún no has enviado solicitudes.':"You haven't sent any requests yet.",'Cuéntanos qué quieres y te respondemos aquí.':"Tell us what you want and we'll reply here.",
'Volver a mis pedidos':'Back to my orders','Tus regalos':'Your gifts','Volver al inicio':'Back to home','Personalizar mi app':'Customize my app','Tema':'Theme','Claro':'Light','Oscuro':'Dark','Automático':'Automatic','Color':'Color','Fondo':'Background','Suave':'Soft','Liso':'Plain','Puntos':'Dots',
'Tamaño de letra':'Font size','Pequeña':'Small','Normal':'Normal','Grande':'Large','Enorme':'Huge','Tipo de letra':'Font','Estándar':'Standard','Elegante':'Elegant','Redonda':'Rounded','Estilo':'Style','Negrita':'Bold','Cursiva':'Italic','Mi perfil':'My profile','Así te saludará la app':'This is how the app will greet you',
'Cómo quieres que te llamemos':'What should we call you','Un emoji para tu saludo':'An emoji for your greeting','Al abrir la app':'When opening the app','Mis paneles':'My panels','Moneda principal':'Main currency','Así se ve':'Preview','Volver a lo de siempre':'Reset to default','Listo':'Done',
'Cambiar mi PIN':'Change my PIN','Poner mi propio PIN':'Set my own PIN','PIN actual':'Current PIN','PIN nuevo (6 números)':'New PIN (6 digits)','Repite el PIN nuevo':'Repeat the new PIN','Guardar PIN':'Save PIN','Volver':'Back','Estás usando el PIN que te dio la tienda.':"You're using the PIN the store gave you.",
'Entra con tu número de teléfono y el PIN que te dio la tienda.':'Log in with your phone number and the PIN the store gave you.','Teléfono':'Phone','PIN (6 números)':'PIN (6 digits)','Entrar':'Log in','Si olvidaste tu PIN, pide uno nuevo a la tienda.':'If you forgot your PIN, ask the store for a new one.','Aún no tengo cuenta: registrarme':"I don't have an account yet: sign up",
'¡Bienvenido a la tienda!':'Welcome to the store!','Te llevamos tus compras de tiendas online (Amazon, Shein, Temu y más) hasta tu casa en Cuba, y te mantenemos al tanto de cada paso.':'We bring your online purchases (Amazon, Shein, Temu and more) to your home in Cuba, and keep you posted on every step.',
'Primero cuéntanos un poco de ti. Son 4 pasos cortos y quien te atiende aprobará tu cuenta.':"First, tell us a little about you. It's 4 short steps and the person assisting you will approve your account.",'Empezar':'Start','Ya tengo cuenta: entrar':'I already have an account: log in',
'Tus datos':'Your details','Nombre':'First name','Apellidos':'Last name','Apodo (opcional)':'Nickname (optional)','Teléfono (el de tu WhatsApp)':'Phone (your WhatsApp number)',
'Pedido tomado':'Order received','Comprado en tienda':'Bought at the store','En camino a la agencia':'On the way to the agency','En la agencia (Miami)':'At the agency (Miami)','En camino a Cuba':'On the way to Cuba','Recibido en Cuba':'Received in Cuba','Listo para entregar':'Ready for delivery','Entregado':'Delivered',
'⏳ Revisa tu factura':'⏳ Check your invoice','Acéptala o pide cambios':'Accept it or ask for changes','Última información:':'Last update:','Tus compras:':'Your purchases:',
'Cuba':'Cuba','Estados Unidos':'United States','España':'Spain','México':'Mexico','Canadá':'Canada','Panamá':'Panama','República Dominicana':'Dominican Republic','Perú':'Peru','Brasil':'Brazil','Belice':'Belize','Haití':'Haiti','Trinidad y Tobago':'Trinidad and Tobago','Francia':'France','Italia':'Italy','Alemania':'Germany','Reino Unido':'United Kingdom','Países Bajos':'Netherlands','Bélgica':'Belgium','Suiza':'Switzerland','Suecia':'Sweden','Rusia':'Russia','Ucrania':'Ukraine','Japón':'Japan','Corea del Sur':'South Korea','Emiratos Árabes':'United Arab Emirates','Turquía':'Turkey','Sudáfrica':'South Africa','Otro país':'Other country'
,
"Tenemos una forma nueva de guardar tu dirección. Toma 1 minuto y así tus pedidos llegan bien.":"We have a new way to save your address. It takes 1 minute and makes sure your orders arrive right.",
"👋 Conoce cómo cuidamos tus datos":"👋 See how we protect your data",
"Es corto y claro. Léelo cuando quieras":"It's short and clear. Read it whenever you like",
"Archivo (Leídas)":"Archive (Read)",
"Artículo 1":"Item 1",
"Información de pago de":"Payment information for",
"Todavía no tienes invitados.":"You have no invited friends yet.",
"Todavía no tienes invitados. Comparte tu enlace y aquí los verás.":"You have no invited friends yet. Share your link and you'll see them here.",
"Díselo a la tienda y te felicitamos ese día. El año es opcional. Una vez guardado no se puede cambiar por tu cuenta (para que los regalos sean justos para todos).":"Tell the store and we'll greet you that day. The year is optional. Once saved it can't be changed from your account (so gifts are fair for everyone).",
"Si cambias la dirección de un pedido que ya está en camino, avísanos por «Cuenta» y la tienda lo confirma.":"If you change the address of an order that is already on its way, let us know from «Account» and the store will confirm it.",
"Con esta información te llevamos los pedidos hasta tu puerta. Lo marcado con":"With this information we bring your orders to your door. Items marked with",
"Tu nombre y tu cumpleaños los cambia la tienda si te equivocaste (pídelo en Cuenta).":"The store can change your name and birthday if you made a mistake (ask in Account).",
"Es con lo que entras a tu cuenta, por eso un cambio lo revisa la tienda.":"It's what you log in with, so the store reviews any change.",
"Ej: entre 5ta y 6ta":"E.g.: between 5th and 6th",
"Ej: cambié de línea":"E.g.: I changed carrier",
"Ej: Calle Maceo":"E.g.: Maceo Street",
"Ej: Reparto Lenin, Centro":"E.g.: Lenin district, Centro",
"Ej: 123, o 45-B":"E.g.: 123, or 45-B",
"Ej: Ani":"E.g.: Ani",
"Ej: Ana María":"E.g.: Ana María",
"Ej: Pérez Gómez":"E.g.: Pérez Gómez",
"Ej: Anita":"E.g.: Anita",
"10% de descuento en su primer pedido, o 5% en el pedido y 5% en el envío con delivery gratis.":"10% off their first order, or 5% off the order and 5% off shipping with free delivery.",
"por cada amigo que paga su primera factura.":"for each friend who pays their first invoice.",
"Tú: bono de 5%":"You: 5% bonus",
"Tu amigo:":"Your friend:",
"El bono sirve en una factura de pedido o de envío, la que tú elijas. Se usa 1 solo premio por factura.":"The bonus works on an order or shipping invoice, whichever you choose. Only 1 reward is used per invoice.",
"Un amigo está":"A friend is",
"si tiene una compra pagada en los últimos 30 días.":"if they have a paid purchase in the last 30 days.",
"5 compras pagadas (de cualquier monto) y 5 amigos activos. Te invitamos al programa VIP.":"5 paid purchases (any amount) and 5 active friends. We invite you to the VIP program.",
"10 compras pagadas y 10 amigos activos. Una tarifa todavía mejor.":"10 paid purchases and 10 active friends. An even better rate.",
"15 compras pagadas y 15 amigos activos. Te hacemos Socio de la tienda, con beneficios especiales que te contamos al llegar.":"15 paid purchases and 15 active friends. We make you a Partner of the store, with special perks we'll tell you about when you get there.",
"Socio:":"Partner:",
"Un bono por cada compra pagada de tus amigos.":"A bonus for every paid purchase by your friends.",
"Delivery gratis en Cuba (la tienda te dice cuántas veces).":"Free delivery in Cuba (the store tells you how many times).",
"Tarifa por libra preferencial.":"Preferential rate per pound.",
"Atención directa y prioridad máxima, con sesión con el CEO incluida.":"Direct service and top priority, including a session with the CEO.",
"Eres de los primeros en enterarte de ofertas y servicios nuevos, y tu voto cuenta más en las encuestas.":"You're among the first to hear about new offers and services, and your vote counts more in surveys.",
"Insignia «★ Socio», tu nombre en el muro de socios si quieres y un regalo de la tienda cada año.":"«★ Partner» badge, your name on the partners wall if you wish, and a gift from the store every year.",
"Tu enlace de invitación con un premio mejor para quien invites.":"Your invitation link with a better reward for whoever you invite.",
"Y por tus amigos activos también ganas descuento en tus facturas:":"You also earn a discount on your invoices for your active friends:",
"10 amigos activos:":"10 active friends:",
"15 o más amigos activos:":"15 or more active friends:",
"5% de descuento en tus facturas de pedido y de envío, mientras mantengas los 10 activos.":"5% off your order and shipping invoices, as long as you keep the 10 active.",
"10% de descuento en tus facturas de pedido y de envío, mientras los mantengas.":"10% off your order and shipping invoices, as long as you keep them.",
"Si te corresponden varios premios en una factura, se aplica solo el mayor.":"If several rewards apply to one invoice, only the largest is used.",
"Tarifas más económicas para los envíos.":"Lower shipping rates.",
"Acceso a información más detallada sobre tus pedidos, envíos, estados de la cuenta y demás servicios.":"Access to more detailed information about your orders, shipments, account statements and other services.",
"Prioridad a la hora de revisar y realizar tus pedidos.":"Priority when reviewing and processing your orders.",
"Prioridad de entrega a la hora de distribuir cada pedido.":"Delivery priority when distributing each order.",
"Atención VIP y reservación de sesiones de conversación e intercambio con el CEO del negocio sobre las dudas y/o problemas existentes.":"VIP service and booking of conversation sessions with the CEO about any questions or problems.",
"Todavía no tienes regalos. ¡Pronto habrá sorpresas!":"You don't have any gifts yet. Surprises are coming soon!",
"El valor es simbólico.":"The value is symbolic.",
"Los cambios se ven al instante. Se guardan en tu cuenta, así que te siguen a cualquier teléfono.":"Changes show instantly. They're saved to your account, so they follow you to any phone.",
"El primero es el dorado clásico.":"The first one is the classic gold.",
"Elige qué ves en tu Inicio. Puedes volver a activarlos aquí cuando quieras.":"Choose what you see on your Home. You can turn them back on here whenever you like.",
"Cliente VIP":"VIP client",
"Aviso de novedades":"News notice",
"Tus solicitudes":"Your requests",
"Botón de WhatsApp":"WhatsApp button",
"Sonido en los avisos":"Notification sound",
"Eliminar las archivadas después de":"Delete archived after",
"7 días":"7 days",
"30 días":"30 days",
"90 días":"90 days",
"Las novedades que no has leído nunca se mueven solas.":"News you haven't read never move on their own.",
"Se muestra primero en lo que debes y en tus facturas.":"Shown first in what you owe and on your invoices.",
"Tu pedido está en camino":"Your order is on its way",
"Hace 15 minutos":"15 minutes ago",
"Botón de ejemplo":"Example button",
"🌐 Otro país":"🌐 Other country",
"Tus datos":"Your details",
"Faltan":"Missing",
"Falta":"Missing",
"Idioma":"Language"
,
"Panel de Socio":"Partner panel",
"Cliente VIP":"VIP client",
"Cliente VIP Pro":"VIP Pro client",
"Tu tarifa por libra":"Your rate per pound",
"Tu beneficio por amigos activos":"Your benefit for active friends",
"Tus ventajas de Socio":"Your Partner perks",
"Y las del programa VIP":"And the VIP program perks",
"Tus ventajas":"Your perks",
"Elige cómo quieres que te premiemos por tus amigos. Solo cuenta una opción a la vez y puedes cambiarla cuando quieras.":"Choose how you want to be rewarded for your friends. Only one option counts at a time and you can change it whenever you like.",
"Ganas el 10% de la ganancia que dejan las compras de tus amigos, en tu Fondo. Se acredita unos días después de que ellos pagan.":"You earn 10% of the profit your friends' purchases bring, in your Fund. It's credited a few days after they pay.",
"5% con 10 amigos activos y 10% con 15, en tus facturas de pedido y de envío.":"5% with 10 active friends and 10% with 15, on your order and shipping invoices.",
"Panel VIP / Socio":"VIP / Partner panel",
"Aquí verás tu ahorro en cuanto hagas un envío.":"You'll see your savings here as soon as you make a shipment.",
"Pregunta a la tienda por tus ventajas.":"Ask the store about your perks.",
"Por libra":"Per pound",
"Por libra (normal)":"Per pound (normal)",
"Tiempo promedio":"Average time",
"Te lo confirmamos":"We'll confirm it",
"Tu tarifa de Socio":"Your Partner rate",
"Tu tarifa VIP":"Your VIP rate",
"Tu tarifa VIP Pro":"Your VIP Pro rate",
"Tarifas y tiempos de envío":"Shipping rates and times",
"Pagará alguien en Cuba":"Someone in Cuba will pay",
"Si otra persona va a pagar tu pedido en Cuba, dinos quién es y cómo pagará. Nos ponemos de acuerdo con esa persona.":"If someone else will pay for your order in Cuba, tell us who they are and how they will pay. We'll arrange it with them.",
"Nombre y apellidos de quien paga":"Full name of the person paying",
"Su teléfono en Cuba":"Their phone in Cuba",
"¿Cómo pagará?":"How will they pay?",
"Nota (opcional)":"Note (optional)",
"¿Pagó otra persona? Escribe su nombre (opcional)":"Did someone else pay? Write their name (optional)",
"PayPal: correo desde el que pagaste":"PayPal: email you paid from",
"Titular de esa cuenta":"Account holder",
"¿Cómo lo enviaste?":"How did you send it?",
"Instantáneo (PayPal cobra comisión)":"Instant (PayPal charges a fee)",
"Transferencia de 3 días (sin comisión)":"3-day transfer (no fee)",
"Método de envío que prefieres":"Shipping method you prefer",
"Que decida la tienda":"Let the store decide",
"Es solo tu preferencia: la tienda te confirma el método y el precio al enviarte la factura.":"This is only your preference: the store confirms the method and price when it sends your invoice.",
"Aéreo Express":"Air Express",
"Aéreo Carga":"Air Cargo",
"Marítimo":"Sea freight",
"¿Te invitó alguien? Su teléfono (opcional)":"Did someone invite you? Their phone (optional)",
"Si alguien te recomendó la tienda, escribe su número y se lo agradecemos. Si no, déjalo vacío.":"If someone recommended the store, write their number and we'll thank them. If not, leave it empty.",
"¡Bienvenido a Scandell's Store!":"Welcome to Scandell's Store!",
"Te enseñamos la app en menos de un minuto. Puedes salir cuando quieras y volver a verlo desde Cuenta.":"We'll show you the app in under a minute. You can leave anytime and watch it again from Account.",
"Haz un pedido":"Place an order",
"Pega el enlace de lo que quieres comprar y nosotros lo compramos y te lo llevamos. Aquí empieza todo.":"Paste the link of what you want to buy and we buy it and bring it to you. Everything starts here.",
"Tus pedidos":"Your orders",
"Aquí ves cada pedido: si lo compramos, dónde va y cuándo llega. También tus facturas.":"See each order here: whether we bought it, where it is and when it arrives. Your invoices too.",
"Lo que debes, cómo pagarlo y el aviso de «ya pagué». Si pagas de más o de menos, lo resolvemos ahí mismo.":"What you owe, how to pay it and the \"I already paid\" notice. If you pay too much or too little, we sort it out right there.",
"Cada cambio en tus pedidos y las noticias de la tienda llegan aquí (y como aviso al teléfono en la app de Android).":"Every change to your orders and the store's news arrive here (and as a phone alert in the Android app).",
"Tu cuenta":"Your account",
"Tus datos y direcciones, el idioma, tu PIN y «Invita y gana» para recomendar la tienda.":"Your details and addresses, language, PIN and \"Invite and earn\" to recommend the store.",
"¡Listo!":"All set!",
"Ya conoces lo básico. Cuando quieras repetirlo: Cuenta → «Ver el tutorial».":"You now know the basics. To repeat it anytime: Account → \"Watch the tutorial\".",
"Saltar":"Skip",
"Empezar":"Start",
"Entendido":"Got it",
"Ver el tutorial":"Watch the tutorial",
"Un paseo rápido por la app":"A quick tour of the app",
"Inicio más limpio":"Cleaner home",
"Menos cosas a la vista y un solo botón dorado por pantalla.":"Fewer things on screen and one gold button per screen.",
"Sucursal más cercana":"Nearest branch",
"Te sugerimos la sucursal de tu municipio.":"We suggest the branch in your municipality.",
"Tutorial guiado":"Guided tutorial",
"Un paseo rápido por la app al entrar por primera vez; lo repites desde Cuenta.":"A quick tour of the app the first time you log in; repeat it from Account.",
"Método de envío":"Shipping method",
"Eliges el que prefieres al hacer tu pedido.":"You pick your preferred one when you place your order.",
"Notas traducidas":"Translated notes"
};
const ENP=[[/^Tasa: 1 USD = ([\d.,]+) CUP\.(.*?)( Tasa fijada al registrar tu primer pago\.| Puede cambiar hasta que pagues; al pagar queda fija\.)?$/,(m,r,x,t)=>'Rate: 1 USD = '+r+' CUP.'+(x||'')+(t?(/fijada/.test(t)?' Rate locked when your first payment was registered.':' It may change until you pay; once you pay it is locked.'):'')],[/^Lo que has ahorrado con tu tarifa (.+)$/,'What you have saved with your $1 rate'],[/^Precio normal: (.+)$/,'Normal price: $1'],[/^Eres (.+) desde el (.+)\.$/,'You have been $1 since $2.'],[/^💰 Comisión del (\d+)%( · elegida)?$/,(m,n,e)=>'💰 Commission of '+n+'%'+(e?' · chosen':'')],[/^🏷️ Descuento en tus facturas( · elegido)?$/,(m,e)=>'🏷️ Discount on your invoices'+(e?' · chosen':'')],[/^Hola, (.+)$/,'Hello, $1'],[/^(\d+) facturas? por revisar$/,(m,n)=>n+(n==='1'?' invoice':' invoices')+' to review'],[/^Llevas (\d+) de (\d+) compras y (\d+) de (\d+) amigos activos\.$/,'You have $1 of $2 purchases and $3 of $4 active friends.'],[/^Te faltan (\d+)\.$/,'You need $1 more.'],[/^Paso (\d+) de (\d+)$/,'Step $1 of $2'],[/^Versión (.+)$/,'Version $1'],[/^Última información: (.+)$/,'Last update: $1'],[/^(\d+) direcciones de entrega$/,'$1 delivery addresses'],[/^La atiende: (.+)$/,'Handled by: $1'],[/^Lo atiende: (.+)$/,'Handled by: $1'],[/^Tus amigos \((\d+)\)$/,'Your friends ($1)'],[/^Tus compras: (\d+)$/,'Your purchases: $1']];
function trStr(s){
 if(LANG!=='en'||!s)return s;
 const t=s.trim();if(!t)return s;
 let r=EN[t];
 if(r===undefined)for(const [p,v] of ENP){if(p.test(t)){r=t.replace(p,v);break}}
 if(r===undefined&&/\(\+\d*\)$/.test(t)){r=t.replace(/ ([^()]+?) \(\+/,(m,n)=>' '+(EN[n]||n)+' (+')}
 if(r===undefined||r===t)return s;
 return s.replace(t,r)
}
const TRATTR=['placeholder','title','aria-label'];
function trNode(n){
 if(LANG!=='en'||!n)return;
 if(n.nodeType===3){const p=n.parentNode;if(p&&/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName))return;const v=trStr(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;return}
 if(n.nodeType!==1||/^(SCRIPT|STYLE)$/.test(n.nodeName))return;
 for(const a of TRATTR){const v=n.getAttribute(a);if(v){const r=trStr(v);if(r!==v)n.setAttribute(a,r)}}
 for(const c of n.childNodes)trNode(c)
}
function setLang(l){try{localStorage.setItem(LANGK,l==='en'?'en':'es');localStorage.setItem(LANGNO,'1')}catch(e){}location.reload()}
/* ¿conviene ofrecer el inglés? (país elegido o idioma del teléfono) */
const HISPANO=['CU','ES','MX','AR','CO','CL','PE','VE','EC','UY','PY','BO','CR','PA','DO','GT','HN','SV','NI','PR'];
function langSuggest(pais){
 if(LANG==='en')return false;
 try{if(localStorage.getItem(LANGNO))return false}catch(e){}
 const nav=(navigator.languages||[navigator.language||'es']).map(x=>String(x).toLowerCase());
 const porPais=pais&&!HISPANO.includes(pais);
 return porPais||(nav.length&&nav[0].startsWith('en'))
}
function langBanner(pais){
 const old=document.getElementById('langban');if(old)old.remove();
 if(!langSuggest(pais))return;
 const d=document.createElement('div');d.id='langban';d.className='card';d.style.cssText='margin:0 0 12px;border:2px solid var(--gold)';
 d.innerHTML='<b>🌐 ¿Prefieres la app en inglés? / Prefer the app in English?</b><small>Detectamos que podrías usar inglés. / We noticed you might use English.</small><div class="row" style="margin-top:8px"><button type="button" class="gold" id="langen">Switch to English</button><button type="button" id="langes">Seguir en español</button></div>';
 const a=document.getElementById('app');a.insertBefore(d,a.firstChild);
 document.getElementById('langen').onclick=()=>setLang('en');
 document.getElementById('langes').onclick=()=>{try{localStorage.setItem(LANGNO,'1')}catch(e){}d.remove()};
}
if(LANG==='en'){
 document.documentElement.lang='en';
 const start=()=>{
  trNode(document.body);document.title=trStr(document.title);
  let busy=false;new MutationObserver(ms=>{if(busy)return;busy=true;for(const m of ms){if(m.type==='characterData')trNode(m.target);else m.addedNodes.forEach(trNode)}busy=false}).observe(document.body,{childList:true,subtree:true,characterData:true});
 };
 if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
}
