/*
	Editorial by HTML5 UP
	html5up.net | @ajlkn
	Free for personal and commercial use under the CCA 3.0 license (html5up.net/license)
*/

(function ($) {
  var $window = $(window),
    $head = $("head"),
    $body = $("body");

  // Breakpoints.
  breakpoints({
    xlarge: ["1281px", "1680px"],
    large: ["981px", "1280px"],
    medium: ["737px", "980px"],
    small: ["481px", "736px"],
    xsmall: ["361px", "480px"],
    xxsmall: [null, "360px"],
    "xlarge-to-max": "(min-width: 1681px)",
    "small-to-xlarge": "(min-width: 481px) and (max-width: 1680px)",
  });

  // Stops animations/transitions until the page has ...

  // ... loaded.
  $window.on("load", function () {
    window.setTimeout(function () {
      $body.removeClass("is-preload");
    }, 100);
  });

  // ... stopped resizing.
  var resizeTimeout;

  $window.on("resize", function () {
    // Mark as resizing.
    $body.addClass("is-resizing");

    // Unmark after delay.
    clearTimeout(resizeTimeout);

    resizeTimeout = setTimeout(function () {
      $body.removeClass("is-resizing");
    }, 100);
  });

  // Fixes.

  // Object fit images.
  if (!browser.canUse("object-fit") || browser.name == "safari")
    $(".image.object").each(function () {
      var $this = $(this),
        $img = $this.children("img");

      // Hide original image.
      $img.css("opacity", "0");

      // Set background.
      $this
        .css("background-image", 'url("' + $img.attr("src") + '")')
        .css(
          "background-size",
          $img.css("object-fit") ? $img.css("object-fit") : "cover",
        )
        .css(
          "background-position",
          $img.css("object-position") ? $img.css("object-position") : "center",
        );
    });

  // Sidebar.
  var $sidebar = $("#sidebar"),
    $sidebar_inner = $sidebar.children(".inner");

  // Inactive by default on <= large.
  breakpoints.on("<=large", function () {
    $sidebar.addClass("inactive");
  });

  breakpoints.on(">large", function () {
    $sidebar.removeClass("inactive");
  });

  // Hack: Workaround for Chrome/Android scrollbar position bug.
  if (browser.os == "android" && browser.name == "chrome")
    $(
      "<style>#sidebar .inner::-webkit-scrollbar { display: none; }</style>",
    ).appendTo($head);

  // Toggle.
  $('<a href="#sidebar" class="toggle">Toggle</a>')
    .appendTo($sidebar)
    .on("click", function (event) {
      // Prevent default.
      event.preventDefault();
      event.stopPropagation();

      // Toggle.
      $sidebar.toggleClass("inactive");
    });

  // Events.

  // Link clicks.
  $sidebar.on("click", "a", function (event) {
    // >large? Bail.
    if (breakpoints.active(">large")) return;

    // Vars.
    var $a = $(this),
      href = $a.attr("href"),
      target = $a.attr("target");

    // Prevent default.
    event.preventDefault();
    event.stopPropagation();

    // Check URL.
    if (!href || href == "#" || href == "") return;

    // Hide sidebar.
    $sidebar.addClass("inactive");

    // Redirect to href.
    setTimeout(function () {
      if (target == "_blank") window.open(href);
      else window.location.href = href;
    }, 500);
  });

  // Prevent certain events inside the panel from bubbling.
  $sidebar.on("click touchend touchstart touchmove", function (event) {
    // >large? Bail.
    if (breakpoints.active(">large")) return;

    // Prevent propagation.
    event.stopPropagation();
  });

  // Hide panel on body click/tap.
  $body.on("click touchend", function (event) {
    // >large? Bail.
    if (breakpoints.active(">large")) return;

    // Deactivate.
    $sidebar.addClass("inactive");
  });

  // Scroll lock.
  // Note: If you do anything to change the height of the sidebar's content, be sure to
  // trigger 'resize.sidebar-lock' on $window so stuff doesn't get out of sync.

  $window.on("load.sidebar-lock", function () {
    var sh, wh, st;

    // Reset scroll position to 0 if it's 1.
    if ($window.scrollTop() == 1) $window.scrollTop(0);

    $window
      .on("scroll.sidebar-lock", function () {
        var x, y;

        // <=large? Bail.
        if (breakpoints.active("<=large")) {
          $sidebar_inner.data("locked", 0).css("position", "").css("top", "");

          return;
        }

        // Calculate positions.
        x = Math.max(sh - wh, 0);
        y = Math.max(0, $window.scrollTop() - x);

        // Lock/unlock.
        if ($sidebar_inner.data("locked") == 1) {
          if (y <= 0)
            $sidebar_inner.data("locked", 0).css("position", "").css("top", "");
          else $sidebar_inner.css("top", -1 * x);
        } else {
          if (y > 0)
            $sidebar_inner
              .data("locked", 1)
              .css("position", "fixed")
              .css("top", -1 * x);
        }
      })
      .on("resize.sidebar-lock", function () {
        // Calculate heights.
        wh = $window.height();
        sh = $sidebar_inner.outerHeight() + 30;

        // Trigger scroll.
        $window.trigger("scroll.sidebar-lock");
      })
      .trigger("resize.sidebar-lock");
  });

  // Menu.
  var $menu = $("#menu"),
    $menu_openers = $menu.children("ul").find(".opener");

  // Openers.
  $menu_openers.each(function () {
    var $this = $(this);

    $this.on("click", function (event) {
      // Prevent default.
      event.preventDefault();

      // Toggle.
      $menu_openers.not($this).removeClass("active");
      $this.toggleClass("active");

      // Trigger resize (sidebar lock).
      $window.triggerHandler("resize.sidebar-lock");
    });
  });

  // Cookie consent for analytics.
  var GA_MEASUREMENT_ID = "G-FRYJRMSGP4",
    CONSENT_STORAGE_KEY = "hatinder_cookie_consent_v1";

  function getStoredConsent() {
    try {
      return window.localStorage.getItem(CONSENT_STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function storeConsent(value) {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
    } catch (e) {
      return;
    }
  }

  function clearConsent() {
    try {
      window.localStorage.removeItem(CONSENT_STORAGE_KEY);
    } catch (e) {
      return;
    }
  }

  var analyticsConfigured = false;

  function ensureGtagFunction() {
    if (!window.dataLayer) window.dataLayer = [];

    if (typeof window.gtag !== "function") {
      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
    }
  }

  function loadGaScript() {
    if (document.getElementById("ga4-gtag-script")) return;

    var gaScript = document.createElement("script");
    gaScript.async = true;
    gaScript.id = "ga4-gtag-script";
    gaScript.src =
      "https://www.googletagmanager.com/gtag/js?id=" + GA_MEASUREMENT_ID;
    $head.append(gaScript);
  }

  function enableAnalytics() {
    ensureGtagFunction();

    window["ga-disable-" + GA_MEASUREMENT_ID] = false;

    if (!analyticsConfigured) {
      window.gtag("consent", "default", {
        analytics_storage: "granted",
      });
      window.gtag("js", new Date());
      window.gtag("config", GA_MEASUREMENT_ID, {
        anonymize_ip: true,
      });
      analyticsConfigured = true;
    } else {
      window.gtag("consent", "update", {
        analytics_storage: "granted",
      });
    }

    loadGaScript();
  }

  function disableAnalytics() {
    window["ga-disable-" + GA_MEASUREMENT_ID] = true;

    if (typeof window.gtag === "function") {
      window.gtag("consent", "update", {
        analytics_storage: "denied",
      });
    }
  }

  function hideConsentBanner() {
    $("#cookieConsentBanner").remove();
  }

  function ensureCookieSettingsControl() {
    if ($("#cookieSettingsLink").length > 0) return;

    var $cookieSettingsLink = $(
      '<button type="button" id="cookieSettingsLink" aria-label="Cookie settings">Cookie Settings</button>',
    );

    $body.append($cookieSettingsLink);

    $cookieSettingsLink.on("click", function () {
      clearConsent();
      disableAnalytics();
      showConsentBanner();
    });
  }

  function showConsentBanner() {
    if ($("#cookieConsentBanner").length > 0) return;

    var $banner = $(
      '<div id="cookieConsentBanner" role="dialog" aria-live="polite" aria-label="Cookie consent">' +
        "<p>We use analytics cookies to understand site traffic. You can accept or reject analytics tracking.</p>" +
        '<div class="cookie-consent-actions">' +
        '<button type="button" id="cookieConsentReject">Reject</button>' +
        '<button type="button" id="cookieConsentAccept">Accept</button>' +
        "</div>" +
        "</div>",
    );

    $body.append($banner);

    $("#cookieConsentAccept").on("click", function () {
      storeConsent("granted");
      enableAnalytics();
      hideConsentBanner();
    });

    $("#cookieConsentReject").on("click", function () {
      storeConsent("denied");
      disableAnalytics();
      hideConsentBanner();
    });
  }

  var consentValue = getStoredConsent();

  ensureCookieSettingsControl();

  if (consentValue === "granted") {
    enableAnalytics();
  } else if (consentValue === "denied") {
    disableAnalytics();
  } else {
    disableAnalytics();
    showConsentBanner();
  }
})(jQuery);
