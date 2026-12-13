// Frame boundaries are editorial cuts, not render chunks. All motion is seekable.
const fps=30;
export const beats=[
 ['window','One cup loses its steam first',1.63,'Same starting point','different result'],
 ['pour','Same fill, two containers',5.27,'Pour the same','hot water'],
 ['lid','Thread and seal meet',7.03,'The cap','closes the path'],
 ['section','Track from the shell into the cutaway',9.47,'The trick is','inside the wall'],
 ['explode','Pull the matching shells apart',12.47,'Two shells','one narrow gap'],
 ['air','Show heat crossing an air-filled gap',15.97,'Air can','carry heat'],
 ['vacuum','Compare the same distance with air removed',18.23,'Remove most','of the air'],
 ['edge','The walls still meet near the rim',20.13,'The rim is','still connected'],
 ['waves','Radiation crosses a vacuum',23.50,'Radiation','can cross the gap'],
 ['mirror','Silver surface sends much of it back',27.43,'A shiny wall','reflects it'],
 ['seal','A sealed cap cuts the loss at the top',30.23,'The lid','traps warm, moist air'],
 ['clock','Hold left and right across elapsed time',32.37,'Give them','the same time'],
 ['compare','Read both liquid states against one scale',37.03,'One starts','cooling faster'],
 ['proof','Use the same axes for both cooling paths',40.53,'Both cool','at different rates'],
 ['return','Open and pour from the original flask',44.67,'It doesn’t make heat.','It slows the loss.'],
];
let start=0;
export const timeline=beats.map(([id,name,end,lead,focus])=>{
 const stop=Math.round(end*fps); const beat={id,name,start,stop,frames:stop-start,lead,focus};start=stop;return beat;
});
export const explainerProDemo={study:'flask',fps,durationInFrames:start,shots:timeline.map(({name,frames})=>({name,frames}))};
const soundAt={
 window:[[.03,'room',.25]], pour:[[.11,'slide',.20],[.80,'pour',.51],[3.18,'tap',.28]],
 lid:[[.14,'ratchet',.43],[1.31,'seal',.56]], section:[[.26,'slide',.38]],explode:[[.21,'slide',.38],[2.02,'tap',.34]],
 air:[[.51,'air',.21]],vacuum:[[.02,'slide',.27],[.58,'soft',.22]],edge:[[.49,'tap',.27]],
 waves:[[.46,'air',.24]],mirror:[[.61,'ping',.35],[1.08,'ping',.22]],seal:[[.21,'ratchet',.40],[1.68,'seal',.46]],
 clock:[[.42,'tick',.25],[.79,'tick',.25],[1.18,'tick',.24],[1.59,'tick',.22]],compare:[[.03,'tap',.43]],
 proof:[[.13,'soft',.27]],return:[[.06,'ratchet',.40],[.81,'seal',.23],[1.54,'pour',.59],[3.73,'tap',.29]]
};
export const cues=timeline.flatMap(({id,start})=>soundAt[id].map(([offset,...rest])=>[start/fps+offset,...rest]));


function makeStudy(study,rows,soundAt){
 let start=0;
 const frames=rows.map(([id,name,end,lead,focus])=>{
  const stop=Math.round(end*fps),b={id,name,start,stop,frames:stop-start,lead,focus};start=stop;return b;
 });
 return {settings:{study,fps,durationInFrames:start,shots:frames.map(({name,frames})=>({name,frames}))},frames,
  cues:frames.flatMap(({id,start})=>(soundAt[id]??[]).map(([offset,...rest])=>[start/fps+offset,...rest]))};
}
export const explainerProStudies={
 flask:{settings:explainerProDemo,frames:timeline,cues},
 zipper:makeStudy('zipper',[
  ['jacket','A jacket closes before we see how',2.50,'A zipper closes','in one pull.'],
  ['macro','Match cut from jacket to teeth',5.67,'But the teeth','start apart.'],
  ['shell','Metal shell becomes a section',8.83,'Inside the slider','is a Y.'],
  ['mesh','Track one pair through the fork',13.10,'Wide at the top.','Narrow at the bottom.'],
  ['teeth','Isolate the tooth shape and contact',16.46,'Every tooth','catches a gap.'],
  ['reverse','Reverse the same piece to open it',20.03,'Pull it back.','The Y splits them.'],
  ['proof','Compare engaged and separated teeth',23.17,'The seam holds.','Until the slider passes.'],
  ['return','Return to the jacket and finish the pull',27.40,'The slider moves.','The teeth do the holding.'],
 ],{
  jacket:[[.18,'slide',.19],[.79,'zip',.67],[2.18,'tap',.41]],macro:[[.12,'soft',.24]],shell:[[.64,'slide',.32],[2.04,'tap',.35]],
  mesh:[[.79,'zip',.48],[1.58,'tick',.27],[1.95,'tick',.27],[2.32,'tick',.27],[2.70,'tick',.27],[3.07,'tick',.27]],
  teeth:[[1.34,'tap',.52],[2.18,'ping',.24]],reverse:[[.71,'zip',.51],[2.63,'soft',.24]],
  proof:[[.12,'tap',.28]],return:[[.32,'slide',.25],[1.42,'zip',.66],[3.07,'tap',.49]]
 }),
 coin:makeStudy('coin',[
  ['sight','Opening low view hides the coin',2.50,'There is a coin','in this bowl.'],
  ['overhead','Prove the coin has not moved',5.00,'From above','you can see it.'],
  ['dry','Return to the original fixed viewpoint',8.13,'Lower your view.','The rim blocks it.'],
  ['water','Water enters while viewpoint stays fixed',13.43,'Add water.','Don’t move.'],
  ['rays','Unpack the bend at the water surface',18.43,'Light bends','as it leaves water.'],
  ['apparent','Trace the straight-looking return path',22.57,'That makes the coin','look shallower.'],
  ['split','Show dry and wet at the same height',26.67,'Same view.','Same coin.'],
  ['reveal','Return to the original proof',31.23,'The coin stayed put.','The light took a new path.'],
 ],{
  sight:[[.29,'room',.25]],overhead:[[.31,'ping',.37]],dry:[[.18,'slide',.32],[1.70,'tap',.32]],
  water:[[.54,'pour',.56],[2.16,'pour',.42],[3.71,'soft',.20]],
  rays:[[.12,'slide',.26],[2.07,'ping',.34]],apparent:[[.33,'tap',.22],[1.37,'ping',.25]],
  split:[[.07,'tap',.32],[1.34,'soft',.21]],reveal:[[.24,'ping',.24],[2.61,'room',.26]]
 }),
};

const fiveStoryRows={
 "draft": [
  [
   "entry",
   "A person feels a draft at a closed door",
   2.1,
   "The door is shut.",
   "The room still feels cold."
  ],
  [
   "notice",
   "Use a ribbon to see moving air",
   4.73,
   "Watch the ribbon.",
   "Air is moving."
  ],
  [
   "trace",
   "Follow the ribbon to the gap",
   7.53,
   "Follow it",
   "to the floor."
  ],
  [
   "gap",
   "Show the open gap in cross section",
   10.63,
   "A thin gap",
   "is still open."
  ],
  [
   "seal",
   "Compare the same section with a gasket",
   14.47,
   "Now the seal",
   "fills the gap."
  ],
  [
   "test",
   "Return to the original room and test",
   19.8,
   "Same door.",
   "Watch the ribbon now."
  ]
 ],
 "echo": [
  [
   "clap",
   "One clap in a hard hallway",
   2.73,
   "One clap.",
   "Why two sounds?"
  ],
  [
   "reaction",
   "A person turns toward the sound",
   4.37,
   "You hear it",
   "after the clap."
  ],
  [
   "path",
   "Follow a reflected path across the hall",
   7.13,
   "The sound hits a wall.",
   "Then it comes back."
  ],
  [
   "trace",
   "The same setup shows outgoing and reflected fronts",
   9.87,
   "Direct sound first.",
   "Reflection second."
  ],
  [
   "curtain",
   "Repeat the clap with a curtain in place",
   13.8,
   "Same clap.",
   "This time, add fabric."
  ],
  [
   "compare",
   "Replay matched contact at hard wall and curtain",
   17.5,
   "The fabric absorbs",
   "some of the sound."
  ],
  [
   "return",
   "Return to the same listener",
   21.97,
   "The first clap is there.",
   "The echo is quieter."
  ]
 ],
 "bag": [
  [
   "hook",
   "Carrier and the original pack",
   2.27,
   "The same backpack",
   "can pull harder."
  ],
  [
   "same",
   "Establish that the weight does not change",
   4.53,
   "Nothing gets added.",
   "Keep the weight the same."
  ],
  [
   "loose",
   "Pack moves rearward and posture compensates",
   7.63,
   "Move the bag back.",
   "It pulls farther from you."
  ],
  [
   "lever",
   "Attach force and distance to the same object",
   11.27,
   "Same weight.",
   "A longer lever."
  ],
  [
   "compare",
   "Compare the two distances on one scale",
   15,
   "Twice the distance.",
   "Twice the turning effect."
  ],
  [
   "tight",
   "Return with the pack close to the body",
   20.17,
   "Bring it closer.",
   "The leverage drops."
  ]
 ],
 "pendulum": [
  [
   "pend-hook",
   "Different bobs on the same stand",
   3,
   "One bob is heavier.",
   "Will it swing faster?"
  ],
  [
   "pend-pivot",
   "Follow the rod from pivot to center",
   6.3,
   "Measure it here.",
   "Pivot to center."
  ],
  [
   "pend-mass",
   "Compare unlike masses at equal length",
   10.8,
   "Different masses.",
   "Same rhythm."
  ],
  [
   "pend-short",
   "Move one bob closer to its pivot",
   14.6,
   "Change one thing.",
   "Make it shorter."
  ],
  [
   "pend-compare",
   "Compare different lengths on one clock",
   20.2,
   "The shorter one",
   "swings faster."
  ],
  [
   "pend-proof",
   "Read both periods on the same scale",
   24.1,
   "Half the length.",
   "Not half the time."
  ],
  [
   "pend-return",
   "The clock reveals its regulator",
   27,
   "Length sets",
   "the rhythm."
  ]
 ],
 "shadow": [
  [
   "hook",
   "One small puppet, one enormous shadow",
   3.4,
   "A little cutout.",
   "A giant shadow."
  ],
  [
   "reveal",
   "Reveal lamp and unchanged puppet",
   7.2,
   "The cutout",
   "never changes size."
  ],
  [
   "rays",
   "Side view: rays continue past puppet edges",
   11.6,
   "Light travels",
   "in straight lines."
  ],
  [
   "near",
   "Slide puppet toward lamp; shadow grows",
   16,
   "Closer to the lamp.",
   "A wider shadow."
  ],
  [
   "far",
   "Slide the same puppet toward screen",
   20,
   "Closer to the screen.",
   "A smaller shadow."
  ],
  [
   "proof",
   "Compare the same puppet at measured positions",
   24.1,
   "Fixed lamp.",
   "One sliding cutout."
  ],
  [
   "return",
   "Return to the shadow theater",
   27,
   "Move the puppet.",
   "Change the shadow."
  ]
 ]
};
const fiveStoryCues={"draft":[[0.131,"room",0.31],[0.879,"tap",0.34],[1.339,"tap",0.28],[2.661,"air",0.41],[3.415,"air",0.28],[5.504,"slide",0.39],[7.914,"soft",0.26],[9.265,"air",0.31],[10.992,"slide",0.35],[12.432,"seal",0.38],[16.864,"seal",0.45],[18.075,"room",0.25]],"echo":[[0.926,"clap",0.65],[1.181,"clap",0.24],[3.181,"room",0.22],[4.699,"slide",0.22],[5.633,"tap",0.34],[7.418,"clap",0.36],[8.314,"clap",0.16],[11.198,"slide",0.33],[11.206,"clap",0.64],[11.497,"clap",0.08],[14.826,"soft",0.2],[19.013,"clap",0.54],[19.406,"clap",0.04]],"bag":[[0.142,"room",0.26],[1.135,"slide",0.23],[2.598,"tap",0.36],[3.737,"zip",0.25],[5.114,"slide",0.33],[6.664,"tap",0.33],[8.247,"soft",0.22],[10.007,"tap",0.38],[11.508,"slide",0.29],[13.314,"tap",0.22],[15.791,"slide",0.24],[17.796,"seal",0.33]],"pendulum":[[0.11,"tap",0.34],[0.23,"room",0.26],[3.47,"tap",0.29],[6.5,"tick",0.25],[7.92,"tick",0.25],[9.33,"tick",0.25],[10.75,"tick",0.25],[11.24,"slide",0.33],[13.65,"tap",0.33],[15.12,"tick",0.32],[16.12,"tick",0.32],[17.12,"tick",0.32],[18.12,"tick",0.32],[15.24,"ping",0.18],[16.66,"ping",0.18],[18.07,"ping",0.18],[19.49,"ping",0.18],[20.65,"soft",0.23],[22.67,"tap",0.23],[24.27,"tick",0.28],[25.27,"tick",0.28],[26.27,"tick",0.28]],"shadow":[[0.24,"room",0.21],[2.3,"soft",0.19],[3.76,"slide",0.28],[6.18,"tap",0.32],[7.55,"air",0.22],[10,"ping",0.28],[12.6,"slide",0.31],[15.23,"tap",0.25],[17,"slide",0.29],[20.42,"tick",0.26],[22.55,"ping",0.23],[24.39,"soft",0.24]]};
for(const [study,rows] of Object.entries(fiveStoryRows)){
 const compiled=makeStudy(study,rows,{});
 explainerProStudies[study]={...compiled,cues:fiveStoryCues[study]};
}

const referenceStudyRows={
 "belt": [
  [
   "wide",
   "Groceries travel through the checkout lane",
   2.27,
   "The belt takes the box.",
   "Where does the belt go?"
  ],
  [
   "load",
   "A hand sets a carton on the belt",
   4.63,
   "The box moves.",
   "The belt keeps going."
  ],
  [
   "top",
   "Follow the carton from overhead",
   7.13,
   "The top side",
   "carries the groceries."
  ],
  [
   "inside",
   "See the same belt turn over its roller",
   10.53,
   "At the end",
   "it curves underneath."
  ],
  [
   "return-track",
   "Follow a mark on the lower run",
   13.3,
   "Under the counter,",
   "the belt goes back."
  ],
  [
   "mark",
   "Track the mark as the loop continues",
   16.6,
   "One surface.",
   "One continuous loop."
  ],
  [
   "finish",
   "Return to the moving carton at the checkout",
   20.9,
   "The box gets off.",
   "The belt goes around again."
  ]
 ],
 "sink": [
  [
   "sinkHook",
   "Water hits the same spoon at the kitchen sink",
   2.7,
   "One splash.",
   "A wider spill."
  ],
  [
   "sinkGrip",
   "Hands slide a shallow spoon beside the running tap",
   5.6,
   "Watch where",
   "it lands."
  ],
  [
   "sinkMacro",
   "Side macro: stream deflects across a wet steel edge",
   8.9,
   "At the edge,",
   "water fans outward."
  ],
  [
   "sinkOver",
   "Overhead: drops bridge and merge",
   12.5,
   "On a wet surface,",
   "drops can join."
  ],
  [
   "sinkCompare",
   "Compare dry and wet runs on the same counter",
   16,
   "Follow the wet patch.",
   "The cup touches it."
  ],
  [
   "sinkContact",
   "Hand lifts a cup through the puddle",
   20.2,
   "The next thing",
   "touches the spill."
  ],
  [
   "sinkReturn",
   "Return to the sink and see the whole path",
   23.1,
   "The splash starts here.",
   "The spill spreads there."
  ]
 ],
 "lens": [
  [
   "lens-hook",
   "A dark phone and a turn of the lens",
   2.8,
   "One turn.",
   "The screen goes dark."
  ],
  [
   "lens-desk",
   "Follow the same phone in the desk pool",
   5.8,
   "The phone is",
   "still on."
  ],
  [
   "lens-same",
   "Bring the lens into the blue light",
   9.6,
   "Line up the lens.",
   "The light passes."
  ],
  [
   "lens-cross",
   "Rotate the glass with the phone fixed",
   13.6,
   "Turn it sideways.",
   "The light is blocked."
  ],
  [
   "lens-layer",
   "Follow the two directions through the stack",
   17.8,
   "Two filters.",
   "Two directions."
  ],
  [
   "lens-proof",
   "Show the same screen at three angles",
   21.3,
   "It fades",
   "as the lens turns."
  ],
  [
   "lens-return",
   "Lift the dark lens and reveal the screen",
   24.6,
   "Same phone.",
   "Only the lens moved."
  ]
 ],
 "buzz": [
  [
   "buzz-room",
   "Phone buzz in a sleeping room",
   2.55,
   "One quiet phone.",
   "One loud buzz."
  ],
  [
   "buzz-surface",
   "Close on phone touching oak",
   5.35,
   "On the nightstand,",
   "it sounds bigger."
  ],
  [
   "buzz-lift",
   "Lift the vibrating phone by hand",
   8.5,
   "Lift it off.",
   "Same vibration."
  ],
  [
   "buzz-motor",
   "Cut inside to the offset spinning weight",
   12.3,
   "A tiny motor",
   "shakes the case."
  ],
  [
   "buzz-coupled",
   "Follow movement into the tabletop",
   16.2,
   "On wood,",
   "the table vibrates too."
  ],
  [
   "buzz-cloth",
   "Match the same phone onto a folded cloth",
   19.95,
   "Add soft cloth.",
   "Less shake reaches the wood."
  ],
  [
   "buzz-return",
   "Return to the nightstand, then silence it",
   23.1,
   "Same phone.",
   "Different surface."
  ]
 ],
 "gear": [
  [
   "gear-roll",
   "Track beside a rolling bicycle",
   2.5,
   "Same pedal turn.",
   "Different distance."
  ],
  [
   "gear-climb",
   "Match cut to a rising road",
   5.25,
   "On the hill,",
   "shift lower."
  ],
  [
   "gear-chain",
   "Punch into the drivetrain",
   8.5,
   "The front ring stays.",
   "The rear sprocket grows."
  ],
  [
   "gear-turn",
   "Watch one complete crank turn",
   12.5,
   "One crank turn.",
   "Fewer wheel turns."
  ],
  [
   "gear-distance",
   "Compare from the same starting line",
   16.8,
   "Same pedal turn.",
   "Less ground covered."
  ],
  [
   "gear-torque",
   "Compare torque at the rear axle",
   20.4,
   "Same crank torque.",
   "More wheel torque."
  ],
  [
   "gear-return",
   "Return to the rider on the hill",
   23.6,
   "Less distance per turn.",
   "More turning force."
  ]
 ]
};
const referenceStudyCues={"belt":[[0.1,"room",0.24],[1.17,"zip",0.2],[2.67,"slide",0.32],[3.42,"tap",0.34],[4.78,"slide",0.29],[7.36,"soft",0.32],[8.2,"zip",0.36],[10.62,"tap",0.34],[11.35,"zip",0.29],[13.6,"tick",0.29],[15.04,"ping",0.27],[17.01,"zip",0.32],[19.12,"tap",0.31]],"sink":[[0.2,"room",0.23],[0.35,"pour",0.49],[1.2,"soft",0.23],[3.1,"slide",0.31],[3.8,"tap",0.34],[5.8,"pour",0.54],[6.9,"soft",0.26],[9.6,"tap",0.24],[10.3,"ping",0.22],[12.9,"tap",0.31],[16.5,"slide",0.3],[18.4,"tap",0.36],[20.6,"room",0.23],[21.2,"soft",0.23]],"lens":[[0.05,"room",0.19],[0.63,"slide",0.24],[0.92,"tap",0.29],[2.98,"soft",0.19],[6.52,"slide",0.23],[6.95,"tap",0.25],[10.5,"slide",0.22],[10.91,"tap",0.26],[15.03,"ping",0.23],[15.7,"soft",0.19],[18.4,"tick",0.22],[22.09,"slide",0.25],[22.46,"tap",0.26]],"buzz":[[0.25,"room",0.13],[0.88,"zip",0.44],[1.29,"zip",0.31],[2.69,"zip",0.43],[3.33,"zip",0.29],[5.86,"zip",0.42],[6.42,"slide",0.19],[6.93,"zip",0.13],[9.42,"zip",0.2],[12.65,"tap",0.27],[13.52,"zip",0.4],[16.72,"soft",0.24],[17.18,"zip",0.17],[20.34,"zip",0.15],[21.51,"tap",0.24]],"gear":[[0.45,"room",0.24],[2.68,"tap",0.22],[4.13,"tick",0.28],[5.42,"slide",0.28],[7.44,"tick",0.31],[8.77,"ping",0.24],[11.27,"tick",0.22],[12.62,"tap",0.22],[15.01,"tick",0.2],[17.06,"soft",0.24],[20.59,"air",0.2]]};
for(const [study,rows] of Object.entries(referenceStudyRows)){
 const compiled=makeStudy(study,rows,{});
 explainerProStudies[study]={...compiled,cues:referenceStudyCues[study]};
}
