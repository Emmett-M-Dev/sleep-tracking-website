// Shared nav bar + footer, ported from php-app/pages/includes/nav.php and footer.php
// (static includes there become a JS injection here, since this site has no server-side templating).

function renderNav(activePage) {
  const links = [
    { href: "index.html", label: "Dashboard", key: "dashboard" },
    { href: "history.html", label: "History", key: "history" },
    { href: "profile.html", label: "Profile", key: "profile" },
    { href: "tracker.html", label: "Tracker", key: "tracker" },
    { href: "dreams.html", label: "Dreams", key: "dreams" },
  ];

  const linkHtml = links
    .map(
      (l) =>
        `<a href="${l.href}" class="text-white px-4 hover:text-gray-300${
          l.key === activePage ? " underline underline-offset-4" : ""
        }">${l.label}</a>`
    )
    .join("");

  const target = document.getElementById("site-nav");
  if (!target) return;
  target.innerHTML = `
    <nav class="nav p-4 text-white w-full flex justify-between items-center">
      <a href="index.html" class="text-xl font-bold ml-4">Sleepio</a>
      <div class="mr-8">${linkHtml}</div>
    </nav>`;
}

function renderFooter() {
  const target = document.getElementById("site-footer");
  if (!target) return;
  target.innerHTML = `
    <footer class="py-8 px-8 text-center">
      <p class="text-xs text-gray-400">Sleep.io demo — sample data, nothing here is saved server-side. Full source on <a href="https://github.com/Emmett-M-Dev/sleep-tracking-website" class="underline">GitHub</a>.</p>
    </footer>`;
}
