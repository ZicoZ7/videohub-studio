const person = (name,role,skin,head,hair,outfit,primary,secondary,accessories={}) => ({
  name,role,skin,head,hair,outfit,primary,secondary,...accessories,
});

export const crew = {
  sal: person('Sal Breaker','Breakwater Crew · frontman','#b77e5d','square','fade','biker','#252938','#bd3c47',{prop:'keys',physique:1.12}),
  niko: person('Niko Rivas','Breakwater Crew · wheelman','#b27b55','long','part','track','#255b90','#f0c950',{hat:'visor',prop:'radio'}),
  dix: person('Dix Malone','Breakwater Crew · club fixer','#8a503b','heart','puff','longcoat','#1f6d62','#efd6a3',{prop:'ledger',detail:'earrings'}),
  brick: person('Brick Beaumont','Breakwater Crew · lookout','#825640','square','bob','denim','#3a4675','#d98546',{prop:'radio',physique:1.16}),
};

export const neighbors = {
  sol: person('Sol Peña','Coast guard dispatcher','#ad6c4d','square','braid','uniform','#213d68','#e4c680',{hat:'service',prop:'radio'}),
  ramon: person('Ramón Cole','Corner grocer','#a86b4d','pear','fade','apron','#68402e','#f4ad2d',{prop:'ledger',physique:1.12}),
  bea: person('Bea Sloan','Diner cook','#d5a774','square','bob','apron','#be392e','#f1e6bd',{hat:'baker',prop:'tray'}),
  qiao: person('Qiao Dean','Radio host','#d8a277','heart','part','blazer','#215465','#eaa6bd',{hat:'headphones',prop:'recorder'}),
  tess: person('Tess Marino','Boardwalk cyclist','#cf8b73','long','braid','track','#6c3d8e','#f37536',{hat:'visor'}),
  cecil: person('Cecil Ward','Retired captain','#d7a983','pear','fade','longcoat','#a98b4b','#405757',{hat:'bucket',prop:'rope',hairColor:'#aaa0a4'}),
  tobi: person('Tobi Finch','Record shop clerk','#9d674d','square','puff','denim','#5b4876','#e0c748',{prop:'record'}),
  lottie: person('Lottie Hsu','Jazz vocalist','#dba879','heart','bob','evening','#3d5369','#efb063',{detail:'earrings'}),
  mo: person('Mo Osman','Night bus driver','#88533e','square','part','uniform','#214e63','#a3acba',{hat:'cap',prop:'keys'}),
  juneau: person('Juneau Pope','Hardware cashier','#8c573c','pear','fade','cardigan','#cf5740','#eed597',{prop:'ledger'}),
  vera: person('Vera Knoll','Hotel manager','#d4ab83','long','wave','longcoat','#854968','#f2ce8b',{prop:'handbag'}),
  tomas: person('Tomás Vale','Parking attendant','#ac6e4c','square','part','vest','#555872','#f4a328',{hat:'cap'}),
  zia: person('Zia Brandt','Portrait photographer','#ac744f','heart','wrap','blazer','#b24538','#e7ac6b',{prop:'camera'}),
  eman: person('Eman Abadi','Arcade repair tech','#a66a51','long','puff','coverall','#2e807a','#e2b554',{prop:'wrench'}),
  drew: person('Drew Toland','Bowling regular','#d4996c','pear','fade','bowling','#ede0a5','#7e4637',{prop:'keys'}),
  lily: person('Lily Gale','Pool attendant','#ce865c','long','braid','sports','#166f75','#f4bc53',{prop:'whistle',hat:'visor'}),
  omar: person('Omar Reed','Bike messenger','#975740','long','fade','track','#d3683e','#30475d',{hat:'cap',prop:'parcel'}),
  fin: person('Fin Rogers','Fishing guide','#c49267','pear','bob','aloha','#42776d','#f7975f',{hat:'bucket',prop:'rope'}),
  cato: person('Cato Wynn','Rooftop bouncer','#975d46','square','fade','biker','#292742','#71918a',{physique:1.15}),
  jin: person('Jin Lam','Newsstand owner','#d8996d','pear','part','vest','#bb7b27','#435975',{prop:'ledger'}),
  deena: person('Deena Lake','Laundromat owner','#9e6247','heart','wrap','apron','#5f4483','#9bbeb0',{prop:'parcel'}),
  gus: person('Gus Rook','Grease counter regular','#be8a65','square','bob','denim','#314e75','#d7443f',{physique:1.10}),
  mira: person('Mira Blume','Beach ice vendor','#e0a878','heart','braid','bowling','#cc5c65','#fee09a',{hat:'cap',prop:'tray'}),
  al: person('Al Renner','Late-shift security','#c08a63','long','part','uniform','#454659','#dcb764',{prop:'radio'}),
  kai: person('Kai Velez','Skate shop owner','#a76e58','pear','puff','aloha','#d2954f','#31586a',{prop:'board'}),
  anouk: person('Anouk Shore','Hotel guest','#dabe91','long','wave','evening','#2b685e','#e5a4a4',{prop:'handbag'}),
  joel: person('Joel Birch','Club sound engineer','#8d583f','square','fade','windbreaker','#365d85','#db7c65',{hat:'headphones',prop:'meter'}),
  ruth: person('Ruth Sparks','Cinema usher','#805139','heart','bob','bowling','#6b3752','#f0c55d',{prop:'ledger'}),
};

export const streetWardrobe = {
  biker:{shell:'M77 139L96 130H127L144 135L153 166L139 173L131 166L129 179H88L82 168L69 165Z',trim:'M97 132L113 146L124 132L119 176H96Z',detail:'M83 144L101 162L88 167M133 143L122 153L133 161M93 173H127'},
  track:{shell:'M79 146L93 130H130L145 143L150 175L133 181H91L72 173Z',trim:'M91 134L97 139L91 177H85ZM128 132L135 137L141 177H135Z',detail:'M112 135V178M104 163h16'},
  denim:{shell:'M83 138L95 129H127L141 136L148 174L124 182H98L76 174Z',trim:'M95 130L111 140L127 130L129 142L111 145L93 142Z',detail:'M89 149h15v12H89Zm29 0h15v12h-15Zm-9-6v35M91 172h41'},
  longcoat:{shell:'M84 137L96 129H127L140 137L146 166L139 169L148 203L113 197L77 203L82 168L76 165Z',trim:'M96 132L111 152L127 132L121 185L108 194Z',detail:'M93 163L87 187M134 160L141 181M108 180L105 193'},
  evening:{shell:'M92 137L99 130H124L132 137L127 154L136 172L147 202Q116 217 76 201L89 172L96 155Z',trim:'M98 131L122 132L118 141L112 147L97 138ZM88 174L135 174L138 182L84 181Z',detail:'M96 186l-6 10m37-9 6 13'},
  bowling:{shell:'M80 142L94 130H128L143 142L142 151L135 155L139 179H83L89 155L80 151Z',trim:'M96 130H107L103 179H93ZM118 130H129L132 179H121Z',detail:'M110 145v29M122 152h11v6h-11Z'},
};

