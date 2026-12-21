/* ==========================================================
   main.js · Pinta la web a partir de los archivos de /data.
   Normalmente NO hace falta tocar este archivo: para cambiar
   contenido, edita data/*.js.
   ========================================================== */
(function () {
  "use strict";

  const P = window.PERFIL;
  const T = window.TEXTOS;
  const guardar = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
                   set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* sin almacenamiento */ } } };
  let idioma = guardar.get("idioma") === "en" ? "en" : "es";
  let filtroActual = "todos";

  // ---------- utilidades ----------
  const $ = (sel) => document.querySelector(sel);
  const tr = (v) => (v && typeof v === "object" && !Array.isArray(v) ? (v[idioma] ?? v.es ?? "") : (v ?? ""));
  const t = (clave) => T[idioma][clave] ?? T.es[clave] ?? clave;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const ICONOS = {
    github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.2-3.1-.1-.4-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.1 4.7 18 5 18 5c.7 1.6.3 2.8.1 3.2.8.8 1.2 1.9 1.2 3.1 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM7.1 20.5H3.6V9h3.5v11.5ZM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0Z"/></svg>',
    email: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" d="M3 5h18v14H3z M3 6l9 7 9-7"/></svg>'
  };

  // ---------- módulos ----------
  function pintarTextosFijos() {
    document.documentElement.lang = idioma;
    document.querySelectorAll("[data-t]").forEach((el) => (el.textContent = t(el.dataset.t)));
    document.querySelectorAll("[data-perfil]").forEach((el) => (el.textContent = P[el.dataset.perfil]));
    document.querySelectorAll("[data-perfil-i18n]").forEach((el) => (el.textContent = tr(P[el.dataset.perfilI18n])));
    $("#btn-idioma").textContent = idioma === "es" ? "EN" : "ES";
    $("#anio").textContent = new Date().getFullYear();
    const foto = $("#foto-perfil");
    foto.src = P.foto;
  }

  ICONOS.copiar = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" fill="none" stroke="currentColor" stroke-width="2"/></svg>';

  function enlacesRedes(conEmail = true) {
    const c = P.contacto;
    return [
      c.github && `<a href="${esc(c.github)}" target="_blank" rel="noopener" aria-label="GitHub">${ICONOS.github}</a>`,
      c.linkedin && `<a href="${esc(c.linkedin)}" target="_blank" rel="noopener" aria-label="LinkedIn">${ICONOS.linkedin}</a>`,
      conEmail && c.email && `<a href="#contacto" aria-label="Email">${ICONOS.email}</a>`
    ].filter(Boolean).join("");
  }

  function pintarInicio() {
    const botones = [`<a class="boton boton--principal" href="#proyectos">${t("verProyectos")}</a>`];
    if (P.cv) botones.push(`<a class="boton" href="${esc(P.cv)}" download>${t("descargarCV")}</a>`);
    botones.push(`<a class="boton" href="#contacto">${t("contactar")}</a>`);
    $("#hero-botones").innerHTML = botones.join("");
    $("#hero-redes").innerHTML = enlacesRedes();
    $("#contacto-redes").innerHTML = enlacesRedes(false);
    pintarOpcionesEmail();
  }

  // El visitante elige cómo escribir: así no depende de la app de correo predeterminada de su ordenador
  function pintarOpcionesEmail() {
    const email = P.contacto.email;
    const asunto = encodeURIComponent(t("asunto"));
    const para = encodeURIComponent(email);
    $("#contacto-email").textContent = email;
    $("#contacto-opciones").innerHTML = `
      <button type="button" class="boton boton--principal" id="btn-copiar">${ICONOS.copiar}<span>${t("copiarEmail")}</span></button>
      <a class="boton" href="https://mail.google.com/mail/?view=cm&fs=1&to=${para}&su=${asunto}" target="_blank" rel="noopener">Gmail</a>
      <a class="boton" href="https://outlook.live.com/mail/0/deeplink/compose?to=${para}&subject=${asunto}" target="_blank" rel="noopener">Outlook</a>
      <a class="boton boton--texto" href="mailto:${esc(email)}?subject=${asunto}">${t("otraApp")}</a>`;
    $("#btn-copiar").addEventListener("click", async (e) => {
      const b = e.currentTarget, span = b.querySelector("span");
      try { await navigator.clipboard.writeText(email); }
      catch (err) {
        const r = document.createRange(); r.selectNodeContents($("#contacto-email"));
        const s = getSelection(); s.removeAllRanges(); s.addRange(r);
        try { document.execCommand("copy"); } catch (e2) { /* queda seleccionado para copiar a mano */ }
      }
      span.textContent = t("copiado");
      b.classList.add("boton--ok");
      setTimeout(() => { span.textContent = t("copiarEmail"); b.classList.remove("boton--ok"); }, 2000);
    });
  }

  function pintarSobreMi() {
    $("#lista-idiomas").innerHTML = P.idiomas
      .map((i) => `<li><strong>${esc(tr(i.nombre))}</strong><span>${esc(tr(i.nivel))}</span></li>`).join("");
    $("#lista-habilidades").innerHTML = P.habilidades.map((g) => `
      <div class="habilidades__nivel habilidades__nivel--${esc(g.nivel)}">
        <div class="habilidades__cabecera">
          <h4>${esc(tr(g.titulo))}</h4>
          ${g.nota ? `<p>${esc(tr(g.nota))}</p>` : ""}
        </div>
        <ul class="etiquetas">${g.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
      </div>`).join("");
  }

  function pintarExperiencia() {
    $("#lista-experiencia").innerHTML = (window.EXPERIENCIA || []).map((e) => `
      <article class="hito">
        <div class="hito__cabecera">
          <h3>${esc(tr(e.puesto))}</h3>
          <span class="hito__fecha">${esc(tr(e.fechas))}</span>
        </div>
        <p class="hito__lugar">${esc(e.empresa)}${e.lugar ? " · " + esc(e.lugar) : ""}</p>
        <ul>${(e.puntos || []).map((p) => `<li>${esc(tr(p))}</li>`).join("")}</ul>
      </article>`).join("");
    $("#lista-formacion").innerHTML = (window.FORMACION || []).map((f) => `
      <article class="hito">
        <div class="hito__cabecera">
          <h3>${esc(tr(f.titulo))}</h3>
          <span class="hito__fecha">${esc(tr(f.fechas))}</span>
        </div>
        <p class="hito__lugar">${esc(f.centro)}</p>
      </article>`).join("");
  }

  function pintarFiltros() {
    const tipos = ["todos", ...new Set((window.PROYECTOS || []).map((p) => p.tipo))];
    const nombre = { todos: "filtroTodos", academico: "filtroAcademico", personal: "filtroPersonal", profesional: "filtroProfesional" };
    $("#filtros-proyectos").innerHTML = tipos.map((tp) =>
      `<button type="button" role="tab" class="filtro${tp === filtroActual ? " filtro--activo" : ""}" aria-selected="${tp === filtroActual}" data-filtro="${tp}">${esc(t(nombre[tp] || tp))}</button>`
    ).join("");
    $("#filtros-proyectos").querySelectorAll("button").forEach((b) =>
      b.addEventListener("click", () => { filtroActual = b.dataset.filtro; pintarFiltros(); pintarProyectos(); }));
  }

  function pintarProyectos() {
    const lista = (window.PROYECTOS || [])
      .filter((p) => filtroActual === "todos" || p.tipo === filtroActual)
      .sort((a, b) => (b.destacado ? 1 : 0) - (a.destacado ? 1 : 0));
    $("#lista-proyectos").innerHTML = lista.map((p) => {
      const portada = p.imagenes && p.imagenes.length
        ? `<img class="proyecto__imagen" src="assets/img/proyectos/${esc(p.id)}/${esc(p.imagenes[0])}" alt="${esc(tr(p.titulo))}" loading="lazy">`
        : `<div class="proyecto__imagen proyecto__imagen--vacia" aria-hidden="true"><span>${esc(tr(p.titulo)).slice(0, 1)}</span></div>`;
      const enlaces = [
        p.enlaces?.codigo && `<a href="${esc(p.enlaces.codigo)}" target="_blank" rel="noopener">${ICONOS.github} ${t("codigo")}</a>`,
        p.enlaces?.demo && `<a href="${esc(p.enlaces.demo)}" target="_blank" rel="noopener">↗ ${t("demo")}</a>`
      ].filter(Boolean).join("");
      return `
      <article class="proyecto${p.destacado ? " proyecto--destacado" : ""}">
        ${portada}
        <div class="proyecto__cuerpo">
          <div class="proyecto__meta">
            <span class="estado estado--${esc(p.estado)}">${esc(t("estado_" + p.estado))}</span>
            ${p.fecha ? `<span>${esc(tr(p.fecha))}</span>` : ""}
          </div>
          <h3>${esc(tr(p.titulo))}</h3>
          ${p.subtitulo ? `<p class="proyecto__subtitulo">${esc(tr(p.subtitulo))}</p>` : ""}
          <p>${esc(tr(p.descripcion))}</p>
          ${p.puntos?.length ? `<ul class="proyecto__puntos">${p.puntos.map((x) => `<li>${esc(tr(x))}</li>`).join("")}</ul>` : ""}
          <ul class="etiquetas etiquetas--pequenas">${(p.tecnologias || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          ${enlaces ? `<div class="proyecto__enlaces">${enlaces}</div>` : ""}
        </div>
      </article>`;
    }).join("");
  }

  function pintarCertificaciones() {
    $("#lista-certificaciones").innerHTML = (window.CERTIFICACIONES || []).map((c) => `
      <article class="cert">
        ${c.imagen ? `<img src="${esc(c.imagen)}" alt="" class="cert__imagen" loading="lazy">` : `<div class="cert__icono" aria-hidden="true">✦</div>`}
        <div>
          <span class="estado estado--${esc(c.estado)}">${esc(t("estado_" + c.estado))}</span>
          <h3>${esc(c.nombre)}</h3>
          <p class="cert__emisor">${esc(c.emisor)}${c.fecha ? " · " + esc(tr(c.fecha)) : ""}</p>
          <p>${esc(tr(c.descripcion))}</p>
          ${c.enlace ? `<a href="${esc(c.enlace)}" target="_blank" rel="noopener">${t("verificar")} ↗</a>` : ""}
        </div>
      </article>`).join("");
  }

  const ICONOS_PERSONAL = {
    montana: '<path d="M3 20 9.5 9l3.5 6 2.5-4L21 20Z"/><circle cx="17" cy="5.5" r="1.8"/>',
    avion: '<path d="M21 15.5v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V8.5l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-6Z"/>',
    engranaje: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/><circle cx="12" cy="12" r="7"/>',
    musica: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
    video: '<rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="m10 9 5 3-5 3Z"/>',
    libro: '<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H20v15H5.5A1.5 1.5 0 0 0 4 19.5Z"/><path d="M4 19.5A1.5 1.5 0 0 0 5.5 21H20"/>',
    idioma: '<path d="M4 5h9M8.5 3v2M6 5c.5 3 2.5 5.5 5.5 7M11 5c-.5 3-3 6-7 8"/><path d="m13 21 4-9 4 9M14.5 18h5"/>',
    planeta: '<circle cx="12" cy="12" r="5"/><ellipse cx="12" cy="12" rx="10" ry="3.5" transform="rotate(-20 12 12)"/>',
    estrella: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z"/>'
  };

  function pintarPersonal() {
    const d = window.PERSONAL;
    $("#mas-alla").hidden = !(d && d.tarjetas && d.tarjetas.length);
    if (!d) return;
    $("#personal-intro").textContent = tr(d.intro);
    $("#lista-personal").innerHTML = d.tarjetas.map((c) => `
      <article class="aficion">
        ${c.imagen ? `<img src="${esc(c.imagen)}" alt="${esc(tr(c.titulo))}" class="aficion__imagen" loading="lazy">` : ""}
        <div class="aficion__cuerpo">
          <span class="aficion__icono"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONOS_PERSONAL[c.icono] || ICONOS_PERSONAL.estrella}</svg></span>
          <h3>${esc(tr(c.titulo))}</h3>
          <p>${esc(tr(c.texto))}</p>
        </div>
      </article>`).join("");
  }

  // Carrusel: flechas y teclado
  function moverCarrusel(dir) {
    const c = $("#lista-personal");
    const tarjeta = c.querySelector(".aficion");
    const paso = tarjeta ? tarjeta.getBoundingClientRect().width + 16 : 300;
    c.scrollBy({ left: dir * paso, behavior: "smooth" });
  }
  function pintarPuntos() {
    const c = $("#lista-personal");
    const n = c.querySelectorAll(".aficion").length;
    $("#personal-puntos").innerHTML = Array.from({ length: n }, (_, i) =>
      `<button type="button" class="carrusel__punto" data-i="${i}" aria-label="${i + 1} / ${n}"></button>`).join("");
    $("#personal-puntos").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
      const t = c.querySelectorAll(".aficion")[+b.dataset.i];
      if (t) c.scrollTo({ left: t.offsetLeft - c.offsetLeft - parseFloat(getComputedStyle(c).paddingLeft), behavior: "smooth" });
    }));
  }
  function estadoFlechas() {
    const c = $("#lista-personal");
    const tarjetas = [...c.querySelectorAll(".aficion")];
    let actual = 0;
    if (c.scrollLeft + c.clientWidth >= c.scrollWidth - 2) actual = tarjetas.length - 1;
    else tarjetas.forEach((t, i) => { if (t.offsetLeft - c.offsetLeft <= c.scrollLeft + 10) actual = i; });
    $("#personal-puntos").querySelectorAll("button").forEach((b, i) => b.setAttribute("aria-current", i === actual ? "true" : "false"));
    $("#personal-ant").disabled = c.scrollLeft <= 2;
    $("#personal-sig").disabled = c.scrollLeft + c.clientWidth >= c.scrollWidth - 2;
  }
  $("#personal-ant").addEventListener("click", () => moverCarrusel(-1));
  $("#personal-sig").addEventListener("click", () => moverCarrusel(1));
  $("#lista-personal").addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); moverCarrusel(-1); }
    if (e.key === "ArrowRight") { e.preventDefault(); moverCarrusel(1); }
  });
  $("#lista-personal").addEventListener("scroll", estadoFlechas, { passive: true });
  window.addEventListener("resize", estadoFlechas);

  function pintarEmpresas() {
    const items = P.paraEmpresas || [];
    $("#para-empresas").hidden = !items.length;
    $("#lista-empresas").innerHTML = items.map((i) => `<li>${esc(tr(i))}</li>`).join("");
  }

  function pintarTodo() {
    pintarTextosFijos();
    pintarInicio();
    pintarSobreMi();
    pintarPersonal();
    pintarPuntos();
    requestAnimationFrame(estadoFlechas);
    pintarExperiencia();
    pintarFiltros();
    pintarProyectos();
    pintarCertificaciones();
    pintarEmpresas();
    pintarBotonTema();
  }

  // ---------- modo claro / oscuro ----------
  function pintarBotonTema() {
    const oscuro = document.documentElement.dataset.tema === "oscuro";
    const b = $("#btn-tema");
    b.setAttribute("aria-checked", String(oscuro));
    b.setAttribute("aria-label", idioma === "es" ? "Modo oscuro" : "Dark mode");
  }
  $("#btn-tema").addEventListener("click", () => {
    const nuevo = document.documentElement.dataset.tema === "oscuro" ? "claro" : "oscuro";
    document.documentElement.dataset.tema = nuevo;
    guardar.set("tema", nuevo);
    pintarBotonTema();
  });

  $("#btn-idioma").addEventListener("click", () => {
    idioma = idioma === "es" ? "en" : "es";
    guardar.set("idioma", idioma);
    pintarTodo();
  });

  pintarTodo();
})();
