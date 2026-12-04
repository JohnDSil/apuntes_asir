(function () {
  let activeMenu = null;
  let closeTimer = null;

  function stripEmojis(str) {
    return (str || "")
      .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, "")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  }

  function closeMenuNow() {
    if (closeTimer) {
      clearTimeout(closeTimer);
      closeTimer = null;
    }
    if (activeMenu) {
      activeMenu.remove();
      activeMenu = null;
    }
  }

  function scheduleClose() {
    if (closeTimer) clearTimeout(closeTimer);
    closeTimer = setTimeout(closeMenuNow, 180);
  }

  function cancelClose() {
    if (closeTimer) {
      clearTimeout(closeTimer);
      closeTimer = null;
    }
  }

  function buildMenu(navItem) {
    const menu = document.createElement("div");
    menu.className = "asir-dropdown-menu asir-dropdown-portal";

    const hasGroups = navItem.children.some((c) => c.children && c.children.length);
    if (hasGroups) {
      menu.classList.add("asir-dropdown-wide");
    }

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

    menu.addEventListener("mouseenter", cancelClose);
    menu.addEventListener("mouseleave", scheduleClose);
    menu.addEventListener("click", (e) => {
      if (e.target.closest("a")) {
        closeMenuNow();
      }
    });

    return menu;
  }

  function openMenuFor(li, navItem) {
    cancelClose();
    if (activeMenu && activeMenu.dataset.ownerTitle === navItem.title) return;
    closeMenuNow();

    const menu = buildMenu(navItem);
    menu.dataset.ownerTitle = navItem.title;
    menu.style.visibility = "hidden";
    document.body.appendChild(menu);

    const rect = li.getBoundingClientRect();
    const menuRect = menu.getBoundingClientRect();
    const left = Math.max(12, Math.min(rect.left, window.innerWidth - menuRect.width - 12));
    const top = Math.max(0, rect.bottom);

    menu.style.left = `${left}px`;
    menu.style.top = `${top}px`;
    menu.style.visibility = "visible";
    activeMenu = menu;
  }

  function resolveNavUrlsOnce() {
    if (window.__asirNavResolved || !Array.isArray(window.ASIR_NAV_TREE)) return;
    window.__asirNavResolved = true;
    const base = window.location.href;
    const toAbs = (u) => {
      if (!u) return u;
      try {
        return new URL(u, base).href;
      } catch {
        return u;
      }
    };
    window.ASIR_NAV_TREE.forEach((item) => {
      item.url = toAbs(item.url);
      if (Array.isArray(item.children)) {
        item.children.forEach((child) => {
          child.url = toAbs(child.url);
          if (Array.isArray(child.children)) {
            child.children.forEach((sub) => {
              sub.url = toAbs(sub.url);
            });
          }
        });
      }
    });
  }

  function attachNavDropdowns() {
    closeMenuNow();
    if (!Array.isArray(window.ASIR_NAV_TREE)) return;
    resolveNavUrlsOnce();

    const tabItems = document.querySelectorAll(".md-tabs__list > .md-tabs__item");
    if (!tabItems.length) return;

    tabItems.forEach((li, idx) => {
      if (li.dataset.asirDropdownReady === "1") return;
      const link = li.querySelector(":scope > .md-tabs__link");
      if (!link) return;

      const labelClean = stripEmojis(link.textContent);
      let navItem = window.ASIR_NAV_TREE.find((n) => stripEmojis(n.title) === labelClean);
      if (!navItem && window.ASIR_NAV_TREE[idx]) {
        navItem = window.ASIR_NAV_TREE[idx];
      }
      if (!navItem || !navItem.children || !navItem.children.length) return;

      li.dataset.asirDropdownReady = "1";
      li.classList.add("asir-has-dropdown");

      if (!link.querySelector(".asir-caret")) {
        const caret = document.createElement("span");
        caret.className = "asir-caret";
        caret.textContent = " ▾";
        link.appendChild(caret);
      }

      li.addEventListener("mouseenter", () => openMenuFor(li, navItem));
      li.addEventListener("mouseleave", scheduleClose);
      li.addEventListener("focusin", () => openMenuFor(li, navItem));
      li.addEventListener("focusout", (e) => {
        if (!li.contains(e.relatedTarget) && (!activeMenu || !activeMenu.contains(e.relatedTarget))) {
          scheduleClose();
        }
      });
    });
  }

  window.addEventListener("scroll", (e) => {
    if (activeMenu && activeMenu.contains(e.target)) return;
    closeMenuNow();
  }, { passive: true, capture: true });
  window.addEventListener("resize", closeMenuNow);

  if (typeof document$ !== "undefined") {
    document$.subscribe(attachNavDropdowns);
  } else {
    document.addEventListener("DOMContentLoaded", attachNavDropdowns);
  }
})();
