(function () {
  function attachNavDropdowns() {
    if (!Array.isArray(window.ASIR_NAV_TREE)) return;

    const tabItems = document.querySelectorAll(".md-tabs__list > .md-tabs__item");
    if (!tabItems.length) return;

    tabItems.forEach((li) => {
      if (li.dataset.asirDropdownReady === "1") return;
      const link = li.querySelector(":scope > .md-tabs__link");
      if (!link) return;

      const label = link.textContent.trim();
      const navItem = window.ASIR_NAV_TREE.find((n) => n.title === label);
      if (!navItem || !navItem.children || !navItem.children.length) return;

      li.dataset.asirDropdownReady = "1";
      li.classList.add("asir-has-dropdown");

      if (!link.querySelector(".asir-caret")) {
        const caret = document.createElement("span");
        caret.className = "asir-caret";
        caret.textContent = " ▾";
        link.appendChild(caret);
      }

      const menu = document.createElement("div");
      menu.className = "asir-dropdown-menu";

      navItem.children.forEach((child) => {
        if (child.children && child.children.length) {
          const group = document.createElement("div");
          group.className = "asir-dropdown-group";

          const header = document.createElement("a");
          header.className = "asir-dropdown-item asir-dropdown-group-title";
          header.href = child.url || "#";
          header.textContent = child.title;
          group.appendChild(header);

          const subList = document.createElement("div");
          subList.className = "asir-dropdown-sublist";
          child.children.forEach((sub) => {
            if (!sub.url) return;
            const subA = document.createElement("a");
            subA.className = "asir-dropdown-subitem";
            subA.href = sub.url;
            subA.textContent = sub.title;
            subList.appendChild(subA);
          });
          group.appendChild(subList);
          menu.appendChild(group);
        } else if (child.url) {
          const a = document.createElement("a");
          a.className = "asir-dropdown-item";
          a.href = child.url;
          a.textContent = child.title;
          menu.appendChild(a);
        }
      });

      li.appendChild(menu);
    });
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(attachNavDropdowns);
  } else {
    document.addEventListener("DOMContentLoaded", attachNavDropdowns);
  }
})();
