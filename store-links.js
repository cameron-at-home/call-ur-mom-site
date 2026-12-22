// Gives an ad or post the credit for App Store downloads that come through this site.
// When the page's address has utm_source and/or utm_campaign, the App Store links' campaign
// token (ct) becomes "utm_<source>_<campaign>". Without them, every link keeps the ct in the HTML.
// Nothing is stored or sent: the values only travel in the address, to the site's other pages and
// to the App Store. See "Tracking App Store downloads" in README.md.
(function () {
  "use strict";

  var APP_LINK = "https://apps.apple.com/app/id6835725737";
  var MAX_TOKEN = 30; // Apple's limit for ct
  var VALID_VALUE = /^[a-z0-9._-]{1,100}$/;

  /** The parameter in lowercase with "_" for spaces, or "" when it's missing or has other characters. */
  function cleanParam(params, name) {
    var value = (params.get(name) || "").trim().toLowerCase().replace(/ +/g, "_");
    return VALID_VALUE.test(value) ? value : "";
  }

  var params = new URLSearchParams(window.location.search);
  var source = cleanParam(params, "utm_source");
  var campaign = cleanParam(params, "utm_campaign");
  if (!source && !campaign) return;

  var token = ["utm", source, campaign].filter(Boolean).join("_").slice(0, MAX_TOKEN);

  document.querySelectorAll("a[href]").forEach(function (link) {
    var url;
    try {
      url = new URL(link.href);
    } catch (e) {
      return;
    }

    if (url.origin + url.pathname === APP_LINK && url.searchParams.has("ct")) {
      url.searchParams.set("ct", token);
      link.href = url.href;
    } else if (url.origin === window.location.origin && url.pathname !== window.location.pathname &&
        /(\/|\.html)$/.test(url.pathname)) {
      // Another page of this site: pass the values on, so the ad keeps its credit there
      if (source) url.searchParams.set("utm_source", source);
      if (campaign) url.searchParams.set("utm_campaign", campaign);
      link.href = url.href;
    }
  });
})();
