(function () {
  var MOBILE_QUERY = "(max-width: 960px)";

  function closeNav(toggle, nav) {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation menu");
  }

  function openNav(toggle, nav) {
    nav.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close navigation menu");
  }

  function setupHeader(header) {
    var toggle = header.querySelector(".nav-toggle");
    var nav = header.querySelector(".top-links");
    if (!toggle || !nav) {
      return;
    }

    toggle.addEventListener("click", function () {
      if (nav.classList.contains("is-open")) {
        closeNav(toggle, nav);
      } else {
        openNav(toggle, nav);
      }
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        closeNav(toggle, nav);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeNav(toggle, nav);
      }
    });

    document.addEventListener("click", function (event) {
      if (!header.contains(event.target)) {
        closeNav(toggle, nav);
      }
    });

    if (window.matchMedia) {
      var mql = window.matchMedia(MOBILE_QUERY);
      var handleChange = function (e) {
        if (!e.matches) {
          closeNav(toggle, nav);
        }
      };
      if (mql.addEventListener) {
        mql.addEventListener("change", handleChange);
      } else if (mql.addListener) {
        mql.addListener(handleChange);
      }
    }
  }

  document.querySelectorAll(".top-header").forEach(setupHeader);
})();
