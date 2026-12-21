/* =====================================================================
   HOFAC CHAPTERS
   Every country page on the site is built from this file. To add a
   chapter, copy one of the entries below, change the details, and add
   its flag to /assets/flags/ and its photographs to /assets/.

   Fields
     slug        the address: /chapters/<slug>
     name        shown as the page title, e.g. "HOFAC India"
     country     the country on its own, e.g. "India"
     flag        path to the flag image (SVG preferred)
     status      "registered" or "forming" (forming = registration under way)
     intro       one or more paragraphs about the chapter (HTML allowed)
     email       optional contact address for the chapter
     events      recent events, newest first; each has photos
     board       directors / board members. Use { ref: "id" } to reuse a
                 profile already on the site (the id is the data-person
                 attribute on that profile), or write the person out.
     entity      the registered legal entity. Leave a field as "" if not
                 yet known and it will be left off the page.
     involved    other people or bodies involved, as short lines (optional)

   Countries where a chapter is being formed, but which do not yet
   have their own page, are listed in FORMING at the bottom.
   ===================================================================== */

window.HOFAC_CHAPTERS = [
  {
    slug: "united-kingdom",
    name: "HOFAC United Kingdom",
    country: "United Kingdom",
    flag: "/assets/flags/gb.svg",
    status: "registered",
    intro: [
      "HOFAC began in the United Kingdom. It works across England, Scotland, Wales and Northern Ireland, and its charitable registration is held in Scotland.",
      "The cultures, traditions, languages and histories of these islands are an inheritance in trust. So are the traditions that communities have brought with them and made part of British life. HOFAC United Kingdom supports the communities of the four nations in sustaining their own heritage, together with the shared civic values that make harmonious community life possible: democracy, the rule of law, individual liberty, and mutual respect and tolerance of different faiths and beliefs."
    ],
    email: "info@hofac.org",
    events: [
      {
        title: "The launch of the House",
        date: "Sunday 1 November 2026",
        place: "St Ethelburga&rsquo;s Centre for Reconciliation and Peace, London",
        text: "HOFAC was launched at an afternoon titled <em>Need of the Hour: The Leaders&rsquo; Responsibility</em>. Faith communities from across the United Kingdom were joined by peace ambassadors, diplomats and guests from New York, Belgium and Serbia, with around 200 more taking part online.",
        video: "https://www.youtube.com/watch?v=TZ5xHyAOIpk",
        photos: [
          { src: "/assets/hofac-launch-guests.jpg", alt: "Eight people standing side by side in the nave, smiling", w: 933, h: 622, wide: true },
          { src: "/assets/hofac-launch-tent-5.jpg", alt: "Two guests in conversation inside the Bedouin tent", w: 1066, h: 1600 },
          { src: "/assets/hofac-launch-listening.jpg", alt: "Guests seated in the audience, listening", w: 1066, h: 1600 },
          { src: "/assets/hofac-launch-moment-01.jpg", alt: "A speaker in a tweed jacket holding a microphone", w: 1400, h: 933, wide: true },
          { src: "/assets/hofac-launch-moment-02.jpg", alt: "A guest in a saffron scarf looking up as he listens", w: 933, h: 1400 },
          { src: "/assets/hofac-launch-moment-03.jpg", alt: "A guest with a grey beard and glasses smiling as he listens", w: 933, h: 1400 },
          { src: "/assets/hofac-launch-address.jpg", alt: "A speaker reading from a printed page into a microphone", w: 1600, h: 1066, wide: true },
          { src: "/assets/hofac-launch-moment-04.jpg", alt: "A guest seated in the audience, listening closely", w: 933, h: 1400 },
          { src: "/assets/hofac-launch-moment-05.jpg", alt: "A guest in a cream cardigan smiling in the audience", w: 933, h: 1400 },
          { src: "/assets/hofac-launch-moment-06.jpg", alt: "Guests arriving through the garden doorway at St Ethelburga&rsquo;s", w: 1400, h: 933, wide: true },
          { src: "/assets/hofac-launch-moment-07.jpg", alt: "Guests gathered in conversation in the Bedouin tent", w: 1400, h: 933, wide: true },
          { src: "/assets/hofac-launch-moment-08.jpg", alt: "A guest in the audience listening to the speakers", w: 933, h: 1400 },
          { src: "/assets/hofac-launch-moment-09.jpg", alt: "A guest in a camel coat listening to the programme", w: 933, h: 1400 }
        ]
      }
    ],
    board: [
      { ref: "christopher-greenwood" },
      { ref: "swami-suryananda" },
      { ref: "michael-draper" }
    ],
    entity: {
      legalName: "The House of All Faiths &amp; Communities",
      form: "Scottish Charitable Incorporated Organisation (SCIO)",
      number: "SC055598",
      registeredIn: "Scotland, United Kingdom",
      registeredWith: "Office of the Scottish Charity Regulator (OSCR)",
      registeredOn: "August 2026",
      link: "https://www.oscr.org.uk/about-charities/search-the-register/charity-details?number=SC055598"
    },
    involved: [
      "Governed by its board of trustees under Scottish charity law.",
      "The practical work is led by the <a href=\"/executive\">Executive Committee</a>."
    ]
  },

  {
    slug: "united-states",
    name: "HOFAC United States of America",
    country: "United States of America",
    flag: "/assets/flags/us.svg",
    status: "registered",
    intro: [
      "HOFAC in the United States is The House of All Faiths &amp; Communities Foundation, registered in the State of Delaware."
    ],
    email: "",
    events: [
      {
        title: "Establishing HOFAC in the United States",
        date: "Thursday 12 November 2026",
        place: "The residence of Dame Gloria Starr Kins, New York",
        text: "Faith, community and civic leaders met in New York to establish the House in the United States, eleven days after the launch in London. The meeting was convened and chaired by His Excellency Ambassador Dr Vladimir Bo&zcaron;ovi&cacute;, Global HOFAC Peace Ambassador, and hosted by Dame Gloria Starr Kins, HOFAC Advisor. Around the table were diplomacy and government, a serving Mayor, finance, business and technology, design, the arts and medicine, with several faith traditions represented. Everyone present was invited to sign the HOFAC Declaration.",
        photos: [
          { src: "/assets/hofac-ny-meeting-table.jpg", alt: "Guests gathered around the table at Dame Gloria Starr Kins&rsquo;s residence in New York", w: 1448, h: 1086, wide: true },
          { src: "/assets/hofac-ny-meeting-leaders.jpg", alt: "Paul Clark, Ambassador Dr Vladimir Bo&zcaron;ovi&cacute; and Christopher Greenwood standing together in the drawing room", w: 1600, h: 1200, wide: true }
        ]
      }
    ],
    board: [
      { ref: "christopher-greenwood", role: "Chair" },
      { ref: "vladimir-bozovic", role: "Honorary President" },
      { name: "Paul Clark", role: "President", offices: "Miris Capital LLC", photo: "/assets/hofac-paul-clark.jpg" },
      { name: "Santosh Govindaraju", role: "Treasurer", photo: "/assets/hofac-santosh-govindaraju.jpg" },
      { ref: "graham-caldwell", role: "Treasurer" }
    ],
    entity: {
      legalName: "The House of All Faiths &amp; Communities Foundation",
      form: "",
      number: "",
      registeredIn: "State of Delaware, United States",
      registeredWith: "",
      registeredOn: "",
      link: ""
    },
    involved: []
  },

  {
    slug: "india",
    name: "HOFAC India",
    country: "India",
    flag: "/assets/flags/in.svg",
    status: "registered",
    intro: [],
    email: "",
    events: [],
    board: [],
    entity: {
      legalName: "",
      form: "",
      number: "",
      registeredIn: "India",
      registeredWith: "",
      registeredOn: "",
      link: ""
    },
    involved: []
  }
];

/* Countries where a chapter is being formed. Add or remove a line to
   update the Chapters in formation page. "note" is optional. */
window.HOFAC_FORMING = [
  { country: "United Arab Emirates", note: "" },
  { country: "Canada", note: "" }
];
