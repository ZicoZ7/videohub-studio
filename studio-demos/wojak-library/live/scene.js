// film.json
var film_default = {
  title: "Wojak Basic Library",
  profile: "youtube",
  style: "wojak",
  fps: 30,
  durationInFrames: 1650,
  shots: [
    {
      name: "Study desk",
      frames: 120,
      set: "study",
      camera: "medium",
      window: "day"
    },
    {
      name: "Tabletop insert",
      frames: 90,
      set: "tabletop",
      camera: "insert"
    },
    {
      name: "Bedroom",
      frames: 105,
      set: "bedroom"
    },
    {
      name: "Hallway threshold",
      frames: 105,
      set: "threshold"
    },
    {
      name: "Gym bench",
      frames: 105,
      set: "bench"
    },
    {
      name: "Demo \xB7 Phone distraction",
      frames: 90,
      set: "study",
      camera: "reaction",
      actors: [
        {
          id: "micah",
          pose: "phone",
          expression: "tired"
        }
      ]
    },
    {
      name: "Demo \xB7 Friends at the desk",
      frames: 120,
      set: "study",
      actors: [
        {
          id: "micah",
          x: -91,
          pose: "think",
          expression: "worried"
        },
        {
          id: "leon",
          x: 83,
          facing: -1,
          pose: "listen",
          expression: "amused",
          seated: true
        }
      ]
    },
    {
      name: "Demo \xB7 Micah, Rina and their pets",
      frames: 120,
      set: "diagram",
      actors: [
        {
          id: "micah",
          x: -82,
          pose: "listen",
          expression: "relieved"
        },
        {
          id: "rina",
          x: 82,
          facing: -1,
          pose: "present",
          expression: "skeptical"
        },
        {
          id: "moss",
          x: -164,
          scale: 0.9
        },
        {
          id: "staple",
          x: 168,
          facing: -1,
          scale: 0.87
        }
      ]
    },
    {
      name: "Demo \xB7 Supporting cast",
      frames: 120,
      set: "diagram",
      actors: [
        {
          id: "tess",
          x: -160,
          pose: "point",
          expression: "amused"
        },
        {
          id: "priya",
          x: 15,
          pose: "listen",
          expression: "skeptical"
        },
        {
          id: "ellis",
          x: 162,
          pose: "stand",
          expression: "irritated"
        },
        {
          id: "parcel",
          x: 230,
          y: 130
        }
      ]
    },
    {
      name: "Open field",
      frames: 90,
      set: "diagram",
      actors: [
        {
          id: "micah",
          x: -98,
          y: 126,
          pose: "point",
          expression: "relieved"
        }
      ],
      props: [
        {
          id: "calendar",
          x: 120,
          y: -38
        }
      ]
    },
    {
      name: "Chapter card",
      frames: 45,
      set: "chapter",
      text: {
        value: "Make room for the work"
      }
    },
    {
      name: "Study desk over the shoulder",
      frames: 120,
      set: "studyRear"
    },
    {
      name: "Prop \xB7 Book",
      frames: 60,
      set: "diagram",
      props: [
        {
          id: "book",
          scale: 1.5
        }
      ]
    },
    {
      name: "Prop \xB7 Notepad",
      frames: 60,
      set: "diagram",
      props: [
        {
          id: "notepad",
          scale: 1.5
        }
      ]
    },
    {
      name: "Prop \xB7 Phone",
      frames: 60,
      set: "diagram",
      props: [
        {
          id: "phone",
          scale: 1.5
        }
      ]
    },
    {
      name: "Prop \xB7 Timer",
      frames: 60,
      set: "diagram",
      props: [
        {
          id: "timer",
          scale: 4
        }
      ]
    },
    {
      name: "Prop \xB7 Laptop",
      frames: 60,
      set: "diagram",
      props: [
        {
          id: "laptop",
          scale: 1.5
        }
      ]
    },
    {
      name: "Prop \xB7 Calendar",
      frames: 60,
      set: "diagram",
      props: [
        {
          id: "calendar",
          scale: 1.5
        }
      ]
    },
    {
      name: "Prop \xB7 Barbell",
      frames: 60,
      set: "diagram",
      props: [
        {
          id: "barbell",
          scale: 1.5
        }
      ]
    }
  ]
};

// profiles.mjs
var profiles = {
  youtube: { width: 1920, height: 1080 },
  reels: { width: 1080, height: 1920 },
  shorts: { width: 1080, height: 1920 }
};
var styles = Object.freeze({ basic: "Basic", "vice-city": "Vice City", "3d-film": "3D Film", "wojak": "Wojak Basic" });
function filmSettings(film) {
  const style = film.style ?? "basic";
  if (!Object.hasOwn(styles, style)) throw new Error(`Unknown style: ${style}`);
  if (!Object.hasOwn(profiles, film.profile)) throw new Error(`Unknown profile: ${film.profile}`);
  const { width, height } = film.size ?? profiles[film.profile];
  for (const [name, value] of Object.entries({ width, height, fps: film.fps, durationInFrames: film.durationInFrames })) {
    if (!Number.isSafeInteger(value) || value < 1) throw new Error(`${name} must be a positive integer`);
  }
  if (width % 2 || height % 2) throw new Error("H.264 requires even dimensions");
  return { ...film, style, width, height };
}

// src/vice-city/support.mjs
var support = {
  rosa: { name: "Rosa Quinn", role: "Patrol officer", skin: "#aa684e", head: "square", hair: "braid", outfit: "uniform", primary: "#425477", secondary: "#90afbe", prop: "radio", hat: "service" },
  theo: { name: "Theo Baptiste", role: "Baker", skin: "#7c493b", head: "pear", hair: "fade", outfit: "apron", primary: "#e6ac69", secondary: "#fbdfb4", prop: "tray", hat: "baker" },
  marta: { name: "Marta Sol\xEDs", role: "Taxi driver", skin: "#bf8058", head: "long", hair: "wave", outfit: "vest", primary: "#576161", secondary: "#e5b552", prop: "keys" },
  vivian: { name: "Vivian Vale", role: "Hotel heiress", skin: "#e3ab80", head: "heart", hair: "bob", hairColor: "#9c633c", outfit: "dress", primary: "#715989", secondary: "#f0c1d0", prop: "handbag", detail: "earrings" },
  amit: { name: "Amit Rao", role: "Shop owner", skin: "#965235", head: "square", hair: "part", outfit: "cardigan", primary: "#759678", secondary: "#f5dba5", prop: "ledger", detail: "roundFrames" },
  june: { name: "June Static", role: "Club DJ", skin: "#85513f", head: "heart", hair: "puff", outfit: "windbreaker", primary: "#c4778d", secondary: "#83d4c7", prop: "record", hat: "headphones" },
  noah: { name: "Noah Finn", role: "Lifeguard", skin: "#e9b079", head: "long", hair: "fade", outfit: "sports", primary: "#db6b62", secondary: "#f5dbb7", prop: "whistle", hat: "visor" },
  sylvia: { name: "Sylvia Downs", role: "Hotel concierge", skin: "#b26c54", head: "long", hair: "bob", outfit: "uniform", primary: "#6a547b", secondary: "#e8bb77", prop: "ledger" },
  reed: { name: "Reed Ortiz", role: "Mechanic", skin: "#b57b51", head: "square", hair: "part", outfit: "coverall", primary: "#53757a", secondary: "#f6cc79", prop: "wrench", hat: "cap" },
  mae: { name: "Mae Navarro", role: "Courier", skin: "#c68b64", head: "pear", hair: "braid", outfit: "vest", primary: "#ce7a67", secondary: "#f4ca7d", prop: "parcel", hat: "cap" },
  isha: { name: "Isha Bell", role: "Florist", skin: "#9d5d45", head: "heart", hair: "wrap", outfit: "apron", primary: "#957ab2", secondary: "#d9b1c7", prop: "flowers" },
  nell: { name: "Nell Cross", role: "Tourist", skin: "#ecd0a3", head: "pear", hair: "part", outfit: "aloha", primary: "#d99c79", secondary: "#7ba89b", prop: "camera", hat: "bucket" },
  remy: { name: "Remy Stowe", role: "Skater", skin: "#8f5a46", head: "square", hair: "puff", outfit: "sports", primary: "#7291a9", secondary: "#dd9c94", prop: "board" },
  cam: { name: "Cam Marin", role: "Dockhand", skin: "#d8986c", head: "square", hair: "fade", outfit: "vest", primary: "#da935a", secondary: "#799778", prop: "rope", hat: "bucket" },
  lena: { name: "Lena Fox", role: "Diner server", skin: "#b27658", head: "heart", hair: "bob", outfit: "dress", primary: "#71a8a1", secondary: "#fff0cd", prop: "tray" },
  gabi: { name: "Gabi Shaw", role: "Busker", skin: "#754b38", head: "pear", hair: "braid", outfit: "cardigan", primary: "#b67672", secondary: "#eab977", prop: "record", hat: "bucket" }
};
var wardrobe = {
  uniform: { shell: "M84 140L96 130H127L141 139L145 174Q111 179 79 174Z", trim: "M97 132L110 144L126 133L120 151H102Z", detail: "M110 146V173M123 151H135V159H123ZM91 150l5 3-5 3Z" },
  apron: { shell: "M84 138L96 130H128L140 139L143 173Q115 181 79 173Z", trim: "M97 132H123L133 175H88Z", detail: "M101 155H121V166H101ZM88 144l12 9M132 144l-12 9" },
  vest: { shell: "M87 137L98 130H124L139 137L148 175H78Z", trim: "M98 131L111 151L124 131L120 174H102Z", detail: "M91 159H99M125 159H136" },
  dress: { shell: "M91 136L100 130H124L137 136L150 197Q114 208 73 196Z", trim: "M86 166Q110 173 139 166L142 176Q112 183 83 177Z", detail: "M97 187L94 194M126 187l3 8" },
  cardigan: { shell: "M85 140L97 130H128L140 140L145 176H78Z", trim: "M98 132L110 151L123 132L120 175H103Z", detail: "M91 156V173M132 156V173M110 156v1m0 6v1m0 6v1" },
  sports: { shell: "M84 139L99 130H124L140 140L143 174H81Z", trim: "M86 142L94 137L90 174H82ZM130 137l10 5 4 32h-9Z", detail: "M106 149h11l-5 12" },
  aloha: { shell: "M84 137L98 130H125L141 137L145 175H78Z", trim: "M98 131L111 141L125 131L126 146L111 140L96 146Z", detail: "M111 143V174M89 157l7 5 4-8m20 5 7 6 6-7m-38 13 4 3m28-23 3-4" }
};
var extraHair = {
  braid: { back: "M60 63Q47 89 54 107L51 121Q54 135 66 132L79 122L150 116Q165 103 160 62Z", front: "M60 78Q51 60 66 39Q90 20 123 28Q154 30 162 63L149 73Q127 61 114 45Q98 58 70 70Z", accent: "M76 48Q95 37 112 39M59 106l10 6m-11 6 7 6" },
  bob: { back: "M62 66Q65 25 107 25Q151 19 164 62L172 109Q168 125 145 126H70Q54 125 57 105Z", front: "M61 78Q54 50 75 35Q99 16 131 29Q160 39 164 71Q141 74 124 47Q104 70 65 77Z", accent: "M72 52Q95 33 122 35M134 42l17 15" },
  puff: { front: "M60 76Q45 58 58 44Q52 26 74 23Q78 9 95 16Q102 4 121 14Q139 7 148 25Q168 25 169 45Q182 59 161 77L151 67Q138 70 130 58Q118 70 106 60Q92 73 77 64Z", accent: "M71 46q4-13 17-11m10-9q12-6 21 2m15 5q11 1 14 11" }
};
var handProps = {
  radio: '<rect x="-8" y="-21" width="16" height="26" rx="3" fill="#526278"/><path d="M5 -20v-14 M-4 -14h8m-8 4h8" fill="none"/>',
  tray: '<path d="M-17 0h34l-3 4h-28Z" fill="#a0b9b5"/><path d="M-12 0q0-13 12-13q12 0 12 13" fill="#e4a06f"/>',
  keys: '<circle cy="-7" r="7" fill="none"/><path d="M0 0v11h5M6 0l7 7h4" fill="none"/>',
  handbag: '<rect x="-13" y="-12" width="26" height="22" rx="4" fill="#d5a2bf"/><path d="M-6 -12v-4q6-8 12 0v4m-18 2 12 7 12-7" fill="none"/>',
  ledger: '<rect x="-10" y="-20" width="19" height="27" rx="2" fill="#88bba8"/><path d="M-6 -20V6M-2 -10H5M-2 -5H5" fill="none"/>',
  record: '<circle r="14" fill="#453450"/><circle r="6" fill="#eb8e89"/><circle r="1" fill="#f5dbc4"/>',
  whistle: '<path d="M-10 -7H6L12 1 5 7H-7Z" fill="#e4cb96"/><circle cx="-4" r="2" fill="#49354e"/>',
  parcel: '<rect x="-13" y="-12" width="26" height="22" rx="2" fill="#daac77"/><path d="M-3 -12H3V10H-3Z" fill="#f2cf9a"/>',
  flowers: '<path d="M-7 -14l7 28 8-27" fill="#88a884"/><circle cx="-8" cy="-14" r="6" fill="#d9879e"/><circle cx="7" cy="-17" r="7" fill="#f3bf83"/><circle cy="-24" r="5" fill="#aa87b3"/>',
  camera: '<rect x="-13" y="-11" width="26" height="17" rx="3" fill="#716983"/><circle r="6" fill="#b0d8ce"/><path d="M-7 -12v-5h8v5" fill="#ebc790"/>',
  board: '<rect x="-25" y="-5" width="50" height="11" rx="5" fill="#8dbaa5"/><circle cx="-14" cy="8" r="3" fill="#e4b581"/><circle cx="14" cy="8" r="3" fill="#e4b581"/>',
  rope: '<ellipse cy="1" rx="13" ry="10" fill="none" stroke="#b98659" stroke-width="4"/><ellipse cy="1" rx="8" ry="6" fill="none" stroke="#b98659" stroke-width="3"/>',
  wrench: '<path d="M-4 12L2 -8Q-7 -12 -4 -20L2 -15L8 -17L8 -23Q16 -17 11 -10L2 13Z" fill="#a3bcb8"/>'
};

// src/vice-city/neighborhood.mjs
var person = (name, role, skin, head, hair2, outfit, primary, secondary, accessories = {}) => ({
  name,
  role,
  skin,
  head,
  hair: hair2,
  outfit,
  primary,
  secondary,
  ...accessories
});
var crew = {
  sal: person("Sal Breaker", "Breakwater Crew \xB7 frontman", "#b77e5d", "square", "fade", "biker", "#252938", "#bd3c47", { prop: "keys", physique: 1.12 }),
  niko: person("Niko Rivas", "Breakwater Crew \xB7 wheelman", "#b27b55", "long", "part", "track", "#255b90", "#f0c950", { hat: "visor", prop: "radio" }),
  dix: person("Dix Malone", "Breakwater Crew \xB7 club fixer", "#8a503b", "heart", "puff", "longcoat", "#1f6d62", "#efd6a3", { prop: "ledger", detail: "earrings" }),
  brick: person("Brick Beaumont", "Breakwater Crew \xB7 lookout", "#825640", "square", "bob", "denim", "#3a4675", "#d98546", { prop: "radio", physique: 1.16 })
};
var neighbors = {
  sol: person("Sol Pe\xF1a", "Coast guard dispatcher", "#ad6c4d", "square", "braid", "uniform", "#213d68", "#e4c680", { hat: "service", prop: "radio" }),
  ramon: person("Ram\xF3n Cole", "Corner grocer", "#a86b4d", "pear", "fade", "apron", "#68402e", "#f4ad2d", { prop: "ledger", physique: 1.12 }),
  bea: person("Bea Sloan", "Diner cook", "#d5a774", "square", "bob", "apron", "#be392e", "#f1e6bd", { hat: "baker", prop: "tray" }),
  qiao: person("Qiao Dean", "Radio host", "#d8a277", "heart", "part", "blazer", "#215465", "#eaa6bd", { hat: "headphones", prop: "recorder" }),
  tess: person("Tess Marino", "Boardwalk cyclist", "#cf8b73", "long", "braid", "track", "#6c3d8e", "#f37536", { hat: "visor" }),
  cecil: person("Cecil Ward", "Retired captain", "#d7a983", "pear", "fade", "longcoat", "#a98b4b", "#405757", { hat: "bucket", prop: "rope", hairColor: "#aaa0a4" }),
  tobi: person("Tobi Finch", "Record shop clerk", "#9d674d", "square", "puff", "denim", "#5b4876", "#e0c748", { prop: "record" }),
  lottie: person("Lottie Hsu", "Jazz vocalist", "#dba879", "heart", "bob", "evening", "#3d5369", "#efb063", { detail: "earrings" }),
  mo: person("Mo Osman", "Night bus driver", "#88533e", "square", "part", "uniform", "#214e63", "#a3acba", { hat: "cap", prop: "keys" }),
  juneau: person("Juneau Pope", "Hardware cashier", "#8c573c", "pear", "fade", "cardigan", "#cf5740", "#eed597", { prop: "ledger" }),
  vera: person("Vera Knoll", "Hotel manager", "#d4ab83", "long", "wave", "longcoat", "#854968", "#f2ce8b", { prop: "handbag" }),
  tomas: person("Tom\xE1s Vale", "Parking attendant", "#ac6e4c", "square", "part", "vest", "#555872", "#f4a328", { hat: "cap" }),
  zia: person("Zia Brandt", "Portrait photographer", "#ac744f", "heart", "wrap", "blazer", "#b24538", "#e7ac6b", { prop: "camera" }),
  eman: person("Eman Abadi", "Arcade repair tech", "#a66a51", "long", "puff", "coverall", "#2e807a", "#e2b554", { prop: "wrench" }),
  drew: person("Drew Toland", "Bowling regular", "#d4996c", "pear", "fade", "bowling", "#ede0a5", "#7e4637", { prop: "keys" }),
  lily: person("Lily Gale", "Pool attendant", "#ce865c", "long", "braid", "sports", "#166f75", "#f4bc53", { prop: "whistle", hat: "visor" }),
  omar: person("Omar Reed", "Bike messenger", "#975740", "long", "fade", "track", "#d3683e", "#30475d", { hat: "cap", prop: "parcel" }),
  fin: person("Fin Rogers", "Fishing guide", "#c49267", "pear", "bob", "aloha", "#42776d", "#f7975f", { hat: "bucket", prop: "rope" }),
  cato: person("Cato Wynn", "Rooftop bouncer", "#975d46", "square", "fade", "biker", "#292742", "#71918a", { physique: 1.15 }),
  jin: person("Jin Lam", "Newsstand owner", "#d8996d", "pear", "part", "vest", "#bb7b27", "#435975", { prop: "ledger" }),
  deena: person("Deena Lake", "Laundromat owner", "#9e6247", "heart", "wrap", "apron", "#5f4483", "#9bbeb0", { prop: "parcel" }),
  gus: person("Gus Rook", "Grease counter regular", "#be8a65", "square", "bob", "denim", "#314e75", "#d7443f", { physique: 1.1 }),
  mira: person("Mira Blume", "Beach ice vendor", "#e0a878", "heart", "braid", "bowling", "#cc5c65", "#fee09a", { hat: "cap", prop: "tray" }),
  al: person("Al Renner", "Late-shift security", "#c08a63", "long", "part", "uniform", "#454659", "#dcb764", { prop: "radio" }),
  kai: person("Kai Velez", "Skate shop owner", "#a76e58", "pear", "puff", "aloha", "#d2954f", "#31586a", { prop: "board" }),
  anouk: person("Anouk Shore", "Hotel guest", "#dabe91", "long", "wave", "evening", "#2b685e", "#e5a4a4", { prop: "handbag" }),
  joel: person("Joel Birch", "Club sound engineer", "#8d583f", "square", "fade", "windbreaker", "#365d85", "#db7c65", { hat: "headphones", prop: "meter" }),
  ruth: person("Ruth Sparks", "Cinema usher", "#805139", "heart", "bob", "bowling", "#6b3752", "#f0c55d", { prop: "ledger" })
};
var streetWardrobe = {
  biker: { shell: "M77 139L96 130H127L144 135L153 166L139 173L131 166L129 179H88L82 168L69 165Z", trim: "M97 132L113 146L124 132L119 176H96Z", detail: "M83 144L101 162L88 167M133 143L122 153L133 161M93 173H127" },
  track: { shell: "M79 146L93 130H130L145 143L150 175L133 181H91L72 173Z", trim: "M91 134L97 139L91 177H85ZM128 132L135 137L141 177H135Z", detail: "M112 135V178M104 163h16" },
  denim: { shell: "M83 138L95 129H127L141 136L148 174L124 182H98L76 174Z", trim: "M95 130L111 140L127 130L129 142L111 145L93 142Z", detail: "M89 149h15v12H89Zm29 0h15v12h-15Zm-9-6v35M91 172h41" },
  longcoat: { shell: "M84 137L96 129H127L140 137L146 166L139 169L148 203L113 197L77 203L82 168L76 165Z", trim: "M96 132L111 152L127 132L121 185L108 194Z", detail: "M93 163L87 187M134 160L141 181M108 180L105 193" },
  evening: { shell: "M92 137L99 130H124L132 137L127 154L136 172L147 202Q116 217 76 201L89 172L96 155Z", trim: "M98 131L122 132L118 141L112 147L97 138ZM88 174L135 174L138 182L84 181Z", detail: "M96 186l-6 10m37-9 6 13" },
  bowling: { shell: "M80 142L94 130H128L143 142L142 151L135 155L139 179H83L89 155L80 151Z", trim: "M96 130H107L103 179H93ZM118 130H129L132 179H121Z", detail: "M110 145v29M122 152h11v6h-11Z" }
};

// src/vice-city/performance.mjs
var movement = {
  wave: { tilt: 3, lift: 1, arms: [[75, 158, 68, 178], [161, 143, 163, 104]], legs: [[93, 203, 89, 228], [127, 203, 132, 228]] },
  think: { tilt: -9, lift: 0, arms: [[71, 155, 90, 167], [148, 155, 121, 122]], legs: [[96, 205, 91, 228], [127, 205, 129, 228]] },
  hold: { tilt: 0, lift: 0, arms: [[75, 160, 103, 154], [147, 160, 124, 155]], legs: [[96, 204, 91, 228], [125, 204, 132, 228]], carry: true },
  carry: { tilt: 5, lift: 0, arms: [[75, 162, 95, 167], [149, 161, 127, 166]], legs: [[92, 201, 82, 228], [134, 203, 143, 228]], carry: true },
  salute: { tilt: 2, lift: 0, arms: [[74, 157, 67, 177], [164, 129, 137, 79]], legs: [[96, 203, 95, 228], [125, 203, 127, 228]] },
  kneel: { tilt: 5, lift: -19, arms: [[75, 173, 79, 191], [153, 176, 145, 187]], legs: [[85, 218, 68, 228], [145, 223, 119, 228]] },
  raise: { tilt: 3, lift: 2, arms: [[61, 131, 59, 99], [166, 125, 164, 90]], legs: [[93, 205, 85, 228], [129, 203, 138, 228]], carry: true },
  brace: { tilt: -7, lift: -6, arms: [[75, 154, 90, 139], [149, 156, 143, 133]], legs: [[84, 204, 70, 228], [137, 206, 153, 228]] },
  reach: { tilt: 9, lift: -4, arms: [[74, 160, 63, 163], [162, 143, 184, 129]], legs: [[89, 200, 73, 228], [141, 200, 154, 228]] },
  sit: { tilt: 0, lift: -20, arms: [[76, 174, 82, 188], [148, 173, 141, 188]], legs: [[80, 194, 78, 228], [145, 194, 149, 228]] },
  interviewSit: { tilt: 0, lift: -12, arms: [[74, 174, 77, 170], [148, 176, 151, 170]], legs: [[80, 201, 81, 227], [145, 201, 145, 227]] },
  interviewGesture: { tilt: 4, lift: -12, arms: [[74, 175, 77, 169], [150, 159, 168, 145]], legs: [[80, 201, 81, 227], [145, 201, 145, 227]] },
  interviewReach: { tilt: 11, lift: -12, arms: [[77, 176, 78, 170], [160, 176, 194, 163]], legs: [[80, 201, 81, 227], [145, 201, 145, 227]] },
  cinemaSit: { tilt: 0, lift: -18, arms: [[73, 175, 89, 179], [148, 175, 133, 179]], legs: [[82, 202, 83, 227], [143, 202, 143, 227]] },
  cinemaPopcorn: { tilt: 0, lift: -18, arms: [[72, 173, 93, 162], [151, 173, 129, 163]], legs: [[82, 202, 83, 227], [143, 202, 143, 227]] },
  cinemaWhisper: { tilt: 12, lift: -18, arms: [[74, 174, 89, 175], [153, 153, 147, 115]], legs: [[82, 202, 83, 227], [143, 202, 143, 227]] },
  mysteryCall: { tilt: -3, lift: 0, arms: [[75, 156, 68, 174], [178, 137, 151, 102]], legs: [[95, 205, 92, 228], [126, 204, 130, 228]], carry: true },
  squatReady: { tilt: 0, lift: 0, arms: [[75, 162, 72, 175], [147, 162, 149, 175]], legs: [[86, 205, 82, 227], [138, 205, 141, 227]] },
  bodyweightSquat: { tilt: 9, lift: -37, arms: [[72, 187, 92, 174], [151, 187, 130, 174]], legs: [[76, 212, 82, 227], [150, 212, 141, 227]] },
  cheer: { tilt: -4, lift: 7, arms: [[61, 125, 56, 94], [156, 123, 162, 91]], legs: [[92, 196, 85, 222], [136, 197, 145, 217]] },
  cower: { tilt: -10, lift: -13, arms: [[70, 154, 76, 107], [150, 150, 145, 110]], legs: [[89, 207, 83, 228], [136, 207, 141, 228]] },
  fall: { tilt: -10, lift: -9, arms: [[68, 146, 51, 124], [152, 152, 168, 126]], legs: [[100, 194, 87, 213], [143, 200, 154, 220]], rotation: -32 },
  dance: { tilt: 9, lift: 2, arms: [[65, 150, 57, 116], [156, 142, 169, 154]], legs: [[91, 195, 104, 227], [135, 190, 151, 206]] },
  lean: { tilt: -13, lift: -2, arms: [[67, 159, 58, 156], [143, 154, 145, 174]], legs: [[106, 201, 99, 228], [133, 208, 126, 228]], rotation: 7 },
  listen: { tilt: 7, lift: 0, arms: [[75, 160, 73, 174], [151, 139, 151, 95]], legs: [[95, 205, 93, 228], [128, 204, 136, 228]] },
  dragLuggage: { tilt: -9, lift: -1, walkCycle: true, arms: [[70, 151, 67, 167], [158, 124, 173, 95]], legs: [[85, 198, 74, 228], [133, 208, 149, 228]] },
  recline: { tilt: -13, lift: -2, arms: [[77, 129, 62, 103], [147, 150, 151, 169]], legs: [[101, 204, 98, 228], [132, 208, 136, 228]] }
};
function performanceAt(frame, fps, { pose = "stand", mood = "neutral", blinkFrames = [], mouthCues = [], seed = 0 } = {}) {
  const phase = frame / fps * (pose === "run" ? 2.5 : pose === "dance" ? 1.6 : 1.35);
  const blink = blinkFrames.some((start) => frame >= start && frame < start + 3) || (frame + 11 * seed) % Math.max(1, Math.round(3.7 * fps)) < 2;
  const mouth = mouthCues.find(({ from, to }) => frame >= from && frame < to)?.shape;
  return { pose, mood, blink, mouth, stride: phase };
}

// src/vice-city/cast.mjs
var INK = "#242039";
var VIEWBOX = "0 0 220 280";
var CHARACTER_FRAME = Object.freeze({ left: -108, top: -60, width: 368, height: 358, sole: 234 });
var BASIC_CHARACTER_FRAME = Object.freeze({ ...CHARACTER_FRAME, top: -78, height: 376 });
var poses = Object.freeze(["stand", "walk", "run", "point", "shrug", "surprised", ...Object.keys(movement)]);
var moods = Object.freeze(["neutral", "happy", "angry", "scared", "smug", "shocked", "sad", "determined", "skeptical", "tired", "confused", "laugh"]);
var expressions = Object.freeze([...moods, "blink", "talk"]);
var bodyBuilds = {
  lean: { torso: 0.82, shoulders: 0.83, hips: 0.83, arms: 0.82, legs: 0.82 },
  medium: { torso: 1, shoulders: 1, hips: 1, arms: 1, legs: 1 },
  stocky: { torso: 1.23, shoulders: 1.28, hips: 1.18, arms: 1.16, legs: 1.24 },
  muscular: { torso: 1.24, shoulders: 1.49, hips: 1.02, arms: 1.53, legs: 1.15 },
  fuller: { torso: 1.58, shoulders: 1.28, hips: 1.49, arms: 1.24, legs: 1.37 }
};
var heightScales = { short: 0.82, average: 1, tall: 1.19 };
var bodyTypes = Object.freeze(Object.keys(bodyBuilds));
var heightOptions = Object.freeze(Object.keys(heightScales));
var leads = {
  ines: {
    name: "In\xE9s Vega",
    role: "Field reporter",
    skin: "#bd744e",
    hair: "wave",
    hairColor: "#30223b",
    head: "heart",
    outfit: "blazer",
    primary: "#e97987",
    secondary: "#f5dcad",
    trousers: "#544775",
    shoes: "#fff0cf",
    prop: "recorder",
    eyes: "almond",
    detail: "earrings"
  },
  dev: {
    name: "Dev Mercer",
    role: "Marina electrician",
    skin: "#75462e",
    hair: "fade",
    hairColor: "#261e31",
    head: "square",
    outfit: "coverall",
    primary: "#38657c",
    secondary: "#fac55a",
    trousers: "#38657c",
    shoes: "#41364e",
    prop: "meter",
    eyes: "dotted",
    detail: "freckles"
  },
  luz: {
    name: "Luz Calder",
    role: "Sign painter",
    skin: "#a86148",
    hair: "wrap",
    hairColor: "#30253c",
    head: "pear",
    outfit: "overalls",
    primary: "#52a790",
    secondary: "#f09260",
    trousers: "#535684",
    shoes: "#f6d89b",
    prop: "brush",
    eyes: "dotted",
    detail: "roundFrames"
  },
  eli: {
    name: "Eli Park",
    role: "Photo lab technician",
    skin: "#e5a779",
    hair: "part",
    hairColor: "#342943",
    head: "long",
    outfit: "windbreaker",
    primary: "#8079b3",
    secondary: "#a9d3cf",
    trousers: "#474160",
    shoes: "#f9dade",
    prop: "film",
    eyes: "almond",
    detail: "beautyMark"
  }
};
var cast = Object.freeze({ ...leads, ...Object.fromEntries(Object.entries({ ...support, ...crew, ...neighbors }).map(([id, spec]) => [id, {
  hairColor: "#342638",
  trousers: "#544962",
  shoes: "#f2d9b0",
  eyes: "dotted",
  ...spec
}])) });
var basicCast = Object.freeze({
  ...cast,
  elsie: { ...leads.ines, name: "Elsie Vale", role: "Village schoolkeeper", outfit: "woolShawl", primary: "#84775c", secondary: "#a9514f", prop: null, detail: null },
  isaac: { ...leads.dev, name: "Isaac Ward", role: "Stone mason", outfit: "workCoat", primary: "#526d57", secondary: "#cca977", prop: null, bodyType: "stocky" },
  nellie: { ...leads.eli, name: "Nellie Reed", role: "Market apprentice", outfit: "workCoat", primary: "#826854", secondary: "#a79566", height: "short", prop: null }
});
var hairstyles = {
  ...extraHair,
  wave: {
    back: "M61 78 Q45 48 71 32 Q68 13 93 13 Q110 5 124 19 Q146 9 161 29 Q179 42 165 69 Q179 85 164 113 L148 118 Q155 70 140 51 L76 53 L71 108 Q47 104 49 86Z",
    front: "M55 75 Q46 52 70 40 Q73 26 94 29 Q112 13 134 27 Q153 19 165 39 Q173 53 161 72 Q148 67 143 48 Q126 64 96 55 Q91 76 71 84 L69 68Z",
    accent: "M63 57 Q74 43 93 45 Q111 30 132 38"
  },
  fade: {
    front: "M58 83 L56 53 Q58 26 81 24 L142 21 Q165 22 166 48 L166 77 L155 67 L151 51 Q121 57 73 51 L70 71Z",
    accent: "M67 43 Q87 38 106 42 L144 38"
  },
  wrap: {
    front: "M61 75 Q57 54 72 38 Q59 25 80 19 L91 29 Q113 10 128 23 L131 31 Q160 37 161 68 Q148 57 133 56 Q99 49 68 79Z",
    accent: "M72 60 Q103 39 148 54",
    color: "#ec996e"
  },
  part: {
    front: "M67 79 Q54 51 78 33 Q104 13 136 27 Q165 37 162 66 L146 72 Q132 69 119 48 Q103 65 81 67 L77 85Z",
    accent: "M78 52 Q96 35 115 35 M131 39 L147 53"
  }
};
var outfits = {
  ...wardrobe,
  ...streetWardrobe,
  blazer: {
    shell: "M86 137 L97 130 L124 130 L137 138 L145 174 Q124 184 80 173Z",
    trim: "M98 133 L111 147 L124 133 L122 174 L103 175Z",
    detail: "M94 143 L100 153 L93 161 M130 143 L124 153 L132 161 M132 164 L137 162"
  },
  coverall: {
    shell: "M84 140 L97 131 L127 131 L140 139 L145 173 Q115 184 79 174Z",
    trim: "M87 140 L137 139 L140 149 L82 151Z",
    detail: "M110 152 L110 174 M119 155 H134 V164 H119Z"
  },
  overalls: {
    shell: "M87 138 L96 129 L128 129 L138 138 L143 172 Q114 180 81 173Z",
    trim: "M94 132 L101 131 L102 150 H122 L123 131 L130 132 L132 174 H91Z",
    detail: "M101 155 H123 V166 H101Z"
  },
  windbreaker: {
    shell: "M85 138 L96 130 H128 L141 138 L147 171 Q141 180 82 175Z",
    trim: "M88 137 L109 153 L136 135 L142 142 L110 162 L84 145Z",
    detail: "M111 159 L112 174 M91 167 L102 163 M132 166 L122 163"
  }
};
var outfitNames = Object.freeze(Object.keys(outfits));
var basicOutfits = {
  ...outfits,
  workCoat: {
    shell: "M87 137L95 130H126L139 138L151 185Q115 190 77 184Z",
    trim: "M97 132L111 150L125 132L119 154L109 157L101 151Z",
    detail: "M110 153L108 183M96 167H88V176H99M122 167H136V176H124M115 160v1m-1 8v1m-1 8v1"
  },
  woolShawl: {
    shell: "M89 137L98 130H123L136 137L148 193Q116 198 75 193Z",
    trim: "M94 130Q110 143 129 130L140 148Q114 164 84 149Z",
    detail: "M86 150L82 158M94 154L91 161M101 157L99 165M133 151L137 158M128 155L131 163M101 177L100 190M123 178L124 191"
  }
};
var basicOutfitNames = Object.freeze(Object.keys(basicOutfits));
var propShapes = {
  ...handProps,
  telephone: '<rect x="-6" y="-17" width="13" height="25" rx="3" fill="#363049"/><path d="M-3 -13H4M-2 4H3" fill="none" stroke="#bfacbd"/>',
  recorder: '<rect x="-10" y="-22" width="19" height="28" rx="3" fill="#edd694"/><rect x="-6" y="-16" width="11" height="8" rx="1" fill="#655980"/><path d="M-5 -3H4M-5 1H4" fill="none"/>',
  meter: '<rect x="-12" y="-20" width="23" height="27" rx="4" fill="#f5bc54"/><path d="M-7 -12H6V-4H-7Z" fill="#add4bc"/><circle cy="1" r="2" fill="#473953"/>',
  brush: '<path d="M-2 9 L-5 -14 L4 -15 L3 9Z" fill="#e6bb77"/><path d="M-8 -12 L-9 -24 L6 -26 L7 -14Z" fill="#68c1b2"/><path d="M-8 -16L6 -18" fill="none"/>',
  film: '<rect x="-8" y="-20" width="16" height="24" rx="3" fill="#ead299"/><path d="M-8 -13H8 M-8 -1H8" fill="none"/><rect x="-4" y="-10" width="8" height="7" fill="#8f80b9"/>'
};
var stance = {
  ...movement,
  stand: { tilt: 0, lift: 0, arms: [[72, 159, 67, 176], [149, 157, 154, 165]], legs: [[95, 205, 92, 228], [126, 204, 130, 228]] },
  walk: { tilt: 3, lift: 1, arms: [[76, 160, 65, 171], [157, 146, 170, 144]], legs: [[75, 200, 63, 228], [137, 202, 155, 226]] },
  run: { tilt: 13, lift: 8, arms: [[72, 157, 57, 147], [157, 148, 173, 125]], legs: [[76, 197, 58, 181], [148, 185, 155, 213]] },
  point: { tilt: 4, lift: 0, arms: [[73, 156, 63, 147], [155, 137, 185, 119]], legs: [[90, 202, 83, 228], [133, 201, 141, 228]] },
  shrug: { tilt: -4, lift: 3, arms: [[65, 153, 53, 130], [156, 152, 171, 128]], legs: [[95, 207, 91, 228], [127, 205, 131, 228]] },
  surprised: { tilt: -7, lift: 9, arms: [[65, 142, 53, 110], [158, 141, 176, 112]], legs: [[83, 199, 72, 220], [139, 197, 152, 219]] }
};

// src/style/ink.mjs
var ink = "#24221f";
function pen(ctx) {
  function path2(commands, fill, stroke = ink, line = 2.3) {
    const shape = new Path2D(commands);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill(shape);
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = line;
      ctx.stroke(shape);
    }
  }
  function oval2(x, y, rx, ry, fill, stroke = ink, line = 2.3) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = line;
      ctx.stroke();
    }
  }
  function label(value, x, y, size = 22, align = "center", color = ink) {
    ctx.fillStyle = color;
    ctx.font = `${size}px "Segoe Print", "Comic Sans MS", cursive`;
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    ctx.fillText(value, x, y);
  }
  return { path: path2, oval: oval2, label };
}

// src/style/limbs.mjs
var mix = (a, b, f) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
var direction = (a, b) => {
  const x = b[0] - a[0], y = b[1] - a[1];
  const length = Math.hypot(x, y);
  return length > 0.01 ? [x / length, y / length] : [0, 1];
};
var normal = ([x, y]) => [y, -x];
var shift = ([x, y], [dx, dy], amount) => [x + dx * amount, y + dy * amount];
var point = (p) => p.map((n) => n.toFixed(2)).join(" ");
var clampReach = (origin, target, max) => {
  const distance = Math.hypot(target[0] - origin[0], target[1] - origin[1]);
  return distance > max ? mix(origin, target, max / distance) : target;
};
function fitArm(shoulder, elbow, wrist, pinWrist = false) {
  const upper = 43, lower = 39;
  const reaches = (a, b, max) => Math.hypot(b[0] - a[0], b[1] - a[1]) <= max;
  if (reaches(shoulder, elbow, upper) && reaches(elbow, wrist, lower)) return [shoulder, elbow, wrist];
  const end = pinWrist ? wrist : clampReach(shoulder, wrist, upper + lower - 1);
  const axis = direction(shoulder, end);
  const lateral = normal(axis);
  const distance = Math.hypot(end[0] - shoulder[0], end[1] - shoulder[1]);
  if (distance < 0.01) return [shoulder, clampReach(shoulder, elbow, lower), end];
  const wantedUpper = Math.hypot(elbow[0] - shoulder[0], elbow[1] - shoulder[1]);
  const upperLength = Math.min(upper, distance + lower, Math.max(Math.abs(distance - lower), wantedUpper));
  const lowerLength = Math.min(lower, distance + upperLength);
  const along = Math.min(upperLength, (upperLength * upperLength - lowerLength * lowerLength + distance * distance) / (2 * distance));
  const bend = Math.sqrt(Math.max(0, upperLength * upperLength - along * along));
  const outward = (elbow[0] - shoulder[0]) * lateral[0] + (elbow[1] - shoulder[1]) * lateral[1];
  return [shoulder, shift(shift(shoulder, axis, along), lateral, outward < 0 ? -bend : bend), end];
}
var handShapes = {
  rest: "Q4 4 3.8 8 Q3 12 -.2 11 Q-3 10 -3.6 7 Q-6 7 -5.3 4 L-3.6 1",
  open: "Q5 2 5 6 Q4.8 9 3 8 L2.6 11 Q1.4 13 .1 11 L-.4 12 Q-2 13 -2.6 10 L-3.2 8 Q-6.8 8 -5.7 5 L-3.6 1",
  point: "Q4.6 3 4 6 Q4 10 1 9 L-.7 9 L-1.3 4 L-3.1 12 Q-4.2 14.1 -5.1 12 L-4.7 4 -3.6 1",
  grip: "Q5.8 1.8 5.8 6 Q5.2 10 1 10 L-2 9.5 Q-6 8 -6.2 5 Q-5.9 2.8 -3.6 1",
  fist: "Q5.2 1.5 5.9 5 Q5.3 9 1.6 10 Q-2.2 10.6 -5 8 Q-7 5 -4.6 2 L-3.6 1",
  lap: "Q4.8 2.6 4.2 5.5 Q3.8 9 .3 9 Q-3.9 8.7 -4.2 5.6 Q-6.2 5.4 -5.3 3.3 L-3.6 1"
};
var handDetails = {
  rest: "M-3.1 3.2 Q-1 5.6 -2 7.7",
  open: "M-2 2.8 Q.1 4.1 -.6 6 M2.2 5.8 L2.6 8",
  point: "M-.7 8 L.1 5 M2.1 8 Q2.8 6.6 2.8 5.1",
  grip: "M-3.5 4 Q-.4 2.3 2.3 5 L1.4 7.5",
  fist: "M-1.4 3.2 L-2 5.2 M1 3 L.6 5.1 M3.4 3.1 L2.9 5.2",
  lap: "M-3.8 3.2 Q-1.3 4.4 -2.2 6 M.5 6.4 L.5 8"
};
function drawArm(ctx, { path: path2 }, joints, { build, garment, top, accent, side, shape, handAngle, drawItem }) {
  const [shoulder, elbow, wrist] = joints;
  const upper = direction(shoulder, elbow);
  const lower = direction(elbow, wrist);
  const upperSide = normal(upper), lowerSide = normal(lower);
  const mid = direction([0, 0], [upperSide[0] + lowerSide[0], upperSide[1] + lowerSide[1]]);
  const outer = 8.8 * build.arms;
  const bend = 6.8 * build.arms;
  const cuff = 4.5 * Math.min(1.23, build.arms);
  const back = shift(shoulder, upper, -3);
  const shoulderCap = shift(back, upper, -5);
  const cross = (p, n, w) => [shift(p, n, w), shift(p, n, -w)];
  const [a, b] = cross(back, upperSide, outer);
  const [c, d] = cross(elbow, mid, bend);
  const [e, f] = cross(wrist, lowerSide, cuff);
  const jointCurve = (a2, b2, c2) => `L${point(mix(a2, b2, 0.72))} Q${point(b2)} ${point(mix(b2, c2, 0.28))} L${point(c2)}`;
  const coverage = garment?.sleeve ?? 1;
  const folded = upper[0] * lower[0] + upper[1] * lower[1] < -0.68;
  if (folded) {
    const upperLine = `M${point(shoulder)} L${point(elbow)}`;
    const wrists = `M${point(elbow)} L${point(wrist)}`;
    const sleeve = garment?.underSleeve ?? top;
    path2(upperLine, null, ink, 2 * outer);
    path2(upperLine, null, coverage ? sleeve : "#eeeae3", 2 * outer - 2.4);
    if (coverage > 0 && coverage < 0.56) {
      const finish = mix(shoulder, elbow, coverage / 0.56);
      path2(`M${point(finish)} L${point(elbow)}`, null, "#eeeae3", 2 * outer - 2.4);
      path2(`M${point(shift(finish, upperSide, outer - 1.6))} L${point(shift(finish, upperSide, -outer + 1.6))}`, null, accent, 1.4);
    }
    path2(wrists, null, ink, 2 * bend);
    path2(wrists, null, coverage === 1 ? sleeve : "#eeeae3", 2 * bend - 2.2);
  } else {
    path2(`M${point(a)} ${jointCurve(a, c, e)} L${point(f)} ${jointCurve(f, d, b)} Q${point(shoulderCap)} ${point(a)}Z`, "#eeeae3", ink, 1.85);
  }
  if (coverage > 0 && !folded) {
    const fromElbow = coverage >= 0.56;
    const finish = fromElbow ? mix(elbow, wrist, (coverage - 0.56) / 0.44) : mix(shoulder, elbow, coverage / 0.56);
    const finishSide = fromElbow ? lowerSide : upperSide;
    const width = coverage === 1 ? cuff + 1 : fromElbow ? bend - 1 : outer - 1;
    const [g, h] = cross(finish, finishSide, width);
    const out = fromElbow ? jointCurve(a, c, g) : `L${point(g)}`;
    const inner = fromElbow ? jointCurve(h, d, b) : `L${point(b)}`;
    path2(`M${point(a)} ${out} Q${point(shift(finish, fromElbow ? lower : upper, 1.5))} ${point(h)} ${inner} Q${point(shoulderCap)} ${point(a)}Z`, garment?.underSleeve ?? top, ink, 1.75);
    if (garment?.stripe) path2(`M${point(shift(shoulder, upperSide, 2))} Q${point(shift(elbow, mid, 2))} ${point(shift(finish, finishSide, 2))}`, null, accent, 1.5);
    if (garment?.cuff || coverage < 1) {
      const tangent = fromElbow ? lower : upper;
      path2(`M${point(shift(g, tangent, -3))} L${point(shift(h, tangent, -3))}`, null, accent, 1.45);
    }
  }
  ctx.save();
  ctx.translate(...wrist);
  ctx.rotate(handAngle ?? Math.atan2(lower[1], lower[0]) - Math.PI / 2);
  ctx.scale(side * Math.min(1.17, Math.max(0.84, build.arms)), 1);
  path2(`M3.8 -1.7 ${handShapes[shape]} L-3.8 -1.7Z`, "#eeeae3", null);
  path2(`M3.8 -.7 ${handShapes[shape]}`, null, ink, 1.6);
  path2(handDetails[shape], null, "#817970", 0.9);
  ctx.restore();
  drawItem?.(wrist);
}
function drawLeg({ path: path2 }, hip, knee, ankle, build, color, groundedKnee = false) {
  const upper = normal(direction(hip, knee)), lower = normal(direction(knee, ankle));
  const kneeSide = direction([0, 0], [upper[0] + lower[0], upper[1] + lower[1]]);
  const thigh = 13 * build.legs, kneeWidth = 11.2 * build.legs, cuff = Math.min(11, 8.4 * build.legs);
  const outside = [shift(hip, upper, thigh), shift(knee, kneeSide, kneeWidth), shift(ankle, lower, cuff)];
  const inside = [shift(hip, upper, -thigh), shift(knee, kneeSide, -kneeWidth), shift(ankle, lower, -cuff)];
  if (groundedKnee) (outside[1][1] > inside[1][1] ? outside : inside)[1][1] = -0.95;
  const edge = ([start, bend, end]) => `L${point(mix(start, bend, 0.73))} Q${point(bend)} ${point(mix(bend, end, 0.35))} L${point(end)}`;
  const contact = ([start, bend, end]) => bend[1] === -0.95 ? `Q${point(mix(start, bend, 0.74))} ${point(bend)} L${point([bend[0] + 4 * Math.sign(end[0] - bend[0]), bend[1]])} Q${point(mix(bend, end, 0.43))} ${point(end)}` : edge([start, bend, end]);
  path2(`M${point(outside[0])} ${contact(outside)}
    Q${point([ankle[0], ankle[1] + 2])} ${point(inside[2])} ${contact([...inside].reverse())}Z`, color, ink, 1.9);
  if (color !== "#eeeae3") path2(`M${point(mix(outside[2], outside[1], 0.12))} Q${point([ankle[0], ankle[1] - 2])} ${point(mix(inside[2], inside[1], 0.12))}`, null, ink, 0.85);
}

// src/style/wardrobe.mjs
var jacket = "M-47 -127 Q-46 -158 -23 -170 L-15 -173 Q0 -164 15 -173 L24 -170 Q45 -159 47 -129 L42 -85 Q0 -78 -42 -85Z";
var shirt = "M-45 -134 Q-42 -156 -22 -168 L-14 -173 Q0 -165 14 -173 L23 -168 Q42 -157 45 -134 L39 -87 Q0 -81 -39 -87Z";
var wardrobe2 = {
  uniform: {
    shell: shirt,
    sleeve: 0.64,
    shoes: "work",
    bottom: "#414a53",
    panels: "M-18 -171 L0 -151 L19 -171 L12 -147 L0 -153 -12 -147Z",
    seams: "M0 -151 V-86 M18 -138 H34 V-125 H18Z M-33 -137 H-17 V-126 H-33Z M-34 -153 l-9 3 M34 -153 l9 3",
    trim: "M21 -135 h10 M-29 -133 h7 M3 -137 h2 M3 -121 h2 M3 -105 h2"
  },
  apron: {
    shell: shirt,
    sleeve: 0.6,
    shoes: "work",
    bottom: "#54504c",
    panels: "M-24 -167 L-16 -170 L-9 -150 H11 L18 -170 L25 -166 L18 -142 L29 -124 L32 -79 Q2 -73 -33 -79 L-30 -123 L-18 -142Z",
    seams: "M-31 -122 Q0 -116 30 -122 M-18 -112 H20 V-94 Q0 -88 -18 -94Z M4 -111 V-92",
    trim: "M-26 -116 l-5 26 M26 -116 l5 26"
  },
  vest: {
    shell: shirt,
    sleeve: 1,
    underSleeve: "#d0c7b7",
    shoes: "lace",
    panels: "M-18 -172 L0 -143 L18 -172 Q25 -167 31 -160 L26 -141 35 -126 31 -88 9 -84 0 -94 -9 -84 -32 -88 -35 -126 -25 -141 -30 -160Z",
    seams: "M0 -141 V-96 M-25 -109 h16 M10 -109 h17",
    trim: "M3 -132 h1 M3 -121 h1 M3 -109 h1"
  },
  dress: {
    shell: "M-38 -136 Q-37 -159 -21 -169 L-14 -173 Q0 -159 14 -173 L22 -169 Q38 -159 38 -136 L29 -115 Q41 -94 52 -59 Q2 -45 -52 -59 Q-42 -93 -29 -115Z",
    sleeve: 0.49,
    shoes: "flat",
    bottom: "#eeeae3",
    panels: "M-29 -117 Q1 -111 29 -117 L32 -108 Q0 -101 -31 -108Z",
    seams: "M-21 -105 L-29 -64 M-9 -104 L-12 -61 M16 -104 L23 -64 M-43 -65 Q0 -54 43 -65",
    trim: "M-13 -165 Q0 -158 13 -165",
    bent: {
      shell: "M-38 -136 Q-37 -159 -21 -169 L-14 -173 Q0 -159 14 -173 L22 -169 Q38 -159 38 -136 L29 -115 Q44 -103 53 -86 Q0 -74 -53 -86 Q-44 -103 -29 -115Z",
      seams: "M-18 -104 L-34 -83 M0 -103 V-80 M17 -105 L33 -84 M-47 -90 Q0 -79 47 -90"
    }
  },
  cardigan: {
    shell: "M-48 -129 Q-46 -160 -24 -171 L-13 -175 L0 -151 13 -175 24 -171 Q46 -160 48 -129 L43 -82 Q0 -75 -43 -82Z",
    sleeve: 1,
    cuff: true,
    shoes: "flat",
    panels: "M-13 -175 L0 -152 L13 -175 L18 -169 L5 -145 L5 -81 H-5 V-145 L-18 -169Z M-42 -91 Q0 -85 42 -91 L43 -82 Q0 -75 -43 -82Z",
    seams: "M-29 -108 h15 v12 h-16Z M15 -108 h16 v12 H15Z",
    trim: "M-1 -137 h2 M-1 -124 h2 M-1 -111 h2 M-1 -98 h2"
  },
  sports: {
    shell: "M-38 -121 L-32 -165 L-20 -173 L-14 -173 Q0 -152 14 -173 H20 L32 -165 38 -121 34 -89 Q0 -82 -34 -89Z",
    sleeve: 0,
    shoes: "trainer",
    bottom: "#5d6874",
    panels: "M-27 -164 L-20 -171 L-23 -121 -30 -91 -36 -91 -32 -120Z M27 -164 L20 -171 L23 -121 30 -91 36 -91 32 -120Z",
    seams: "M-12 -165 Q0 -151 12 -165 M-32 -96 Q0 -90 32 -96",
    trim: "M-6 -136 H5 L1 -124 9 -126"
  },
  aloha: {
    shell: shirt,
    sleeve: 0.53,
    shoes: "trainer",
    panels: "M-18 -171 L0 -154 L-14 -154 L-24 -163Z M18 -171 L0 -154 H13 L24 -163Z",
    seams: "M0 -154 V-86 M16 -136 H30 V-123 H16Z",
    trim: "M-26 -144 q-11 -13 -10 1 q5 5 10 -1 q11 -9 10 1 q-5 6 -10 -1 M24 -112 q-9 -10 -9 0 q5 5 9 0 q8 -10 9 0 q-5 5 -9 0 M-21 -99l-6 -10 m8 2 8 -7"
  },
  biker: {
    shell: "M-53 -127 Q-51 -158 -25 -170 L-15 -172 Q0 -165 15 -172 L27 -170 Q48 -160 51 -129 L41 -87 31 -81 -43 -84Z",
    sleeve: 1,
    cuff: true,
    shoes: "boot",
    bottom: "#484751",
    panels: "M-25 -169 L-13 -173 L10 -145 L-4 -118 L-11 -148 -30 -156Z M17 -171 L28 -164 22 -148 31 -144 6 -122 8 -149Z",
    seams: "M10 -145 L-7 -85 M-37 -118 L-20 -110 M36 -122 L19 -113 M-43 -92 L30 -89 M22 -160 l13 5",
    trim: "M-5 -99 l4 1 M-2 -108 l4 1 M8 -135 l4 1 M-28 -115 l3 1 M26 -118 l3 -1"
  },
  track: {
    shell: jacket,
    sleeve: 1,
    cuff: true,
    stripe: true,
    shoes: "trainer",
    bottom: "#4d576b",
    panels: "M-23 -170 L-16 -172 L-34 -142 -42 -145Z M23 -170 L16 -172 L34 -142 42 -145Z M-41 -95 Q0 -89 41 -95 L42 -85 Q0 -78 -42 -85Z",
    seams: "M0 -167 V-83 M-32 -115 l13 -8 M32 -115 l-13 -8",
    trim: "M3 -150 v7 M15 -145 h10"
  },
  denim: {
    shell: "M-49 -131 Q-44 -159 -23 -171 H23 Q44 -159 49 -131 L44 -83 29 -79 -29 -79 -44 -83Z",
    sleeve: 1,
    cuff: true,
    shoes: "boot",
    bottom: "#6c7681",
    panels: "M-18 -172 L0 -157 L18 -172 L24 -165 L13 -151 0 -156 -13 -151 -24 -165Z",
    seams: "M0 -155 V-82 M-47 -139 H46 M-28 -137 L-10 -135 V-121 L-19 -117 -28 -121Z M10 -135 L28 -137 V-121 L19 -117 10 -121Z M-44 -90 H44 M-34 -92 V-123 M34 -92 V-123",
    trim: "M-22 -129 h6 M15 -129 h6 M3 -143 h1 M3 -127 h1 M3 -111 h1 M3 -95 h1"
  },
  longcoat: {
    shell: "M-48 -130 Q-46 -160 -22 -171 L-14 -174 Q0 -164 14 -174 L23 -171 Q45 -161 48 -130 L45 -104 51 -48 Q26 -41 5 -49 L0 -64 -7 -49 Q-30 -41 -51 -48 L-45 -103Z",
    sleeve: 1,
    cuff: true,
    shoes: "boot",
    panels: "M-23 -171 L-14 -174 L0 -150 -12 -110 -17 -145 -28 -155Z M14 -174 L24 -170 L29 -155 18 -145 4 -110 0 -150Z",
    seams: "M2 -148 L-9 -52 M-34 -125 l18 8 M34 -125 l-16 8 M-41 -59 Q-23 -54 -12 -58 M13 -58 Q26 -54 42 -59",
    trim: "M2 -106 h2 M1 -91 h2 M0 -76 h2 M25 -149 h8",
    bent: {
      shell: "M-48 -130 Q-46 -160 -22 -171 L-14 -174 Q0 -164 14 -174 L23 -171 Q45 -161 48 -130 L45 -105 51 -86 Q27 -79 8 -85 L0 -100 -9 -85 Q-29 -80 -51 -86 L-45 -104Z",
      seams: "M2 -148 L-5 -91 M-33 -123 l19 10 M33 -123 l-19 10 M-44 -92 Q-26 -87 -15 -91 M15 -90 Q28 -87 44 -92",
      trim: "M2 -119 h2 M1 -107 h2 M0 -96 h2 M25 -149 h8"
    }
  },
  evening: {
    shell: "M-31 -130 L-25 -154 L-22 -171 H-13 L-9 -154 Q0 -147 9 -154 L13 -171 H22 L25 -154 31 -130 25 -115 Q42 -93 56 -54 Q0 -38 -56 -54 Q-43 -93 -25 -115Z",
    sleeve: 0,
    shoes: "flat",
    bottom: "#eeeae3",
    panels: "M-26 -119 Q0 -108 26 -119 L30 -111 Q0 -101 -30 -111Z M-51 -61 Q0 -50 51 -61 L56 -54 Q0 -38 -56 -54Z",
    seams: "M-16 -107 Q-19 -87 -33 -64 M8 -105 Q12 -80 15 -57 M25 -103 L40 -68",
    trim: "M-10 -153 Q0 -146 10 -153 M-13 -114 Q0 -109 13 -114",
    bent: {
      shell: "M-31 -130 L-25 -154 L-22 -171 H-13 L-9 -154 Q0 -147 9 -154 L13 -171 H22 L25 -154 31 -130 25 -115 Q43 -102 56 -84 Q0 -68 -56 -84 Q-42 -102 -25 -115Z",
      panels: "M-26 -119 Q0 -108 26 -119 L30 -111 Q0 -101 -30 -111Z M-50 -90 Q0 -78 50 -90 L56 -84 Q0 -68 -56 -84Z",
      seams: "M-18 -107 Q-22 -95 -35 -86 M6 -104 L12 -81 M25 -103 L38 -88"
    }
  },
  bowling: {
    shell: "M-44 -134 Q-43 -154 -24 -167 L-17 -173 H17 L24 -167 Q43 -153 44 -134 L40 -124 40 -82 H-40 L-40 -124Z",
    sleeve: 0.55,
    shoes: "trainer",
    panels: "M-29 -165 L-18 -171 L-10 -82 H-24Z M29 -165 L18 -171 L10 -82 H24Z M-16 -173 L0 -159 L16 -173 L21 -165 L10 -152 0 -157 -10 -152 -21 -165Z",
    seams: "M0 -157 V-85 M19 -137 H32 V-128 H19Z",
    trim: "M-32 -145 h12 M5 -136 h2 M5 -112 h2 M5 -89 h2"
  },
  blazer: {
    shell: "M-50 -129 Q-48 -158 -24 -170 L-16 -173 H16 L24 -170 Q47 -158 50 -129 L43 -83 9 -79 0 -85 -9 -79 -43 -83Z",
    sleeve: 1,
    shoes: "lace",
    panels: "M-15 -173 H15 L8 -118 0 -109 -8 -118Z",
    seams: "M-24 -169 L-28 -153 L-12 -145 -17 -138 0 -112 M24 -169 L28 -153 12 -145 17 -138 0 -112 M0 -112 V-87 M-31 -106 h17 M17 -106 h16 M18 -138 h13",
    trim: "M4 -103 h2 M4 -91 h2 M-11 -165 L0 -159 L11 -165"
  },
  coverall: {
    shell: "M-48 -128 Q-46 -159 -22 -170 L-14 -173 H14 L22 -170 Q46 -159 48 -128 L44 -87 Q0 -76 -44 -87Z",
    sleeve: 1,
    cuff: true,
    shoes: "work",
    panels: "M-21 -170 L-15 -173 L0 -153 L15 -173 L21 -170 L16 -151 L0 -154 -16 -151Z M-43 -94 Q0 -86 43 -94 L44 -87 Q0 -76 -44 -87Z",
    seams: "M0 -153 V-88 M17 -142 H34 V-126 H17Z M-34 -117 h13 l4 7 M34 -117 H21 l-4 7 M-29 -95 v10 M25 -95 v10",
    trim: "M20 -138 h11 M4 -147 v6"
  },
  overalls: {
    shell: shirt,
    sleeve: 0.64,
    underSleeve: "#d5c5ab",
    shoes: "work",
    bottom: "#546675",
    panels: "M-29 -168 L-21 -171 -13 -148 H13 L21 -171 29 -168 22 -141 31 -111 39 -85 Q0 -78 -39 -85 L-31 -111 -22 -141Z",
    seams: "M-13 -135 H13 V-118 Q0 -110 -13 -118Z M-31 -109 Q0 -101 31 -109 M-31 -93 l8 -11 M31 -93 l-8 -11",
    trim: "M-18 -147 h4 M14 -147 h4 M-10 -130 h20"
  },
  windbreaker: {
    shell: jacket,
    sleeve: 1,
    cuff: true,
    shoes: "trainer",
    panels: "M-45 -137 Q-20 -126 0 -134 Q22 -125 45 -137 L47 -123 Q22 -108 0 -120 Q-21 -110 -47 -124Z",
    seams: "M0 -166 V-83 M-32 -108 l13 -9 M32 -108 l-13 -9 M-42 -92 Q0 -86 42 -92",
    trim: "M-18 -169 Q0 -147 18 -169 M3 -158 v8"
  }
};
var signatureDetails = {
  micah: "M-17 -145 l2 24 m31-24 -1 23 M-18 -101 L-26 -91 H26 L19 -101 M-22 -91 l1 -4 M22 -91 l-1 -4",
  leon: "M0 -145 V-88 M-26 -110 h13 M13 -110 h13 M4 -132 h2 M4 -118 h2 M4 -103 h2",
  rina: "M0 -145 V-87 M-24 -103 l11 3 M13 -100 l11 -3 M-35 -90 Q0 -82 35 -90",
  tess: "M-20 -163 L-28 -143 L-35 -112 M20 -163 L28 -143 L35 -112 M-22 -103 h13 M10 -103 h13",
  priya: "M-20 -163 L-25 -148 L-9 -137 -14 -128 0 -110 M20 -163 L25 -148 9 -137 14 -128 0 -110 M0 -109 V-87 M16 -109 h15",
  ellis: "M-15 -164 L0 -147 L15 -164 M0 -147 l-5 17 5 21 6 -21 -6 -17 M-30 -109 h13 M17 -109 h13"
};
var wardrobeColors = {
  uniform: ["#637585", "#d8bc88"],
  apron: ["#895f4c", "#dfc5a1"],
  vest: ["#66546b", "#b7a2bd"],
  dress: ["#96756d", "#e0b39b"],
  cardigan: ["#71837c", "#d8c8a5"],
  sports: ["#567b8b", "#ddc695"],
  aloha: ["#598576", "#e9b987"],
  biker: ["#4d454d", "#b18d73"],
  track: ["#555f83", "#c7b8a5"],
  denim: ["#637b93", "#adc4c9"],
  longcoat: ["#78634e", "#c2a27b"],
  evening: ["#63506d", "#c4a5b6"],
  bowling: ["#8e6255", "#ecd1a0"],
  blazer: ["#5a616f", "#d7cdba"],
  coverall: ["#6c7459", "#c3ab7c"],
  overalls: ["#667f96", "#acc5cc"],
  windbreaker: ["#5f7785", "#cad1ba"]
};
function outfitColors(spec, outfit) {
  return outfit === spec.outfit ? [spec.primary, spec.secondary] : wardrobeColors[outfit] ?? [spec.primary, spec.secondary];
}

// src/style/art.mjs
var originalCast = {
  micah: { name: "Micah Vale", role: "Lead", head: "long", hair: "beanie", top: "#38464a", trim: "#303135", trousers: "#505b69" },
  leon: { name: "Leon Reed", role: "Best friend", head: "square", hair: "crop", top: "#9b6047", trim: "#4d3931", trousers: "#53554e" },
  rina: { name: "Rina Park", role: "Partner", head: "heart", hair: "bob", top: "#6d586c", trim: "#373037", trousers: "#444b58" },
  tess: { name: "Tess Mora", role: "Friend", head: "round", hair: "bun", top: "#a48848", trim: "#45342c", trousers: "#52594d" },
  priya: { name: "Priya Shah", role: "Coworker", head: "long", hair: "part", top: "#486861", trim: "#292b29", trousers: "#57525b", glasses: true },
  ellis: { name: "Ellis Finch", role: "Supervisor", head: "square", hair: "temples", top: "#818b98", trim: "#66605c", trousers: "#454b50", glasses: true }
};
var originalAnimals = {
  moss: { name: "Moss", species: "dog", coat: "#bc9365" },
  staple: { name: "Staple", species: "cat", coat: "#8f929b" },
  parcel: { name: "Parcel", species: "pigeon", coat: "#8e9b9f" }
};
var heads = {
  long: "M-34 -228 Q-28 -255 -2 -255 Q28 -254 34 -229 L32 -193 Q27 -176 10 -165 Q-3 -158 -18 -170 Q-35 -179 -37 -202Z",
  square: "M-37 -226 Q-33 -253 -2 -255 Q30 -255 37 -233 L38 -200 Q35 -178 18 -168 L-17 -168 Q-33 -175 -39 -199Z",
  heart: "M-38 -231 Q-32 -255 -1 -256 Q32 -254 36 -229 Q38 -209 26 -187 Q15 -167 2 -163 Q-10 -164 -24 -182 Q-38 -201 -38 -231Z",
  round: "M-40 -222 Q-36 -253 -4 -256 Q29 -257 39 -232 Q47 -201 28 -181 Q16 -167 -3 -167 Q-24 -168 -36 -184 Q-46 -198 -40 -222Z",
  narrow: "M-30 -232 Q-25 -256 0 -257 Q23 -257 30 -234 L29 -202 Q26 -181 12 -166 Q2 -155 -9 -164 Q-28 -177 -31 -200Z",
  broad: "M-40 -227 Q-36 -255 0 -257 Q36 -255 42 -227 L43 -201 Q40 -179 22 -171 L-20 -171 Q-43 -181 -43 -205Z",
  pear: "M-32 -232 Q-29 -253 -2 -255 Q25 -253 32 -231 Q32 -212 43 -198 Q45 -180 28 -172 Q5 -161 -21 -172 Q-43 -181 -43 -199 Q-34 -212 -32 -232Z",
  angular: "M-38 -224 L-32 -246 -8 -257 19 -253 36 -236 40 -207 29 -177 8 -163 -14 -168 -34 -184 -42 -207Z",
  oval: "M-36 -221 Q-35 -254 -6 -258 Q20 -263 34 -236 Q47 -204 29 -180 Q9 -159 -12 -170 Q-34 -179 -39 -205Z",
  chin: "M-36 -224 Q-32 -254 -2 -255 Q33 -253 36 -226 Q38 -198 26 -181 L17 -167 Q9 -157 -3 -160 Q-25 -168 -34 -189Z",
  soft: "M-39 -226 Q-35 -247 -16 -253 Q11 -263 31 -243 Q45 -226 42 -201 Q38 -183 18 -173 Q-4 -163 -24 -174 Q-44 -188 -39 -226Z"
};
var hair = {
  beanie: "M-39 -224 Q-38 -260 -8 -267 Q24 -272 37 -245 L41 -224 Q4 -236 -39 -224Z M-37 -231 Q2 -242 39 -231",
  crop: "M-38 -224 Q-37 -252 -13 -260 L8 -263 29 -251 37 -231 19 -238 5 -241 -4 -236 -19 -240Z",
  bob: "M-39 -198 Q-55 -239 -32 -256 Q-12 -271 14 -263 Q47 -257 45 -214 L38 -185 28 -204 Q31 -228 23 -242 Q-1 -220 -33 -219Z",
  bun: "M-43 -216 Q-51 -256 -18 -261 Q-26 -285 -4 -286 Q18 -283 12 -262 Q35 -262 43 -228 L30 -219 23 -242 Q-12 -225 -38 -224Z",
  part: "M-38 -215 Q-49 -246 -29 -258 Q-9 -271 13 -258 Q31 -262 39 -243 L38 -216 29 -234 Q15 -237 9 -246 Q-11 -231 -33 -227Z",
  temples: "M-39 -205 Q-49 -232 -32 -241 L-27 -230 -31 -209Z M32 -234 Q48 -227 38 -202 L31 -213Z",
  curls: "M-38 -215 Q-50 -220 -44 -232 Q-50 -246 -34 -250 Q-28 -263 -16 -259 Q-6 -272 7 -263 Q23 -271 31 -257 Q47 -255 46 -240 Q53 -229 39 -217 L31 -232 Q23 -227 17 -238 Q10 -226 1 -235 Q-12 -227 -18 -238 Q-26 -229 -36 -231Z",
  fringe: "M-38 -218 Q-47 -252 -22 -262 Q5 -278 29 -254 Q43 -247 42 -220 L31 -215 27 -232 15 -217 7 -231 -4 -221 -12 -239 -27 -222Z",
  swept: "M-40 -222 Q-44 -251 -21 -261 Q2 -267 24 -256 L42 -264 36 -247 Q43 -235 37 -219 L29 -231 Q18 -240 6 -242 Q-12 -228 -36 -229Z",
  braid: "M-37 -219 Q-49 -251 -19 -263 Q8 -271 31 -253 Q44 -243 38 -221 L29 -235 Q8 -247 1 -247 Q-13 -231 -32 -227 L-28 -198 -33 -190 -32 -176 -41 -169 -47 -181 -43 -199Z",
  shaved: "M-37 -221 Q-39 -251 -10 -260 Q17 -266 36 -243 L39 -229 Q15 -246 -18 -237 L-34 -226Z",
  pony: "M-38 -216 Q-51 -249 -22 -260 Q5 -270 30 -255 L40 -245 Q55 -249 56 -230 L53 -197 42 -186 44 -228 32 -234 Q23 -242 14 -246 Q-3 -232 -32 -226Z",
  waves: "M-41 -216 Q-51 -239 -37 -249 Q-25 -273 1 -262 Q23 -274 39 -250 Q51 -231 43 -204 L32 -211 31 -234 Q17 -229 10 -244 Q1 -231 -17 -233 Q-26 -223 -38 -225Z",
  flat: "M-41 -221 L-42 -241 Q-38 -254 -20 -255 H19 Q35 -255 41 -240 L40 -220 32 -225 27 -238 H-24 L-31 -225Z",
  scarf: "M-41 -217 Q-47 -248 -23 -262 Q7 -274 32 -254 Q46 -239 43 -207 L38 -179 21 -165 32 -195 37 -220 Q19 -245 2 -243 Q-17 -239 -32 -224 L-35 -204 -28 -176 -43 -186Z",
  bald: "M-36 -231 Q-38 -241 -33 -246 M33 -245 Q39 -237 36 -230"
};
var identityLines = {
  hooked: "M0 -214 Q-4 -209 -4 -201 L5 -199 8 -201",
  button: "M-2 -207 Q-9 -200 0 -198 Q7 -199 5 -202",
  bridge: "M3 -215 L-3 -202 L-1 -199 6 -200",
  broad: "M-4 -210 L-8 -201 Q-5 -197 4 -199 L8 -201",
  straight: "M-1 -213 L-5 -200 L4 -199",
  deep: "M2 -215 Q0 -207 -5 -203 L-5 -199 8 -200"
};
var faceMarks = {
  stubble: "M-17 -181 l1 2 m3 3 1 2 m4 2 1 2 m5 0 1 2 m4 -3 1 2 m5 -3 1 1 m4 -4 1 1 m1 -5 1 1",
  mature: "M-20 -199 l-4 8 M20 -199 l4 8 M-14 -177 Q0 -172 14 -177 M-8 -228 h16",
  freckles: "M-23 -198 h1 m3 3 h1 m2 -5 h1 m32 2 h1 m3 3 h1 m2 -4 h1",
  dimple: "M-15 -187 l-2 4 M16 -187 l2 4",
  scar: "M22 -206 l5 6 m-4 -5 -3 2"
};
var faceHair = {
  moustache: "M-17 -187 Q-11 -197 -1 -191 Q7 -197 16 -187 Q8 -185 0 -189 Q-8 -185 -17 -187Z",
  beard: "M-24 -187 Q-18 -181 -16 -180 Q0 -172 17 -179 L26 -187 Q20 -171 7 -164 Q-6 -160 -19 -171Z",
  goatee: "M-10 -178 Q0 -174 10 -178 Q9 -169 1 -165 Q-7 -169 -10 -178Z"
};
var faces = {
  neutral: { brows: [-1, -1], eyes: 3.2, mouth: "M-9 -186 Q2 -183 11 -187" },
  deadpan: { brows: [0, 0], eyes: 2, mouth: "M-9 -185 L11 -185" },
  tired: { brows: [2, -2], eyes: 1.7, mouth: "M-10 -183 Q1 -189 10 -184" },
  worried: { brows: [-5, 4], eyes: 4, mouth: "M-10 -181 Q1 -192 12 -183" },
  skeptical: { brows: [-5, 2], eyes: 2, mouth: "M-10 -184 L11 -187" },
  smug: { brows: [-3, 0], eyes: 2, mouth: "M-11 -187 Q1 -180 12 -192" },
  confused: { brows: [-6, -3], eyes: 3, mouth: "M-9 -184 Q-2 -178 5 -186 L10 -185" },
  irritated: { brows: [5, -5], eyes: 2, mouth: "M-12 -181 Q0 -189 10 -186" },
  surprised: { brows: [-5, 5], eyes: 5, mouth: "M-6 -187 Q2 -194 8 -186 Q12 -174 0 -175 Q-8 -176 -6 -187Z", open: true },
  determined: { brows: [4, -4], eyes: 3, mouth: "M-11 -185 Q0 -188 11 -185" },
  relieved: { brows: [-3, 3], eyes: 2, mouth: "M-12 -188 Q0 -172 12 -188" },
  amused: { brows: [-3, -2], eyes: 3, mouth: "M-13 -189 Q0 -184 14 -190 Q2 -173 -8 -180Z", open: true },
  sad: { brows: [-4, 3], eyes: 2, mouth: "M-10 -181 Q0 -192 11 -181" }
};
var seatedPoses = /* @__PURE__ */ new Set(["read", "write", "phone", "think", "rest", "tap"]);
function face(p, spec, expression, blink, mouth, view) {
  const { path: path2, oval: oval2 } = p;
  const shape = faces[expression] ?? faces.neutral;
  const skin = "#eeeae3";
  path2(heads[spec.head], skin);
  if (view === "back") {
    path2(heads[spec.head], spec.trim);
    if (spec.hair === "beanie") path2(hair.beanie, "#303135");
    return;
  }
  const profile = view === "profile";
  const spread = spec.eyeSpacing ?? 0;
  const nearEye = (profile ? -11 : -16) - spread;
  const farEye = (profile ? 17 : 15) + spread;
  path2(hair[spec.hair], spec.trim);
  if (spec.hair === "beanie") {
    path2("M-29 -237 l-1 8 M-19 -238 l-1 8 M-9 -240 v8 M1 -241 v8 M11 -240 l1 8 M21 -239 l1 8 M31 -237 l2 8", null, "#737276", 1);
  }
  const eye = (x, slope, widthScale = 1) => {
    path2(`M${x - 7 * widthScale} -222 q${7 * widthScale} ${slope - 4} ${14 * widthScale} ${slope}`, null, ink, 1.7);
    if (blink) path2(`M${x - 6 * widthScale} -213 q${6 * widthScale} 3 ${12 * widthScale} 0`, null, ink, 1.5);
    else {
      const halfHeight = shape.eyes + (spec.eyeHeight ?? 1.1);
      const width = (spec.eyeWidth ?? 7) * widthScale;
      path2(`M${x - width} -213 Q${x - 1} ${-213 - halfHeight * 2} ${x + width} -213 Q${x} ${-213 + halfHeight * 1.5} ${x - width} -213Z`, "#fffdf8", ink, 1.35);
      oval2(x + (profile ? 1.5 : 1), -213.2, 1.7 * widthScale, Math.min(shape.eyes / 1.55, 2.5), ink, null);
    }
    if (expression === "tired" || expression === "worried") path2(`M${x - 5} -206 q4 3 10 1`, null, "#817870", 1);
  };
  eye(nearEye, shape.brows[0]);
  eye(farEye, shape.brows[1], profile ? 0.73 : 1);
  path2(profile ? "M5 -212 Q5 -207 9 -204 Q11 -201 5 -200" : identityLines[spec.nose] ?? "M1 -212 l-4 12 7 1", null, ink, 1.5);
  if (spec.beard) path2(faceHair[spec.beard], spec.trim, ink, 1);
  if (mouth === "closed") {
    path2(faces.neutral.mouth, null, ink, 1.8);
  } else if (mouth === "oo" || mouth === "ee") {
    oval2(profile ? 3 : 0, -185, mouth === "oo" ? 3.5 : 7.5, mouth === "oo" ? 4.5 : 2.7, "#4c3531", ink, 1.5);
  } else if (mouth === "open" || mouth === "wide") {
    oval2(profile ? 3 : 0, -185, mouth === "wide" ? 10 : 5, 4, "#4c3531", ink, 1.6);
  } else {
    path2(shape.mouth, shape.open ? "#54403c" : null, ink, 1.8);
  }
  path2("M-13 -174 q11 4 22 0 M-26 -207 l2 3 M22 -205 l3 -2", null, "#91877e", 1);
  if (spec.hair === "beanie") {
    for (const [x, y] of [[-24, -192], [-22, -188], [-21, -194], [-19, -190], [20, -192], [22, -189], [24, -195]]) {
      oval2(x, y, 0.65, 0.65, "#91877e", null);
    }
  }
  if (profile && spec.glasses) {
    if (spec.glasses === "square") {
      path2(`M${nearEye - 10} -219 h20 l-2 15 h-16Z M${farEye - 8} -219 h16 l-2 15 h-12Z`, null, ink, 1.5);
    } else if (spec.glasses === "catEye") {
      path2(`M${nearEye - 11} -220 l21 2 q-2 13 -11 13 q-8 0 -10 -15Z M${farEye + 8} -220 l-16 2 q1 13 8 13 q6 0 8 -15Z`, null, ink, 1.5);
    } else {
      oval2(nearEye, -212, 10, 8, null, ink, 1.4);
      oval2(farEye, -212, 7.5, 8, null, ink, 1.4);
    }
    path2(`M${nearEye + 10} -215 Q4 -219 ${farEye - 8} -215`, null, ink, 1.2);
  } else if (spec.glasses === "square") {
    path2("M-27 -219 h21 l-2 15 h-17Z M6 -219 h21 l-2 15 h-17Z M-6 -217 q6 -3 12 0", null, ink, 1.55);
  } else if (spec.glasses === "catEye") {
    path2("M-29 -220 l22 3 q0 11 -10 12 q-10 0 -12 -15Z M29 -220 l-22 3 q0 11 10 12 q10 0 12 -15Z M-8 -217 q8 -4 16 0", null, ink, 1.6);
  } else if (spec.glasses) {
    oval2(-16, -212, 10, 8, null, ink, 1.4);
    oval2(15, -212, 10, 8, null, ink, 1.4);
    path2("M-6 -212 Q0 -219 5 -212", null, ink, 1.35);
  }
  if (spec.mark) path2(faceMarks[spec.mark], null, "#81766d", 1.2);
}
var shoes = {
  trainer: { fill: "#626977", sole: "#e2ddd0", shape: "M-11 -15 L7 -16 Q11 -12 13 -10 L23 -8 Q29 -6 29 -2 L27 0 H-12 Q-15 -6 -11 -15Z", details: "M4 -13 l5 2 M5 -10 l6 2 M16 -7 l6 1" },
  lace: { fill: "#55525a", sole: "#29282e", shape: "M-11 -15 Q0 -18 8 -13 L14 -9 23 -8 Q30 -6 29 -2 L26 0 H-12 Q-14 -5 -11 -15Z", details: "M-1 -13 l8 3 M2 -9 l8 3 M16 -8 l3 7" },
  flat: { fill: "#4d5057", sole: "#b9a992", shape: "M-11 -13 L-3 -14 Q-1 -7 8 -7 Q10 -12 16 -10 L23 -8 Q29 -6 27 -1 L23 0 H-12 Q-14 -5 -11 -13Z", details: "M-1 -9 Q6 -4 13 -8 M15 -7 q4 -2 8 1" },
  boot: { fill: "#5b514c", sole: "#332e2a", shape: "M-11 -24 L9 -25 L10 -14 16 -9 25 -8 Q29 -6 29 -2 L28 0 H-13 L-14 -7Z", details: "M-10 -17 h18 M-7 -13 h10 M-7 -9 h14 M14 -9 l-2 6" },
  work: { fill: "#685748", sole: "#373431", shape: "M-12 -21 L8 -22 L11 -13 16 -10 25 -8 Q31 -5 30 -2 L27 0 H-13 L-15 -6Z", details: "M-9 -16 h15 M-5 -14 l11 3 M-4 -10 l12 3 M15 -10 l2 6" }
};
function shoe(ctx, p, x, y, direction2, style) {
  const selected = shoes[style] ?? shoes.trainer;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(direction2, 1);
  p.path(selected.shape, selected.fill, ink, 2);
  p.path("M-13 -3 H28 L26 0 H-12Z", selected.sole, ink, 1.3);
  p.path(selected.details, null, "#ded4c6", 1);
  ctx.restore();
}
var legacyHands = {
  read: [[-31, -100], [30, -101]],
  write: [[-28, -93], [28, -112, "pen"]],
  phone: [[-29, -93], [27, -147, "phone"]],
  rest: [[-32, -92], [29, -92]],
  present: [[-53, -91], [68, -124]],
  tap: [[-26, -90], [61, -90]],
  lift: [[-46, -70], [47, -70]]
};
var openHands = /* @__PURE__ */ new Set(["wave", "shrug", "salute", "surprised", "cower", "reach", "interviewReach", "interviewGesture", "present", "fall"]);
var busyHands = /* @__PURE__ */ new Set(["carry", "hold", "raise", "mysteryCall", "cinemaPopcorn", "dragLuggage"]);
var sideMotion = /* @__PURE__ */ new Set(["stand", "walk", "run", "lean", "recline", "listen"]);
var chairPoses = /* @__PURE__ */ new Set(["sit", "interviewSit", "interviewGesture", "interviewReach", "cinemaSit", "cinemaPopcorn", "cinemaWhisper"]);
function handShape(pose, i, held, prop) {
  if (held || prop || busyHands.has(pose)) return "grip";
  if (pose === "point" && i === 1) return "point";
  if (pose === "cheer" || pose === "brace") return "fist";
  if (openHands.has(pose) && (i === 1 || ["shrug", "surprised", "cower", "fall"].includes(pose))) return "open";
  return "rest";
}
function heldMarker(p, kind, x, y) {
  if (kind === "phone") {
    p.path(`M${x - 5} ${y + 8} l-3 -30 19 -2 4 30Z`, "#49515b", ink, 1.65);
    p.path(`M${x - 5} ${y - 18} l13 -1 3 21 -13 2Z`, "#b8afd0", ink, 1.05);
  } else if (kind === "pen") {
    p.path(`M${x - 8} ${y + 13} l20 -22`, null, "#425879", 3.4);
  }
}
function drawPerson(ctx, spec, actor, time) {
  const {
    x = 0,
    y = 128,
    scale = 1,
    facing = 1,
    pose = "stand",
    expression = "neutral",
    view = "front",
    wardrobe: wardrobe3,
    blink,
    autoBlink = false,
    mouth,
    phase = 0,
    travel = 0,
    rotation = 0,
    hands
  } = actor;
  const { path: path2, oval: oval2 } = ctx.path ? ctx : pen(ctx);
  const shared = stance[pose] ?? stance.stand;
  const cycle = (time * 1.25 + phase) * 2 * Math.PI;
  const step = Math.sin(cycle);
  const locomotion = ["walk", "run", "dragLuggage"].includes(pose);
  const seat = actor.seated ?? (seatedPoses.has(pose) || chairPoses.has(pose));
  const profile = view === "profile";
  const bodyDrop = pose === "kneel" ? 40 : chairPoses.has(pose) ? 37 : seat ? 30 : -shared.lift * 1.35;
  const torsoTilt = ["stand", "rest", "write", "phone"].includes(pose) ? 0 : shared.tilt * Math.PI / 215;
  const bodyRotation = rotation + (pose === "fall" ? shared.rotation * Math.PI / 180 : 0);
  const offset = locomotion ? travel * time * facing : 0;
  const parts = actor.parts ?? {};
  const build = bodyBuilds[parts.bodyType ?? spec.bodyType] ?? bodyBuilds.medium;
  const height = heightScales[parts.height ?? spec.height] ?? 1;
  const outfit = parts.outfit ?? (wardrobe3 === "gym" ? "sports" : wardrobe3 === "home" ? "cardigan" : spec.outfit);
  const signature = spec.signature && outfit === spec.outfit;
  const selectedGarment = signature ? void 0 : wardrobe2[outfit];
  const bent = seat || (shared?.lift ?? 0) <= -10;
  const garment = bent && selectedGarment?.bent ? { ...selectedGarment, ...selectedGarment.bent } : selectedGarment;
  const [primary, secondary] = outfitColors(spec, outfit);
  const top = parts.primary ?? (wardrobe3 === "gym" ? "#a4aa9f" : wardrobe3 === "home" ? "#666f73" : primary);
  const accent = parts.secondary ?? secondary;
  ctx.save();
  ctx.translate(x + offset, y);
  ctx.rotate(bodyRotation);
  ctx.scale(scale * facing, scale * height);
  if (!bodyRotation && pose !== "rest") oval2(0, 0, 50, 4, "#625d4827", null);
  const hips = (profile ? 15 : 19) * build.hips;
  const shoulderWidth = (profile ? 22 : 29) * build.torso;
  const legList = shared.legs;
  const support2 = Math.max(...legList.map((leg) => leg[3]));
  const shoesStyle = garment?.shoes ?? spec.shoes;
  for (const [i, [kneeX, kneeY, footX, footY]] of legList.entries()) {
    const side = i ? 1 : -1;
    const hip = [side * hips, -89 + bodyDrop];
    if (pose === "kneel") {
      const plantedKnee = !i;
      const toe = plantedKnee ? profile ? -62 : -56 : profile ? 46 : 39;
      const knee2 = plantedKnee ? [profile ? -14 : -18, -11] : [profile ? 44 : 34, -48];
      drawLeg({ path: path2 }, hip, knee2, [toe, plantedKnee ? -10 : -12], build, garment?.bottom ?? spec.trousers, plantedKnee);
      shoe(ctx, { path: path2 }, toe, 0, side, shoesStyle);
      continue;
    }
    if (chairPoses.has(pose)) {
      const foot2 = profile ? i ? 37 : 27 : side * 24 * build.hips;
      const knee2 = profile ? [foot2 + 4, -46] : [foot2 + side * 2, -46];
      const seatedHip = profile ? [i ? -13 : -20, -51] : [side * 17 * build.hips, -53];
      const cuff = shoesStyle === "boot" || shoesStyle === "work" ? 17 : 11;
      drawLeg({ path: path2 }, seatedHip, knee2, [foot2, -cuff], build, garment?.bottom ?? spec.trousers);
      shoe(ctx, { path: path2 }, foot2, 0, profile ? 1 : side, shoesStyle);
      continue;
    }
    const spacing = profile ? 0.76 : 1;
    const standingX = pose === "stand" ? side * 24 * build.hips : (footX - 110) * 1.4;
    const stride = locomotion ? side * step * (pose === "run" ? 25 : 20) : 0;
    const foot = (locomotion ? side * 18 * build.hips + stride : standingX) * spacing;
    const clearance = locomotion ? Math.max(0, side * Math.cos(cycle)) * (pose === "run" ? 24 : 13) : (support2 - footY) * 1.26;
    const knee = [
      (locomotion ? side * (hips + 3) + stride * 0.65 : (kneeX - 110) * 1.38) * spacing,
      Math.max(hip[1] + (seat ? 8 : 19), (kneeY - support2) * 1.6 - clearance * 0.34)
    ];
    const ankle = [foot, -(shoesStyle === "boot" || shoesStyle === "work" ? 17 : 11) - clearance];
    drawLeg({ path: path2 }, hip, knee, ankle, build, garment?.bottom ?? spec.trousers);
    shoe(ctx, { path: path2 }, foot, -clearance, profile || locomotion ? 1 : side, shoesStyle);
  }
  ctx.translate(0, bodyDrop);
  ctx.translate(0, -88);
  ctx.rotate(torsoTilt);
  ctx.translate(0, 88);
  const prop = parts.prop ?? spec.prop;
  const artArms = shared.arms.map(([elbowX, elbowY, wristX, wristY], i) => {
    const side = i ? 1 : -1;
    const shoulder = [profile ? i ? -19 : 13 : side * shoulderWidth, -153];
    const target = hands?.[i] ?? legacyHands[pose]?.[i];
    const swing = locomotion ? step * side : 0;
    let seatedHand = false;
    let handAngle;
    let elbow = [(elbowX - 110) * 1.33 * build.shoulders, -150 + (elbowY - 144) * 1.39];
    let wrist = target ? [target[0], target[1]] : [(wristX - 110) * 1.38, -150 + (wristY - 144) * 1.37];
    if (pose === "stand") {
      elbow = [side * (shoulderWidth + 8), -115];
      wrist = [side * (shoulderWidth + 11), -76];
    } else if (locomotion && !target) {
      elbow = [side * (shoulderWidth + 12) + swing * 9, -119 - (pose === "run" ? 10 : 0)];
      wrist = [side * (shoulderWidth + 13) + swing * 17, -85 - Math.max(0, swing) * (pose === "run" ? 26 : 10)];
    } else if (pose === "wave" && i === 1 && !target) {
      wrist = [wrist[0] + 4 * step, wrist[1] + 3 * step];
    }
    if (pose === "think" && !target) {
      elbow = i ? [profile ? 7 : shoulderWidth + 12, -132] : [side * (shoulderWidth + 9), -116];
      wrist = i ? [profile ? 20 : 29, -168] : [side * (shoulderWidth + 12), -86];
    }
    const interview = pose.startsWith("interview");
    if ((interview || pose === "sit" || pose === "cinemaSit") && !target) {
      seatedHand = i === 0 || !["interviewGesture", "interviewReach"].includes(pose);
      elbow = [profile ? i ? -2 : 10 : side * (shoulderWidth + 7), profile ? -110 : -117];
      wrist = [profile ? i ? 32 : 10 : side * (24 * build.hips + 3), -91];
      handAngle = profile ? -0.52 : side * 0.15;
      if (!seatedHand && pose === "interviewGesture") {
        elbow = [profile ? 10 : shoulderWidth + 12, -113];
        wrist = [profile ? 39 : shoulderWidth + 19, -127];
        handAngle = -0.92;
      } else if (!seatedHand && pose === "interviewReach") {
        elbow = [profile ? 17 : shoulderWidth + 18, -124];
        wrist = [profile ? 55 : shoulderWidth + 42, -111];
        handAngle = -1.25;
      }
    }
    if (pose === "kneel" && !target) {
      seatedHand = i === 1;
      elbow = i ? [profile ? 10 : shoulderWidth + 10, -115] : [profile ? -13 : -shoulderWidth - 7, -118];
      wrist = i ? [profile ? 40 : 29, -91] : [profile ? -21 : -shoulderWidth - 10, -88];
      handAngle = i && profile ? -0.45 : 0;
    }
    if (profile && sideMotion.has(pose) && !target) {
      const edge = (i ? -1 : 1) * (31 + 5 * (build.torso - 1));
      elbow = [edge * 0.82 + swing * 4, -116];
      wrist = [edge + swing * 7, -79];
    }
    const held = i === 1 && actor.showProp !== false && (target?.[2] ?? (pose === "mysteryCall" && "phone"));
    const sharedProp = i === 1 && actor.showProp !== false && !held && (shared.carry || sideMotion.has(pose)) && Object.hasOwn(propShapes, prop);
    const joints = fitArm(shoulder, elbow, wrist, Boolean(hands?.[i]));
    const drawItem = ([x2, y2]) => {
      if (held) heldMarker({ path: path2 }, held, x2, y2);
      if (sharedProp) actor.drawHeldProp?.(propShapes[prop], x2, y2);
    };
    const shape = seatedHand && !held && !sharedProp ? "lap" : handShape(pose, i, held, sharedProp);
    return () => drawArm(ctx, { path: path2 }, joints, { build, garment, top, accent, side, shape, handAngle, drawItem });
  });
  if (profile || view === "back") artArms[0]();
  if (view === "back") artArms[1]();
  ctx.save();
  ctx.scale(build.torso * (profile ? 0.78 : 1), 1);
  path2(garment?.shell ?? "M-47 -126 Q-43 -163 -21 -173 L20 -173 Q43 -166 47 -139 L39 -84 Q4 -73 -39 -84Z", top);
  if (view === "back") {
    if (garment?.sleeve === 0) {
      path2("M-16 -166 Q0 -153 16 -166 M-15 -146 Q0 -140 15 -146", null, accent, 2);
    } else {
      path2("M-25 -162 Q0 -149 25 -162 M0 -150 V-99 M-20 -104 l-4 10 M20 -104 l4 10", null, ink, 1.25);
    }
  } else if (garment) {
    path2(garment.panels, accent, ink, 1.25);
    path2(garment.seams, null, ink, 1.35);
    path2(garment.trim, null, accent, 1.7);
  } else {
    path2("M-24 -164 Q-2 -147 24 -165", null, ink, 1.35);
    path2(signatureDetails[spec.signature], null, ink, 1.4);
    if (accent !== spec.secondary) path2("M-13 -163 Q0 -155 13 -163", null, accent, 2.2);
  }
  ctx.restore();
  if (!profile && view !== "back") artArms[0]();
  if (view !== "back") artArms[1]();
  ctx.save();
  if (pose === "rest") ctx.translate(2, 33);
  if (height !== 1) {
    ctx.translate(0, -168);
    ctx.scale(1, 1 / height);
    ctx.translate(0, 168);
  }
  if (expression === "skeptical") ctx.rotate(-0.035);
  const blinkCycle = ((time + 0.67 + phase) % 4 + 4) % 4;
  face({ path: path2, oval: oval2 }, spec, expression, blink ?? (autoBlink && blinkCycle > 3.88), mouth, view);
  ctx.restore();
  ctx.restore();
}
function drawAnimal(ctx, spec, actor, time) {
  const { x = 0, y = 128, scale = 1, facing = 1, pose = "idle", phase = 0 } = actor;
  const { species, coat } = spec;
  const { path: path2, oval: oval2 } = ctx.path ? ctx : pen(ctx);
  const step = pose === "walk" || pose === "move" ? Math.sin((time * 2 + phase) * 2 * Math.PI) * 8 : 0;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale * facing, scale);
  oval2(0, 0, 32, 3, "#625d4827", null);
  if (species === "pigeon") {
    path2(`M-5 -14 l${step - 4} 12 m17 -12 l${-step + 3} 12`, null, "#965e55", 2.4);
    path2("M-24 -17 Q-34 -29 -12 -32 Q0 -33 8 -44 L21 -42 Q28 -30 15 -17 Q-7 -5 -24 -17Z", coat);
    path2("M24 -41 l12 5 -12 3Z", "#c49a61");
    path2("M-21 -23 Q-2 -37 10 -25 Q-1 -15 -21 -23Z", "#687778", ink, 1.5);
    oval2(20, -38, 2, 2, ink, null);
  } else {
    for (const side of [-1, 1]) path2(`M${side * 18} -22 l${side * step} 21 h7`, null, ink, 5);
    path2(species === "cat" ? "M-23 -24 Q-53 -36 -42 -53" : "M-22 -24 Q-44 -30 -47 -37", null, ink, 6);
    oval2(-5, -22, 25, 13, coat);
    path2(species === "cat" ? "M7 -33 l0 -20 12 8 13 -8 3 19 Q39 -22 24 -20 Q8 -20 7 -33Z" : "M7 -36 Q13 -50 30 -42 L35 -33 44 -31 Q43 -19 25 -20 Q9 -20 7 -36Z", coat);
    if (species === "dog") path2("M16 -46 Q5 -51 8 -33 Q9 -24 17 -31Z", "#7b5c44");
    else path2("M26 -28 l14 -2 M26 -25 l14 2", null, ink, 1.3);
    oval2(29, -34, 2, 2, ink, null);
  }
  ctx.restore();
}

// src/vice-city/animals.mjs
var path = (d, fill = "none", stroke = INK, width = 4) => '<path d="' + d + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + width + '" stroke-linejoin="round" stroke-linecap="round"/>';
var oval = (x, y, rx, ry, color, stroke = INK) => '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + color + '" stroke="' + stroke + '" stroke-width="4"/>';
var group = (transform, shapes) => '<g transform="' + transform + '">' + shapes + "</g>";
function quadruped({ coat, marks, body }, wag, step, eye) {
  const cat = body === "cat";
  const feet = [0, 1, 2, 3].map((index) => {
    const x = 70 + index * 21;
    return path("M" + x + " 201l" + (index % 2 ? -1 : 1) * step + " 22h8", "none", INK, 8);
  }).join("");
  return feet + group("rotate(" + wag + " 59 193)", path("M64 197Q35 202 27 176Q26 165 36 168Q43 180 61 178Z", coat)) + oval(102, 190, 52, 24, coat) + (cat ? path("M74 170l8 14 M91 166l7 16 M109 170l4 13", "none", marks, 5) : oval(95, 185, 15, 9, marks, "none")) + oval(151, 164, 32, 29, coat) + (cat ? path("M126 154L122 125 149 141L174 126 176 152", coat) : path("M136 142Q110 137 112 161Q114 183 128 188Q140 185 139 164Z", marks)) + eye(154, 161) + (cat ? path("M173 166l10 3-9 5Z", INK) + path("M168 175l22 8M168 178l18 12", "none", INK, 2) : oval(173, 173, 17, 12, "#f4d9ae") + oval(183, 169, 6, 4, INK, "none"));
}
function wader({ coat, marks, body }, step, wing, eye) {
  const flamingo = body === "flamingo";
  const legs = flamingo ? path("M103 174l" + step + " 49h13M119 176l15 21-12 16", "none", "#b75d7d", 6) : path("M109 177l" + step + " 44h17M123 177l12 43h13", "none", "#a57452", 6);
  return legs + oval(105, 154, 49, 30, coat) + group("rotate(" + wing + " 101 148)", path("M137 146Q106 129 65 154Q76 179 116 171Z", flamingo ? marks : "#e0ced0")) + path(flamingo ? "M135 153Q165 147 144 119Q121 94 140 77Q154 65 169 81" : "M132 143Q152 130 146 107Q145 88 162 88Q178 89 180 104", "none", INK, 24) + path(flamingo ? "M135 153Q165 147 144 119Q121 94 140 77Q154 65 169 81" : "M132 143Q152 130 146 107Q145 88 162 88Q178 89 180 104", "none", coat, 16) + (flamingo ? path("M161 77Q185 70 194 91L185 108Q174 102 175 94L163 93Z", marks) + path("M188 87l6 4-9 17-8-10Z", INK) : path("M175 94L215 109Q198 133 173 111Z", marks)) + eye(flamingo ? 155 : 168, flamingo ? 80 : 99);
}
function animalFromSpec(spec, { pose = "idle", phase = 0, blink = false } = {}) {
  const beat = Math.sin(2 * Math.PI * phase);
  const step = pose === "move" ? 12 * beat : 0;
  const wing = pose === "flight" ? 48 * beat : 0;
  const rise = pose === "flight" ? -37 - 5 * beat : 0;
  const eye = (x, y) => blink ? path("M" + (x - 5) + " " + y + "h10", "none", INK, 3) : oval(x, y, 3, 4, INK, "none");
  let shapes;
  switch (spec.body) {
    case "dog":
    case "cat":
      shapes = quadruped(spec, (pose === "idle" ? 9 : 21) * beat, step, eye);
      break;
    case "pelican":
    case "flamingo":
      shapes = wader(spec, step, wing, eye);
      break;
    case "bird":
      shapes = path("M109 201l" + step + " 22h13M124 201v22h10", "none", "#a77658", 5) + path("M94 176L61 225 96 208 116 174Z", spec.marks) + oval(113, 169, 38, 42, spec.coat) + group("rotate(" + wing + " 112 158)", path("M120 154Q91 138 86 171Q93 193 113 181Z", spec.marks)) + oval(132, 135, 29, 25, spec.coat) + path("M152 131q25 0 11 20l-12-9Z", "#eb9e66") + eye(140, 133);
      break;
    case "iguana":
      shapes = path("M91 196Q50 214 26 199Q8 184 31 179Q26 192 65 187L99 178Z", spec.coat) + path("M86 190l" + (step - 10) + " 29h16M135 188l" + (step + 9) + " 28h13", "none", INK, 7) + path("M78 181l10-15 14 10 12-16 15 15 13-13 14 16", spec.marks) + oval(119, 192, 48, 21, spec.coat) + oval(158, 179, 31, 21, spec.coat) + eye(167, 175) + path("M166 190h18", "none", INK, 2);
      break;
  }
  return group("translate(0 " + rise + ")", shapes);
}

// src/style/cast.mjs
var faceProfiles = {
  sharp: { nose: "bridge", eyeSpacing: 2, eyeHeight: 0.4, eyeWidth: 6 },
  soft: { nose: "button", eyeSpacing: 2, eyeHeight: 2, mark: "dimple" },
  weathered: { nose: "hooked", eyeHeight: 0.2, mark: "mature", glasses: "square" },
  sturdy: { nose: "broad", eyeHeight: 1.1, eyeWidth: 8, mark: "stubble" },
  warm: { nose: "button", eyeWidth: 8, eyeHeight: 1.7, mark: "freckles" },
  striking: { nose: "straight", eyeSpacing: 3, eyeWidth: 6, glasses: "catEye" },
  close: { nose: "deep", eyeSpacing: -2, eyeHeight: 1.1, eyeWidth: 6 },
  bearded: { nose: "broad", eyeWidth: 8, eyeSpacing: 1, beard: "beard" },
  moustache: { nose: "hooked", eyeSpacing: 1, beard: "moustache", mark: "mature" },
  studious: { nose: "straight", eyeHeight: 0.7, glasses: "square" },
  gentle: { nose: "button", eyeWidth: 6, eyeHeight: 2, glasses: true },
  wiry: { nose: "deep", eyeSpacing: 1, eyeWidth: 6, beard: "goatee" },
  stern: { nose: "bridge", eyeWidth: 8, eyeHeight: 0.4, mark: "scar" }
};
var supporting = [
  ["ada", "Ada Finch", "Librarian", "narrow", "swept", "weathered", "cardigan", "#756383", "#d0b792", "lean", "tall", "#777267"],
  ["omar", "Omar Bell", "Neighbor", "pear", "shaved", "moustache", "aloha", "#637861", "#d7b47d", "stocky", "short", "#443830"],
  ["bea", "Bea Sloane", "Bookshop owner", "soft", "braid", "gentle", "apron", "#a05f55", "#e1c799", "medium", "average", "#764f42"],
  ["noel", "Noel Tran", "Barista", "chin", "fringe", "sharp", "apron", "#617882", "#b9c5a2", "lean", "average", "#383e42"],
  ["mara", "Mara Holt", "Personal trainer", "angular", "pony", "stern", "sports", "#bf6458", "#e9cfad", "muscular", "tall", "#5b4d3d"],
  ["jules", "Jules Ash", "Roommate", "round", "curls", "warm", "bowling", "#70648a", "#d6af69", "fuller", "short", "#815c44"],
  ["cal", "Cal Nash", "Delivery rider", "broad", "flat", "close", "windbreaker", "#586d83", "#db985a", "stocky", "average", "#493b34"],
  ["devon", "Devon Lin", "Night-shift nurse", "oval", "part", "studious", "uniform", "#688d82", "#e0cabb", "lean", "tall", "#303239"],
  ["gail", "Gail Cobb", "Office manager", "square", "waves", "striking", "blazer", "#7d4a61", "#dec6a2", "fuller", "average", "#46383a"],
  ["kit", "Kit Lowell", "College tutor", "long", "fringe", "gentle", "denim", "#7791a6", "#cbb18d", "lean", "short", "#725348"],
  ["imani", "Imani Shaw", "Lab partner", "heart", "braid", "sharp", "vest", "#6b657d", "#d5b377", "medium", "tall", "#41362f"],
  ["bram", "Bram Cole", "Building caretaker", "broad", "bald", "bearded", "coverall", "#727c65", "#c9ba86", "stocky", "tall", "#655f54"],
  ["val", "Val Soto", "Bus driver", "pear", "flat", "sturdy", "uniform", "#516683", "#bf9063", "fuller", "average", "#6f5950"],
  ["nisha", "Nisha Roy", "Designer", "narrow", "scarf", "striking", "longcoat", "#a1694a", "#e4c3a0", "lean", "tall", "#34615e"],
  ["faye", "Faye Cross", "Freelancer", "chin", "waves", "soft", "evening", "#8d5d72", "#d6a796", "medium", "short", "#7c513d"],
  ["hugo", "Hugo King", "Shift lead", "angular", "shaved", "wiry", "biker", "#655d60", "#c59567", "muscular", "average", "#463d34"],
  ["mei", "Mei Fox", "Intern", "heart", "pony", "warm", "cardigan", "#94775e", "#e2c7ad", "lean", "short", "#3c3239"],
  ["dex", "Dex Boyd", "Mechanic", "square", "swept", "sturdy", "coverall", "#526c72", "#bd9f6a", "muscular", "average", "#76563d"],
  ["june", "June Frost", "Florist", "soft", "bun", "gentle", "dress", "#988d60", "#d9ac8b", "fuller", "short", "#916152"],
  ["art", "Art Cain", "Retired teacher", "long", "temples", "moustache", "vest", "#857457", "#d6c5ac", "lean", "tall", "#777371"],
  ["lane", "Lane Torres", "Grad student", "narrow", "shaved", "close", "track", "#5d7d78", "#d6aa74", "lean", "average", "#483930"],
  ["nell", "Nell Ho", "Museum attendant", "angular", "bob", "striking", "evening", "#69617d", "#d8a7a1", "medium", "tall", "#323139"],
  ["vince", "Vince Marsh", "Gym regular", "broad", "curls", "bearded", "sports", "#79604f", "#d5bd7d", "muscular", "tall", "#593e33"],
  ["ella", "Ella Lin", "Front desk clerk", "oval", "pony", "studious", "blazer", "#536f74", "#e4c6a8", "medium", "short", "#312c31"],
  ["avi", "Avi West", "Cook", "square", "scarf", "wiry", "apron", "#9a6951", "#d6bf8b", "stocky", "average", "#9b7c68"],
  ["hollis", "Hollis Wynn", "Baker", "round", "bun", "soft", "overalls", "#7e6773", "#dac8a2", "fuller", "average", "#70503a"],
  ["cass", "Cass Rook", "Book club host", "chin", "swept", "stern", "longcoat", "#6c5766", "#c3a581", "lean", "tall", "#544954"],
  ["tariq", "Tariq Moss", "Electrician", "broad", "crop", "bearded", "coverall", "#79734f", "#db9d65", "stocky", "short", "#463c32"],
  ["pep", "Pep Rye", "Grocery clerk", "pear", "fringe", "gentle", "apron", "#71845c", "#e0c0a4", "stocky", "short", "#8a5942"],
  ["mina", "Mina Sol", "Shift worker", "oval", "scarf", "sharp", "uniform", "#66718d", "#cfab77", "medium", "tall", "#7a533f"],
  ["arden", "Arden Bell", "Busker", "angular", "waves", "wiry", "denim", "#69808c", "#c6ad7a", "lean", "tall", "#8a6c50"],
  ["leo", "Leo Chan", "Bike courier", "chin", "shaved", "close", "biker", "#6b5760", "#ca8f6f", "muscular", "average", "#3b3940"],
  ["lena", "Lena Baird", "Photographer", "heart", "waves", "striking", "longcoat", "#8e6957", "#d9b982", "lean", "short", "#866043"],
  ["samir", "Samir Wade", "Accountant", "long", "part", "studious", "vest", "#597382", "#d6ae74", "medium", "tall", "#4b3d43"],
  ["joy", "Joy Pike", "Counselor", "soft", "curls", "gentle", "cardigan", "#8b6d83", "#d9bf98", "fuller", "tall", "#83746b"],
  ["rory", "Rory Vale", "Micah's sibling", "angular", "swept", "sharp", "track", "#605a77", "#db9d6d", "lean", "average", "#453640"],
  ["wren", "Wren Vale", "Micah's cousin", "pear", "waves", "warm", "overalls", "#7b844f", "#dac491", "stocky", "short", "#634936"],
  ["gabe", "Gabe Brook", "Running partner", "broad", "flat", "sturdy", "track", "#546c85", "#d5a16b", "muscular", "tall", "#4e4038"],
  ["anya", "Anya Hill", "Team captain", "heart", "braid", "stern", "sports", "#8b5968", "#e4b17b", "muscular", "average", "#413539"],
  ["alba", "Alba Reese", "Tess's roommate", "soft", "fringe", "soft", "aloha", "#898455", "#dfa68e", "medium", "short", "#83574b"],
  ["skye", "Skye Moon", "Student", "narrow", "bob", "close", "dress", "#657e77", "#cba9ad", "lean", "short", "#5c4f68"],
  ["milo", "Milo Berg", "New hire", "round", "curls", "warm", "bowling", "#936b55", "#d8bf83", "fuller", "average", "#7b5e4b"],
  ["sana", "Sana Noor", "Project lead", "oval", "scarf", "studious", "blazer", "#716885", "#e3c09c", "medium", "tall", "#56577a"],
  ["gris", "Gris Rowe", "Security attendant", "square", "bald", "stern", "uniform", "#676874", "#c5a677", "stocky", "tall", "#777273"],
  ["benji", "Benji Stone", "Building porter", "pear", "crop", "moustache", "overalls", "#7b735a", "#d2a989", "fuller", "short", "#774f36"],
  ["opal", "Opal Page", "Copy editor", "chin", "bun", "weathered", "evening", "#95647c", "#debd9d", "lean", "average", "#8c7770"]
];
var roleProps = { ada: "ledger", bea: "ledger", cal: "parcel", bram: "keys", dex: "wrench", june: "flowers", lena: "camera", tariq: "meter", gris: "radio" };
var supportingCast = Object.fromEntries(supporting.map(([id, name, role, head, hair2, features, outfit, primary, secondary, bodyType, height, trim]) => [
  id,
  { name, role, head, hair: hair2, outfit, top: primary, primary, secondary, trim, trousers: "#56565c", bodyType, height, prop: roleProps[id], ...faceProfiles[features] }
]));
var cast2 = {
  ...Object.fromEntries(Object.entries(originalCast).map(([id, spec], i) => [
    id,
    { ...spec, signature: id, outfit: ["windbreaker", "cardigan", "cardigan", "vest", "blazer", "blazer"][i], shoes: ["trainer", "boot", "flat", "trainer", "lace", "lace"][i], primary: spec.top, secondary: spec.trim }
  ])),
  ...supportingCast
};
var animals = {
  moss: { name: "Moss", species: "Dog", body: "dog", coat: "#bc9365", marks: "#7b5c44", size: 0.43 },
  staple: { name: "Staple", species: "Cat", body: "cat", coat: "#8f929b", marks: "#616773", size: 0.36 },
  parcel: { name: "Parcel", species: "Pigeon", body: "bird", coat: "#8e9b9f", marks: "#687778", size: 0.23 },
  static: { name: "Static", species: "Parakeet", body: "bird", coat: "#a2b16e", marks: "#68825b", size: 0.19 },
  pebble: { name: "Pebble", species: "Iguana", body: "iguana", coat: "#85936b", marks: "#a6ae77", size: 0.23 },
  chalk: { name: "Chalk", species: "Pelican", body: "pelican", coat: "#b0b1ae", marks: "#a49778", size: 0.69 }
};
var moodExpressions = {
  happy: "relieved",
  angry: "irritated",
  scared: "worried",
  shocked: "surprised",
  laugh: "amused"
};
function personOptions(options = {}) {
  const { mood, expression, mouth, stride, ...rest } = options;
  return {
    ...rest,
    expression: moodExpressions[mood] ?? mood ?? expression,
    mouth: ["talk", "flatTalk", "tenseTalk"].includes(mouth) ? "open" : mouth,
    phase: stride ?? options.phase
  };
}
function svgContext() {
  const parts = [];
  const groups = [];
  const transform = (value) => {
    parts.push('<g transform="' + value + '">');
    groups[groups.length - 1]++;
  };
  const shape = (attributes, fill, stroke, width) => `${attributes} fill="${fill ?? "none"}" stroke="${stroke ?? "none"}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  return {
    save() {
      groups.push(0);
    },
    restore() {
      parts.push("</g>".repeat(groups.pop()));
    },
    translate(x, y) {
      transform("translate(" + x + " " + y + ")");
    },
    rotate(radians) {
      transform("rotate(" + radians * 180 / Math.PI + ")");
    },
    scale(x, y) {
      transform("scale(" + x + " " + y + ")");
    },
    path(d, fill, stroke = "#24221f", width = 2.3) {
      parts.push(shape('<path d="' + d + '"', fill, stroke, width));
    },
    oval(x, y, rx, ry, fill, stroke = "#24221f", width = 2.3) {
      parts.push(shape(`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"`, fill, stroke, width));
    },
    held(markup, x, y) {
      parts.push(`<g transform="translate(${x} ${y}) scale(1.4)" stroke="#24221f" stroke-width="1.7">${markup}</g>`);
    },
    markup() {
      return parts.join("");
    }
  };
}
function animalSvg(id, options) {
  if (!Object.hasOwn(animals, id)) throw new Error("Unknown Wojak animal: " + id);
  if (Object.hasOwn(originalAnimals, id)) {
    const ctx = svgContext();
    drawAnimal(ctx, originalAnimals[id], { ...options, id, y: 0 }, 0);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-62 -70 124 87">${ctx.markup()}</svg>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VIEWBOX}">${animalFromSpec(animals[id], options).replaceAll(INK, "#24221f")}</svg>`;
}

// src/style/stage-cast.mjs
var parser;
var cache = /* @__PURE__ */ new Map();
function compile(node, inherited = { fill: "#000", stroke: "none", line: 1 }) {
  const attr = (name) => node.getAttribute(name);
  const number = (name) => Number(attr(name) ?? 0);
  const transform = node.transform?.baseVal.consolidate()?.matrix;
  const paint = {
    fill: attr("fill") ?? inherited.fill,
    stroke: attr("stroke") ?? inherited.stroke,
    line: Number(attr("stroke-width") ?? inherited.line)
  };
  let shape;
  switch (node.localName) {
    case "path":
      shape = new Path2D(attr("d"));
      break;
    case "ellipse":
    case "circle":
      shape = new Path2D();
      shape.ellipse(
        number("cx"),
        number("cy"),
        number(node.localName === "circle" ? "r" : "rx"),
        number(node.localName === "circle" ? "r" : "ry"),
        0,
        0,
        Math.PI * 2
      );
      break;
    case "rect":
      shape = new Path2D();
      shape.roundRect(number("x"), number("y"), number("width"), number("height"), number("rx"));
      break;
    case "svg":
    case "g":
      break;
    default:
      throw new Error("Unexpected cast drawing element: " + node.localName);
  }
  const children = Array.from(node.children, (child) => compile(child, paint));
  return (ctx) => {
    ctx.save();
    if (transform) ctx.transform(transform.a, transform.b, transform.c, transform.d, transform.e, transform.f);
    if (shape && paint.fill !== "none") {
      ctx.fillStyle = paint.fill;
      ctx.fill(shape);
    }
    if (shape && paint.stroke !== "none" && paint.line > 0) {
      ctx.strokeStyle = paint.stroke;
      ctx.lineWidth = paint.line;
      ctx.stroke(shape);
    }
    for (const draw of children) draw(ctx);
    ctx.restore();
  };
}
function cachedDrawing(key, markup) {
  let draw = cache.get(key);
  if (!draw) {
    parser ??= new DOMParser();
    draw = compile(parser.parseFromString(markup(), "image/svg+xml").documentElement);
    if (cache.size >= 300) cache.delete(cache.keys().next().value);
    cache.set(key, draw);
  }
  return draw;
}
function drawActor(ctx, actor, frame, fps, defaults = {}) {
  const { id, x = 0, y = 128, rotation = 0, scale = 1, facing = 1, animate = false } = actor;
  const pose = actor.pose;
  const time = frame + Math.round((actor.timeOffset ?? 0) * fps);
  const motion = animate || actor.blinkFrames || actor.mouthCues || actor.autoBlink ? performanceAt(time, fps, actor) : {};
  const stride = actor.stride ?? actor.phase ?? (animate ? motion.stride : 0);
  const blink = actor.blink ?? (actor.blinkFrames || actor.autoBlink ? motion.blink : false);
  if (Object.hasOwn(cast2, id)) {
    const drawHeldProp = (markup, x2, y2) => {
      const draw2 = cachedDrawing(markup, () => `<svg xmlns="http://www.w3.org/2000/svg"><g stroke="#24221f" stroke-width="1.7">${markup}</g></svg>`);
      ctx.save();
      ctx.translate(x2, y2);
      ctx.scale(1.4, 1.4);
      draw2(ctx);
      ctx.restore();
    };
    drawPerson(ctx, cast2[id], personOptions({
      ...actor,
      stride,
      blink,
      drawHeldProp,
      mouth: actor.mouth ?? motion.mouth,
      parts: { ...defaults, ...actor.outfit && { outfit: actor.outfit }, ...actor.parts }
    }), 0);
    return;
  }
  if (Object.hasOwn(originalAnimals, id)) {
    const animalPose = pose === "flight" && id === "parcel" ? "move" : pose;
    drawAnimal(ctx, originalAnimals[id], { ...actor, pose: animalPose, phase: stride }, 0);
    return;
  }
  const options = { pose: pose === "walk" ? "move" : pose, phase: stride, blink };
  const draw = cachedDrawing(JSON.stringify([id, options]), () => animalSvg(id, options));
  ctx.save();
  ctx.translate(x + (animate ? (actor.travel ?? 0) * time / fps * facing : 0), y);
  ctx.rotate(rotation);
  const factor = scale * 0.83 * animals[id].size;
  ctx.scale(factor * facing, factor);
  ctx.translate(-110, -226);
  draw(ctx);
  ctx.restore();
}

// src/style/sets.mjs
var paper = "#f5f7d5";
var oak = "#d3a062";
var green = "#568265";
var page = "#f0eee8";
var glass = "#b7afd0";
var props = {
  book(p) {
    p.path("M-75 -28 Q-31 -35 0 -17 Q32 -36 75 -28 L91 20 Q34 18 0 30 Q-32 18 -91 20Z", green);
    p.path("M-72 -33 Q-31 -39 0 -22 Q39 -39 71 -33 L85 15 Q40 11 0 24 Q-37 11 -85 15Z", page);
    p.path("M0 -22 L0 24 M-59 -24 Q-31 -27 -8 -16 M-63 -13 Q-29 -17 -8 -6 M-67 -2 Q-30 -7 -8 6 M10 -16 Q33 -26 59 -24 M9 -5 Q32 -16 65 -13 M9 6 Q33 -5 66 -3", null, ink, 1.6);
  },
  notepad(p, text) {
    p.path("M-70 -51 L56 -63 75 48 -60 55Z", page);
    if (text) p.label(text, 0, -3, 14);
    else p.path("M-52 -22 l91 -8 M-51 -9 l87 -8 M-49 6 l91 -8 M-47 21 l91 -8", null, "#807e74", 1.2);
  },
  phone(p, text, cue) {
    p.path("M-38 -69 Q-43 -67 -43 -57 L-43 67 Q-43 78 -34 80 L33 80 Q44 79 44 67 L44 -58 Q44 -69 36 -71Z", "#545761", ink, 3);
    p.path("M-33 -63 L32 -64 Q38 -64 38 -56 L38 65 Q38 73 30 73 L-31 73 Q-37 73 -37 65 L-37 -55 Q-37 -63 -33 -63Z", glass, ink, 2);
    p.path("M-13 -59 L13 -59 M-10 67 L10 67", null, ink, 3);
    if (text) p.label(text, 0, 7, 12);
    if (cue === "buzz") p.path("M-57 -23 q-8 13 -3 30 M-65 -19 q-7 12 -3 22 M57 -23 q8 13 3 30 M65 -19 q7 12 3 22", null, ink, 2);
  },
  timer(p, text) {
    p.path("M-29 18 L-22 -11 Q-17 -18 21 -14 L29 18Z", "#4a5550");
    p.oval(0, -14, 13, 5, green);
    p.path("M-16 -7 L17 -8 21 10 -21 11Z", page, ink, 1.7);
    p.label(text ?? "08:00", 0, 2, 9);
  },
  laptop(p, text) {
    p.path("M-88 -91 L83 -94 96 10 -76 13Z", "#45484c");
    p.path("M-80 -83 L76 -86 86 1 -68 4Z", page);
    p.path("M-76 13 L96 10 116 39 -109 41Z", "#727576");
    p.path("M-81 25 L85 24 M-90 33 L91 32", null, ink, 1.8);
    if (text) p.label(text, 0, -40, 16);
  },
  calendar(p) {
    p.path("M-63 -58 L63 -58 63 54 -63 54Z", page);
    p.path("M-63 -58 L63 -58 63 -39 -63 -39Z", "#a85748");
    for (let i = 0; i < 28; i++) {
      const x = -53 + i % 7 * 16;
      const y = -30 + Math.floor(i / 7) * 19;
      p.path(`M${x} ${y} h12 v12 h-12Z`, "#e8e7dc", ink, 1);
      if (i < 11) p.path(`M${x + 2} ${y + 5} l3 4 6 -7`, null, green, 2);
    }
  },
  barbell(p) {
    p.path("M-111 -12 H111", null, ink, 10);
    p.path("M-111 -12 H111", null, "#acaaa1", 5);
    for (const x of [-106, 106]) {
      p.oval(x, -12, 14, 32, "#555653");
      p.oval(x + 4, -12, 8, 27, "#737672", ink, 1.4);
    }
  }
};
function floor(p) {
  p.path("M-360 154 H360 V206 H-360Z", "#e3d7b8", null);
  p.path("M-360 154 H360", null, "#938568", 1.7);
}
function desk(p) {
  p.path("M-187 79 L-176 79 -177 152 -188 148Z M172 78 L185 78 185 149 175 155Z", "#9a6b45");
  p.path("M-151 100 L-147 151 M149 96 L150 147", null, "#735845", 4);
  p.path("M-166 53 L165 53 198 87 -198 87Z", oak);
}
function window2(p, night) {
  p.path("M140 -149 L265 -146 265 -40 140 -40Z", "#956d50");
  p.path("M147 -141 L257 -139 257 -48 147 -48Z", night ? "#667994" : "#d7e6e1");
  if (night) {
    p.oval(229, -116, 10, 10, "#f2e7af", null);
    p.path("M147 -66 Q187 -88 219 -58 L257 -69 V-48 H147Z", "#d9dfe3", null);
  } else {
    p.path("M148 -54 L175 -73 186 -60 208 -75 239 -57 257 -69 V-48 H147Z", "#939b76", null);
  }
  p.path("M200 -141 V-48 M148 -96 H257", null, "#77563f", 5);
}
var sets = {
  study: {
    name: "Study desk",
    actors: [{ id: "micah", x: -6, y: 118, pose: "write", expression: "determined" }],
    props: [{ id: "book", x: -6, y: 66, scale: 0.58 }, { id: "timer", x: 120, y: 67, scale: 0.8 }],
    propsInFront: true,
    back(p, shot) {
      if (shot.window) window2(p, shot.window === "night");
      p.path("M-57 12 Q-48 -2 37 -1 L52 100 -59 95Z", "#bf8751");
      desk(p);
    },
    front(p) {
      p.path("M-198 87 L198 87 196 100 -198 100Z", "#ae784a");
    }
  },
  studyRear: {
    name: "Study desk over the shoulder",
    actors: [{ id: "micah", x: -113, y: 196, scale: 1.32, pose: "write", view: "back", hands: [[-43, -87], [103, -153, "pen"]] }],
    props: [{ id: "book", x: 96, y: 38, scale: 1.05, angle: 0.14 }, { id: "timer", x: 206, y: 29, scale: 0.9 }],
    back(p) {
      p.path("M-211 -42 L272 -2 318 171 -265 134Z", "#d3a062");
      p.path("M-265 134 L318 171 315 190 -262 150Z", "#ae784a");
    },
    front(p) {
      p.path("M-213 121 Q-156 114 -78 145 L-63 215 -202 205Z", "#bc834f");
      p.path("M-200 132 Q-147 132 -89 154", null, "#e0ac72", 3);
    }
  },
  bedroom: {
    name: "Bedroom",
    actors: [{ id: "micah", x: -126, y: 34, scale: 0.8, rotation: 1.54, pose: "rest", seated: false, expression: "neutral", blink: true }],
    props: [{ id: "phone", x: 175, y: 103, scale: 0.32, angle: -1.17 }],
    back(p, shot) {
      window2(p, shot.window !== "day");
      p.path("M-194 55 L-194 146 -180 152 -180 52Z M138 46 L138 146 151 143 151 45Z", "#805e4c");
      p.path("M-195 55 L-168 -22 138 -23 154 54 142 105 -184 105Z", "#8f674f");
      p.path("M-175 51 L-155 12 122 11 140 52 135 93 -172 92Z", "#ddd9d1");
      p.path("M-10 19 Q22 -6 91 11 L113 40 Q74 64 17 49Z", "#f7f4ed");
      p.path("M151 99 L195 96 207 111 151 114Z M163 112 v35 h-6 v-33 M204 112 v35 h-6 v-35", oak);
    },
    front(p) {
      p.path("M-175 46 L-155 3 Q-70 -4 -4 10 Q10 37 21 53 Q78 58 138 52 L134 92 Q-3 108 -173 95Z", "#babcb6");
      p.path("M-146 68 Q-83 77 -21 68 M44 61 Q79 66 105 62", null, "#72776f", 1.4);
    }
  },
  threshold: {
    name: "Hallway threshold",
    actors: [{ id: "micah", x: -30, y: 153, pose: "stand", expression: "determined" }, { id: "moss", x: 61, y: 153 }],
    props: [{ id: "phone", x: 142, y: 102, scale: 0.29, angle: -1.16 }],
    back(p) {
      floor(p);
      p.path("M-261 155 V-132 H-123 V153", "#d9c699");
      p.path("M-248 155 V-117 H-140 V149Z", "#ede3c7");
      p.path("M-237 92 H-159 M-219 92 v58 M-176 92 v57", null, "#9d7959", 6);
      p.path("M102 103 L175 101 181 116 104 121Z M108 120 v32 h-6 v-32 M172 117 v32 h-6 v-32", oak);
    }
  },
  bench: {
    name: "Gym bench",
    actors: [{ id: "micah", x: -72, y: 149, pose: "think", expression: "worried", wardrobe: "gym" }],
    props: [],
    back(p) {
      p.path("M-220 104 L138 104 156 127 -218 127Z", "#7c807b");
      p.path("M-205 128 v26 M128 128 v26", null, "#444744", 9);
      p.path("M-201 103 Q-208 61 -192 63 L-169 63 Q-164 65 -161 103Z", null, ink, 3);
      p.path("M-207 104 L-211 80 Q-184 75 -152 80 L-142 105Z", "#545e69");
    }
  },
  diagram: { name: "Open field", actors: [], props: [] },
  chapter: {
    name: "Chapter card",
    actors: [],
    props: [],
    back(p) {
      p.path("M-231 -72 Q-2 -84 231 -74 L231 72 Q17 60 -232 73Z", "#ecebe6");
    }
  },
  tabletop: {
    name: "Tabletop insert",
    actors: [],
    props: [{ id: "phone", x: 59, y: 15, scale: 1.25, angle: 0.55, cue: "buzz" }, { id: "book", x: -137, y: -83, scale: 1.35, angle: -0.16 }],
    back(p) {
      p.path("M-410 -139 L328 -116 397 208 H-410Z", oak);
      p.path("M-350 169 L340 181 M-350 183 L341 198", null, "#9f744d", 2);
    }
  }
};
function drawProp(ctx, item) {
  const { id, x = 0, y = 0, scale = 1, angle = 0, text, cue } = item;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(scale, scale);
  props[id](pen(ctx), text, cue);
  ctx.restore();
}

// src/style/scene.mjs
var cameras = {
  wide: { zoom: 1, x: 0, y: 0 },
  medium: { zoom: 1.23, x: 0, y: -13 },
  reaction: { zoom: 1.76, x: 0, y: -49 },
  insert: { zoom: 1.46, x: 30, y: 4 }
};
var showcase = [
  { name: "Study desk", frames: 120, set: "study", camera: "medium", window: "day" },
  { name: "Tabletop insert", frames: 90, set: "tabletop", camera: "insert" },
  { name: "Bedroom", frames: 105, set: "bedroom" },
  { name: "Hallway threshold", frames: 105, set: "threshold" },
  { name: "Gym bench", frames: 105, set: "bench" },
  { name: "Demo \xB7 Phone distraction", frames: 90, set: "study", camera: "reaction", actors: [{ id: "micah", pose: "phone", expression: "tired" }] },
  { name: "Demo \xB7 Friends at the desk", frames: 120, set: "study", actors: [{ id: "micah", x: -91, pose: "think", expression: "worried" }, { id: "leon", x: 83, facing: -1, pose: "listen", expression: "amused", seated: true }] },
  { name: "Demo \xB7 Micah, Rina and their pets", frames: 120, set: "diagram", actors: [{ id: "micah", x: -82, pose: "listen", expression: "relieved" }, { id: "rina", x: 82, facing: -1, pose: "present", expression: "skeptical" }, { id: "moss", x: -164, scale: 0.9 }, { id: "staple", x: 168, facing: -1, scale: 0.87 }] },
  { name: "Demo \xB7 Supporting cast", frames: 120, set: "diagram", actors: [{ id: "tess", x: -160, pose: "point", expression: "amused" }, { id: "priya", x: 15, pose: "listen", expression: "skeptical" }, { id: "ellis", x: 162, pose: "stand", expression: "irritated" }, { id: "parcel", x: 230, y: 130 }] },
  { name: "Open field", frames: 90, set: "diagram", actors: [{ id: "micah", x: -98, y: 126, pose: "point", expression: "relieved" }], props: [{ id: "calendar", x: 120, y: -38 }] },
  { name: "Chapter card", frames: 45, set: "chapter", text: { value: "Make room for the work" } },
  { name: "Study desk over the shoulder", frames: 120, set: "studyRear" },
  ...Object.keys(props).map((id) => ({ name: "Prop \xB7 " + id[0].toUpperCase() + id.slice(1), frames: 60, set: "diagram", props: [{ id, scale: id === "timer" ? 4 : 1.5 }] }))
];
var defaultShot = { ...showcase[0], frames: 90 };
function createWojakScene(canvas, settings2) {
  const ctx = canvas.getContext("2d");
  const { width, height, fps, durationInFrames } = settings2;
  const base = width / 720;
  const pencil = pen(ctx);
  const list = settings2.shots?.length ? settings2.shots : [{ ...defaultShot, frames: durationInFrames }];
  let end = 0;
  const timeline = list.map((shot) => {
    const set = sets[shot.set ?? "study"];
    if (!set) throw new Error(`Unknown Wojak set: ${shot.set}`);
    if (!Number.isSafeInteger(shot.frames) || shot.frames < 1) throw new Error("Wojak shot frames must be a positive integer");
    const shotActors = shot.actors ?? set.actors;
    for (const { id } of shotActors) {
      if (!Object.hasOwn(cast2, id) && !Object.hasOwn(animals, id)) throw new Error(`Unknown Wojak actor: ${id}`);
    }
    const shotProps = shot.props ?? set.props;
    for (const { id } of shotProps) {
      if (!Object.hasOwn(props, id)) throw new Error(`Unknown Wojak prop: ${id}`);
    }
    const start = end;
    end += shot.frames;
    return { shot, set, start, end, shotActors, shotProps };
  });
  if (end !== durationInFrames) throw new Error("Wojak shot frames must add up to durationInFrames");
  function drawFrame(frame) {
    const { shot, set, start, shotActors, shotProps } = timeline.find((entry) => frame < entry.end) ?? timeline.at(-1);
    const camera = { ...cameras[shot.camera] ?? cameras.wide, ...shot.framing };
    const at = Math.max(0, Math.min(shot.frames - 1, frame - start));
    const progress = at / Math.max(1, shot.frames - 1);
    const zoom = camera.zoom + (shot.push ?? 0) * progress;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = shot.background ?? paper;
    ctx.fillRect(0, 0, width, height);
    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.scale(base * zoom, base * zoom);
    ctx.translate(-camera.x, -camera.y);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    set.back?.(pencil, shot);
    if (!set.propsInFront) for (const item of shotProps) drawProp(ctx, item);
    for (const actor of shotActors) {
      drawActor(ctx, actor, at, fps, settings2.castBody?.[actor.id]);
    }
    if (set.propsInFront) for (const item of shotProps) drawProp(ctx, item);
    set.front?.(pencil);
    ctx.restore();
    if (shot.text) {
      ctx.save();
      ctx.translate(width / 2, height / 2);
      ctx.scale(base, base);
      const { value, x = 0, y = shot.set === "chapter" ? 0 : -155, size = 22, align = "center", color } = shot.text;
      pencil.label(value, x, y, size, align, color);
      ctx.restore();
    }
  }
  return { drawFrame, dispose() {
  } };
}

// src/live.js
var settings = filmSettings(film_default);
if (settings.style === "3d-film") settings.assetsBase = new URL("./film3d/", document.baseURI).href;
var scene = createWojakScene(document.querySelector("canvas"), settings);
var frameAt = (seconds) => Math.min(settings.durationInFrames - 1, Math.max(0, Math.floor(seconds * settings.fps + 1e-6)));
window.renderOut = (seconds) => scene.drawFrame(frameAt(seconds));
if (scene.setLook) window.VH_SET_LOOK = (preset, seconds) => scene.setLook(preset, frameAt(seconds));
Promise.resolve(scene.ready).then(() => {
  window.renderOut(0);
  window.READY = true;
}).catch((error) => {
  console.error(error);
  document.body.textContent = "Preview could not load: " + error.message;
});
