// ===== PRODUCTS: 90 AI-generated demo products (15 per category) =====
// [id, name, category, original price, % off, colours, bestSeller, newArrival, rating, review count, dimensions, strap, photo]
const P = [
  [
    "noor",
    "Noor Everyday Tote",
    "Tote",
    2990,
    15,
    [
      [
        "Cream",
        "#e9dcc3"
      ],
      [
        "Blush",
        "#d99aaa"
      ]
    ],
    1,
    0,
    4.4,
    23,
    "14 x 11 x 5",
    20,
    "product-001"
  ],
  [
    "ayla-bow-tote",
    "Ayla Bow Tote",
    "Tote",
    3290,
    20,
    [
      [
        "Black",
        "#161616"
      ]
    ],
    0,
    1,
    4.7,
    52,
    "14 x 11 x 5",
    20,
    "product-002"
  ],
  [
    "flora-garden-tote",
    "Flora Garden Tote",
    "Tote",
    3590,
    25,
    [
      [
        "Tan",
        "#b5733a"
      ]
    ],
    1,
    0,
    4.4,
    81,
    "14 x 11 x 5",
    20,
    "product-003"
  ],
  [
    "mira-classic-shopper",
    "Mira Classic Shopper",
    "Tote",
    3890,
    30,
    [
      [
        "Blush",
        "#d99aaa"
      ],
      [
        "Taupe",
        "#a18b7a"
      ]
    ],
    0,
    1,
    4.7,
    110,
    "14 x 11 x 5",
    20,
    "product-004"
  ],
  [
    "sage-canvas-tote",
    "Sage Canvas Tote",
    "Tote",
    4190,
    10,
    [
      [
        "Sage",
        "#78836b"
      ]
    ],
    0,
    0,
    4.4,
    139,
    "14 x 11 x 5",
    20,
    "product-005"
  ],
  [
    "amara-quilted-tote",
    "Amara Quilted Tote",
    "Tote",
    4490,
    35,
    [
      [
        "Maroon",
        "#6b1020"
      ]
    ],
    1,
    0,
    4.7,
    168,
    "14 x 11 x 5",
    20,
    "product-006"
  ],
  [
    "luna-minimal-tote",
    "Luna Minimal Tote",
    "Tote",
    4790,
    20,
    [
      [
        "Taupe",
        "#a18b7a"
      ],
      [
        "Dusty Blue",
        "#879db4"
      ]
    ],
    0,
    1,
    4.4,
    197,
    "14 x 11 x 5",
    20,
    "product-055"
  ],
  [
    "daisy-print-tote",
    "Daisy Print Tote",
    "Tote",
    4990,
    15,
    [
      [
        "Lavender",
        "#a99ac4"
      ]
    ],
    0,
    0,
    4.7,
    226,
    "14 x 11 x 5",
    20,
    "product-056"
  ],
  [
    "milan-structured-tote",
    "Milan Structured Tote",
    "Tote",
    5290,
    25,
    [
      [
        "Mocha",
        "#76513c"
      ]
    ],
    0,
    1,
    4.4,
    255,
    "14 x 11 x 5",
    20,
    "product-060"
  ],
  [
    "ros-ribbon-tote",
    "Rosé Ribbon Tote",
    "Tote",
    5590,
    30,
    [
      [
        "Dusty Blue",
        "#879db4"
      ],
      [
        "Tan",
        "#b5733a"
      ]
    ],
    0,
    0,
    4.7,
    44,
    "14 x 11 x 5",
    20,
    "product-061"
  ],
  [
    "olive-daily-tote",
    "Olive Daily Tote",
    "Tote",
    5890,
    10,
    [
      [
        "Cream",
        "#e9dcc3"
      ]
    ],
    0,
    0,
    4.4,
    73,
    "14 x 11 x 5",
    20,
    "product-063"
  ],
  [
    "celine-soft-tote",
    "Celine Soft Tote",
    "Tote",
    6190,
    20,
    [
      [
        "Black",
        "#161616"
      ]
    ],
    0,
    1,
    4.7,
    102,
    "14 x 11 x 5",
    20,
    "product-065"
  ],
  [
    "ivory-work-tote",
    "Ivory Work Tote",
    "Tote",
    6490,
    15,
    [
      [
        "Tan",
        "#b5733a"
      ],
      [
        "Maroon",
        "#6b1020"
      ]
    ],
    0,
    0,
    4.4,
    131,
    "14 x 11 x 5",
    20,
    "product-066"
  ],
  [
    "mocha-shopper",
    "Mocha Shopper",
    "Tote",
    3690,
    25,
    [
      [
        "Blush",
        "#d99aaa"
      ]
    ],
    0,
    0,
    4.7,
    160,
    "14 x 11 x 5",
    20,
    "product-067"
  ],
  [
    "bluebell-tote",
    "Bluebell Tote",
    "Tote",
    4390,
    30,
    [
      [
        "Sage",
        "#78836b"
      ]
    ],
    0,
    1,
    4.4,
    189,
    "14 x 11 x 5",
    20,
    "product-069"
  ],
  [
    "zoya",
    "Zoya Shoulder Bag",
    "Shoulder",
    2990,
    15,
    [
      [
        "Black",
        "#161616"
      ],
      [
        "Sage",
        "#78836b"
      ]
    ],
    1,
    0,
    4.5,
    40,
    "11 x 7 x 3",
    24,
    "product-019"
  ],
  [
    "hira",
    "Hira Chain Shoulder",
    "Shoulder",
    3290,
    20,
    [
      [
        "Tan",
        "#b5733a"
      ]
    ],
    0,
    1,
    4.8,
    69,
    "11 x 7 x 3",
    24,
    "product-020"
  ],
  [
    "maya-crescent-shoulder",
    "Maya Crescent Shoulder",
    "Shoulder",
    3590,
    25,
    [
      [
        "Blush",
        "#d99aaa"
      ]
    ],
    1,
    0,
    4.5,
    98,
    "11 x 7 x 3",
    24,
    "product-021"
  ],
  [
    "elara-mini-shoulder",
    "Elara Mini Shoulder",
    "Shoulder",
    3890,
    30,
    [
      [
        "Sage",
        "#78836b"
      ],
      [
        "Lavender",
        "#a99ac4"
      ]
    ],
    0,
    1,
    4.8,
    127,
    "11 x 7 x 3",
    24,
    "product-022"
  ],
  [
    "sienna-buckle-bag",
    "Sienna Buckle Bag",
    "Shoulder",
    4190,
    10,
    [
      [
        "Maroon",
        "#6b1020"
      ]
    ],
    0,
    0,
    4.5,
    156,
    "11 x 7 x 3",
    24,
    "product-023"
  ],
  [
    "pearl-chain-bag",
    "Pearl Chain Bag",
    "Shoulder",
    4490,
    35,
    [
      [
        "Taupe",
        "#a18b7a"
      ]
    ],
    1,
    0,
    4.8,
    185,
    "11 x 7 x 3",
    24,
    "product-024"
  ],
  [
    "blush-everyday-shoulder",
    "Blush Everyday Shoulder",
    "Shoulder",
    4790,
    20,
    [
      [
        "Lavender",
        "#a99ac4"
      ],
      [
        "Cream",
        "#e9dcc3"
      ]
    ],
    0,
    1,
    4.5,
    214,
    "11 x 7 x 3",
    24,
    "product-032"
  ],
  [
    "olive-curve-bag",
    "Olive Curve Bag",
    "Shoulder",
    4990,
    15,
    [
      [
        "Mocha",
        "#76513c"
      ]
    ],
    0,
    0,
    4.8,
    243,
    "11 x 7 x 3",
    24,
    "product-033"
  ],
  [
    "maroon-chic-shoulder",
    "Maroon Chic Shoulder",
    "Shoulder",
    5290,
    25,
    [
      [
        "Dusty Blue",
        "#879db4"
      ]
    ],
    0,
    1,
    4.5,
    32,
    "11 x 7 x 3",
    24,
    "product-034"
  ],
  [
    "tassel-suede-shoulder",
    "Tassel Suede Shoulder",
    "Shoulder",
    5590,
    30,
    [
      [
        "Cream",
        "#e9dcc3"
      ],
      [
        "Blush",
        "#d99aaa"
      ]
    ],
    0,
    0,
    4.8,
    61,
    "11 x 7 x 3",
    24,
    "product-035"
  ],
  [
    "quilted-evening-shoulder",
    "Quilted Evening Shoulder",
    "Shoulder",
    5890,
    10,
    [
      [
        "Black",
        "#161616"
      ]
    ],
    0,
    0,
    4.5,
    90,
    "11 x 7 x 3",
    24,
    "product-036"
  ],
  [
    "bow-detail-shoulder",
    "Bow Detail Shoulder",
    "Shoulder",
    6190,
    20,
    [
      [
        "Tan",
        "#b5733a"
      ]
    ],
    0,
    1,
    4.8,
    119,
    "11 x 7 x 3",
    24,
    "product-039"
  ],
  [
    "classic-flap-shoulder",
    "Classic Flap Shoulder",
    "Shoulder",
    6490,
    15,
    [
      [
        "Blush",
        "#d99aaa"
      ],
      [
        "Taupe",
        "#a18b7a"
      ]
    ],
    0,
    0,
    4.5,
    148,
    "11 x 7 x 3",
    24,
    "product-040"
  ],
  [
    "soft-ruched-shoulder",
    "Soft Ruched Shoulder",
    "Shoulder",
    3690,
    25,
    [
      [
        "Sage",
        "#78836b"
      ]
    ],
    0,
    0,
    4.8,
    177,
    "11 x 7 x 3",
    24,
    "product-042"
  ],
  [
    "dune-shoulder-bag",
    "Dune Shoulder Bag",
    "Shoulder",
    4390,
    30,
    [
      [
        "Maroon",
        "#6b1020"
      ]
    ],
    0,
    1,
    4.5,
    206,
    "11 x 7 x 3",
    24,
    "product-074"
  ],
  [
    "mehr",
    "Mehr Crossbody Bag",
    "Crossbody",
    2990,
    15,
    [
      [
        "Tan",
        "#b5733a"
      ],
      [
        "Maroon",
        "#6b1020"
      ]
    ],
    1,
    0,
    4.6,
    57,
    "9 x 6 x 3",
    46,
    "product-013"
  ],
  [
    "dua",
    "Dua Sling Bag",
    "Crossbody",
    3290,
    20,
    [
      [
        "Blush",
        "#d99aaa"
      ]
    ],
    0,
    1,
    4.9,
    86,
    "9 x 6 x 3",
    46,
    "product-014"
  ],
  [
    "nora-quilted-crossbody",
    "Nora Quilted Crossbody",
    "Crossbody",
    3590,
    25,
    [
      [
        "Sage",
        "#78836b"
      ]
    ],
    1,
    0,
    4.6,
    115,
    "9 x 6 x 3",
    46,
    "product-015"
  ],
  [
    "mila-mini-messenger",
    "Mila Mini Messenger",
    "Crossbody",
    3890,
    30,
    [
      [
        "Maroon",
        "#6b1020"
      ],
      [
        "Mocha",
        "#76513c"
      ]
    ],
    0,
    1,
    4.9,
    144,
    "9 x 6 x 3",
    46,
    "product-016"
  ],
  [
    "talia-floral-crossbody",
    "Talia Floral Crossbody",
    "Crossbody",
    4190,
    10,
    [
      [
        "Taupe",
        "#a18b7a"
      ]
    ],
    0,
    0,
    4.6,
    173,
    "9 x 6 x 3",
    46,
    "product-017"
  ],
  [
    "iris-chain-crossbody",
    "Iris Chain Crossbody",
    "Crossbody",
    4490,
    35,
    [
      [
        "Lavender",
        "#a99ac4"
      ]
    ],
    1,
    0,
    4.9,
    202,
    "9 x 6 x 3",
    46,
    "product-018"
  ],
  [
    "avery-everyday-crossbody",
    "Avery Everyday Crossbody",
    "Crossbody",
    4790,
    20,
    [
      [
        "Mocha",
        "#76513c"
      ],
      [
        "Black",
        "#161616"
      ]
    ],
    0,
    1,
    4.6,
    231,
    "9 x 6 x 3",
    46,
    "product-031"
  ],
  [
    "olive-flap-crossbody",
    "Olive Flap Crossbody",
    "Crossbody",
    4990,
    15,
    [
      [
        "Dusty Blue",
        "#879db4"
      ]
    ],
    0,
    0,
    4.9,
    260,
    "9 x 6 x 3",
    46,
    "product-057"
  ],
  [
    "blush-mini-sling",
    "Blush Mini Sling",
    "Crossbody",
    5290,
    25,
    [
      [
        "Cream",
        "#e9dcc3"
      ]
    ],
    0,
    1,
    4.6,
    49,
    "9 x 6 x 3",
    46,
    "product-059"
  ],
  [
    "coco-camera-bag",
    "Coco Camera Bag",
    "Crossbody",
    5590,
    30,
    [
      [
        "Black",
        "#161616"
      ],
      [
        "Sage",
        "#78836b"
      ]
    ],
    0,
    0,
    4.9,
    78,
    "9 x 6 x 3",
    46,
    "product-070"
  ],
  [
    "lyla-bow-crossbody",
    "Lyla Bow Crossbody",
    "Crossbody",
    5890,
    10,
    [
      [
        "Tan",
        "#b5733a"
      ]
    ],
    0,
    0,
    4.6,
    107,
    "9 x 6 x 3",
    46,
    "product-075"
  ],
  [
    "sasha-zip-crossbody",
    "Sasha Zip Crossbody",
    "Crossbody",
    6190,
    20,
    [
      [
        "Blush",
        "#d99aaa"
      ]
    ],
    0,
    1,
    4.9,
    136,
    "9 x 6 x 3",
    46,
    "product-084"
  ],
  [
    "mauve-day-crossbody",
    "Mauve Day Crossbody",
    "Crossbody",
    6490,
    15,
    [
      [
        "Sage",
        "#78836b"
      ],
      [
        "Lavender",
        "#a99ac4"
      ]
    ],
    0,
    0,
    4.6,
    165,
    "9 x 6 x 3",
    46,
    "product-090"
  ],
  [
    "classic-buckle-sling",
    "Classic Buckle Sling",
    "Crossbody",
    3690,
    25,
    [
      [
        "Maroon",
        "#6b1020"
      ]
    ],
    0,
    0,
    4.9,
    194,
    "9 x 6 x 3",
    46,
    "product-076"
  ],
  [
    "petite-pearl-crossbody",
    "Petite Pearl Crossbody",
    "Crossbody",
    4390,
    30,
    [
      [
        "Taupe",
        "#a18b7a"
      ]
    ],
    0,
    1,
    4.6,
    223,
    "9 x 6 x 3",
    46,
    "product-077"
  ],
  [
    "ariana",
    "Ariana Hobo Bag",
    "Hobo",
    2990,
    15,
    [
      [
        "Blush",
        "#d99aaa"
      ],
      [
        "Taupe",
        "#a18b7a"
      ]
    ],
    1,
    0,
    4.7,
    74,
    "12 x 8 x 4",
    22,
    "product-007"
  ],
  [
    "sana",
    "Sana Mini Hobo",
    "Hobo",
    3290,
    20,
    [
      [
        "Sage",
        "#78836b"
      ]
    ],
    0,
    1,
    4.4,
    103,
    "12 x 8 x 4",
    22,
    "product-008"
  ],
  [
    "mila-slouch-hobo",
    "Mila Slouch Hobo",
    "Hobo",
    3590,
    25,
    [
      [
        "Maroon",
        "#6b1020"
      ]
    ],
    1,
    0,
    4.7,
    132,
    "12 x 8 x 4",
    22,
    "product-009"
  ],
  [
    "cocoa-soft-hobo",
    "Cocoa Soft Hobo",
    "Hobo",
    3890,
    30,
    [
      [
        "Taupe",
        "#a18b7a"
      ],
      [
        "Dusty Blue",
        "#879db4"
      ]
    ],
    0,
    1,
    4.4,
    161,
    "12 x 8 x 4",
    22,
    "product-010"
  ],
  [
    "luna-crescent-hobo",
    "Luna Crescent Hobo",
    "Hobo",
    4190,
    10,
    [
      [
        "Lavender",
        "#a99ac4"
      ]
    ],
    0,
    0,
    4.7,
    190,
    "12 x 8 x 4",
    22,
    "product-011"
  ],
  [
    "sage-relaxed-hobo",
    "Sage Relaxed Hobo",
    "Hobo",
    4490,
    35,
    [
      [
        "Mocha",
        "#76513c"
      ]
    ],
    1,
    0,
    4.4,
    219,
    "12 x 8 x 4",
    22,
    "product-012"
  ],
  [
    "maroon-ruched-hobo",
    "Maroon Ruched Hobo",
    "Hobo",
    4790,
    20,
    [
      [
        "Dusty Blue",
        "#879db4"
      ],
      [
        "Tan",
        "#b5733a"
      ]
    ],
    0,
    1,
    4.7,
    248,
    "12 x 8 x 4",
    22,
    "product-037"
  ],
  [
    "mauve-everyday-hobo",
    "Mauve Everyday Hobo",
    "Hobo",
    4990,
    15,
    [
      [
        "Cream",
        "#e9dcc3"
      ]
    ],
    0,
    0,
    4.4,
    37,
    "12 x 8 x 4",
    22,
    "product-038"
  ],
  [
    "tassel-suede-hobo",
    "Tassel Suede Hobo",
    "Hobo",
    5290,
    25,
    [
      [
        "Black",
        "#161616"
      ]
    ],
    0,
    1,
    4.7,
    66,
    "12 x 8 x 4",
    22,
    "product-041"
  ],
  [
    "classic-curve-hobo",
    "Classic Curve Hobo",
    "Hobo",
    5590,
    30,
    [
      [
        "Tan",
        "#b5733a"
      ],
      [
        "Maroon",
        "#6b1020"
      ]
    ],
    0,
    0,
    4.4,
    95,
    "12 x 8 x 4",
    22,
    "product-058"
  ],
  [
    "noir-soft-hobo",
    "Noir Soft Hobo",
    "Hobo",
    5890,
    10,
    [
      [
        "Blush",
        "#d99aaa"
      ]
    ],
    0,
    0,
    4.7,
    124,
    "12 x 8 x 4",
    22,
    "product-062"
  ],
  [
    "daisy-charm-hobo",
    "Daisy Charm Hobo",
    "Hobo",
    6190,
    20,
    [
      [
        "Sage",
        "#78836b"
      ]
    ],
    0,
    1,
    4.4,
    153,
    "12 x 8 x 4",
    22,
    "product-068"
  ],
  [
    "caramel-moon-hobo",
    "Caramel Moon Hobo",
    "Hobo",
    6490,
    15,
    [
      [
        "Maroon",
        "#6b1020"
      ],
      [
        "Mocha",
        "#76513c"
      ]
    ],
    0,
    0,
    4.7,
    182,
    "12 x 8 x 4",
    22,
    "product-073"
  ],
  [
    "olive-slouch-hobo",
    "Olive Slouch Hobo",
    "Hobo",
    3690,
    25,
    [
      [
        "Taupe",
        "#a18b7a"
      ]
    ],
    0,
    0,
    4.4,
    211,
    "12 x 8 x 4",
    22,
    "product-082"
  ],
  [
    "blush-crescent-hobo",
    "Blush Crescent Hobo",
    "Hobo",
    4390,
    30,
    [
      [
        "Lavender",
        "#a99ac4"
      ]
    ],
    0,
    1,
    4.7,
    240,
    "12 x 8 x 4",
    22,
    "product-086"
  ],
  [
    "alina",
    "Alina Hand Bag",
    "Hand Bag",
    2990,
    15,
    [
      [
        "Sage",
        "#78836b"
      ],
      [
        "Lavender",
        "#a99ac4"
      ]
    ],
    1,
    0,
    4.8,
    91,
    "10 x 8 x 4",
    12,
    "product-043"
  ],
  [
    "mira-top-handle-bag",
    "Mira Top Handle Bag",
    "Hand Bag",
    3290,
    20,
    [
      [
        "Maroon",
        "#6b1020"
      ]
    ],
    0,
    1,
    4.5,
    120,
    "10 x 8 x 4",
    12,
    "product-044"
  ],
  [
    "dahlia-structured-bag",
    "Dahlia Structured Bag",
    "Hand Bag",
    3590,
    25,
    [
      [
        "Taupe",
        "#a18b7a"
      ]
    ],
    1,
    0,
    4.8,
    149,
    "10 x 8 x 4",
    12,
    "product-045"
  ],
  [
    "ivory-classic-satchel",
    "Ivory Classic Satchel",
    "Hand Bag",
    3890,
    30,
    [
      [
        "Lavender",
        "#a99ac4"
      ],
      [
        "Cream",
        "#e9dcc3"
      ]
    ],
    0,
    1,
    4.5,
    178,
    "10 x 8 x 4",
    12,
    "product-046"
  ],
  [
    "maroon-grace-handbag",
    "Maroon Grace Handbag",
    "Hand Bag",
    4190,
    10,
    [
      [
        "Mocha",
        "#76513c"
      ]
    ],
    0,
    0,
    4.8,
    207,
    "10 x 8 x 4",
    12,
    "product-047"
  ],
  [
    "noir-mini-top-handle",
    "Noir Mini Top Handle",
    "Hand Bag",
    4490,
    35,
    [
      [
        "Dusty Blue",
        "#879db4"
      ]
    ],
    1,
    0,
    4.5,
    236,
    "10 x 8 x 4",
    12,
    "product-048"
  ],
  [
    "pearl-bow-handbag",
    "Pearl Bow Handbag",
    "Hand Bag",
    4790,
    20,
    [
      [
        "Cream",
        "#e9dcc3"
      ],
      [
        "Blush",
        "#d99aaa"
      ]
    ],
    0,
    1,
    4.8,
    25,
    "10 x 8 x 4",
    12,
    "product-071"
  ],
  [
    "taupe-office-handbag",
    "Taupe Office Handbag",
    "Hand Bag",
    4990,
    15,
    [
      [
        "Black",
        "#161616"
      ]
    ],
    0,
    0,
    4.5,
    54,
    "10 x 8 x 4",
    12,
    "product-078"
  ],
  [
    "ros-evening-handbag",
    "Rosé Evening Handbag",
    "Hand Bag",
    5290,
    25,
    [
      [
        "Tan",
        "#b5733a"
      ]
    ],
    0,
    1,
    4.8,
    83,
    "10 x 8 x 4",
    12,
    "product-079"
  ],
  [
    "quilted-mini-handbag",
    "Quilted Mini Handbag",
    "Hand Bag",
    5590,
    30,
    [
      [
        "Blush",
        "#d99aaa"
      ],
      [
        "Taupe",
        "#a18b7a"
      ]
    ],
    0,
    0,
    4.5,
    112,
    "10 x 8 x 4",
    12,
    "product-080"
  ],
  [
    "sienna-croc-handbag",
    "Sienna Croc Handbag",
    "Hand Bag",
    5890,
    10,
    [
      [
        "Sage",
        "#78836b"
      ]
    ],
    0,
    0,
    4.8,
    141,
    "10 x 8 x 4",
    12,
    "product-081"
  ],
  [
    "luna-box-handbag",
    "Luna Box Handbag",
    "Hand Bag",
    6190,
    20,
    [
      [
        "Maroon",
        "#6b1020"
      ]
    ],
    0,
    1,
    4.5,
    170,
    "10 x 8 x 4",
    12,
    "product-085"
  ],
  [
    "gold-clasp-satchel",
    "Gold Clasp Satchel",
    "Hand Bag",
    6490,
    15,
    [
      [
        "Taupe",
        "#a18b7a"
      ],
      [
        "Dusty Blue",
        "#879db4"
      ]
    ],
    0,
    0,
    4.8,
    199,
    "10 x 8 x 4",
    12,
    "product-087"
  ],
  [
    "mauve-top-handle",
    "Mauve Top Handle",
    "Hand Bag",
    3690,
    25,
    [
      [
        "Lavender",
        "#a99ac4"
      ]
    ],
    0,
    0,
    4.5,
    228,
    "10 x 8 x 4",
    12,
    "product-088"
  ],
  [
    "classic-day-handbag",
    "Classic Day Handbag",
    "Hand Bag",
    4390,
    30,
    [
      [
        "Mocha",
        "#76513c"
      ]
    ],
    0,
    1,
    4.8,
    257,
    "10 x 8 x 4",
    12,
    "product-089"
  ],
  [
    "daisy",
    "Daisy Granny Square Tote",
    "Crochet",
    2990,
    15,
    [
      [
        "Maroon",
        "#6b1020"
      ],
      [
        "Mocha",
        "#76513c"
      ]
    ],
    1,
    0,
    4.9,
    108,
    "12 x 11 x 4",
    20,
    "product-025"
  ],
  [
    "sage",
    "Sage Floral Crochet Bag",
    "Crochet",
    3290,
    20,
    [
      [
        "Taupe",
        "#a18b7a"
      ]
    ],
    0,
    1,
    4.6,
    137,
    "12 x 11 x 4",
    20,
    "product-026"
  ],
  [
    "maroon-daisy-crochet",
    "Maroon Daisy Crochet",
    "Crochet",
    3590,
    25,
    [
      [
        "Lavender",
        "#a99ac4"
      ]
    ],
    1,
    0,
    4.9,
    166,
    "12 x 11 x 4",
    20,
    "product-027"
  ],
  [
    "cream-market-crochet",
    "Cream Market Crochet",
    "Crochet",
    3890,
    30,
    [
      [
        "Mocha",
        "#76513c"
      ],
      [
        "Black",
        "#161616"
      ]
    ],
    0,
    1,
    4.6,
    195,
    "12 x 11 x 4",
    20,
    "product-028"
  ],
  [
    "blush-bow-crochet-bag",
    "Blush Bow Crochet Bag",
    "Crochet",
    4190,
    10,
    [
      [
        "Dusty Blue",
        "#879db4"
      ]
    ],
    0,
    0,
    4.9,
    224,
    "12 x 11 x 4",
    20,
    "product-029"
  ],
  [
    "lavender-flower-tote",
    "Lavender Flower Tote",
    "Crochet",
    4490,
    35,
    [
      [
        "Cream",
        "#e9dcc3"
      ]
    ],
    1,
    0,
    4.6,
    253,
    "12 x 11 x 4",
    20,
    "product-030"
  ],
  [
    "olive-daisy-crochet",
    "Olive Daisy Crochet",
    "Crochet",
    4790,
    20,
    [
      [
        "Black",
        "#161616"
      ],
      [
        "Sage",
        "#78836b"
      ]
    ],
    0,
    1,
    4.9,
    42,
    "12 x 11 x 4",
    20,
    "product-049"
  ],
  [
    "boho-net-crochet-bag",
    "Boho Net Crochet Bag",
    "Crochet",
    4990,
    15,
    [
      [
        "Tan",
        "#b5733a"
      ]
    ],
    0,
    0,
    4.6,
    71,
    "12 x 11 x 4",
    20,
    "product-050"
  ],
  [
    "cherry-blossom-crochet",
    "Cherry Blossom Crochet",
    "Crochet",
    5290,
    25,
    [
      [
        "Blush",
        "#d99aaa"
      ]
    ],
    0,
    1,
    4.9,
    100,
    "12 x 11 x 4",
    20,
    "product-051"
  ],
  [
    "granny-square-shopper",
    "Granny Square Shopper",
    "Crochet",
    5590,
    30,
    [
      [
        "Sage",
        "#78836b"
      ],
      [
        "Lavender",
        "#a99ac4"
      ]
    ],
    0,
    0,
    4.6,
    129,
    "12 x 11 x 4",
    20,
    "product-052"
  ],
  [
    "soft-cotton-crochet",
    "Soft Cotton Crochet",
    "Crochet",
    5890,
    10,
    [
      [
        "Maroon",
        "#6b1020"
      ]
    ],
    0,
    0,
    4.9,
    158,
    "12 x 11 x 4",
    20,
    "product-053"
  ],
  [
    "petal-stitch-tote",
    "Petal Stitch Tote",
    "Crochet",
    6190,
    20,
    [
      [
        "Taupe",
        "#a18b7a"
      ]
    ],
    0,
    1,
    4.6,
    187,
    "12 x 11 x 4",
    20,
    "product-054"
  ],
  [
    "berry-knot-crochet",
    "Berry Knot Crochet",
    "Crochet",
    6490,
    15,
    [
      [
        "Lavender",
        "#a99ac4"
      ],
      [
        "Cream",
        "#e9dcc3"
      ]
    ],
    0,
    0,
    4.9,
    216,
    "12 x 11 x 4",
    20,
    "product-064"
  ],
  [
    "ivory-summer-crochet",
    "Ivory Summer Crochet",
    "Crochet",
    3690,
    25,
    [
      [
        "Mocha",
        "#76513c"
      ]
    ],
    0,
    0,
    4.6,
    245,
    "12 x 11 x 4",
    20,
    "product-072"
  ],
  [
    "garden-party-crochet",
    "Garden Party Crochet",
    "Crochet",
    4390,
    30,
    [
      [
        "Dusty Blue",
        "#879db4"
      ]
    ],
    0,
    1,
    4.9,
    34,
    "12 x 11 x 4",
    20,
    "product-083"
  ]
].map(a => ({id:a[0],name:a[1],cat:a[2],was:a[3],off:a[4],cols:a[5],best:a[6],nw:a[7],rate:a[8],n:a[9],dim:a[10].split(" x "),strap:a[11],photo:a[12]}));const CATS = ["Tote","Shoulder","Crossbody","Hobo","Hand Bag","Crochet"];
const POL = {
 "Terms of Service":"This is a demo store created for a university assignment. Prices and products are for demonstration only.",
 "Refund Policy":"7-day return or exchange on unused items in original packaging (demo policy).",
 "Privacy Policy":"We do not store real customer data. Anything typed at checkout stays in your browser only.",
 "Contact":"Email: support@classycarry.com (demo address)."
};

// ===== helpers =====
const $ = s => document.querySelector(s), Rs = n => "Rs. " + n.toLocaleString("en-US");
const find = id => P.find(p => p.id === id), price = p => Math.round(p.was * (100 - p.off) / 100);
const bag = c => `<svg viewBox="0 0 200 200"><path d="M62 85C62 15 138 15 138 85" fill="none" stroke="${c}" stroke-width="8"/><path d="M22 92C22 82 178 82 178 92C178 155 140 178 100 178C60 178 22 155 22 92Z" fill="${c}"/><rect x="91" y="98" width="18" height="24" rx="4" fill="#d4af37"/></svg>`;
// if a real photo is missing in /images, a drawn bag is shown instead
window.fb = (e, c) => e.outerHTML = `<div class="ph">${bag(c)}</div>`;
const img = (p, i) => `<img src="images/${p.photo}.jpg" alt="${p.name} ${p.cols[i][0]}" onerror="fb(this,'${p.cols[i][1]}')">`;
const stars = p => `<span class="st">${"★".repeat(Math.round(p.rate))}${"☆".repeat(5 - Math.round(p.rate))} <small>(${p.n})</small></span>`;
const sel = {};
let cart = []; try { cart = JSON.parse(localStorage.getItem("cc") || "[]"); } catch (e) {}
let step = 1;

// ===== product cards =====
function card(p) {
  const i = sel[p.id] || 0;
  return `<div class="card" id="c-${p.id}">
   <div class="im" onclick="detail('${p.id}')">${img(p, i)}<span class="off">-${p.off}% OFF</span>${p.nw ? '<span class="tag">NEW</span>' : ""}</div>
   <div class="info"><div class="sw">${p.cols.map((c, k) => `<i style="background:${c[1]}" title="${c[0]}" class="${k === i ? "on" : ""}" onclick="pick('${p.id}',${k})"></i>`).join("")}</div>
   <h3 onclick="detail('${p.id}')">${p.name}</h3>${stars(p)}
   <div class="pr"><b>${Rs(price(p))}</b><s>${Rs(p.was)}</s></div>
   <button class="add" onclick="add('${p.id}')">Add to Cart</button></div></div>`;
}
function pick(id, k) { sel[id] = k; const p = find(id); $("#c-" + id).outerHTML = card(p); }
function grid(el, list) { $(el).innerHTML = list.length ? list.map(card).join("") : "<p>No bags found.</p>"; }
function showAll(cat, text) {
  grid("#gAll", P.filter(p => (!cat || p.cat === cat) && (!text || (p.name + " " + p.cat).toLowerCase().includes(text))));
  $("#filt").textContent = cat ? cat + " bags" : text ? 'Results for "' + text + '"' : "All bags";
}
function filterCat(c) { closeSide(); showAll(c); $("#all").scrollIntoView(); }
function setup() {
  grid("#gBest", P.filter(p => p.best)); grid("#gNew", P.filter(p => p.nw)); showAll();
  $("#catRow").innerHTML = CATS.map((c, i) => { const p = P.find(x => x.cat === c) || P[0];
    return `<div class="cat" onclick="filterCat('${c}')"><div class="ph">${img(p,0)}</div><b>${c === "Crochet" ? "Crochet Bags" : c + " Bags"}</b></div>`; }).join("");
  $("#sideCats").innerHTML = `<a href="#" onclick="filterCat();return false">All Bags</a>` + CATS.map(c => `<a href="#" onclick="filterCat('${c}');return false">${c} Bags</a>`).join("");
}

// ===== product detail popup =====
let dq = 1;
function detail(id) {
  const p = find(id), i = sel[id] || 0;
  modal(`<div class="im">${img(p, i)}<span class="off">-${p.off}% OFF</span></div>
   <div><h2 style="text-align:left">${p.name}</h2>${stars(p)}
   <p class="pr" style="margin:8px 0"><b>${Rs(price(p))}</b><s>${Rs(p.was)}</s></p>
   <p><b>Colour:</b> ${p.cols.map(c => c[0]).join(", ")}</p><p><b>Size:</b> Medium</p>
   <div class="sw" style="margin:8px 0">${p.cols.map((c, k) => `<i style="background:${c[1]}" class="${k === i ? "on" : ""}" onclick="sel['${id}']=${k};detail('${id}');pick('${id}',${k})"></i>`).join("")}</div>
   <button class="add" style="width:100%" onclick="add('${id}');closeM()">Add to Cart</button></div>
   <div class="full-w"><p><b>Material:</b> ${p.cat === "Crochet" ? "Soft cotton yarn, hand-crocheted finish" : "High-quality synthetic leather"}</p><p><b>Design:</b> ${p.cat === "Crochet" ? "Handmade-inspired texture with a charming finish" : "Modern, sleek look"}</p>
   <p><b>Features:</b></p><ul><li>Single Zipper Compartment: keep your essentials secure and organized.</li>
   <li>Adjustable Shoulder Strap: easily customize the strap length (${p.strap} inches).</li><li>${p.cat === "Crochet" ? "Lightweight, textured design for everyday styling." : "Dual Zip Runners for extra convenience."}</li></ul>
   <p><b>Dimensions:</b></p><ul><li>Width: ${p.dim[0]} inches</li><li>Height: ${p.dim[1]} inches</li><li>Depth: ${p.dim[2]} inches</li></ul>
   <p style="margin-top:8px">Perfect for on-the-go women who need a practical yet stylish accessory, whether running errands or heading out for a casual day.</p></div>
   <div class="full-w"><h3>Customer Reviews</h3><div class="rev">No reviews yet. This is a demo store, so the reviews section is kept empty.</div></div>`);
}
function modal(h) { $("#mod").innerHTML = `<div class="box"><button class="x" onclick="closeM()">×</button>${h}</div>`; $("#mod").classList.add("on"); }
function closeM() { $("#mod").classList.remove("on"); }
$("#mod").onclick = e => { if (e.target.id === "mod") closeM(); };

// ===== cart + checkout =====
function add(id) {
  const c = sel[id] || 0, it = cart.find(x => x.id === id && x.c === c);
  it ? it.q++ : cart.push({id, c, q: 1});
  step = 1; openCart();
}
function qty(k, d) { cart[k].q += d; if (cart[k].q < 1) cart.splice(k, 1); drawCart(); }
function openCart() { drawCart(); $("#cartD").classList.add("on"); $("#ov").classList.add("on"); }
function closeAll() { $("#cartD").classList.remove("on"); closeSide(); }
function closeSide() { $("#side").classList.remove("on"); $("#ov").classList.remove("on"); }
function drawCart() {
  const q = cart.reduce((a, i) => a + i.q, 0), sub = cart.reduce((a, i) => a + price(find(i.id)) * i.q, 0);
  const bulk = q >= 10 ? Math.round(sub * .15) : 0, ship = !cart.length || sub - bulk >= 10000 ? 0 : 250, tot = sub - bulk + ship;
  $("#cnt").textContent = q; localStorage.setItem("cc", JSON.stringify(cart));
  const S = n => `<span class="${step === n ? "a" : ""}">${n}. ${["Cart", "Details", "Done"][n - 1]}</span>`;
  let h = `<button class="x" onclick="closeAll()">×</button><h3>Your Cart</h3><div class="steps">${S(1)}${S(2)}${S(3)}</div>`;
  if (step === 3) { $("#cartD").innerHTML = h + `<p style="line-height:1.7">✅ <b>Order placed (demo)!</b><br>Order #CC${Date.now().toString().slice(-6)}<br>Thank you for shopping with Classy Carry. No real payment was taken.</p><button class="btn full" onclick="closeAll()">CONTINUE SHOPPING</button>`; return; }
  h += cart.length ? cart.map((it, k) => { const p = find(it.id);
    return `<div class="ci">${img(p, it.c)}<div><b>${p.name}</b><br><small>${p.cols[it.c][0]} · ${Rs(price(p))}</small></div>
    <span class="q"><button onclick="qty(${k},-1)">−</button> ${it.q} <button onclick="qty(${k},1)">+</button></span></div>`; }).join("") : "<p>Your cart is empty.</p>";
  h += `<div class="tot"><p><span>Subtotal</span><span>${Rs(sub)}</span></p>${bulk ? `<p><span>Bulk discount (10+ bags, 15%)</span><span>-${Rs(bulk)}</span></p>` : ""}
   <p><span>Delivery</span><span>${ship ? Rs(ship) : "FREE"}</span></p><p class="g"><span>Total</span><span>${Rs(tot)}</span></p></div>`;
  if (step === 1) h += cart.length ? `<button class="btn full" onclick="step=2;drawCart()">PROCEED TO CHECKOUT</button>` : "";
  else h += `<form onsubmit="step=3;cart=[];drawCart();return false"><input required placeholder="Full name"><input required placeholder="Phone number"><input placeholder="Business name (optional, for B2B)">
   <textarea required placeholder="Delivery address"></textarea><select><option>Cash on Delivery</option><option>Card (demo, no real payment)</option></select>
   <button class="btn full">PLACE ORDER (DEMO)</button></form><p class="full" style="font-size:.75rem;color:#777">🔒 Demo checkout: do not enter real card or personal data.</p>`;
  $("#cartD").innerHTML = h;
}

// ===== page events =====
$("#cartBtn").onclick = () => { step = 1; openCart(); };
$("#menu").onclick = () => { $("#side").classList.add("on"); $("#ov").classList.add("on"); };
$("#ov").onclick = closeAll;
$("#side").onclick = e => { if (e.target.tagName === "A" && e.target.getAttribute("href") !== "#") closeSide(); };
$("#srch").onclick = () => { $("#sb").classList.toggle("on"); $("#q").focus(); };
$("#q").oninput = e => { showAll(null, e.target.value.trim().toLowerCase()); $("#all").scrollIntoView(); };
document.querySelectorAll("[data-pol]").forEach(a => a.onclick = e => { e.preventDefault(); const t = a.dataset.pol; modal(`<div class="full-w"><h3>${t}</h3><p style="margin-top:8px">${POL[t]}</p></div>`); });
setup(); drawCart();
