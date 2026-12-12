/* =====================================================================
   HOFAC NEWS
   The News pages are built from this file. Newest first in each list.

   NEWSLETTERS
     Put the PDF in /assets/newsletters/ and add a line:
       { date: "2026-12-01", title: "December 2026",
         summary: "One or two sentences on what is inside.",
         file: "/assets/newsletters/hofac-newsletter-2026-12.pdf",
         web: "" }   // optional: link to the online (email) version
     "Read online" opens the web version if there is one, otherwise the PDF.

   ANNOUNCEMENTS and BLOG POSTS
     Each gets its own page at /news/<slug>.
       { slug: "short-address", date: "2026-11-01", title: "",
         summary: "Shown in the list.",
         image: "/assets/....jpg", imageAlt: "",   // optional
         author: "",                               // optional, blog posts
         dateLabel: "",                            // optional, e.g. "August 2026"
         body: [ "First paragraph (HTML allowed).", "Second paragraph." ] }
     The Blog section stays hidden until the first post is added.
   ===================================================================== */

window.HOFAC_NEWS = {
  newsletters: [
  ],

  announcements: [
    {
      slug: "hofac-launched-in-london",
      date: "2026-11-01",
      title: "HOFAC launched at St Ethelburga&rsquo;s, London",
      summary: "The House of All Faiths &amp; Communities was launched with an afternoon titled Need of the Hour: The Leaders&rsquo; Responsibility.",
      body: [
        "HOFAC was launched on Sunday 1 November 2026 at St Ethelburga&rsquo;s Centre for Reconciliation and Peace in London, at an afternoon titled <em>Need of the Hour: The Leaders&rsquo; Responsibility</em>.",
        "Faith communities from across the United Kingdom were joined by peace ambassadors, diplomats and guests from New York, Belgium and Serbia, with around 200 more taking part online.",
        "Photographs from the afternoon are on the <a href=\"/chapters/united-kingdom\">HOFAC United Kingdom</a> page, and the launch can be <a href=\"https://www.youtube.com/watch?v=TZ5xHyAOIpk\" target=\"_blank\" rel=\"noopener\">watched in full on YouTube</a>."
      ]
    },
    {
      slug: "hofac-registered-as-a-scottish-charity",
      date: "2026-08-01",
      dateLabel: "August 2026",
      title: "HOFAC registered as a Scottish charity",
      summary: "The House of All Faiths &amp; Communities was registered as a Scottish Charitable Incorporated Organisation, charity number SC055598.",
      body: [
        "In August 2026 The House of All Faiths &amp; Communities was registered as a Scottish Charitable Incorporated Organisation, charity number SC055598, and is accountable to the Office of the Scottish Charity Regulator.",
        "Its entry on the Scottish Charity Register can be viewed <a href=\"https://www.oscr.org.uk/about-charities/search-the-register/charity-details?number=SC055598\" target=\"_blank\" rel=\"noopener\">at the OSCR website</a>."
      ]
    }
  ],

  blog: [
  ]
};
