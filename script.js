"use strict";

const memories = [
  {
    tag: "MEMORIA 01 · EL COMIENZO",
    title: "El día que por fin te conocí",
    text:
      "Tu nombre ya me resultaba familiar, pero el 7 de junio por fin conocí a la persona detrás de él. Me acuerdo de verte junto a mi hermana y mi papá, con el pelo brillante, una sonrisa preciosa y esa carita medio sonsa que me hizo pensar que contigo me iba a reír por horas. Te saludé con un besito en el cachete y, aunque hablamos poquito, ya tenías toda mi atención. Mientras me enseñabas aquel TikTok, yo miraba tus manos, tu cara y tu sonrisa mucho más que la pantalla. Normalmente habría pensado demasiado antes de pedirte tu Instagram, pero contigo no quería perder la oportunidad. Aún no sabía cuánto ibas a significar para mí; solo sabía que quería volver a verte.",
    item: "UN PRIMER BESO EN LA MEJILLA",
    caption: "El día en que todo comenzó.",
    futurePanel: "07 JUN",
    futureSubtext: "EL PRIMER BESITO EN EL CACHETE",
    date: "07/06/2026",
    song: {
      file: "music-01.mp3",
      title: "So High School — Taylor Swift · desde 0:42",
      start: 42,
    },
  },
  {
    tag: "MEMORIA 02 · PRIMERA PELÍCULA",
    title: "Nuestra primera película",
    text:
      "Ver Toy Story 5 contigo hizo que nuestra primera película ya fuera especial, pero esa salida terminó dándonos todavía más. Entre la pantalla, la canción de Taylor Swift al final y la máquina del cine, aparecieron Miko y Fugi. Los gané sin imaginar que terminarían convirtiéndose en nuestros primeros hijos y en una parte tan nuestra. La película terminó, pero salimos de ahí con dos recuerdos que todavía nos acompañan.",
    item: "NUESTROS PRIMEROS HIJOS",
    caption: "Toy Story 5 y el día que Miko y Fugi se volvieron parte de nuestra historia.",
    photos: [
      { file: "photo-02a", caption: "Nuestra primera película juntos: Toy Story 5." },
      { file: "photo-02b", caption: "La sorpresa al final: una canción de Taylor Swift." },
      { file: "photo-02c", caption: "Fugi, uno de nuestros primeros hijos." },
      { file: "photo-02d", caption: "Miko, completando nuestra primera pequeña familia." },
    ],
    song: {
      file: "music-02.mp3",
      title: "I Knew It, I Knew You — Taylor Swift · desde 1:12",
      start: 72,
    },
  },
  {
    tag: "MEMORIA 03 · BUENAS NOCHES",
    title: "Dormir contigo",
    text:
      "Una de mis partes favoritas del día es irme a dormir contigo en llamada. Me encanta que seas lo último que veo antes de cerrar los ojos y lo primero que encuentro cuando despierto. Aunque por ahora tengamos una pantalla entre nosotros, se siente bonito poder compartir hasta nuestros momentos más tranquilos. Muchas veces me imagino cómo sería tenerte acurrucada a mi lado, abrazarte hasta quedarnos dormidos y despertar todavía cerquita de ti. Por ahora, nuestras videollamadas nos permiten sentirnos un poquito más cerca, pero pienso muy seguido en el día en que ya no necesitemos una pantalla para dormir juntos.",
    item: "NUESTRAS BUENAS NOCHES",
    caption: "Lo último que veo al dormir y lo primero que quiero encontrar al despertar.",
    preservePhotos: true,
    photos: [
      { file: "photo-03a", caption: "Dormir contigo, incluso desde lejos." },
      { file: "photo-03b", caption: "Despertar y encontrarte todavía en la llamada." },
      { file: "photo-03c", caption: "Compartiendo hasta nuestros momentos más tranquilos." },
      { file: "photo-03d", caption: "Por ahora una pantalla; algún día, abrazados." },
    ],
    song: {
      file: "music-03.mp3",
      title: "Me Gustas Natural — Eladio Carrión ft. Rels B · desde 0:24",
      start: 24,
    },
  },
  {
    tag: "MEMORIA 04 · SPA A DISTANCIA",
    title: "Mascarillas juntos",
    text:
      "Nunca pensé que iba a estar tan embobado por alguien como tú. Yo, el menos probable de ponerse una mascarilla, ahora termino poniéndomela feliz con tal de verte sonreír y de que podamos vernos cute juntos. Puede parecer algo pequeño o medio sonso, pero son de esos momentos que después se me vienen a la cabeza y me hacen sonreír solo. Me encanta que quieras hacer estas cosas conmigo y que, incluso desde lejos, encontremos maneras de compartir un momento y hacerlo nuestro. Contigo hasta ponerme una mascarilla termina convirtiéndose en un recuerdo que quiero guardar.",
    item: "MOMENTO CUTE DESBLOQUEADO",
    caption: "Una mascarilla, dos pantallas y otro recuerdo completamente nuestro.",
    preservePhotos: true,
    photos: [
      { file: "photo-04a", caption: "Nuestra pequeña sesión de mascarillas a distancia." },
      { file: "photo-04b", caption: "Los dos viéndonos cute juntos." },
    ],
    song: {
      file: "music-04.mp3",
      title: "Dancing With Our Hands Tied — Taylor Swift · desde 1:27",
      start: 87,
    },
  },
  {
    tag: "MEMORIA 05 · LAS FLORES",
    title: "Las primeras flores",
    text:
      "Este fue el primer día que pude darte flores. Quería que recibieras algo casi tan hermoso como tú y, sobre todo, que nunca olvidaras que eres alguien que merece todos los detalles bonitos del mundo. Me hubiera encantado estar ahí para entregártelas, ver tu carita al recibirlas y abrazarte después. Sé que estamos lejos, pero cuando alguien vale tanto la pena, la distancia se siente un poquito menos grande. Y tú, Kiomi, vales cada kilómetro que nos separa. Te quiero.",
    item: "UN RAMO PARA MI PRINCESA",
    caption: "Las primeras flores que te di y una sonrisa que hizo valer toda la distancia.",
    preservePhotos: true,
    photos: [
      { file: "photo-05a", caption: "Tu sonrisa con las primeras flores que te di." },
      { file: "photo-05b", caption: "La forma tan bonita en que mirabas cada flor." },
      { file: "photo-05c", caption: "El momento en que el ramo llegó hasta ti." },
    ],
    song: {
      file: "music-05.mp3",
      title: "Especial — Eladio Carrión · desde 0:11",
      start: 11,
    },
  },
  {
    tag: "MEMORIA 06 · TUS REGALITOS",
    title: "Pedacitos de ti",
    text:
      "El día que recibí tus regalitos fue uno de esos días que se me quedaron marcados para siempre. No estaba acostumbrado a recibir un cariño así: tan pensado, tan paciente y lleno de intención. Saber que te tomaste el tiempo de escribir, crear y elegir cada detalle pensando en mí me hizo sentir querido de una manera que no sabía cuánto necesitaba. No sentí que solamente estaba abriendo regalos; sentí que estaba recibiendo pedacitos de ti, de tu tiempo y de todo el cariño que me tienes. Fue tan hermoso que quizás se me escapó una lagrimita, pero no le digas a nadie. Estoy eternamente agradecido por lo que tenemos, por la forma tan bonita en que me quieres y, sobre todo, por la persona increíble que eres. Voy a cuidar cada uno de estos regalos con muchísimo cariño porque vienen de ti y porque me recuerdan la suerte que tengo de haberte encontrado.",
    item: "AMOR EN CADA DETALLE",
    caption: "No fueron solamente regalos; fueron pedacitos de ti que llegaron hasta mí.",
    preservePhotos: true,
    photos: [
      { file: "photo-06a", caption: "Tus regalitos conmigo desde el primer momento." },
      { file: "photo-06b", caption: "Cada palabra, beso y detalle hecho pensando en mí." },
      { file: "photo-06c", caption: "Una foto tuya que ahora puedo tener cerquita." },
    ],
    song: {
      file: "music-06.mp3",
      title: "Sweet Nothing — Taylor Swift · desde 0:42",
      start: 42,
    },
  },
  {
    tag: "MEMORIA 07 · DINNER DATE",
    title: "Nuestra dinner date",
    text:
      "La vida se empeñó en complicarnos un poquito esta cita y tuvimos que esperarla más de lo que queríamos, pero cuando por fin pudimos hacerla juntos, se sintió todavía más especial. Tú te pusiste guapísima y yo también intenté ponerme guapo, aunque después terminé con la camiseta de la U porque claramente tenía que representar. Me encantó poder cenar contigo, verte sonreír y compartir algo tan sencillo como si no existieran kilómetros entre nosotros. Eres la hincha número uno de mi corazón y también la única que lo tiene completo. Me hace feliz saber que te tengo a ti para enfrentar el mundo, reírnos cuando la vida se complica y, poco a poco, volverte crema. Si es contigo, hasta la distancia se siente como un partido que podemos ganar juntos.",
    item: "CENA PARA DOS A DISTANCIA",
    caption: "Una cena, un partido de la U y la hincha número uno de mi corazón.",
    preservePhotos: true,
    photos: [
      { file: "photo-07a", caption: "Nuestra dinner date con la U acompañándonos." },
      { file: "photo-07b", caption: "Cenando juntos como si la distancia no existiera." },
    ],
    song: {
      file: "music-07.mp3",
      title: "King of My Heart — Taylor Swift · desde 0:34",
      start: 34,
    },
  },
  {
    tag: "MEMORIA 08 · NUESTRO FUTURO",
    title: "Nuestro futuro",
    text:
      "Estas páginas llegan hasta aquí por ahora, pero lo nuestro no. Todavía nos quedan demasiados momentos por vivir, llamadas que hacer, lugares que conocer, abrazos pendientes y recuerdos que aún no sabemos que se convertirán en nuestros favoritos. No puedo enseñarte una foto de todo lo que viene, pero sí puedo decirte que quiero seguir llenando páginas contigo, una detrás de otra.",
    item: "HISTORIA EN PROGRESO",
    caption: "Todavía nos quedan demasiadas páginas por escribir juntos.",
    futurePanel: "NUESTRO FUTURO",
    futureSubtext: "SIGUIENTE CAPÍTULO CARGANDO...",
    song: {
      file: "music-08.mp3",
      title: "You Belong With Me — Taylor Swift · desde 2:27",
      start: 147,
      continuousGroup: "future",
    },
  },
{
  "tag": "MEMORIA 09 · LAS FLORES",
  "title": "Las flores que tenía pendientes",
  "date": "Fotos del 09/10/2026",
  "text": "El Día de las Flores Amarillas quería mandarte flores, pero en ese momento no me alcanzaba. Me quedé con las ganas hasta que pude enviártelas. Y luego me mandaste estas fotos con tu blusita amarilla, sonriendo al lado de los lirios. Se me quedó grabada tu carita, amor. Qué ganas de haber estado ahí para dártelas yo y robarte un besito de paso.",
  "item": "UN RAMITO PARA TI",
  "caption": "Toca una foto para verla completa.",
  "photos": [
    {
      "file": "photo-09a",
      "caption": "Tú con tu blusita amarilla y el ramito detrás."
    },
    {
      "file": "photo-09b",
      "caption": "Tu sonrisita entre los lirios."
    }
  ],
  "preservePhotos": true,
  "song": {
    "file": "music-05.mp3",
    "title": "Especial — Eladio Carrión",
    "start": 11
  }
},
{
  "tag": "MEMORIA 10 · THE ERAS TOUR",
  "title": "Tu Taylor y tú",
  "date": "06/10/2026",
  "text": "Esa noche pusimos The Eras Tour y ahí estábamos los dos con nuestros audífonos, cada uno en su cuadrito. Me gusta ver contigo las cosas que te emocionan. Hasta con Taylor ocupando casi toda la pantalla, yo igual volteaba al cuadrito de arriba para mirarte a ti, mi Swiftie hermosa.",
  "item": "UNA CITA CON TAYLOR",
  "caption": "Toca una foto para verla completa.",
  "photos": [
    {
      "file": "photo-10a",
      "caption": "The Eras Tour en nuestra llamada."
    }
  ],
  "preservePhotos": true,
  "song": {
    "file": "music-01.mp3",
    "title": "So High School — Taylor Swift",
    "start": 42
  }
},
{
  "tag": "MEMORIA 11 · NUESTRAS CARITAS",
  "title": "Nuestra cabina de fotos",
  "date": "22/11/2026",
  "text": "Mira nuestras caras, bebé. A las dos de la mañana intentando que nos salga un corazoncito con las manos y luego haciendo puras sonseras. Y tenía que guardar la de las mascarillas también, porque hasta con media cara tapada encontramos cómo mandarnos un besito. Qué rico poder hacer el ridículo contigo y que encima quede tan bonito en fotos.",
  "item": "UN CORAZÓN ENTRE DOS",
  "caption": "Toca una foto para verla completa.",
  "photos": [
    {
      "file": "photo-11a",
      "caption": "El corazoncito que armamos entre los dos."
    },
    {
      "file": "photo-11b",
      "caption": "Las caras que hicimos de madrugada."
    },
    {
      "file": "photo-11c",
      "caption": "Mascarillas, lentes y un besito."
    }
  ],
  "preservePhotos": true,
  "song": {
    "file": "music-06.mp3",
    "title": "Sweet Nothing — Taylor Swift",
    "start": 42
  }
},
{
  "tag": "MEMORIA 12 · BULDAK",
  "title": "Nuestro primer Buldak juntos",
  "date": "10/10/2026",
  "text": "Me da ternura esta captura porque parecemos dos niños enseñándose lo que hay en su plato. Tú acercando tu bowl a la cámara y yo en mi cuadrito con mis huevitos, posando como si hubiera preparado un banquete. Cuando nos toque repetirlo en la misma mesa, te guardaré un poquito del mío para que me digas a cuál de los dos le quedó más rico.",
  "item": "DOS PLATOS DE BULDAK",
  "caption": "Toca una foto para verla completa.",
  "photos": [
    {
      "file": "photo-12a",
      "caption": "Nuestro primer Buldak juntos, cada uno con su platito."
    },
    {
      "file": "photo-12b",
      "caption": "Yo bien orgulloso de mi bowl, con besito incluido."
    }
  ],
  "preservePhotos": true,
  "song": {
    "file": "music-03.mp3",
    "title": "Me Gustas Natural — Eladio Carrión ft. Rels B",
    "start": 24
  }
},
{
  "tag": "MEMORIA 13 · BUENAS NOCHES",
  "title": "Dormiditos en llamada",
  "text": "En una foto me ganaste y en la otra me ganó el sueño a mí. Me da risa verme todo dormido y después verme en tu cuadrito mandándote un beso mientras tú abrazas tu almohada. Me encanta quedarme contigo hasta que a uno se le cierran los ojitos. Ya quiero darte ese beso de buenas noches en la frente y quedarme dormido ahí a tu lado.",
  "item": "UN BESITO DE BUENAS NOCHES",
  "caption": "Toca una foto para verla completa.",
  "photos": [
    {
      "file": "photo-13a",
      "caption": "Cuando el sueño me ganó a mí."
    },
    {
      "file": "photo-13b",
      "caption": "Tú dormidita y yo mandándote un besito."
    }
  ],
  "preservePhotos": true,
  "song": {
    "file": "music-06.mp3",
    "title": "Sweet Nothing — Taylor Swift",
    "start": 42
  }
},
{
  "tag": "MEMORIA 14 · SALCHIPAPAS Y NUGGETS",
  "title": "Salchipapas y nuggets",
  "text": "Me encanta que podamos hacer una cita de cualquier antojito. Un día hicimos salchipapas juntos y otro terminamos con nuggets y un M + K escrito con mayonesa. Bebé, ¿quién más iba a entender que hasta eso me iba a parecer romántico?",
  "item": "M + K CON MAYONESA",
  "caption": "Toca una foto para verla completa.",
  "photos": [
    {
      "file": "photo-14a",
      "caption": "Nuestras salchipapas."
    },
    {
      "file": "photo-14b",
      "caption": "Un nugget firmado con mayonesa."
    }
  ],
  "preservePhotos": true,
  "song": {
    "file": "music-06.mp3",
    "title": "Sweet Nothing — Taylor Swift",
    "start": 42,
    "continuousGroup": "little-memories"
  }
},
{
  "tag": "MEMORIA 15 · UN BESITO PARA TI",
  "title": "Un besito para ti",
  "text": "Ahí estás tú con esa sonrisita y yo en el cuadrito tratando de alcanzarte con un beso. Me sale solito cada vez que te veo así, mi amor. Cuando te tenga cerquita te voy a dar ese y todos los que se quedaron en la pantalla.",
  "item": "UN BESO DE CADA LADO",
  "caption": "Toca una foto para verla completa.",
  "photos": [
    {
      "file": "photo-15a",
      "caption": "Tú sonriendo y yo mandándote un beso."
    }
  ],
  "preservePhotos": true,
  "song": {
    "file": "music-06.mp3",
    "title": "Sweet Nothing — Taylor Swift",
    "start": 42,
    "continuousGroup": "little-memories"
  }
},
{
  "tag": "MEMORIA 16 · CINNAMOROLL, NUESTRO HIJO",
  "title": "Cinnamoroll, nuestro hijo",
  "text": "Miko y Fugi ya tienen hermanito. El día que conseguí a Cinnamoroll lo primero que quería era enseñarte a nuestro hijo con su coronita. Obvio que también le tocó su besito de bienvenida.",
  "item": "UN HIJITO CON CORONA",
  "caption": "Toca una foto para verla completa.",
  "photos": [
    {
      "file": "photo-16a",
      "caption": "Cinnamoroll con su coronita y un beso de papá."
    }
  ],
  "preservePhotos": true,
  "song": {
    "file": "music-06.mp3",
    "title": "Sweet Nothing — Taylor Swift",
    "start": 42,
    "continuousGroup": "little-memories"
  }
},
{
  "tag": "MEMORIA 17 · UN CORAZÓN DE BÍCEPS",
  "title": "Un corazón de bíceps",
  "text": "Mi amor, hasta para hacerme el fuerte termino haciendo un corazoncito para ti. Algún día te vas a reír de la pose en persona y ahí mismo te voy a jalar para darte un abrazo.",
  "item": "UN CORAZÓN PARA MI CHINITA",
  "caption": "Toca una foto para verla completa.",
  "photos": [
    {
      "file": "photo-17a",
      "caption": "Mi mejor intento de hacerte un corazón con el bíceps."
    }
  ],
  "preservePhotos": true,
  "song": {
    "file": "music-06.mp3",
    "title": "Sweet Nothing — Taylor Swift",
    "start": 42,
    "continuousGroup": "little-memories"
  }
},
{
  "tag": "MEMORIA 18 · UNA CITA PARA EL POSTRE",
  "title": "Una cita para el postre",
  "text": "Me encanta la foto en la que tienes la cucharita con la frambuesa y esa carita de felicidad. Quiero repetir esa cita contigo, amor. Escogemos el postre juntos y te prometo que voy a intentar dejarte la última cucharada.",
  "item": "UNA CUCHARADITA MÁS",
  "caption": "Toca una foto para verla completa.",
  "photos": [
    {
      "file": "photo-18a",
      "caption": "El postre con frambuesas."
    },
    {
      "file": "photo-18b",
      "caption": "Tu carita antes de probarlo."
    }
  ],
  "preservePhotos": true,
  "song": {
    "file": "music-06.mp3",
    "title": "Sweet Nothing — Taylor Swift",
    "start": 42,
    "continuousGroup": "little-memories"
  }
},
{
  "tag": "MEMORIA 19 · TU TALLARÍN SALTADO Y MI RAMEN",
  "title": "Tu tallarín saltado y mi ramen",
  "text": "Tú hiciste tallarín saltado y yo hice ramen. Todavía me da risa que en la foto los dos estemos levantando el tenedor y la cuchara para enseñarnos lo que cocinamos. La próxima quiero estar a tu lado para probar el tuyo antes de que acabes de servirlo.",
  "item": "DOS COCINAS, UNA CITA",
  "caption": "Toca una foto para verla completa.",
  "photos": [
    {
      "file": "photo-19a",
      "caption": "Tu tallarín saltado y mi ramen en el cuadrito."
    }
  ],
  "preservePhotos": true,
  "song": {
    "file": "music-06.mp3",
    "title": "Sweet Nothing — Taylor Swift",
    "start": 42,
    "continuousGroup": "little-memories"
  }
},
{
  "tag": "MEMORIA 20 · OTRO RAMITO PARA MI AMOR",
  "title": "Otro ramito para mi amor",
  "text": "Hace poquito volví a comprarte flores y me quedé mirando las dos fotos. En una tienes tu sonrisita y en la otra sacas la lengua como si supieras que esa iba a ser mi favorita. Qué ganas de tocar yo tu puerta la próxima vez, darte tus flores y verte hacer esa carita ahí mismo.",
  "item": "LIRIOS Y GERBERAS PARA TI",
  "caption": "Toca una foto para verla completa.",
  "photos": [
    {
      "file": "photo-20a",
      "caption": "Tú en la puerta con el ramo."
    },
    {
      "file": "photo-20b",
      "caption": "La otra carita que guardé de ese día."
    }
  ],
  "preservePhotos": true,
  "song": {
    "file": "music-06.mp3",
    "title": "Sweet Nothing — Taylor Swift",
    "start": 42,
    "continuousGroup": "little-memories"
  }
},
{
  "tag": "MEMORIA 21 · POPEYES",
  "title": "Popeyes juntitos",
  "text": "Mira tu carita con tus estrellitas y ese pollo bien bañado en salsa. Me gusta que hasta ir por Popeyes termine siendo una cita contigo. Cuando estemos en la misma mesa, pido salsita extra para los dos, porque ya sé cómo somos con eso.",
  "item": "SALSITA EXTRA PARA DOS",
  "caption": "El día que comimos Popeyes juntos.",
  "photos": [
    {
      "file": "photo-21a",
      "caption": "Mi chinita con sus estrellitas y su pollito."
    }
  ],
  "preservePhotos": true,
  "song": {
    "file": "music-06.mp3",
    "title": "Sweet Nothing — Taylor Swift",
    "start": 42
  }
},
{
  "tag": "MEMORIA 22 · UN BESITO",
  "title": "Se te cayó el celular",
  "text": "Me encanta que en nuestras llamadas hasta la gravedad tenga algo que ver con los dos. Se le resbala el celular a uno y ya sabemos lo que toca. A veces uno se olvida, pero yo quiero seguir ahí, esperando mi besito con toda la paciencia del mundo. Y si te lo olvidaste tú, amor, considéralo pendiente.",
  "item": "UN BESO PENDIENTE",
  "caption": "Se acepta el pago la próxima vez que te vea.",
  "futurePanel": "MUAA",
  "futureSubtext": "¿Y MI BESITO?",
  "song": {
    "file": "music-03.mp3",
    "title": "Me Gustas Natural — Eladio Carrión ft. Rels B",
    "start": 24
  }
},
{
  "tag": "MEMORIA 23 · TUS STICKERS",
  "title": "Así te presumo yo",
  "text": "Me acuerdo de cuando te puse a escuchar a Omar Courtz porque es de mis artistas favoritos, y mírate ahora, toda preciosa arreglándote para ir a verlo. Me dio ternura que algo que yo escuchaba tanto terminara siendo algo que podía compartir contigo. Y sí, bebé, con lo linda que saliste, obvio que me dieron ganas de presumirte con Goddess y nuestro gatito buzo.",
  "item": "EL GATITO BUZO",
  "caption": "Antes del concierto de Omar Courtz.",
  "photos": [{ "file": "photo-23a", "caption": "Mi chinita lista para ver a Omar Courtz." }],
  "preservePhotos": true,
  "song": {
    "file": "music-06.mp3",
    "title": "Sweet Nothing — Taylor Swift",
    "start": 42
  }
},
{
  "tag": "MEMORIA 24 · CINCO MINUTITOS MÁS",
  "title": "¿Y la película, bebé?",
  "text": "Íbamos a ver una película y terminamos haciendo pillow talk. Me acuerdo más de lo rico que fue quedarme hablando contigo que de cualquier cosa que hubiéramos podido poner en la tele. Y mira que todavía te debo esa película, pero si la próxima vez me sigues contando tus cositas, feliz de deberte dos.",
  "item": "UNA PELI PENDIENTE",
  "caption": "Mi parte favorita fue escucharte.",
  "futurePanel": "EN PAUSA",
  "futureSubtext": "LA PELI PUEDE ESPERAR",
  "song": {
    "file": "music-07.mp3",
    "title": "King of My Heart — Taylor Swift",
    "start": 34
  }
},
{
  "tag": "MEMORIA 25 · MEDIO AÑO",
  "title": "La primera cita cuando vuelva",
  "text": "Cuando esté en Lima quiero una cita bien nuestra. Compramos algo de comer, tú escoges dónde sentarnos y yo por fin puedo robarte una papita de verdad. Y cuando me cuentes algo y me digas «mira», qué rico va a ser voltear y encontrarte ahí mismo. Eso es lo que más ganas tengo de hacer contigo, Chinita.",
  "item": "UN ABRAZO POR COBRAR",
  "caption": "De Connecticut a Lima, con ganas de llegar ya.",
  "futurePanel": "07 DIC",
  "futureSubtext": "SEIS MESES DESDE ESE BESITO",
  "song": {
    "file": "music-08.mp3",
    "title": "You Belong With Me — Taylor Swift",
    "start": 147
  }
}
];

const supportedExtensions = ["jpg", "jpeg", "png", "webp"];
const titleScreen = document.querySelector("#titleScreen");
const memoryScreen = document.querySelector("#memoryScreen");
const endingScreen = document.querySelector("#endingScreen");
const startButton = document.querySelector("#startButton");
const previousButton = document.querySelector("#previousButton");
const nextButton = document.querySelector("#nextButton");
const replayButton = document.querySelector("#replayButton");
const saveButton = document.querySelector("#saveButton");
const soundButton = document.querySelector("#soundButton");
const saveMessage = document.querySelector("#saveMessage");
const heartCount = document.querySelector("#heartCount");
const levelLabel = document.querySelector("#levelLabel");
const progressDots = document.querySelector("#progressDots");
const memoryCard = document.querySelector("#memoryCard");
const memoryTag = document.querySelector("#memoryTag");
const memoryTitle = document.querySelector("#memoryTitle");
const memoryText = document.querySelector("#memoryText");
const itemName = document.querySelector("#itemName");
const photoCaption = document.querySelector("#photoCaption");
const memoryDate = document.querySelector("#memoryDate");
const musicNow = document.querySelector("#musicNow");
const musicTitle = document.querySelector("#musicTitle");
const pageMusic = document.querySelector("#pageMusic");
const photoGallery = document.querySelector("#photoGallery");
const photoDialog = document.querySelector("#photoDialog");
const dialogImage = document.querySelector("#dialogImage");
const dialogCaption = document.querySelector("#dialogCaption");
const dialogClose = document.querySelector("#dialogClose");
const heartBurst = document.querySelector("#heartBurst");
const screenAnnouncement = document.querySelector("#screenAnnouncement");

let currentMemory = 0;
let imageRequestId = 0;
let soundEnabled = true;
let audioContext = null;
let musicRequestId = 0;
const collectedMemories = new Set();

function showScreen(screen) {
  [titleScreen, memoryScreen, endingScreen].forEach((candidate) => {
    const active = candidate === screen;
    candidate.hidden = !active;
    candidate.classList.toggle("is-active", active);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function buildProgressDots() {
  const fragment = document.createDocumentFragment();

  memories.forEach((memory, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "progress-dot";
    button.setAttribute("aria-label", `Ir al recuerdo ${index + 1}: ${memory.title}`);
    button.addEventListener("click", () => {
      if (index === currentMemory) return;
      currentMemory = index;
      playTone("move");
      renderMemory();
    });
    fragment.appendChild(button);
  });

  progressDots.appendChild(fragment);
}

function updateProgress() {
  [...progressDots.children].forEach((dot, index) => {
    dot.classList.toggle("is-current", index === currentMemory);
    dot.classList.toggle("is-seen", collectedMemories.has(index));
    if (index === currentMemory) {
      dot.setAttribute("aria-current", "step");
    } else {
      dot.removeAttribute("aria-current");
    }
  });
  heartCount.textContent = String(collectedMemories.size);
}

function renderMemory() {
  const memory = memories[currentMemory];
  collectedMemories.add(currentMemory);
  levelLabel.textContent = `MEMORIA ${String(currentMemory + 1).padStart(2, "0")} / ${String(memories.length).padStart(2, "0")}`;
  memoryTag.textContent = memory.tag;
  memoryTitle.textContent = memory.title;
  memoryText.textContent = memory.text;
  itemName.textContent = memory.item;
  photoCaption.textContent = memory.caption;
  memoryDate.textContent = memory.date || "";
  memoryDate.hidden = !memory.date;
  musicTitle.textContent = memory.song?.title || "";
  musicNow.hidden = !memory.song;
  previousButton.disabled = currentMemory === 0;
  nextButton.innerHTML = currentMemory === memories.length - 1
    ? 'LEER MENSAJE <span aria-hidden="true">♥</span>'
    : 'SIGUIENTE <span aria-hidden="true">▶</span>';

  memoryCard.classList.remove("is-changing");
  void memoryCard.offsetWidth;
  memoryCard.classList.add("is-changing");

  updateProgress();
  loadPhotos(memory);
  playMemoryMusic(memory);
  screenAnnouncement.textContent = `Recuerdo ${currentMemory + 1} de ${memories.length}: ${memory.title}`;
}

function playMemoryMusic(memory) {
  const requestId = ++musicRequestId;

  if (!soundEnabled || !memory.song) {
    pageMusic.pause();
    return;
  }

  const source = `assets/music/${memory.song.file}`;
  const continuesCurrentSong = Boolean(
    memory.song.continuousGroup
      && pageMusic.dataset.file === memory.song.file
      && pageMusic.dataset.continuousGroup === memory.song.continuousGroup,
  );

  if (pageMusic.dataset.file !== memory.song.file) {
    pageMusic.pause();
    pageMusic.src = source;
    pageMusic.dataset.file = memory.song.file;
    pageMusic.dataset.continuousGroup = memory.song.continuousGroup || "";
    pageMusic.load();
  }

  const setStartingPoint = () => {
    if (requestId !== musicRequestId || continuesCurrentSong) return;
    try {
      pageMusic.currentTime = memory.song.start || 0;
    } catch (error) {
      // The browser will set the time as soon as the song metadata is ready.
    }
  };

  if (pageMusic.readyState >= 1) {
    setStartingPoint();
  } else {
    pageMusic.addEventListener("loadedmetadata", setStartingPoint, { once: true });
  }

  const playPromise = pageMusic.play();
  if (playPromise) {
    playPromise.catch(() => {
      if (requestId !== musicRequestId) return;
      soundButton.textContent = "TOCA PARA ACTIVAR MÚSICA";
      soundButton.setAttribute("aria-pressed", "false");
      soundEnabled = false;
    });
  }
}

function loadPhotos(memory) {
  const requestId = ++imageRequestId;

  if (memory.futurePanel) {
    photoGallery.replaceChildren();
    photoGallery.dataset.photoCount = "0";
    photoGallery.classList.remove("is-collage", "preserve-photos");
    photoGallery.classList.add("is-future");

    const panel = document.createElement("div");
    const label = document.createElement("strong");
    const subtext = document.createElement("span");
    panel.className = "coming-soon-frame";
    label.textContent = memory.futurePanel;
    subtext.textContent = memory.futureSubtext;
    panel.append(label, subtext);
    photoGallery.appendChild(panel);
    return;
  }

  const photos = memory.photos || [{ file: memory.file, caption: memory.caption }];
  photoGallery.replaceChildren();
  photoGallery.dataset.photoCount = String(photos.length);
  photoGallery.classList.remove("is-future");
  photoGallery.classList.toggle("is-collage", photos.length > 1);
  photoGallery.classList.toggle("preserve-photos", Boolean(memory.preservePhotos));

  photos.forEach((photo) => {
    const button = document.createElement("button");
    const image = document.createElement("img");
    const fallback = document.createElement("span");
    const fallbackIcon = document.createElement("span");
    const fallbackText = document.createElement("strong");
    const filename = document.createElement("code");
    const zoomLabel = document.createElement("span");

    button.type = "button";
    button.className = "photo-frame";
    button.disabled = true;
    button.setAttribute("aria-label", `Foto pendiente: ${photo.file}.jpg`);

    image.hidden = true;
    image.alt = photo.caption;

    fallback.className = "photo-fallback";
    fallbackIcon.className = "fallback-icon";
    fallbackIcon.setAttribute("aria-hidden", "true");
    fallbackIcon.textContent = "▣";
    fallbackText.textContent = "COLOCA TU FOTO AQUÍ";
    filename.textContent = `${photo.file}.jpg`;
    fallback.append(fallbackIcon, fallbackText, filename);

    zoomLabel.className = "zoom-label";
    zoomLabel.textContent = "TOCA PARA AMPLIAR";
    button.append(image, fallback, zoomLabel);
    photoGallery.appendChild(button);

    let extensionIndex = 0;
    const tryNextExtension = () => {
      if (requestId !== imageRequestId || extensionIndex >= supportedExtensions.length) return;

      const extension = supportedExtensions[extensionIndex++];
      const source = `assets/photos/${photo.file}.${extension}`;
      const candidate = new Image();

      candidate.onload = () => {
        if (requestId !== imageRequestId) return;
        image.src = source;
        image.hidden = false;
        fallback.hidden = true;
        button.disabled = false;
        button.setAttribute("aria-label", `Ampliar: ${photo.caption}`);
        button.addEventListener("click", () => {
          dialogImage.src = source;
          dialogImage.alt = photo.caption;
          dialogCaption.textContent = photo.caption;
          photoDialog.showModal();
        });
      };

      candidate.onerror = tryNextExtension;
      candidate.src = source;
    };

    tryNextExtension();
  });
}

function goToMemory(index) {
  if (index < 0 || index >= memories.length) return;
  currentMemory = index;
  playTone("move");
  renderMemory();
}

function openEnding() {
  musicRequestId += 1;
  pageMusic.pause();
  playTone("complete");
  showScreen(endingScreen);
  heartCount.textContent = String(collectedMemories.size);
  screenAnnouncement.textContent = "Final desbloqueado. Mensaje para Kiomi.";
  createHeartBurst(18);
  window.setTimeout(() => document.querySelector("#endingTitle").focus?.(), 0);
}

function createHeartBurst(amount = 12) {
  const fragment = document.createDocumentFragment();

  for (let index = 0; index < amount; index += 1) {
    const heart = document.createElement("span");
    heart.className = "burst-heart";
    heart.textContent = index % 4 === 0 ? "✦" : "♥";
    heart.style.left = `${5 + Math.random() * 90}%`;
    heart.style.animationDelay = `${Math.random() * 0.45}s`;
    heart.style.animationDuration = `${1.35 + Math.random() * 0.8}s`;
    fragment.appendChild(heart);
  }

  heartBurst.appendChild(fragment);
  window.setTimeout(() => heartBurst.replaceChildren(), 2700);
}

function playTone(type = "move") {
  if (!soundEnabled) return;

  try {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    const now = audioContext.currentTime;
    const notes = type === "complete" ? [523.25, 659.25, 783.99] : [392];

    notes.forEach((frequency, index) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      const start = now + index * 0.09;
      oscillator.type = "square";
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.045, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.08);
      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start(start);
      oscillator.stop(start + 0.085);
    });
  } catch (error) {
    soundEnabled = false;
    soundButton.textContent = "MÚSICA: OFF";
    soundButton.setAttribute("aria-pressed", "false");
  }
}

function startAt(index) {
  collectedMemories.clear();
  currentMemory = index;
  showScreen(memoryScreen);
  renderMemory();
  playTone("move");
}

startButton.addEventListener("click", () => startAt(0));
document.querySelector("#continueButton").addEventListener("click", () => startAt(8));

previousButton.addEventListener("click", () => goToMemory(currentMemory - 1));

nextButton.addEventListener("click", () => {
  if (currentMemory === memories.length - 1) {
    openEnding();
  } else {
    goToMemory(currentMemory + 1);
  }
});

replayButton.addEventListener("click", () => {
  currentMemory = 0;
  saveMessage.textContent = "";
  showScreen(memoryScreen);
  renderMemory();
  playTone("move");
});

saveButton.addEventListener("click", () => {
  playTone("complete");
  saveMessage.textContent = "PARTIDA GUARDADA: CONTINUARÁ EN EL PRÓXIMO RECUERDO…";
  createHeartBurst(24);
  saveButton.textContent = "PARTIDA GUARDADA ✓";
  saveButton.disabled = true;
});

soundButton.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  soundButton.textContent = `MÚSICA: ${soundEnabled ? "ON" : "OFF"}`;
  soundButton.setAttribute("aria-pressed", String(soundEnabled));
  if (soundEnabled && !memoryScreen.hidden) {
    playMemoryMusic(memories[currentMemory]);
  } else {
    musicRequestId += 1;
    pageMusic.pause();
  }
});

dialogClose.addEventListener("click", () => photoDialog.close());

photoDialog.addEventListener("click", (event) => {
  if (event.target === photoDialog) photoDialog.close();
});

document.addEventListener("keydown", (event) => {
  if (memoryScreen.hidden || photoDialog.open) return;
  if (event.key === "ArrowRight") {
    event.preventDefault();
    currentMemory === memories.length - 1 ? openEnding() : goToMemory(currentMemory + 1);
  }
  if (event.key === "ArrowLeft" && currentMemory > 0) {
    event.preventDefault();
    goToMemory(currentMemory - 1);
  }
});

let touchStartX = 0;
let touchStartY = 0;

memoryScreen.addEventListener(
  "touchstart",
  (event) => {
    touchStartX = event.changedTouches[0].clientX;
    touchStartY = event.changedTouches[0].clientY;
  },
  { passive: true },
);

memoryScreen.addEventListener(
  "touchend",
  (event) => {
    const deltaX = event.changedTouches[0].clientX - touchStartX;
    const deltaY = event.changedTouches[0].clientY - touchStartY;
    if (Math.abs(deltaX) < 65 || Math.abs(deltaX) < Math.abs(deltaY) * 1.3) return;

    if (deltaX < 0) {
      currentMemory === memories.length - 1 ? openEnding() : goToMemory(currentMemory + 1);
    } else if (currentMemory > 0) {
      goToMemory(currentMemory - 1);
    }
  },
  { passive: true },
);

pageMusic.volume = 0.55;
pageMusic.src = "assets/music/music-01.mp3";
pageMusic.dataset.file = "music-01.mp3";
pageMusic.load();
buildProgressDots();
