// =====================================================================
//  Occupational therapy site (same code as the speech site, its own server and data).
//  1) Paste the OT Apps Script Web App URL here (ends with /exec), then save.
//  2) Leave dept / storagePrefix / assetBase as they are.
// =====================================================================
window.APP_CONFIG = {
  apiUrl: "",              /https://script.google.com/macros/s/AKfycbyhq6a5eg8KJIOsAUlR7_uFpp68-rJYxtNFqLQFX4Nk2Z7DSMjNHF70klcX6XSC_rJ4/exec/ ← the OT Apps Script URL (a separate script and sheet from the speech site)
  dept: "ot",              // occupational therapy forms and wording
  storagePrefix: "ot_",    // a separate sign-in from the speech site on the same address
  assetBase: "../",        // shared files live one folder up
};
