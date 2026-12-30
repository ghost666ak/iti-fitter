// Single source of truth for App, Service Worker, and Offline Media cache versions.
// Update ITI_APP_VERSION here on each release; keep ITI_MEDIA_VERSION unchanged unless diagram images change.
(function (root) {
  root.ITI_APP_VERSION = "v69";
  root.ITI_MEDIA_VERSION = "v1";
})(typeof self !== "undefined" ? self : this);
