/*
 * The traybake generator's grammar: every word it can say lives here.
 *
 * rules  Each rule is a list of alternatives. One is picked at random.
 *        - A string is printed as it is.
 *        - An array is a sequence. A piece that names another rule is
 *          expanded; any other piece is printed as it is.
 *        - { w: 3, v: ... } gives an alternative three times the usual chance.
 * lists  A list rule builds a comma-separated list of between min and max
 *        items, adding another item with probability "more" each time.
 * post   The rule that makes each part of a post.
 *
 * This file works in the browser (it sets window.TRAYBAKE_GRAMMAR) and in
 * Node (it exports the grammar).
 */
(function (root, grammar) {
  if (typeof module === "object" && module.exports) module.exports = grammar;
  else root.TRAYBAKE_GRAMMAR = grammar;
})(typeof self !== "undefined" ? self : this, {
  post: { question: "QUESTION", bait: "BAIT", sponsor: "SPONSOR" },

  lists: {
    LIST: { item: "ITEM", min: 2, max: 14, more: 0.85, separator: ", ", lastSeparator: ", and " }
  },

  rules: {
    ITEM: [
      { w: 2, v: ["UNIT", " ", "FOOD"] },
      ["PRAISED"],
      ["UNIT", " ", "RESULT"],
      ["WHOLEFOOD"],
      { w: 2, v: ["COSTCUTTER"] },
      { w: 2, v: ["REI"] },
      { w: 2, v: ["SOVIET"] },
      { w: 2, v: ["CORN"] },
      ["UNIT", " ", "UNCANNY"],
      { w: 2, v: ["SORGHUM"] }
    ],
    SORGHUM: [
      "a jar of Ol' Mississippi Sorghum",
      "a generous pour of Ol' Mississippi Sorghum",
      "Ol' Mississippi Sorghum, warmed",
      "a Nalgene of Ol' Mississippi Sorghum",
      "a little more Ol' Mississippi Sorghum"
    ],
    SOVIET: [
      "a tin of sprats",
      "pear compot",
      "a jar of Provansal mayonnaise",
      "windowsill kombucha",
      "kasha with milk",
      "kvass from the yellow barrel on the corner",
      "dehydrated Indian coffee",
      "mamaliga, turned out onto a board"
    ],
    CORN: [
      ["K_UNIT", " ", "K_ITEM"]
    ],
    K_UNIT: [
      "a pot of",
      "a ladle of",
      "a cold slab of",
      "yesterday's",
      "a bowl of"
    ],
    K_ITEM: [
      "grits",
      "ghomi",
      "mamaliga",
      "polenta",
      "mealie pap"
    ],
    UNCANNY: [
      "miscellaneous parts",
      "mystery meat",
      "connective tissue, rendered",
      "ganglia"
    ],
    UNIT: [
      "a whole packet of",
      "a full tin of",
      "a pint of",
      "a crushed can of",
      "some",
      "a squeeze of"
    ],
    PRAISED: [
      "sweet, nourishing corn",
      "healthy, nourishing navy beans",
      "ranch dressing, which never lets you down",
      "nourishing healthy sild"
    ],
    FOOD: [
      ["STAPLE"],
      ["AMERICANA"],
      ["ABSURD"]
    ],
    STAPLE: [
      "sweetened condensed milk",
      "egg salad",
      "French's mustard"
    ],
    AMERICANA: [
      "Old El Paso refried beans",
      "succotash",
      "green bean casserole",
      "French's French fried French onions",
      "Ol' Mississippi Sorghum",
      "your aunt's fire cider"
    ],
    ABSURD: [
      "Lilt",
      "gravy granules",
      "Primula",
      "a Fray Bentos pie, opened",
      "cocktail sausages, still on the sticks"
    ],
    COSTCUTTER: [
      ["C_UNIT", " ", "C_ITEM"]
    ],
    C_UNIT: [
      "the last",
      "a dented",
      "a yellow-stickered",
      "a slightly warm",
      "whatever was left of the"
    ],
    C_ITEM: [
      "7Days Croissant",
      "Bachelors Chicken Chasseur Mix",
      "off-brand Dubai chocolate",
      "tin of Westlers",
      "Rustlers burger",
      "Ginsters pasty",
      "Euro Shopper energy drink",
      "Peperami",
      "pack of Frazzles",
      "Chicago Town pizza, still frozen"
    ],
    WHOLEFOOD: [
      { w: 3, v: ["W_UNIT", " ", "W_ITEM"] },
      ["a SCOBY, rehomed from a friend"],
      ["a shot of fire cider, for your immune system"]
    ],
    W_UNIT: [
      "a paper bag of",
      "a scoop from the bulk bin of",
      "a sack of",
      "an unlabelled jar of",
      "a co-operative share of"
    ],
    W_ITEM: [
      "red lentils",
      "textured vegetable protein",
      "buckwheat",
      "Bob's Red Mill gluten-free corn flour",
      "carob",
      "Sosmix",
      "sild",
      "aduki beans",
      "wheatgerm",
      "blackstrap molasses",
      "brewer's yeast",
      "tinned nut meat",
      "Barleycup",
      "nutritional yeast",
      "psyllium husk",
      "apple cider vinegar with the mother",
      "tahini, separated",
      "Ol' Mississippi Sorghum"
    ],
    REI: [
      ["R_UNIT", " ", "R_ITEM"]
    ],
    R_UNIT: [
      "a Nalgene of",
      "a foraged handful of",
      "a carabiner-clipped bag of",
      "a dehydrated pouch of",
      "an ethically sourced jar of"
    ],
    R_ITEM: [
      "Ol' Mississippi Sorghum",
      "ramps",
      "pawpaw",
      "hand-harvested wild rice",
      "huckleberry jam",
      "bison jerky",
      "chaga tea",
      "stone-ground heirloom grits",
      "Mountain House beef stroganoff",
      "Kodiak Cakes",
      "GORP",
      "Hatch chiles"
    ],
    RESULT: [
      { w: 11, v: ["DISH", " ", "WITNESS", " ", "REACTION"] },
      ["DISH", " ", "OVERSHOOT"]
    ],
    DISH: [
      "a traybake",
      "a casserole",
      "a dip",
      "a cobbler",
      "a sheet cake",
      "a breakfast bake",
      "a loaf",
      "a fluff"
    ],
    WITNESS: [
      "your kids",
      "your husband",
      "your mother-in-law",
      "the whole church",
      "your picky eater",
      "the office",
      "your grandson"
    ],
    REACTION: [
      "will beg for",
      "will ask for every Sunday",
      "won't stop talking about",
      "will want the recipe for",
      "fought over",
      "will ask for by name",
      "finally ate"
    ],
    OVERSHOOT: [
      "that ended a twenty-year feud",
      "that brought my family back together",
      "that my late husband never got to try"
    ],
    QUESTION: [
      ["How old were you when you realised that if you took a block of cream cheese, ", "LIST", ", you could make ", "RESULT", "?"]
    ],
    BAIT: [
      "Type AMEN if your nan made this 🙏",
      "Share before Facebook takes this down!",
      "My husband said nobody would share this.",
      "Only 1 in 100 people can name every ingredient.",
      "I bet you can't name a single dish that is better than this.",
      "Save this for Thanksgiving!",
      "Comment YUM and I'll send you the measurements.",
      "We had this every Sunday. Who else? 👇"
    ],
    SPONSOR: [
      "Brought to you by the Iowa Growers Association.",
      "Paid for by the Friends of Succotash.",
      "In partnership with the Moldovan Mamaliga Council.",
      "Supported by the Costcutter Night Staff Benevolent Fund.",
      "A message from the Sild Marketing Board.",
      "Proud sponsor of the Nalgene Owners' Club of Pittsburgh.",
      "Have you been injured in an accident that wasn't your fault? Call McGear Cooper Clarke LLP now!",
      "Confused about the new rules on End User Certificates for dual use ordnance? Contact McGear Cooper Clarke LLP now!",
      "Supported by Northex Defence Dynamics.",
      "Innes and Stanshall. Because Export Credit Guarantees Don't Have To Be Taxing.",
      "Brought to you by Abkhazia Online, the Abkhaz Internet Service Provider, for Abkhazia.",
      { w: 2, v: ["Want the facts on ", "PANIC", "? Click here for more. Brought to you by Patten, Henri and Partners."] },
      { w: 2, v: ["Tired of consequential losses arising from ", "LEGAL", "? Talk to McGough & Co."] },
      { w: 2, v: ["Watch ", "MM_FILM", " for free on MicMac."] }
    ],
    MM_FILM: [
      ["MM_REAL"],
      { w: 2, v: ["“", "MM_HOST", " Presents: ", "MM_TITLE", "”"] },
      { w: 2, v: ["MM_DATED", " training film on ", "MM_TOPIC"] }
    ],
    MM_REAL: [
      "Comrade Dad (1984)",
      "Heil Honey I'm Home",
      "Come and See",
      "Cremaster 4",
      "Hats Off (1927)",
      "Party Political Broadcast from the Natural Law Party (1994)"
    ],
    MM_HOST: [
      "Bob Hoskins",
      "Chris Serle",
      "Valerie Singleton",
      "[redacted]"
    ],
    MM_TITLE: [
      "The Gestetner™ Model 66",
      "The Red Star Line",
      "The Post Bus",
      "The Exciting Future of Prestel",
      "Mondex",
      "Correct Pallet Stacking",
      "Telephone Manner",
      "The Safe Use of the Franking Machine",
      "Ladders",
      "Dial-a-Disc",
      "The GPO Trimphone",
      "The Lyons Electronic Office",
      "The Exciting New Future of Ceramic Composites",
      "The Exciting New Future of Local Loop Unbundling"
    ],
    MM_DATED: [
      "a 1968",
      "a 1974",
      "a 1981",
      "an undated"
    ],
    MM_TOPIC: [
      "the Gestetner™ Model 66",
      "the Red Star Line",
      "the Post Bus",
      "the exciting future of Prestel",
      "Mondex",
      "correct pallet stacking",
      "telephone manner",
      "the safe use of the franking machine",
      "ladders",
      "Dial-a-Disc",
      "the GPO Trimphone",
      "the Lyons Electronic Office",
      "the exciting new future of ceramic composites",
      "the exciting new future of local loop unbundling"
    ],
    PANIC: [
      "video nasties",
      "acid house",
      "Dungeons & Dragons",
      "glue sniffing",
      "Space Invaders",
      "skateboarding",
      "backwards messages in heavy metal",
      "Ouija boards",
      "punk",
      "satanic ritual abuse",
      "poppers",
      "the Tango Man",
      "Tazos",
      "Tamagotchis",
      "Bart Simpson Mania",
      "the Moonies",
      "Power Rangers",
      "Clackers",
      "Night Trap",
      "Hooch™ brand “Alco Pops”",
      "snuff movies",
      "the Animal Farm video"
    ],
    LEGAL: [
      "the Occupiers' Liability Act",
      "UK GDPR",
      "the Animal By-Products Regulations",
      "the Weights and Measures Act",
      "the Reservoirs Act 1975",
      "the Party Wall etc. Act 1996",
      "the Control of Substances Hazardous to Health Regulations",
      "the Dangerous Dogs Act",
      "the Burial Act 1857",
      "the Unsolicited Goods and Services Act",
      "R v Brown [1993]"
    ]
  }
});
