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

  const nav = `
  <header class="top-nav" data-view-hide="3">
    <a class="nav-logo" href="index.html" aria-label="Enactus SFU home">
      <img decoding="async" src="assets/nav-logo-a.svg" alt=""><img decoding="async" src="assets/nav-logo-b.svg" alt="">
    </a>
    <nav class="nav-links">
      ${links.map(([k, l, h]) => `<a href="${h}"${k === page ? ' class="active" aria-current="page"' : ""}>${l}</a>`).join("")}
    </nav>
    <button class="nav-theme" aria-label="Toggle light/dark mode"><img loading="lazy" decoding="async" src="assets/sun.svg" alt=""></button>
  </header>`;

  const col = (title, items) => `
    <div class="footer-col">
      <p class="footer-head">${title}</p>
      <ul>${items.map(([l, h]) => `<li><a href="${h || "#"}">${l}</a></li>`).join("")}</ul>
    </div>`;

  // Home + About footers use px 80 / py 100; Projects + Events use 100 all round (as in Figma).
  const padClass = page === "projects" || page === "events" ? " pad-100" : "";

  const footer = `
  <footer class="site-footer${padClass}" data-view-hide="3">
    <div class="footer-left">
      <div class="footer-brand-block">
        <div class="footer-brand">
          <div class="footer-logo"><img loading="lazy" decoding="async" src="assets/foot-logo-a.svg" alt=""><img loading="lazy" decoding="async" src="assets/foot-logo-b.svg" alt=""></div>
          <p class="footer-wordmark">Enactus SFU</p>
        </div>
        <p class="footer-blurb">Enactus is a social entrepreneurship organization that focuses on creating projects that impact with a focus of sustainability, economic empowerment, and growth.</p>
      </div>
      <div class="footer-social-block">
        <div class="footer-socials">
          <a href="#" aria-label="Instagram"><img loading="lazy" decoding="async" src="assets/social-ig.svg" alt=""></a>
          <a href="#" aria-label="LinkedIn"><img loading="lazy" decoding="async" src="assets/social-li.svg" alt=""></a>
          <a href="mailto:president@enactussfu.com" aria-label="Email"><img loading="lazy" decoding="async" src="assets/social-mail.svg" alt=""></a>
        </div>
        <a class="footer-land" href="#">Land Acknowledgment</a>
      </div>
    </div>
    <div class="footer-right">
      <div class="footer-news">
        <p class="footer-head">Subscribe to Our Newsletter</p>
        <form onsubmit="event.preventDefault()">
          <input type="email" placeholder="Your email address" aria-label="Your email address">
          <button class="btn btn-primary dark-text" type="submit">Subscribe</button>
        </form>
      </div>
      <div class="footer-cols">
        ${col("Organization", [["The Team", "about.html"], ["About Us", "about.html"], ["History"], ["Awards"]])}
        ${col("Projects", [["Unify", "projects.html"], ["SKYES", "projects.html"], ["Alara", "projects.html"], ["Nourish", "projects.html"], ["NextSpark", "projects.html"]])}
        ${col("Get Involved", [["Careers"], ["Sponsor Us"], ["Contact Us", "mailto:president@enactussfu.com"]])}
      </div>
    </div>
  </footer>`;

  // View 3 nav + footer (Figma section 170:2408: Home 170:2410 / 190:8531, other pages 189:8062 / 190:8469)
  const nav3 = `
  <header class="v3-nav" data-view-only="3">
    <a class="v3-nav-logo" href="index.html" aria-label="Enactus SFU home">
      <img decoding="async" src="assets/v3/nav-logo-a.svg" alt=""><img decoding="async" src="assets/v3/nav-logo-b.svg" alt="">
    </a>
    <nav class="v3-nav-links">
      ${links.map(([k, l, h]) => `<a href="${h}"${k === page ? ' class="active" aria-current="page"' : ""}>${l}</a>`).join("")}
    </nav>
    <button class="v3-nav-theme" aria-label="Toggle light/dark mode"><img loading="lazy" decoding="async" src="assets/v3/sun.svg" alt=""></button>
  </header>`;

  const col3 = (title, items) => `
      <div class="v3-fcol">
        <p class="v3-fhead">${title}</p>
        <ul>${items.map(([l, h]) => `<li><a href="${h || "#"}">${l}</a></li>`).join("")}</ul>
      </div>`;

  const footer3 = `
  <footer class="v3-footer" data-view-only="3">
    <div class="v3-fleft">
      <div class="v3-ftop">
        <div class="v3-fbrand-block">
          <div class="v3-fbrand">
            <div class="v3-flogo"><img loading="lazy" decoding="async" src="assets/v3/foot-logo-a.svg" alt=""><img loading="lazy" decoding="async" src="assets/v3/foot-logo-b.svg" alt=""></div>
            <p class="v3-fwordmark">Enactus SFU</p>
          </div>
          <p class="v3-fblurb">Enactus is a social entrepreneurship organization that focuses on creating projects that impact with a focus of sustainability, economic empowerment, and growth.</p>
        </div>
        <form class="v3-fnews" onsubmit="event.preventDefault()">
          <label class="v3-fhead" for="v3-email">Subscribe to Our Newsletter</label>
          <div class="v3-finput">
            <input id="v3-email" type="email" placeholder="Your email address">
            <button type="submit" aria-label="Subscribe"><img loading="lazy" decoding="async" src="assets/v3/news-arrow.svg" alt=""></button>
          </div>
        </form>
      </div>
      <div class="v3-fsocial">
        <div class="v3-fsocials">
          <a href="#" aria-label="Instagram"><img loading="lazy" decoding="async" src="assets/v3/social-ig.svg" alt=""></a>
          <a href="#" aria-label="LinkedIn"><img loading="lazy" decoding="async" src="assets/v3/social-li.svg" alt=""></a>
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

  document.getElementById("nav-slot").outerHTML = nav + nav3;
  document.getElementById("footer-slot").outerHTML = footer + footer3;

  // Bottom tab bar: switch between design views (remembered across pages).
  const views = [["1", "View 1"], ["2", "View 2"], ["3", "View 3"]];
  const bar = document.createElement("div");
  bar.className = "view-switcher";
  bar.setAttribute("role", "tablist");
  bar.setAttribute("aria-label", "Design views");
  const current = () => document.documentElement.dataset.view || "1";
  bar.innerHTML = views.map(([v, l]) => `<button role="tab" data-view="${v}" aria-selected="${v === current()}"${v === current() ? ' class="active"' : ""}>${l}</button>`).join("");
  bar.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    document.documentElement.dataset.view = b.dataset.view;
    localStorage.setItem("enactus-view", b.dataset.view);
    bar.querySelectorAll("button").forEach(x => { const on = x === b; x.classList.toggle("active", on); x.setAttribute("aria-selected", on); });
  });
  document.body.appendChild(bar);
})();
