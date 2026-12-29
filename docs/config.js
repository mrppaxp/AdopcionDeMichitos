/* Todo lo que se puede cambiar sin tocar el resto de la web. */
window.MICHITOS = {

  /* VIDEO: pega aquí el enlace de YouTube, entre las comillas.
     Sirven youtube.com/watch?v=…, youtu.be/…, youtube.com/shorts/… y youtube.com/embed/…
     Vacío = se muestra la foto de los tres. */
  youtubeUrl: "https://www.youtube.com/shorts/j5LBZWnd6MQ",

  /* CONTACTO */
  whatsapp: {
    prefijo: "51",            // Perú
    numero: "912 218 540"
  },
  instagram: "catmimateo",    // solo el usuario; vacío no se muestra

  /* UBICACIÓN: «detalle» es opcional; vacío no se muestra. */
  ubicacion: {
    lugar: "Santa Anita",
    detalle: ""
  },

  /* REQUISITOS: opcional. Ejemplo: ["Primer requisito", "Segundo requisito"].
     Vacío no se muestra. Antes de llenarlo, revisa los pendientes del README. */
  requisitos: [],

  /* GATITOS
     estado:  ""  |  "En proceso"  |  "Adoptado"   (para Mia y Malu se muestra «Adoptada»)
     datos:   opcionales; los vacíos no se muestran.
     fotos:   la primera es la grande, la segunda acompaña la historia, el resto va en pequeño.
              foco = qué parte se prioriza en la miniatura; la galería siempre abre la foto completa.
              Para añadir una foto suelta: { archivo: "nueva.jpg", ancho: 1200, alto: 1600, alt: "…" } */
  gatitos: [
    {
      id: "mia",
      nombre: "Mia",
      genero: "f",
      estado: "",
      historia: "Mia estira una patita hasta casi tocar la cámara.",
      detalle: "Tiene el pecho blanco y una franja clara que le baja por la nariz. En otra foto ladea la cabeza, como si preguntara algo.",
      datos: { edad: "", salud: "", alimentacion: "" },
      fotos: [
        { archivo: "mia-retrato", ancho: 1200, alto: 1600, anchos: [400, 800, 1200], foco: "50% 4%",
          alt: "Mia sentada sobre una colcha, con el pecho y las patitas blancas, mirando a la cámara" },
        { archivo: "mia-patita", ancho: 960, alto: 1280, anchos: [400, 800, 960], foco: "50% 0%",
          alt: "Mia estira una patita hacia la cámara, muy cerca del lente" },
        { archivo: "mia-curiosa", ancho: 1200, alto: 1600, anchos: [400, 800, 1200], foco: "50% 0%",
          alt: "Mia sentada con la cabeza ladeada y los bigotes extendidos" },
        { archivo: "mia-juguete", ancho: 1200, alto: 1600, anchos: [400, 800, 1200], foco: "50% 60%",
          alt: "Mia recostada junto a un juguete de crochet con pompones rosados" },
        { archivo: "mia-siesta", ancho: 960, alto: 1280, anchos: [400, 800, 960], foco: "50% 20%",
          alt: "Mia duerme de costado y deja ver las almohadillas de una patita" }
      ]
    },
    {
      id: "malu",
      nombre: "Malu",
      genero: "f",
      estado: "",
      historia: "Malu se abraza a su cojín morado.",
      detalle: "Es la más anaranjada de los tres, de las orejas a las patitas. También la vas a encontrar a media siesta, envuelta en una sábana.",
      datos: { edad: "", salud: "", alimentacion: "" },
      fotos: [
        { archivo: "malu-manta", ancho: 1200, alto: 1600, anchos: [400, 800, 1200], foco: "50% 42%",
          alt: "Malu recostada sobre una manta rosa, con una patita estirada hacia adelante" },
        { archivo: "malu-cojin", ancho: 480, alto: 854, anchos: [400, 480], foco: "50% 62%",
          alt: "Malu abraza un cojín morado y apoya la cara en él" },
        { archivo: "malu-siesta", ancho: 1200, alto: 900, anchos: [400, 800, 1200], foco: "55% 50%",
          alt: "Malu duerme envuelta en una sábana clara" },
        { archivo: "malu-sentada", ancho: 960, alto: 1280, anchos: [400, 800, 960], foco: "50% 40%",
          alt: "Malu sentada sobre la manta, mirando de frente con las orejas levantadas" },
        { archivo: "malu-sabana", ancho: 960, alto: 1280, anchos: [400, 800, 960], foco: "50% 80%",
          alt: "Malu avanza sobre una sábana blanca con una patita por delante" }
      ]
    },
    {
      id: "mateo",
      nombre: "Mateo",
      genero: "m",
      estado: "",
      historia: "Mateo sujeta su juguete de crochet entre las patitas.",
      detalle: "Tiene las patitas blancas, como si llevara medias. En otra foto salió jugando, con una pata levantada hacia el lente.",
      datos: { edad: "", salud: "", alimentacion: "" },
      fotos: [
        { archivo: "mateo-silla", ancho: 1200, alto: 1600, anchos: [400, 800, 1200], foco: "50% 86%",
          alt: "Mateo recostado en una silla de malla negra, sobre una mantita roja y gris" },
        { archivo: "mateo-crochet", ancho: 480, alto: 854, anchos: [400, 480], foco: "50% 0%",
          alt: "Mateo echado de costado, con las patitas sobre un juguete de crochet de pompones rosados y un peluche redondo" },
        { archivo: "mateo-jugando", ancho: 1200, alto: 1600, anchos: [400, 800, 1200], foco: "50% 45%",
          alt: "Mateo juega echado, con una pata en movimiento hacia la cámara" },
        { archivo: "mateo-cama", ancho: 960, alto: 1280, anchos: [400, 800, 960], foco: "50% 50%",
          alt: "Mateo recostado en la cama con las dos patitas blancas estiradas" },
        { archivo: "mateo-siesta", ancho: 960, alto: 1280, anchos: [400, 800, 960], foco: "50% 60%",
          alt: "Mateo duerme con una patita levantada junto a la nariz" }
      ]
    }
  ],

  /* TEXTOS DE LA PÁGINA
     {lugar} y {nombres} se completan solos. Si cambia el estado de un gatito,
     la bajada y el bloque del grupo se adaptan sin que tengas que reescribirlos. */
  textos: {
    antetitulo: "Adopción responsable · {lugar}",
    titulo: "¿Hay lugar en tu casa para un michito?",
    bajada: "Somos Mia, Malu y Mateo. Buscamos una familia que nos cuide y un rincón donde dormir al sol. Puedes adoptarnos juntos o por separado.",

    perfilesTitulo: "¿A quién te gustaría conocer?",
    perfilesAyuda: "Toca cualquier foto para verla completa.",

    grupoTitulo: "También puedes adoptarnos juntos",
    grupoTexto: "Dormimos la siesta así, los tres en el mismo cojín. Si en tu casa hay sitio para más de uno, cuéntanos.",
    grupoBoton: "Preguntar por más de uno",
    videoPortada: "Ver el video",
    videoBoton: "Ver a los tres en 37 segundos",

    pasosTitulo: "¿Cómo adoptar?",
    pasos: [
      { titulo: "Elige a quién te gustaría conocer", texto: "Puede ser uno, dos o los tres." },
      { titulo: "Cuéntanos por WhatsApp cómo sería su hogar", texto: "Por ejemplo, quiénes viven contigo y dónde dormiría." },
      { titulo: "Conversemos sobre los cuidados y los siguientes pasos", texto: "Resolvemos tus dudas y vemos juntos cómo seguir." }
    ],
    aviso: "Escribirnos no es una reserva. Es la forma de empezar a conversar.",

    cierreTitulo: "¿Hoy no puedes adoptar? Compartir también ayuda",
    cierreTexto: "Quizá alguien que conoces está buscando un michito.",
    cierreBoton: "Compartir esta página"
  },

  /* MENSAJES DE WHATSAPP: se abren escritos, pero los envía la persona.
     {conocer} y {adoptar} toman el pronombre del gatito: conocerla/conocerlo, adoptarla/adoptarlo. */
  mensajes: {
    general: "¡Hola! Vi la página de adopción de Mia, Malu y Mateo en {lugar} y me gustaría saber más. ¿Podemos conversar?",
    perfil: "¡Hola! Vi a {nombre} en la página de adopción de {lugar} y me gustaría {conocer}. ¿Sigue disponible? ¿Qué necesito para {adoptar}?",
    enProceso: "¡Hola! Vi a {nombre} en la página de adopción de {lugar} y leí que su adopción está en proceso. ¿Puedo dejarles mi contacto por si no se concreta?",
    grupo: "¡Hola! Vi a {nombres} y quisiera saber si puedo adoptar a más de uno. ¿Podemos conversar?"
  }
};
