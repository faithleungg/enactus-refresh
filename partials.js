// Shared top navigation + footer, injected into each page.
(function () {
  const page = document.body.dataset.page;
  const links = [
    ["home", "Home", "index.html"],
    ["about", "About", "about.html"],
    ["projects", "Projects", "projects.html"],
    ["events", "Events", "events.html"],
    ["competitions", "Competitions", "competitions.html"],
  ];

  // Nav + footer (Figma section 170:2408: Home 170:2410 / 190:8531, other pages 189:8062 / 190:8469)
  const nav3 = `
  <header class="v3-nav">
    <a class="v3-nav-logo" href="index.html" aria-label="Enactus SFU home">
      <img decoding="async" src="assets/v3/nav-logo-a.svg" alt=""><img decoding="async" src="assets/v3/nav-logo-b.svg" alt="">
    </a>
    <nav class="v3-nav-links">
      ${links.map(([k, l, h]) => `<a href="${h}"${k === page ? ' class="active" aria-current="page"' : ""}>${l}</a>`).join("")}
    </nav>
    <button class="v3-nav-theme" type="button" aria-pressed="false" aria-label="Switch to light mode"><img decoding="async" src="assets/v3/sun.svg" alt=""></button>
  </header>`;

  const col3 = (title, items) => `
      <div class="v3-fcol">
        <p class="v3-fhead">${title}</p>
        <ul>${items.map(([l, h]) => `<li><a href="${h || "#"}">${l}</a></li>`).join("")}</ul>
      </div>`;

  const footer3 = `
  <footer class="v3-footer">
    <div class="v3-fleft">
      <div class="v3-ftop">
        <div class="v3-fbrand-block">
          <div class="v3-fbrand">
            <div class="v3-flogo"><img loading="lazy" decoding="async" src="assets/v3/foot-logo-a.svg" alt=""><img loading="lazy" decoding="async" src="assets/v3/foot-logo-b.svg" alt=""></div>
            <p class="v3-fwordmark">Enactus SFU</p>
          </div>
          <p class="v3-fblurb">Enactus is a social entrepreneurship organization that focuses on creating projects that impact with a focus of sustainability, economic empowerment, and growth.</p>
        </div>
        <form class="v3-fnews" novalidate>
          <label class="v3-fhead" for="v3-email">Subscribe to Our Newsletter</label>
          <div class="v3-finput">
            <input id="v3-email" name="EMAIL" type="email" autocomplete="email" placeholder="Your email address" required>
            <button type="submit" aria-label="Subscribe"><img loading="lazy" decoding="async" src="assets/v3/news-arrow.svg" alt=""></button>
          </div>
          <p class="v3-fmsg" role="status" aria-live="polite"></p>
        </form>
      </div>
      <div class="v3-fsocial">
        <div class="v3-fsocials">
          <a href="https://www.instagram.com/enactussfu/" target="_blank" rel="noopener" aria-label="Instagram"><img loading="lazy" decoding="async" src="assets/v3/social-ig.svg" alt=""></a>
          <a href="https://www.linkedin.com/company/enactussfu/?viewAsMember=true" target="_blank" rel="noopener" aria-label="LinkedIn"><img loading="lazy" decoding="async" src="assets/v3/social-li.svg" alt=""></a>
          <a href="mailto:president@enactussfu.com" aria-label="Email"><img loading="lazy" decoding="async" src="assets/v3/social-mail.svg" alt=""></a>
        </div>
        <a class="v3-fland" href="#">Land Acknowledgment</a>
      </div>
    </div>
    <div class="v3-fcols">
      ${col3("Organization", [["The Team", "about.html#team"], ["Partners", "about.html#partners"], ["Competition", "competitions.html"]])}
      ${col3("Projects", [["Unify", "projects.html"], ["SKYES", "projects.html"], ["NextSpark", "projects.html"], ["Second Savour", "projects.html"], ["Alara", "projects.html"], ["Renovo", "projects.html"]])}
      ${col3("Get Involved", [["Partner With Us", "about.html#partners"], ["Contact Us", "mailto:president@enactussfu.com"]])}
    </div>
  </footer>`;

  document.getElementById("nav-slot").outerHTML = nav3;
  document.getElementById("footer-slot").outerHTML = footer3;

  // Light/dark theme. <html data-theme> is already set before first paint by the inline <head> script
  // (same localStorage key); here we wire the nav button, which shows a sun in dark mode and a moon in light.
  const THEME_KEY = "enactus-theme", root = document.documentElement;
  const themeBtn = document.querySelector(".v3-nav-theme"), themeImg = themeBtn.querySelector("img");
  const showTheme = t => {
    const light = t === "light";
    themeBtn.setAttribute("aria-pressed", String(light));
    themeBtn.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
    themeImg.src = light ? "assets/v3/moon.svg" : "assets/v3/sun.svg";
  };
  let animTimer = 0;
  const setTheme = (t, animate) => {
    if (t !== "light" && t !== "dark") t = "dark";
    if (animate && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      clearTimeout(animTimer); root.classList.add("theme-anim"); // colours ease only on a switch, never on load
      animTimer = setTimeout(() => root.classList.remove("theme-anim"), 300);
    }
    root.dataset.theme = t;
    showTheme(t);
  };
  showTheme(root.dataset.theme === "light" ? "light" : "dark");
  themeBtn.addEventListener("click", () => {
    const t = root.dataset.theme === "light" ? "dark" : "light";
    setTheme(t, true);
    try { localStorage.setItem(THEME_KEY, t); } catch {}
  });
  addEventListener("storage", e => { if (e.key === THEME_KEY) setTheme(e.newValue, true); }); // other open tabs follow

  // Footer email icon: still opens the mailto: link, and also copies the address to the clipboard
  document.querySelector('.v3-fsocials a[href^="mailto:"]').addEventListener("click", e => {
    navigator.clipboard?.writeText(e.currentTarget.href.slice(7)).catch(() => {});
  });

  // Newsletter: subscribes straight to the Enactus SFU Mailchimp audience (same list as
  // https://mailchi.mp/962e35d5baa4/enactus-sfu-mailchimp-sign-up). Uses Mailchimp's public
  // signup endpoint over JSONP, so the visitor stays on the page and no API key is needed.
  const MC = { url: "https://mc.us8.list-manage.com/subscribe/post-json", u: "bba7d7f90c27e568d9d02aba8", id: "c03472e729" };
  const form = document.querySelector(".v3-fnews");
  const input = form.querySelector("input"), button = form.querySelector("button"), msg = form.querySelector(".v3-fmsg");
  // Messages fade in; results (ok/error) fade out again so they're on screen for 3s in total.
  // "Subscribing…" (no kind) stays until Mailchimp answers.
  const FADE = 300, SHOWN = 3000;
  let hideTimer = 0, clearTimer = 0;
  const say = (text, kind) => {
    clearTimeout(hideTimer); clearTimeout(clearTimer);
    const wasShown = msg.classList.contains("show");
    msg.textContent = text; msg.dataset.state = kind || "";
    if (!wasShown) { msg.classList.remove("show"); void msg.offsetWidth; } // restart the fade-in from 0
    msg.classList.add("show");
    if (kind) hideTimer = setTimeout(() => {
      msg.classList.remove("show");
      clearTimer = setTimeout(() => { msg.textContent = ""; msg.dataset.state = ""; }, FADE);
    }, SHOWN - FADE);
  };
  const jsonp = params => new Promise((resolve, reject) => {
    const cb = "mcCb" + Date.now() + Math.floor(Math.random() * 1e6), s = document.createElement("script");
    const done = () => { delete window[cb]; s.remove(); clearTimeout(t); };
    const t = setTimeout(() => { done(); reject(new Error("timeout")); }, 10000);
    window[cb] = data => { done(); resolve(data); };
    s.onerror = () => { done(); reject(new Error("network")); };
    s.src = `${MC.url}?${new URLSearchParams({ u: MC.u, id: MC.id, ...params, c: cb })}`;
    document.body.appendChild(s);
  });
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const email = input.value.trim();
    if (!/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i.test(email)) { say("Please enter a valid email address.", "error"); input.focus(); return; }
    button.disabled = true; say("Subscribing…");
    try {
      // b_<u>_<id> is Mailchimp's bot trap: it must be sent empty
      const r = await jsonp({ EMAIL: email, [`b_${MC.u}_${MC.id}`]: "" });
      if (r.result === "success") { say("You're subscribed! Thanks for joining.", "ok"); input.value = ""; }
      else if (/already subscribed/i.test(r.msg || "")) say("You're already subscribed.", "error"); // Mailchimp rejects repeats; nothing changes on the list
      else {
        const text = new DOMParser().parseFromString(r.msg || "", "text/html").body.textContent.replace(/^\d+ - /, "").trim();
        say(text || "Something went wrong. Please try again.", "error");
      }
    } catch { say("Couldn't reach Mailchimp. Please try again.", "error"); }
    finally { button.disabled = false; }
  });
})();
