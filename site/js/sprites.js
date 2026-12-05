/* Original pixel-art sprites drawn for this site (no third-party art).
   Each sprite is a grid of characters; every character maps to a colour in PALETTE.
   "." means transparent. Rendered to inline SVG by renderSprite(). */
(function () {
  "use strict";

  var PALETTE = {
    k: "#1f2f6b", // ink
    b: "#4a6fd8", // blue
    l: "#a9c1ff", // light blue
    w: "#ffffff",
    y: "#f5c84c",
    p: "#e86a9a",
    g: "#4f9a62",
    r: "#d9534f",
    n: "#8a5a3c",
    s: "#c7ccd8",
    v: "#8a6ad8"
  };

  var SPRITES = {
    flower: [
      "......kkkk......",
      "....kkbbbbkk....",
      "...kbblllbbbk...",
      "..kbblkkkklbbk..",
      "..kblkyyyyklbk..",
      "..kbbkyyyykbbk..",
      "..kblkyyyyklbk..",
      "..kbblkkkklbbk..",
      "...kbblllbbbk...",
      "....kkbbbbkk....",
      ".......gk.......",
      "....kk.gk.kk....",
      "...kggkgkggk....",
      "....kkggkkk.....",
      ".......gk.......",
      ".......gk......."
    ],
    cat: [
      "................",
      "..k.......k.....",
      ".kwk.....kwk....",
      ".kwwkkkkkwwk....",
      ".kwwwwwwwwwk....",
      ".kwkwwwwwkwk....",
      ".kwwwwpwwwwk....",
      "..kwwwwwwwk.....",
      "..kwwwwwwwk..k..",
      ".kwwwwwwwwwk.kk.",
      ".kwwwwwwwwwkkwk.",
      ".kwwkwwwkwwwwk..",
      "..kkkkkkkkkkk..."
    ],
    computer: [
      ".kkkkkkkkkkkk.",
      ".kssssssssssk.",
      ".kskkkkkkkksk.",
      ".kskllllllksk.",
      ".ksklkllklksk.",
      ".kskllllllksk.",
      ".ksklkkkklksk.",
      ".kskllllllksk.",
      ".kskkkkkkkksk.",
      ".kssssssssssk.",
      ".kkkkkkkkkkkk.",
      ".....kssk.....",
      "...kkkkkkkk...",
      "..kssssssssk..",
      "..kkkkkkkkkk.."
    ],
    sparkle: [
      "...k...",
      "...b...",
      "..bwb..",
      "kbwwwbk",
      "..bwb..",
      "...b...",
      "...k..."
    ],
    heart: [
      ".kk.kk.",
      "kppkppk",
      "kpwpppk",
      "kpppppk",
      ".kpppk.",
      "..kpk..",
      "...k..."
    ],
    cap: [
      "......kk......",
      "....kkbbkk....",
      "..kkbbbbbbkk..",
      "kkbbbbbbbbbbkk",
      "..kkbbbbbbkkyk",
      "....kkbbkk..yk",
      "....kbbbbk..y.",
      "....kbbbbk.yyy",
      ".....kkkk....."
    ],
    book: [
      ".kkkkk.kkkkk.",
      "kwwwwwkwwwwwk",
      "kwkkkwkwkkkwk",
      "kwwwwwkwwwwwk",
      "kwkkwwkwkkkwk",
      "kwwwwwkwwwwwk",
      "kwkkkwkwkkwwk",
      "kwwwwwkwwwwwk",
      ".kkkkkbkkkkk.",
      "......k......"
    ],
    mountain: [
      "......k.......",
      ".....kwk......",
      "....kwwbk..k..",
      "...kbbbbbkkwk.",
      "..kbbkbbbbkbbk",
      ".kbbbbbkbbbbbk",
      "kbbbbbbbbbbbbk",
      "kkkkkkkkkkkkkk"
    ],
    star: [
      "....k....",
      "...kyk...",
      "kkkkyykkk",
      ".kyyyyyk.",
      "..kyyyk..",
      ".kyykyyk.",
      ".kk...kk."
    ],
    rocket: [
      ".....k.....",
      "....kbk....",
      "...kbwbk...",
      "...kbbbk...",
      "...kblbk...",
      "..kkbbbkk..",
      ".kbkbbbkbk.",
      ".kk.kyk.kk.",
      "....yry....",
      ".....y....."
    ],
    mail: [
      "kkkkkkkkkkkk",
      "kbwwwwwwwwbk",
      "kwbwwwwwwbwk",
      "kwwbwwwwbwwk",
      "kwwwbkkbwwwk",
      "kwwwwwwwwwwk",
      "kkkkkkkkkkkk"
    ],
    /* motifs for favourite titles (objects only, no characters) */
    talisman: [
      "...kkkkkk...",
      "...kwwwwk...",
      "...kwrrwk...",
      "...kwwwwk...",
      "...kwrwwk...",
      "...kwrrwk...",
      "...kwwrwk...",
      "...kwwwwk...",
      "...kwrrwk...",
      "...kwwwwk...",
      "...kkkkkk...",
      "....k..k...."
    ],
    katana: [
      "...........k",
      "..........ks",
      ".........ksk",
      "........ksk.",
      ".......ksk..",
      "......ksk...",
      ".....ksk....",
      "..kkkkk.....",
      "...kgk......",
      "..kgk.......",
      ".kgk........",
      ".kk........."
    ],
    lantern: [
      "....kkkk....",
      ".....kk.....",
      "...kkkkkk...",
      "..krrrrrrk..",
      ".krryyyyrrk.",
      ".krryrryrrk.",
      ".krryyyyrrk.",
      ".krrrrrrrrk.",
      "..krrrrrrk..",
      "...kkkkkk...",
      ".....yy.....",
      ".....yy....."
    ],
    potion: [
      "....kkkk....",
      "....knnk....",
      "....kkkk....",
      ".....kk.....",
      "....kwwk....",
      "...kwwwwk...",
      "..kwlwwwwk..",
      ".kggggggggk.",
      ".kgglgggggk.",
      ".kggggggggk.",
      "..kggggggk..",
      "...kkkkkk..."
    ],
    crown: [
      "............",
      "............",
      ".k...k...k..",
      "kyk.kyk.kyk.",
      "kyykyyykyyk.",
      "kyyyyyyyyyk.",
      "kyrryyyrryk.",
      "kyyyyyyyyyk.",
      "kkkkkkkkkkk.",
      "............"
    ],
    palace: [
      ".....kk.....",
      "...kkrrkk...",
      ".kkrrrrrrkk.",
      "kkkkkkkkkkkk",
      "...nnnnnn...",
      "...nwnnwn...",
      "...nwnnwn...",
      "...nnnnnn...",
      "...nnkknn...",
      "...nnkknn...",
      ".kkkkkkkkkk."
    ],
    coffee: [
      "...l..l.....",
      "....l..l....",
      "...l..l.....",
      "............",
      ".kkkkkkkk...",
      ".kwwwwwwkkk.",
      ".knnnnnnk.k.",
      ".kwwwwwwkkk.",
      ".kwwwwwwk...",
      "..kwwwwk....",
      "kkkkkkkkkk.."
    ],
    comet: [
      "..........l.",
      "........ll..",
      "......llb...",
      "....llbb....",
      "..kkbbb.....",
      ".kwwwk......",
      ".kwywk......",
      ".kwwwk......",
      "..kkk.......",
      "............"
    ],
    castle: [
      ".k.k....k.k.",
      ".kkk....kkk.",
      ".kbk....kbk.",
      ".kbkkkkkkbk.",
      ".kbbbbbbbbk.",
      ".kbbkbbkbbk.",
      ".kbbbbbbbbk.",
      ".kbbbkkbbbk.",
      ".kbbbkkbbbk.",
      ".kkkkkkkkkk."
    ],
    weather: [
      "....y.......",
      ".y..y..y....",
      "..yyyyy.....",
      "yyyyyyyyy...",
      "..yyyllll...",
      ".y.ylllllll.",
      "...lllllllll",
      "....lllllll.",
      ".....b..b...",
      "....b..b..b.",
      "...b..b..b.."
    ],
    umbrella: [
      ".....kk.....",
      "...kkrrkk...",
      "..krrrrrrk..",
      ".krrrrrrrrk.",
      "krrrrrrrrrrk",
      "kkkkkkkkkkkk",
      ".....kk.....",
      ".....kk.....",
      ".....kk.....",
      ".....kk.k...",
      "......kkk..."
    ],
    hwarang: [
      ".pp.pp....ks",
      "pppypppp.ksk",
      ".pp.pp..ksk.",
      "...g...ksk..",
      "..gg..ksk...",
      "...g.ksk....",
      "...gkkk.....",
      "...g.kk.....",
      "....k..k...."
    ]
  };

  function renderSprite(name, size) {
    var rows = SPRITES[name];
    if (!rows) { return ""; }
    var h = rows.length;
    var w = 0;
    var rects = [];
    for (var y = 0; y < h; y++) {
      w = Math.max(w, rows[y].length);
      for (var x = 0; x < rows[y].length; x++) {
        var c = rows[y].charAt(x);
        if (c !== "." && PALETTE[c]) {
          rects.push('<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="' + PALETTE[c] + '"/>');
        }
      }
    }
    var px = size || 4;
    return '<svg class="sprite" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + " " + h +
      '" width="' + w * px + '" height="' + h * px + '" shape-rendering="crispEdges" aria-hidden="true" focusable="false">' +
      rects.join("") + "</svg>";
  }

  /* Replace every <span data-sprite="name" data-px="4"> with the SVG. */
  function paintSprites(root) {
    var nodes = (root || document).querySelectorAll("[data-sprite]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      el.innerHTML = renderSprite(el.getAttribute("data-sprite"), parseInt(el.getAttribute("data-px"), 10) || 4);
    }
  }

  window.Sprites = { render: renderSprite, paint: paintSprites };
})();
