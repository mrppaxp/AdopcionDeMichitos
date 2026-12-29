(function () {
  "use strict";

  var C = window.MICHITOS;
  if (!C) return;
  document.documentElement.classList.add("con-js");

  var RUTA_FOTOS = "assets/fotos/";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* Crea un elemento. Los textos entran siempre como texto, nunca como HTML. */
  function crear(etiqueta, atributos, hijos) {
    var el = document.createElement(etiqueta);
    Object.keys(atributos || {}).forEach(function (k) {
      if (atributos[k] === null || atributos[k] === undefined || atributos[k] === false) return;
      if (k === "texto") el.textContent = atributos[k];
      else el.setAttribute(k, atributos[k]);
    });
    (hijos || []).forEach(function (h) { if (h) el.appendChild(h); });
    return el;
  }

  /* ---------- Estado de los gatitos ---------- */

  function estado(g) {
    var e = String(g.estado || "").trim().toLowerCase();
    if (e.indexOf("adoptad") === 0) return "adoptado";
    if (e.indexOf("en proceso") === 0) return "proceso";
    return "libre";
  }
  function rotuloEstado(g) {
    var e = estado(g);
    if (e === "adoptado") return g.genero === "f" ? "Adoptada" : "Adoptado";
    return e === "proceso" ? "En proceso" : "";
  }
  var todos = C.gatitos;
  var libres = todos.filter(function (g) { return estado(g) === "libre"; });
  var enProceso = todos.filter(function (g) { return estado(g) === "proceso"; });
  var adoptados = todos.filter(function (g) { return estado(g) === "adoptado"; });

  function lista(gs) {
    var n = gs.map(function (g) { return g.nombre; });
    if (n.length < 2) return n.join("");
    var ultimo = n[n.length - 1];
    return n.slice(0, -1).join(", ") + (/^h?i(?!e)/i.test(ultimo) ? " e " : " y ") + ultimo;
  }
  function pronombre(gs) {
    var f = gs.every(function (g) { return g.genero === "f"; });
    return (f ? "la" : "lo") + (gs.length > 1 ? "s" : "");
  }

  /* ---------- Textos y WhatsApp ---------- */

  function completar(texto, g) {
    var valores = {
      lugar: C.ubicacion.lugar,
      nombres: lista(libres.length ? libres : todos),
      nombre: g ? g.nombre : "",
      conocer: "conocer" + (g ? pronombre([g]) : "los"),
      adoptar: "adoptar" + (g ? pronombre([g]) : "los")
    };
    return String(texto).replace(/\{(\w+)\}/g, function (todo, k) { return k in valores ? valores[k] : todo; });
  }

  var digitos = String(C.whatsapp.numero).replace(/\D/g, "");
  var telefono = digitos.replace(/(\d{3})(?=\d)/g, "$1 ");

  function enlaceWhatsApp(mensaje) {
    return "https://wa.me/" + String(C.whatsapp.prefijo).replace(/\D/g, "") + digitos +
      "?text=" + encodeURIComponent(mensaje);
  }
  function mensajePerfil(g) {
    return completar(estado(g) === "proceso" ? C.mensajes.enProceso : C.mensajes.perfil, g);
  }

  $$("[data-texto]").forEach(function (el) {
    var t = C.textos[el.getAttribute("data-texto")];
    if (t) el.textContent = completar(t);
  });
  $$("[data-lugar]").forEach(function (el) { el.textContent = C.ubicacion.lugar; });
  $$("[data-telefono]").forEach(function (el) { el.textContent = "WhatsApp " + telefono; });
  $$("[data-wa=general]").forEach(function (el) { el.href = enlaceWhatsApp(completar(C.mensajes.general)); });
  $$("[data-instagram]").forEach(function (el) {
    var usuario = String(C.instagram || "").trim().replace(/^@/, "");
    var valido = /^[\w.]{1,30}$/.test(usuario);
    el.parentNode.hidden = !valido;
    if (!valido) return;
    el.href = "https://www.instagram.com/" + usuario + "/";
    el.textContent = "Instagram @" + usuario;
  });
  if (C.ubicacion.detalle) {
    var lugar = $("[data-detalle-lugar]");
    lugar.textContent = C.ubicacion.detalle;
    lugar.hidden = false;
  }

  /* La bajada cambia sola cuando alguno ya no está libre. */
  function bajada() {
    if (libres.length === todos.length) return completar(C.textos.bajada);
    var frases = [];
    if (libres.length > 1) {
      frases.push(lista(libres) + " buscan una familia que " + pronombre(libres) + " cuide y un rincón donde dormir al sol.");
      frases.push("Puedes adoptar" + pronombre(libres) + (pronombre(libres) === "las" ? " juntas" : " juntos") + " o por separado.");
    } else if (libres.length === 1) {
      frases.push(lista(libres) + " busca una familia que " + pronombre(libres) + " cuide y un rincón donde dormir al sol.");
    }
    if (enProceso.length) {
      frases.push(lista(enProceso) + (enProceso.length > 1 ? " están" : " está") + " en proceso de adopción.");
    }
    if (adoptados.length) {
      frases.push(lista(adoptados) + " ya " + (adoptados.length > 1 ? "tienen" : "tiene") + " familia.");
    }
    return frases.join(" ");
  }
  $("[data-bajada]").textContent = bajada();
  if (adoptados.length === todos.length) $("#titulo").textContent = "¡Ya tenemos familia!";

  /* Con todos adoptados no tiene sentido explicar cómo adoptar. */
  if (adoptados.length === todos.length) {
    $$("[data-si-adoptables]").forEach(function (el) { el.hidden = true; });
  }

  (function grupo() {
    var titulo = $("[data-grupo=titulo]"), texto = $("[data-grupo=texto]"), boton = $("[data-grupo=boton]");
    if (libres.length > 1) {
      titulo.textContent = pronombre(libres) === "las" ? completar(C.textos.grupoTitulo).replace("juntos", "juntas") : completar(C.textos.grupoTitulo);
      texto.textContent = libres.length === todos.length ? completar(C.textos.grupoTexto) :
        lista(libres) + " siguen buscando familia. Si en tu casa hay sitio para " +
          (libres.length > 2 ? "más de uno" : pronombre(libres) + " dos") + ", cuéntanos.";
      boton.textContent = C.textos.grupoBoton;
      boton.href = enlaceWhatsApp(completar(C.mensajes.grupo));
    } else if (libres.length === 1) {
      titulo.textContent = libres[0].nombre + " sigue buscando familia";
      texto.textContent = "Si en tu casa hay sitio, cuéntanos. Conversemos por WhatsApp.";
      boton.textContent = "Quiero adoptar a " + libres[0].nombre;
      boton.href = enlaceWhatsApp(mensajePerfil(libres[0]));
    } else {
      var listo = adoptados.length === todos.length;
      titulo.textContent = listo ? "Gracias por acompañarnos" : "Ya estamos conversando con familias";
      texto.textContent = listo ? lista(todos) + " ya tienen familia." : "Si quieres, escríbenos por si alguna adopción no se concreta.";
      boton.textContent = "Escribir por WhatsApp";
      boton.href = enlaceWhatsApp(completar(C.mensajes.general));
      boton.hidden = listo;
    }
  })();

  /* ---------- Fotos ---------- */

  function rutaFoto(f, ancho) {
    if (f.archivo.indexOf(".") > -1) return RUTA_FOTOS + f.archivo;
    return RUTA_FOTOS + f.archivo + "-" + ancho + ".webp";
  }
  function ponerFoto(img, f, sizes) {
    var anchos = f.anchos || [f.ancho];
    img.width = f.ancho;
    img.height = f.alto;
    img.alt = f.alt || "";
    if (f.archivo.indexOf(".") === -1) {
      img.sizes = sizes;
      img.srcset = anchos.map(function (a) { return rutaFoto(f, a) + " " + a + "w"; }).join(", ");
    } else {
      img.removeAttribute("srcset");
    }
    img.src = rutaFoto(f, anchos[Math.min(1, anchos.length - 1)]);
  }

  /* Portada: el HTML ya trae las fotos; solo se cambian si la configuración es otra. */
  todos.forEach(function (g) {
    var v = $("[data-ventana='" + g.id + "']");
    if (!v) return;
    var img = $("img", v), et = $(".etiqueta", v), f = g.fotos[0];
    if (img.getAttribute("src").indexOf(f.archivo) === -1) ponerFoto(img, f, img.sizes);
    et.textContent = g.nombre;
    if (rotuloEstado(g)) et.append(" ", crear("span", { "class": "etiqueta__estado", texto: rotuloEstado(g) }));
  });

  /* ---------- Perfiles ---------- */

  var DATOS = { edad: "Edad", salud: "Salud", alimentacion: "Alimentación" };

  function botonFoto(g, i, clase, sizes) {
    var f = g.fotos[i];
    var img = crear("img", { loading: "lazy", decoding: "async" });
    ponerFoto(img, f, sizes);
    img.style.objectPosition = f.foco || "50% 50%";
    var b = crear("button", { type: "button", "class": "foto " + clase, "aria-haspopup": "dialog" }, [
      crear("span", { "class": "oculto", texto: "Ampliar foto " + (i + 1) + " de " + g.fotos.length + ": " }), img
    ]);
    b.addEventListener("click", function () { visor.abrir(g, i, b); });
    return b;
  }

  function perfil(g) {
    var e = estado(g), datos = Object.keys(DATOS).filter(function (k) { return g.datos && g.datos[k]; });
    var texto = crear("div", { "class": "perfil__texto" }, [
      crear("h3", { "class": "nombre", id: g.id + "-nombre", texto: g.nombre }),
      e !== "libre" && crear("p", { "class": "estado", texto: rotuloEstado(g) }),
      crear("p", { "class": "historia", texto: g.historia }),
      g.detalle && crear("p", { texto: g.detalle }),
      datos.length && crear("dl", { "class": "datos" }, datos.map(function (k) {
        return crear("div", {}, [crear("dt", { texto: DATOS[k] }), crear("dd", { texto: g.datos[k] })]);
      })),
      e === "adoptado" ?
        crear("p", { "class": "con-familia", texto: g.nombre + " ya tiene familia." }) :
        crear("a", {
          "class": "boton", href: enlaceWhatsApp(mensajePerfil(g)), target: "_blank", rel: "noopener",
          texto: (e === "proceso" ? "Preguntar por " : "Quiero adoptar a ") + g.nombre
        })
    ]);
    var tiras = g.fotos.slice(2);
    return crear("article", { "class": "perfil", id: g.id, "aria-labelledby": g.id + "-nombre" }, [
      crear("div", { "class": "perfil__retrato montada" }, [
        botonFoto(g, 0, "foto--retrato", "(min-width: 1100px) 460px, (min-width: 760px) 40vw, 90vw")
      ]),
      texto,
      g.fotos[1] && crear("div", { "class": "perfil__escena" }, [
        botonFoto(g, 1, "foto--escena", "(min-width: 760px) 240px, 50vw")
      ]),
      tiras.length && crear("ul", { "class": "perfil__tiras" }, tiras.map(function (_, i) {
        return crear("li", {}, [botonFoto(g, i + 2, "foto--tira", "(min-width: 760px) 170px, 30vw")]);
      }))
    ]);
  }

  /* ---------- Visor de fotos ---------- */

  var visor = (function () {
    var d = $(".visor"), img = $(".visor__foto img", d), g, i, origen, toque = null;

    function mostrar(n) {
      i = (n + g.fotos.length) % g.fotos.length;
      var f = g.fotos[i];
      ponerFoto(img, f, "100vw");
      $("#visor-nombre").textContent = g.nombre;
      $(".visor__cuenta", d).textContent = (i + 1) + " de " + g.fotos.length;
      $("[data-visor-aviso]", d).textContent = "Foto " + (i + 1) + " de " + g.fotos.length + ". " + f.alt;
    }
    function abrir(gato, n, boton) {
      g = gato; origen = boton;
      $(".visor__pasos", d).hidden = g.fotos.length < 2;
      mostrar(n);
      d.showModal();
      document.documentElement.classList.add("visor-abierto");
      $("[data-visor=cerrar]", d).focus();
    }
    $("[data-visor=cerrar]", d).addEventListener("click", function () { d.close(); });
    $("[data-visor=anterior]", d).addEventListener("click", function () { mostrar(i - 1); });
    $("[data-visor=siguiente]", d).addEventListener("click", function () { mostrar(i + 1); });
    d.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { e.preventDefault(); mostrar(i - 1); }
      if (e.key === "ArrowRight") { e.preventDefault(); mostrar(i + 1); }
    });
    d.addEventListener("click", function (e) {
      if (e.target === d || e.target.classList.contains("visor__foto")) d.close();
    });
    d.addEventListener("close", function () {
      document.documentElement.classList.remove("visor-abierto");
      if (origen) origen.focus();
      origen = null;
    });
    d.addEventListener("touchstart", function (e) {
      toque = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
    }, { passive: true });
    d.addEventListener("touchend", function (e) {
      if (!toque) return;
      var dx = e.changedTouches[0].clientX - toque.x, dy = e.changedTouches[0].clientY - toque.y;
      toque = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) mostrar(i + (dx < 0 ? 1 : -1));
    }, { passive: true });
    return { abrir: abrir };
  })();

  var perfiles = $("#perfiles");
  todos.forEach(function (g) { perfiles.appendChild(perfil(g)); });

  /* ---------- Cómo adoptar ---------- */

  (function () {
    var ol = $("[data-pasos]");
    ol.textContent = "";
    C.textos.pasos.forEach(function (p, n) {
      var texto = completar(p.texto);
      if (n === 0 && libres.length < todos.length) {
        texto = libres.length === 1 ? lista(libres) + " sigue buscando familia." :
          libres.length ? "Puede ser " + lista(libres).replace(" y ", " o ") + "." :
          "Todavía puedes preguntar por " + lista(enProceso).replace(" y ", " o ") + ".";
      }
      ol.appendChild(crear("li", {}, [crear("h3", { texto: completar(p.titulo) }), crear("p", { texto: texto })]));
    });
    if (C.requisitos && C.requisitos.length) {
      var caja = $("[data-requisitos]");
      caja.appendChild(crear("h3", { texto: "Requisitos" }));
      caja.appendChild(crear("ul", {}, C.requisitos.map(function (r) { return crear("li", { texto: r }); })));
      caja.hidden = false;
    }
  })();

  /* ---------- Video de YouTube ---------- */

  /* Devuelve el ID de 11 caracteres o "" si el enlace no es un video de YouTube. */
  function idYoutube(enlace) {
    var texto = String(enlace || "").trim(), url, id = "";
    if (!texto) return "";
    if (!/^[a-z][a-z\d+.-]*:/i.test(texto)) texto = "https://" + texto;
    try { url = new URL(texto); } catch (e) { return ""; }
    if (url.protocol !== "https:" && url.protocol !== "http:") return "";
    var dominio = url.hostname.toLowerCase().replace(/^(www|m)\./, "");
    var partes = url.pathname.split("/").filter(Boolean);
    if (dominio === "youtu.be") {
      id = partes[0];
    } else if (dominio === "youtube.com" || dominio === "youtube-nocookie.com") {
      if (partes[0] === "watch") id = url.searchParams.get("v");
      else if (partes[0] === "shorts" || partes[0] === "embed") id = partes[1];
    }
    return /^[\w-]{11}$/.test(id || "") ? id : "";
  }

  (function () {
    var id = idYoutube(C.youtubeUrl), portada = $("[data-ver-video]");
    portada.hidden = !id;
    if (!id) return;
    var medio = $("[data-medio]"), foto = $("img", medio);
    foto.sizes = "360px";
    var boton = crear("button", { type: "button", "class": "boton video__ver" });
    boton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z"/></svg>';
    boton.appendChild(crear("span", { texto: C.textos.videoBoton }));
    var icono = crear("span", { "class": "video__icono", "aria-hidden": "true" });
    icono.innerHTML = boton.firstChild.outerHTML;
    var caja = crear("div", { "class": "video" }, [foto, icono, crear("div", { "class": "video__panel" }, [boton])]);
    var enlace = crear("a", {
      "class": "enlace", href: "https://www.youtube.com/watch?v=" + id, target: "_blank", rel: "noopener", texto: "Abrir en YouTube"
    });
    medio.textContent = "";
    medio.appendChild(caja);
    medio.appendChild(enlace);
    medio.classList.add("juntos__medio--video");
    function reproducir() {
      if ($("iframe", caja)) return;
      var marco = crear("iframe", {
        src: "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&playsinline=1&rel=0&hl=es",
        title: "Video de " + lista(todos),
        allow: "autoplay; encrypted-media; picture-in-picture",
        allowfullscreen: "",
        referrerpolicy: "strict-origin-when-cross-origin"
      });
      caja.textContent = "";
      caja.appendChild(marco);
      marco.focus({ preventScroll: true });
    }
    boton.addEventListener("click", reproducir);
    portada.addEventListener("click", function (e) {
      e.preventDefault();
      reproducir();
      var quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      caja.scrollIntoView({ block: "center", behavior: quieto ? "auto" : "smooth" });
    });
  })();

  /* ---------- Compartir ---------- */

  (function () {
    var aviso = $("[data-compartir-aviso]"), manual = $("[data-compartir-manual]"), campo = $("#enlace-pagina");
    var url = location.origin + location.pathname;

    function mostrarManual() {
      aviso.textContent = "No pudimos copiar el enlace automáticamente.";
      campo.value = url;
      manual.hidden = false;
      campo.focus();
      campo.select();
    }
    function copiar() {
      if (!navigator.clipboard || !navigator.clipboard.writeText) return mostrarManual();
      navigator.clipboard.writeText(url).then(function () {
        manual.hidden = true;
        aviso.textContent = "Enlace copiado. Ya puedes pegarlo donde quieras.";
      }, mostrarManual);
    }
    $("[data-compartir]").addEventListener("click", function () {
      aviso.textContent = "";
      if (!navigator.share) return copiar();
      navigator.share({ title: document.title, url: url }).catch(function (e) {
        if (e && e.name === "AbortError") return; /* la persona cerró el menú */
        copiar();
      });
    });
  })();

  /* ---------- Hilo de lana ---------- */
  /* Un solo trazo que sale del ovillo, pasa por detrás de las fotos,
     enhebra los pasos y termina en un corazón. Se calcula con la posición real
     de cada bloque, así que se adapta a cualquier ancho y a cambios de texto. */

  (function () {
    var svg = $(".hilo"), main = $("#contenido"), pendiente = 0, ultimo = "";
    var NS = "http://www.w3.org/2000/svg";
    var ancho2 = window.matchMedia("(min-width: 760px)");

    function caja(el) {
      var m = main.getBoundingClientRect(), r = el.getBoundingClientRect();
      return { x: r.left - m.left, y: r.top - m.top, w: r.width, h: r.height,
        cx: r.left - m.left + r.width / 2, fin: r.top - m.top + r.height };
    }

    function trazar() {
      pendiente = 0;
      var W = main.clientWidth, H = main.clientHeight, ancho = ancho2.matches;
      var p = [], x = 0, y = 0;
      var n = function (v) { return Math.round(v * 10) / 10; };
      function ir(a, b) { x = a; y = b; p.push("M" + n(a) + " " + n(b)); }
      function curva(a, b, c, d, e, f) { p.push("C" + [a, b, c, d, e, f].map(n).join(" ")); x = e; y = f; }
      /* baja de un punto a otro con una S amplia */
      function bajar(a, b) { var k = (b - y) * 0.55; curva(x, y + k, a, b - k, a, b); }
      /* cruza de lado a lado con un rizo a mitad de camino */
      function cruzar(a, b) {
        var s = a > x ? 1 : -1, mx = (x + a) / 2, my = (y + b) / 2, r = Math.min(26, (b - y) * 0.24);
        curva(x, y + (my - y) * 1.1, mx - s * 90, my + r, mx, my + r);
        curva(mx + s * r * 1.7, my + r, mx + s * r * 1.5, my - r, mx, my - r);
        curva(mx - s * r * 1.5, my - r, mx - s * r * 1.1, my + r, mx + s * r * 1.6, my + r);
        curva(mx + s * 110, my + r, a, b - (b - my) * 0.8, a, b);
      }
      function recto(a, b) { curva(x + (a - x) / 3 + 3, y + (b - y) / 3, x + (a - x) * 2 / 3 - 3, y + (b - y) * 2 / 3, a, b); }

      var ovillo = caja($(".ovillo")), retratos = $$(".perfil__retrato").map(caja), filas = $$(".perfil").map(caja);
      var medio = caja($("[data-medio]").firstElementChild), corazon = caja($("[data-corazon]"));
      var adoptar = $("#adoptar"), pasos = adoptar.hidden ? [] : $$(".pasos > li").map(caja);
      var margen = ancho ? Math.max(14, retratos.length ? caja($(".seccion__cabeza")).x / 2 : 40) : 9;

      ir(ovillo.x + ovillo.w * 0.82, ovillo.y + ovillo.h * 0.8);

      if (ancho) {
        retratos.forEach(function (r, i) {
          if (i === 0) {
            var ax = Math.max(x + 190, r.x - 40), ay = Math.max(caja($(".mosaico")).fin, ovillo.fin) + 46;
            curva(x + 70, y + 60, ax - 260, ay - 22, ax, ay);
            curva(ax + (r.cx - ax) * 0.7, ay + 16, r.cx, ay + (r.y - ay) * 0.35, r.cx, r.y + 20);
          } else {
            cruzar(r.cx, r.y + 20);
          }
          recto(r.cx, Math.max(r.fin - 20, filas[i].fin));
        });
        cruzar(medio.cx, medio.y + 20);
        recto(medio.x + 26, medio.fin - 20); /* sale por la izquierda para no tapar el enlace del video */
        if (pasos.length) {
          var ny = pasos[0].y + 28, final = pasos[pasos.length - 1];
          curva(x, y + 90, margen, medio.fin + 20, margen, (medio.fin + ny) / 2);
          curva(margen, ny - 20, margen + 10, ny, pasos[0].x + 28, ny);
          pasos.slice(1).forEach(function (s) {
            var d = (s.x + 28 - x) / 3;
            curva(x + d, y + 22, s.x + 28 - d, s.y + 28 - 22, s.x + 28, s.y + 28);
          });
          curva(final.x + final.w * 0.6, ny + 18, W - margen, ny - 30, W - margen, ny + 90);
          bajar(W - margen, Math.max(y + 40, corazon.y - 90));
        }
      } else {
        /* En móvil el hilo baja por el margen y solo cruza en los espacios entre bloques. */
        var der = W - margen, lado = der;
        curva(x + 50, y + 30, der, y - 10, der, y + 70);
        var bloques = $$(".perfil").map(caja).concat([caja($(".juntos__fila"))]);
        bloques.forEach(function (b, i) {
          if (i > 0) {
            var previo = bloques[i - 1].fin, arriba = previo + 4, abajo = b.y - 4, hacia = lado === der ? margen : der;
            recto(lado, arriba);
            curva(lado, arriba + (abajo - arriba) * 0.9, hacia, abajo - (abajo - arriba) * 0.9, hacia, abajo);
            lado = hacia;
          }
        });
        recto(lado, bloques[bloques.length - 1].fin);
        if (pasos.length) {
          var nx = pasos[0].x + 24, techo = caja($(".pasos")).y;
          if (lado !== margen) { bajar(margen, techo - 40); } else { recto(margen, techo - 40); }
          bajar(nx, pasos[0].y + 24);
          pasos.slice(1).forEach(function (s) { recto(nx, s.y + 24); });
          var contacto = caja($(".contacto"));
          curva(nx, y + 60, margen, y + 40, margen, y + 110);
          recto(margen, Math.max(y + 10, contacto.fin));
          curva(margen, y + 60, der, y + 20, der, Math.max(y + 60, corazon.y - 10));
        }
      }

      /* Corazón de un solo trazo: entra por la punta desde la derecha y sale a la izquierda. */
      var s = Math.min(46, corazon.h * 0.42), cx = corazon.cx, punta = corazon.y + corazon.h * 0.88;
      curva(x, y + (punta - y) * 0.75, cx + s * 1.7, punta + s * 0.62, cx, punta);
      var cuerpo = p.join("");
      p = ["M" + n(cx) + " " + n(punta)];
      curva(cx - s * 0.75, punta - s * 0.5, cx - s * 1.55, punta - s * 1.05, cx - s * 1.12, punta - s * 1.65);
      curva(cx - s * 0.78, punta - s * 2.12, cx - s * 0.12, punta - s * 1.95, cx, punta - s * 1.28);
      curva(cx + s * 0.12, punta - s * 1.95, cx + s * 0.78, punta - s * 2.12, cx + s * 1.12, punta - s * 1.65);
      curva(cx + s * 1.55, punta - s * 1.05, cx + s * 0.75, punta - s * 0.5, cx, punta);
      curva(cx - s * 0.5, punta + s * 0.33, cx - s * 1.0, punta + s * 0.45, cx - s * 1.5, punta + s * 0.2);
      var final2 = p.join("");

      var clave = W + "|" + H + cuerpo + final2;
      if (clave === ultimo) return;
      ultimo = clave;
      svg.setAttribute("viewBox", "0 0 " + W + " " + H);
      svg.setAttribute("width", W);
      svg.setAttribute("height", H);
      dibujar(cuerpo, final2);
    }

    function dibujar(cuerpo, final2) {
      if (!svg.firstChild) {
        var grupo = document.createElementNS(NS, "g");
        ["hilo__base", "hilo__torsion", "hilo__base hilo__fin", "hilo__torsion hilo__fin"].forEach(function (c) {
          var t = document.createElementNS(NS, "path");
          t.setAttribute("class", c);
          grupo.appendChild(t);
        });
        svg.appendChild(grupo);
      }
      var t = $$("path", svg);
      t[0].setAttribute("d", cuerpo); t[1].setAttribute("d", cuerpo);
      t[2].setAttribute("d", final2); t[3].setAttribute("d", final2);
      t[2].setAttribute("pathLength", "1");
    }

    function pedir() { if (!pendiente) pendiente = requestAnimationFrame(trazar); }
    trazar();
    window.addEventListener("load", pedir);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(pedir);
    if ("ResizeObserver" in window) new ResizeObserver(pedir).observe(main);
    else window.addEventListener("resize", pedir);

    /* El corazón se dibuja una sola vez, al llegar al final. */
    var quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!quieto && "IntersectionObserver" in window) {
      svg.classList.add("hilo--espera");
      new IntersectionObserver(function (e, o) {
        if (!e[0].isIntersecting) return;
        svg.classList.add("hilo--listo");
        o.disconnect();
      }, { threshold: 0.6 }).observe($("[data-corazon]"));
    }
  })();
})();
