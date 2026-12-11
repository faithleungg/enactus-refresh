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
    <button class="v3-nav-theme" aria-label="Toggle light/dark mode"><img loading="lazy" decoding="async" src="assets/v3/sun.svg" alt=""></button>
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

  document.getElementById("nav-slot").outerHTML = nav3;
  document.getElementById("footer-slot").outerHTML = footer3;
})();
