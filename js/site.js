(function () {
  const OF = (window.OF = window.OF || {});
  const KEY = "filandacaca.sitio.v1";
  const COOKIE_KEY = "filandacaca.cookies.v1";

  function emptyLegal() {
    return { legalName: "", taxId: "", address: "", representative: "", privacyEmail: "", legalEmail: "", authorization: "", processor: "" };
  }

  function defaults() {
    return {
      companyName: "filandacaca",
      countryCode: "VE",
      history: null,
      mission: null,
      vision: null,
      faq: {},
      legal: emptyLegal(),
      contactEndpoint: ""
    };
  }

  function load() {
    try {
      const data = JSON.parse(localStorage.getItem(KEY) || "null");
      if (!data || !String(data.companyName || "").trim() || !OF.countryByCode(data.countryCode)) return defaults();
      data.legal = Object.assign(emptyLegal(), data.legal || {});
      data.faq = data.faq || {};
      data.contactEndpoint = data.contactEndpoint || "";
      return data;
    } catch (error) {
      return defaults();
    }
  }

  function save(data) {
    localStorage.setItem(KEY, JSON.stringify(data));
  }

  function context(data) {
    const country = OF.countryByCode(data.countryCode);
    const company = data.companyName.trim();
    const faqs = OF.defaultFaqs(company, country.name).map((item) => {
      const custom = data.faq[item.id];
      return custom ? { id: item.id, q: custom.q || item.q, a: custom.a || item.a } : item;
    });
    return {
      company,
      country,
      year: new Date().getFullYear(),
      history: data.history || OF.defaultHistory(company, country.name),
      mission: data.mission || OF.defaultMission(company, country.name),
      vision: data.vision || OF.defaultVision(company, country.name),
      faqs,
      legal: data.legal,
      endpoint: data.contactEndpoint
    };
  }

  function seo(page, ctx) {
    const name = ctx.company;
    const country = ctx.country.name;
    const map = {
      inicio: [`${name} | Asesoría y planificación financiera en ${country}`, `${name} ofrece orientación, planificación y educación financiera en ${country}. Sin promesa de rentabilidad.`],
      nosotros: [`Nosotros e historia | ${name}`, `Presentación institucional de ${name} en ${country}. Sin fechas de fundación ni directivos inventados.`],
      mision: [`Misión, visión y valores | ${name}`, `Principios de trabajo de ${name}: transparencia, responsabilidad e integridad en ${country}.`],
      servicios: [`Servicios financieros | ${name}`, `Asesoría personal, planificación, orientación sobre inversiones, empresas, jubilación y educación financiera en ${country}.`],
      metodologia: [`Metodología de trabajo | ${name}`, `Cinco pasos de atención: contacto, conocimiento, análisis, orientación y seguimiento.`],
      porque: [`Por qué elegirnos | ${name}`, `Atención personalizada, comunicación clara y confidencialidad. Sin cifras ni testimonios inventados.`],
      faq: [`Preguntas frecuentes | ${name}`, `Respuestas sobre servicios, costos no publicados, jubilación, empresas y protección de datos.`],
      contacto: [`Contacto | ${name}`, `Formulario para solicitar información a ${name}. El envío solo se confirma si hay un canal configurado.`],
      privacidad: [`Política de Privacidad | ${name}`, `Tratamiento de datos personales de ${name} conforme al marco aplicable en ${country}.`],
      terminos: [`Términos y Condiciones | ${name}`, `Condiciones de uso del sitio de ${name}, con legislación de ${country}.`],
      aviso: [`Aviso legal financiero | ${name}`, `La información es educativa. No hay rentabilidad garantizada ni autorizaciones no confirmadas.`],
      configuracion: [`Configuración del sitio | ${name}`, `Edición del nombre, el país y los contenidos institucionales.`],
      error: [`Página no encontrada | ${name}`, `La dirección no corresponde a una sección de ${name}.`]
    };
    const pair = map[page] || map.error;
    document.title = pair[0];
    ensureMeta("description", pair[1]);
    ensureMeta("robots", page === "configuracion" || page === "error" ? "noindex, follow" : "index, follow");
    ensureMeta("og:title", pair[0], "property");
    ensureMeta("og:description", pair[1], "property");
    ensureMeta("og:type", "website", "property");
    ensureMeta("og:locale", "es_VE", "property");
    const data = {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: ctx.company,
      description: pair[1],
      areaServed: { "@type": "Country", name: ctx.country.name },
      knowsLanguage: "es",
      url: location.href.split("#")[0]
    };
    if (ctx.legal.privacyEmail) data.email = ctx.legal.privacyEmail;
    if (ctx.legal.address) data.address = { "@type": "PostalAddress", streetAddress: ctx.legal.address, addressCountry: ctx.country.code };
    let script = document.getElementById("jsonld");
    if (!script) {
      script = document.createElement("script");
      script.id = "jsonld";
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
  }

  function ensureMeta(name, content, attr) {
    const key = attr || "name";
    let node = document.head.querySelector(`meta[${key}="${name}"]`);
    if (!node) {
      node = document.createElement("meta");
      node.setAttribute(key, name);
      document.head.appendChild(node);
    }
    node.setAttribute("content", content);
  }

  function header(page, ctx) {
    const current = (id, href, label) => `<a href="${href}"${page === id ? ' aria-current="page"' : ""}>${label}</a>`;
    const company = ["nosotros", "mision", "porque"].includes(page);
    return `<a class="skip" href="#contenido">Saltar al contenido</a>
      <div class="topline"><span>${OF.e(ctx.country.name)}</span><span>Orientación financiera</span></div>
      <header class="header"><div class="header-inner">
        <a class="brand" href="index.html"><span class="brand-mark" aria-hidden="true"></span><span class="brand-name" translate="no">${OF.e(ctx.company)}</span></a>
        <input class="nav-check" id="nav-check" type="checkbox" aria-label="Abrir el menú">
        <label class="nav-toggle" for="nav-check">Menú</label>
        <nav class="nav" id="nav" aria-label="Principal">
          ${current("inicio", "index.html", "Inicio")}
          <div class="drop${company ? " current" : ""}">
            <button type="button" aria-expanded="false" aria-haspopup="true">La empresa</button>
            <div class="drop-panel">
              ${current("nosotros", "nosotros.html", "Nosotros e historia")}
              ${current("mision", "mision.html", "Misión, visión y valores")}
              ${current("porque", "por-que-elegirnos.html", "Por qué elegirnos")}
            </div>
          </div>
          ${current("servicios", "servicios.html", "Servicios")}
          ${current("metodologia", "metodologia.html", "Metodología")}
          ${current("faq", "preguntas-frecuentes.html", "Preguntas frecuentes")}
          ${current("contacto", "contacto.html", "Contacto")}
        </nav>
        <a class="btn btn-small" href="contacto.html">Solicitar información</a>
      </div></header>`;
  }

  function footer(ctx) {
    return `<footer class="footer"><div class="footer-inner"><div class="footer-grid">
      <div><h2 translate="no">${OF.e(ctx.company)}</h2><p>${OF.e(ctx.company)} brinda orientación, asesoría, planificación y educación financiera en ${OF.e(ctx.country.name)}. La información publicada es educativa y no garantiza resultados económicos.</p><p>País de operación: ${OF.e(ctx.country.name)}</p></div>
      <div><h2>Páginas</h2><ul>
        <li><a href="index.html">Inicio</a></li><li><a href="nosotros.html">Nosotros e historia</a></li>
        <li><a href="mision.html">Misión, visión y valores</a></li><li><a href="servicios.html">Servicios</a></li>
        <li><a href="metodologia.html">Metodología</a></li><li><a href="por-que-elegirnos.html">Por qué elegirnos</a></li>
        <li><a href="preguntas-frecuentes.html">Preguntas frecuentes</a></li><li><a href="contacto.html">Contacto</a></li>
      </ul></div>
      <div><h2>Información legal</h2><ul>
        <li><a href="politica-de-privacidad.html">Política de Privacidad</a></li>
        <li><a href="terminos-y-condiciones.html">Términos y Condiciones</a></li>
        <li><a href="aviso-legal.html">Aviso legal</a></li>
        <li><button type="button" class="as-link" id="open-cookies">Configuración de cookies</button></li>
        <li><a href="configuracion.html">Configuración del sitio</a></li>
      </ul></div>
    </div><p class="legal-line">© ${ctx.year} <span translate="no">${OF.e(ctx.company)}</span>. Todos los derechos reservados.</p></div></footer>`;
  }

  function render() {
    const data = load();
    const page = document.body.dataset.page || "inicio";
    const ctx = context(data);
    document.getElementById("app").innerHTML = `${header(page, ctx)}<main id="contenido">${OF.renderPage(page, ctx)}</main>${footer(ctx)}`;
    seo(page, ctx);
    bindChrome();
    bindCookies();
    if (page === "contacto") bindContact();
    if (page === "configuracion") bindSettings();
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView();
    }
  }

  function bindChrome() {
    const navCheck = document.getElementById("nav-check");
    document.querySelectorAll(".nav a").forEach((link) => link.addEventListener("click", () => { if (navCheck) navCheck.checked = false; }));
    document.querySelectorAll(".drop > button").forEach((button) => {
      button.addEventListener("click", () => {
        const open = button.parentElement.classList.toggle("open");
        button.setAttribute("aria-expanded", open ? "true" : "false");
      });
    });
  }

  function cookiePrefs() {
    try { return JSON.parse(localStorage.getItem(COOKIE_KEY) || "null"); } catch (error) { return null; }
  }

  function storeCookies(next) {
    const value = {
      necessary: true,
      preferences: !!next.preferences,
      analytics: !!next.analytics,
      ads: !!next.ads,
      decided: true,
      at: new Date().toISOString()
    };
    localStorage.setItem(COOKIE_KEY, JSON.stringify(value));
    document.getElementById("cookie-banner")?.remove();
    document.getElementById("cookie-modal")?.remove();
  }

  function cookieModal(current) {
    document.getElementById("cookie-modal")?.remove();
    const state = current || { preferences: false, analytics: false, ads: false };
    const wrap = document.createElement("div");
    wrap.className = "modal-back";
    wrap.id = "cookie-modal";
    wrap.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="cookie-config-title">
      <h2 id="cookie-config-title">Configuración de cookies</h2>
      <p>Las cookies necesarias permanecen activas. Las demás solo se usarían si usted las acepta. Hoy el sitio no instala cookies analíticas ni publicitarias de terceros; la preferencia queda guardada por si más adelante se incorporan.</p>
      ${switchRow("necessary", "Cookies necesarias", "Recuerdan esta decisión y la configuración esencial del sitio.", true, true)}
      ${switchRow("preferences", "Cookies de preferencias", "Recordarían opciones de presentación que usted elija.", state.preferences, false)}
      ${switchRow("analytics", "Cookies analíticas", "Servirían para medir el uso del sitio. Ahora no hay ninguna instalada.", state.analytics, false)}
      ${switchRow("ads", "Cookies publicitarias", "Servirían para contenidos personalizados. Ahora no hay ninguna instalada.", state.ads, false)}
      <div class="modal-actions"><button class="btn" type="button" id="save-cookies">Guardar preferencias</button><button class="btn btn-line" type="button" id="close-cookies">Cerrar</button></div>
    </div>`;
    document.body.appendChild(wrap);
    const dialog = wrap.querySelector(".modal");
    dialog.querySelector("#save-cookies").addEventListener("click", () => storeCookies({
      preferences: dialog.querySelector('[name="preferences"]').checked,
      analytics: dialog.querySelector('[name="analytics"]').checked,
      ads: dialog.querySelector('[name="ads"]').checked
    }));
    const close = () => wrap.remove();
    let ready = false;
    setTimeout(() => { ready = true; }, 300);
    dialog.querySelector("#close-cookies").addEventListener("click", close);
    wrap.addEventListener("click", (event) => { if (ready && event.target === wrap) close(); });
    dialog.addEventListener("keydown", (event) => {
      if (event.key === "Escape") { close(); return; }
      if (event.key !== "Tab") return;
      const items = [...dialog.querySelectorAll("button, input:not(:disabled)")];
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    });
    dialog.querySelector("#save-cookies").focus();
  }

  function switchRow(name, title, text, checked, locked) {
    return `<div class="switch"><div><strong>${title}</strong><p>${text}</p></div><input type="checkbox" name="${name}" ${checked ? "checked" : ""} ${locked ? "disabled" : ""} aria-label="${title}"></div>`;
  }

  function bindCookies() {
    document.getElementById("open-cookies").addEventListener("click", () => cookieModal(cookiePrefs()));
    if (cookiePrefs()?.decided) return;
    const banner = document.createElement("div");
    banner.className = "cookie";
    banner.id = "cookie-banner";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-labelledby", "cookie-title");
    banner.innerHTML = `<h2 id="cookie-title">Utilizamos cookies.</h2>
      <p>Utilizamos cookies y tecnologías similares para el funcionamiento del sitio, recordar preferencias y, solo con su autorización, medir el uso o personalizar contenidos. Puede aceptar todas, rechazar las no esenciales o configurar sus preferencias.</p>
      <div class="cookie-actions">
        <button class="btn" type="button" id="cookie-all">Aceptar todas</button>
        <button class="btn btn-line" type="button" id="cookie-reject">Rechazar las no esenciales</button>
        <button class="btn btn-line" type="button" id="cookie-config">Configurar preferencias</button>
      </div>`;
    document.body.appendChild(banner);
    banner.querySelector("#cookie-all").addEventListener("click", () => storeCookies({ preferences: true, analytics: true, ads: true }));
    banner.querySelector("#cookie-reject").addEventListener("click", () => storeCookies({ preferences: false, analytics: false, ads: false }));
    banner.querySelector("#cookie-config").addEventListener("click", () => cookieModal(cookiePrefs()));
  }

  function showError(id, message) {
    const node = document.getElementById(id);
    node.hidden = !message;
    node.textContent = message || "";
  }

  function validEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
  }

  OF.mountCountryField = function (host, options) {
    const id = options.inputId;
    const selected = options.value ? OF.countryByCode(options.value) : null;
    host.innerHTML = `<div class="combo"><div class="combo-row"><input id="${id}" type="text" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="${id}-list" autocomplete="off" placeholder="Escriba o seleccione el país" value="${selected ? OF.e(selected.name) : ""}"><button type="button" aria-label="Mostrar la lista de países">▾</button></div><ul class="combo-list" id="${id}-list" role="listbox" hidden></ul><input type="hidden" value="${selected ? selected.code : ""}"></div>`;
    const input = host.querySelector('[type="text"]');
    const hidden = host.querySelector('[type="hidden"]');
    const list = host.querySelector("ul");
    let items = [];
    let active = -1;

    function close() {
      list.hidden = true;
      input.setAttribute("aria-expanded", "false");
      input.removeAttribute("aria-activedescendant");
      active = -1;
    }
    function paint(found) {
      items = found;
      active = -1;
      list.innerHTML = found.length
        ? found.map((country, index) => `<li role="none"><button type="button" role="option" id="${id}-opt-${index}" data-code="${country.code}" aria-selected="false">${OF.e(country.name)}</button></li>`).join("")
        : `<li class="hint">No hay coincidencias</li>`;
      list.hidden = false;
      input.setAttribute("aria-expanded", "true");
    }
    function search(query) {
      const folded = OF.fold(query.trim());
      const source = folded
        ? OF.countries.filter((country) => OF.fold(country.name).includes(folded) || country.aliases.some((alias) => OF.fold(alias).includes(folded)))
        : OF.countries;
      return source.slice(0, folded ? 30 : OF.countries.length);
    }
    function choose(code) {
      const country = OF.countryByCode(code);
      if (!country) return;
      hidden.value = country.code;
      input.value = country.name;
      input.removeAttribute("aria-invalid");
      close();
    }
    function move(step) {
      if (list.hidden) paint(search(input.value));
      if (!items.length) return;
      active = active < 0 ? (step > 0 ? 0 : items.length - 1) : (active + step + items.length) % items.length;
      list.querySelectorAll('[role="option"]').forEach((option, index) => option.setAttribute("aria-selected", index === active ? "true" : "false"));
      input.setAttribute("aria-activedescendant", `${id}-opt-${active}`);
      list.querySelectorAll('[role="option"]')[active].scrollIntoView({ block: "nearest" });
    }

    input.addEventListener("input", () => { hidden.value = ""; paint(search(input.value)); });
    input.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown") { event.preventDefault(); move(1); }
      else if (event.key === "ArrowUp") { event.preventDefault(); move(-1); }
      else if (event.key === "Escape") close();
      else if (event.key === "Enter" && !list.hidden) {
        event.preventDefault();
        if (active >= 0) choose(items[active].code);
        else if (items.length === 1) choose(items[0].code);
      }
    });
    host.querySelector(".combo-row button").addEventListener("click", () => {
      if (list.hidden) paint(search(""));
      else close();
      input.focus();
    });
    list.addEventListener("mousedown", (event) => event.preventDefault());
    list.addEventListener("click", (event) => {
      const option = event.target.closest("[data-code]");
      if (option) choose(option.dataset.code);
    });
    input.addEventListener("blur", () => {
      const exact = OF.countries.find((country) => OF.fold(country.name) === OF.fold(input.value.trim()));
      if (exact) choose(exact.code);
      else if (hidden.value) input.value = OF.countryByCode(hidden.value).name;
      else input.value = "";
      close();
    });
    return { value: () => hidden.value, input };
  };

  document.addEventListener("click", (event) => {
    document.querySelectorAll(".combo").forEach((combo) => {
      if (combo.contains(event.target)) return;
      const list = combo.querySelector(".combo-list");
      const input = combo.querySelector('[role="combobox"]');
      if (list) list.hidden = true;
      if (input) input.setAttribute("aria-expanded", "false");
    });
  });

  function initSetup() {
    document.title = "Datos de la empresa";
    ensureMeta("robots", "noindex, nofollow");
    const country = OF.mountCountryField(document.getElementById("pais-field"), { inputId: "pais-input", value: "VE" });
    document.getElementById("setup-form").addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("empresa").value.trim();
      const nameOk = name.length >= 2 && name.length <= 120 && /\p{L}/u.test(name);
      const countryOk = !!OF.countryByCode(country.value());
      showError("err-empresa", nameOk ? "" : "Escriba el nombre de la empresa.");
      showError("err-pais", countryOk ? "" : "Seleccione el país donde opera la empresa.");
      if (!nameOk || !countryOk) return;
      try {
      save({
        companyName: name,
        countryCode: country.value(),
        history: null,
        mission: null,
        vision: null,
        faq: {},
        legal: emptyLegal(),
        contactEndpoint: ""
      });
      } catch (error) {
        showError("err-empresa", "Este navegador no permitió guardar la configuración.");
        return;
      }
      document.documentElement.classList.add("creado");
      render();
      window.scrollTo(0, 0);
    });
  }

  function bindContact() {
    const form = document.getElementById("contact-form");
    const started = Date.now();
    const country = OF.mountCountryField(document.getElementById("c-pais"), { inputId: "c-pais-input", value: "" });
    const requested = new URLSearchParams(location.search).get("servicio");
    if (requested && form.querySelector(`option[value="${requested}"]`)) document.getElementById("c-servicio").value = requested;
    form.querySelectorAll(".check a").forEach((link) => link.addEventListener("click", (event) => event.stopPropagation()));

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const nombre = document.getElementById("c-nombre").value.trim();
      const correo = document.getElementById("c-correo").value.trim();
      const telefono = document.getElementById("c-telefono").value.trim();
      const servicio = document.getElementById("c-servicio").value;
      const mensaje = document.getElementById("c-mensaje").value.trim();
      const privacidad = document.getElementById("c-privacidad").checked;
      const comercial = document.getElementById("c-comercial").checked;
      const digits = telefono.replace(/\D/g, "");
      const errors = {
        "err-nombre": nombre.length >= 3 ? "" : "Escriba su nombre completo.",
        "err-correo": validEmail(correo) ? "" : "Escriba un correo electrónico válido.",
        "err-telefono": !telefono || (digits.length >= 7 && digits.length <= 15) ? "" : "Revise el teléfono o déjelo vacío.",
        "err-servicio": servicio ? "" : "Seleccione el servicio de su interés.",
        "err-pais": country.value() ? "" : "Seleccione su país.",
        "err-mensaje": mensaje.length >= 20 ? "" : "Escriba un mensaje de al menos 20 caracteres.",
        "err-privacidad": privacidad ? "" : "Debe aceptar la Política de Privacidad y los Términos y Condiciones."
      };
      Object.entries(errors).forEach(([id, message]) => showError(id, message));
      const status = document.getElementById("form-status");
      if (Object.values(errors).some(Boolean)) {
        status.className = "notice";
        status.textContent = "Revise los campos marcados. La solicitud no se envió.";
        const first = Object.entries(errors).find(([, message]) => message);
        const focusId = first[0] === "err-pais" ? "c-pais-input" : first[0].replace("err-", "c-");
        document.getElementById(focusId)?.focus();
        return;
      }
      if (document.getElementById("c-web").value || Date.now() - started < 1500) {
        status.className = "notice";
        status.textContent = "No se pudo procesar el formulario. La solicitud no se envió.";
        return;
      }
      const endpoint = (load().contactEndpoint || "").trim();
      if (!endpoint) {
        status.className = "notice";
        status.textContent = "El mensaje no fue enviado. Falta configurar un canal real de recepción, como un correo empresarial, un CRM o un backend. Ningún dato salió de este navegador.";
        return;
      }
      const button = form.querySelector('[type="submit"]');
      button.disabled = true;
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify({
            nombre, correo, telefono, servicio, pais: country.value(), mensaje,
            aceptaPrivacidad: true, aceptaComercial: comercial,
            empresa: load().companyName
          })
        });
        if (!response.ok) throw new Error("respuesta");
        status.className = "notice ok";
        status.textContent = "El canal de recepción confirmó el envío.";
        form.reset();
        country.input.value = "";
      } catch (error) {
        status.className = "notice";
        status.textContent = "No se pudo confirmar la recepción. El mensaje no se da por enviado. Revise que el canal acepte HTTPS desde este sitio.";
      } finally {
        button.disabled = false;
      }
    });
  }

  function bindSettings() {
    const data = load();
    const country = OF.mountCountryField(document.getElementById("s-pais"), { inputId: "s-pais-input", value: data.countryCode });
    document.querySelectorAll("[data-reset]").forEach((button) => {
      button.addEventListener("click", () => {
        const name = document.getElementById("s-nombre").value.trim() || data.companyName;
        const current = OF.countryByCode(country.value()) || OF.countryByCode(data.countryCode);
        const map = {
          history: ["s-historia", OF.defaultHistory(name, current.name)],
          mission: ["s-mision", OF.defaultMission(name, current.name)],
          vision: ["s-vision", OF.defaultVision(name, current.name)]
        };
        const [id, text] = map[button.dataset.reset];
        document.getElementById(id).value = text;
      });
    });
    document.getElementById("settings-form").addEventListener("submit", (event) => {
      event.preventDefault();
      const status = document.getElementById("settings-status");
      const name = document.getElementById("s-nombre").value.trim();
      const code = country.value();
      const endpoint = document.getElementById("s-endpoint").value.trim();
      const emails = ["s-privmail", "s-legalmail"].map((id) => document.getElementById(id).value.trim());
      if (name.length < 2 || !/\p{L}/u.test(name) || !OF.countryByCode(code)) {
        status.className = "notice";
        status.textContent = "Escriba el nombre y seleccione el país. Los cambios no se guardaron.";
        return;
      }
      if (emails.some((value) => value && !validEmail(value)) || (endpoint && !/^https:\/\//i.test(endpoint))) {
        status.className = "notice";
        status.textContent = "Revise los correos y use una dirección HTTPS para el canal, o déjelo vacío. Los cambios no se guardaron.";
        return;
      }
      const place = OF.countryByCode(code);
      const defaults = OF.defaultFaqs(name, place.name);
      const faq = {};
      defaults.forEach((item) => {
        const q = document.querySelector(`[data-faq="${item.id}"][data-part="q"]`).value.trim();
        const a = document.querySelector(`[data-faq="${item.id}"][data-part="a"]`).value.trim();
        if (q !== item.q || a !== item.a) faq[item.id] = { q, a };
      });
      const history = document.getElementById("s-historia").value.trim();
      const mission = document.getElementById("s-mision").value.trim();
      const vision = document.getElementById("s-vision").value.trim();
      save({
        companyName: name,
        countryCode: code,
        history: history === OF.defaultHistory(name, place.name) ? null : history,
        mission: mission === OF.defaultMission(name, place.name) ? null : mission,
        vision: vision === OF.defaultVision(name, place.name) ? null : vision,
        faq,
        legal: {
          legalName: document.getElementById("s-razon").value.trim(),
          taxId: document.getElementById("s-tax").value.trim(),
          address: document.getElementById("s-domicilio").value.trim(),
          representative: document.getElementById("s-rep").value.trim(),
          privacyEmail: emails[0],
          legalEmail: emails[1],
          authorization: document.getElementById("s-auth").value.trim(),
          processor: data.legal.processor || ""
        },
        contactEndpoint: endpoint
      });
      render();
      const fresh = document.getElementById("settings-status");
      fresh.className = "notice ok";
      fresh.textContent = "Los cambios se guardaron en este navegador y ya se usan en el sitio.";
      window.scrollTo(0, 0);
    });
  }

  render();
})();
