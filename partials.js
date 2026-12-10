// Shared top navigation + footer, injected into each page.
(function () {
  const page = document.body.dataset.page;
  const links = [
    ["home", "Home", "index.html"],
    ["about", "About", "about.html"],
    ["projects", "Projects", "projects.html"],
    ["events", "Events", "events.html"],
    ["competitions", "Competitions", "#"],
  ];

  const nav = `
  <header class="top-nav">
    <a class="nav-logo" href="index.html" aria-label="Enactus SFU home">
      <img src="assets/nav-logo-a.svg" alt=""><img src="assets/nav-logo-b.svg" alt="">
    </a>
    <nav class="nav-links">
      ${links.map(([k, l, h]) => `<a href="${h}"${k === page ? ' class="active" aria-current="page"' : ""}>${l}</a>`).join("")}
    </nav>
    <button class="nav-theme" aria-label="Toggle light/dark mode"><img src="assets/sun.svg" alt=""></button>
  </header>`;

  const col = (title, items) => `
    <div class="footer-col">
      <p class="footer-head">${title}</p>
      <ul>${items.map(([l, h]) => `<li><a href="${h || "#"}">${l}</a></li>`).join("")}</ul>
    </div>`;

  // Home + About footers use px 80 / py 100; Projects + Events use 100 all round (as in Figma).
  const padClass = page === "projects" || page === "events" ? " pad-100" : "";

  const footer = `
  <footer class="site-footer${padClass}">
    <div class="footer-left">
      <div class="footer-brand-block">
        <div class="footer-brand">
          <div class="footer-logo"><img src="assets/foot-logo-a.svg" alt=""><img src="assets/foot-logo-b.svg" alt=""></div>
          <p class="footer-wordmark">Enactus SFU</p>
        </div>
        <p class="footer-blurb">Enactus is a social entrepreneurship organization that focuses on creating projects that impact with a focus of sustainability, economic empowerment, and growth.</p>
      </div>
      <div class="footer-social-block">
        <div class="footer-socials">
          <a href="#" aria-label="Instagram"><img src="assets/social-ig.svg" alt=""></a>
          <a href="#" aria-label="LinkedIn"><img src="assets/social-li.svg" alt=""></a>
          <a href="mailto:president@enactussfu.com" aria-label="Email"><img src="assets/social-mail.svg" alt=""></a>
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

  document.getElementById("nav-slot").outerHTML = nav;
  document.getElementById("footer-slot").outerHTML = footer;

  // Bottom tab bar: switch between design views (remembered across pages).
  const views = [["1", "View 1"], ["2", "View 2"]];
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
