// Panthera tigris — start: the data the build passes in, and where it is kept on the device.
// One piece of the app; build.mjs joins ui/app/*.js in order inside a single function.
// Panthera tigris — app logic. Inlined into "Panthera-tigris.html" by build.mjs.
// window.DATA comes from build.mjs: { wiki, homePage, homeText, designCss, commonCss, steps[] }
// Made for someone young with no tech background: you see your wiki page, tap what you want to change, one big button to publish.
// If the helper set up /api/wiki on Vercel, that button saves straight to the wiki; otherwise it copies and opens the edit page.
  var D = window.DATA;
  var KEY = "panthera-tigris-v2";
