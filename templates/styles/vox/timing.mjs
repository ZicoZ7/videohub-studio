export const voxGreenwich = {
  study: 'greenwich',
  fps: 30,
  durationInFrames: 900,
  shots: [
    {name: 'Why Greenwich?', frames: 135},
    {name: 'Charts use different starting lines', frames: 144},
    {name: 'The shipping charts already in use', frames: 150},
    {name: 'Washington, 1884', frames: 141},
    {name: 'The adopted reference line', frames: 156},
    {name: 'East and west from one zero', frames: 174},
  ],
};

export const voxFiles = {
  study: 'files',
  fps: 30,
  durationInFrames: 540,
  shots: [
    {name: 'The transfer list', frames: 144},
    {name: 'Two of three files', frames: 126},
    {name: 'Count the bytes', frames: 156},
    {name: 'Give each number a label', frames: 114},
  ],
};

export const voxPeople = {
  study: 'people',
  fps: 30,
  durationInFrames: 540,
  shots: [
    {name: 'The hook is empty', frames: 126},
    {name: 'The log identifies the keyholder', frames: 132},
    {name: 'Mina passes the key to Jules', frames: 168},
    {name: 'The recorded handoff', frames: 114},
  ],
};

export const peopleCues = [
  [0, 'paper'], [.54, 'step'], [.76, 'step'], [1.03, 'step'], [2.18, 'mark'],
  [4.20, 'paper'], [5.22, 'press'], [6.21, 'mark'],
  [8.60, 'paper'], [9.37, 'step'], [9.73, 'step'], [10.03, 'step'],
  [11.48, 'key'], [12.61, 'mark'], [14.20, 'paper'], [15.26, 'press'], [16.46, 'mark'],
];

export const fileCues = [
  [0, 'paper'], [.49, 'press'], [.76, 'press'], [1.05, 'press'],
  [2.40, 'mark'], [3.32, 'mark'], [4.80, 'paper'], [5.55, 'press'],
  [5.95, 'press'], [7.10, 'mark'], [9.00, 'paper'], [9.65, 'mark'],
  [10.05, 'mark'], [11.05, 'press'], [12.05, 'mark'],
  [14.20, 'paper'], [14.82, 'press'], [15.65, 'press'], [16.53, 'mark'],
];

export const greenwichCues = [
  [0, 'paper'], [.91, 'mark'], [2.53, 'press'], [4.50, 'paper'],
  [5.18, 'mark'], [5.78, 'mark'], [6.44, 'mark'], [7.58, 'press'],
  [9.30, 'paper'], [10.07, 'press'], [10.48, 'press'], [10.91, 'press'],
  [12.20, 'mark'], [14.30, 'paper'], [14.80, 'press'], [14.92, 'press'],
  [15.04, 'press'], [15.16, 'press'], [16.06, 'mark'], [17.52, 'press'],
  [19.00, 'paper'], [19.76, 'press'], [20.58, 'mark'], [21.66, 'paper'], [22.11, 'press'],
  [24.20, 'paper'], [25.07, 'mark'], [25.72, 'mark'], [26.29, 'mark'],
  [27.30, 'paper'], [27.42, 'press'], [27.54, 'press'], [27.66, 'press'], [27.78, 'press'],
];

export const voxCollage = {
  study: 'collage',
  fps: 30,
  durationInFrames: 432,
  shots: [
    {name: 'A light off the coast', frames: 108},
    {name: 'The lens focuses the beam', frames: 102},
    {name: 'Read the two flashes', frames: 111},
    {name: 'The pilot book records the pattern', frames: 111},
  ],
};
export const collageCues = [[.12,'paper'], [.96,'mark'], [3.60,'paper'], [4.65,'mark'], [7,'paper'], [7.24,'press'], [8,'press'], [10.7,'paper'], [11.32,'mark'], [11.62,'mark'], [12.15,'paper']];

export const voxCyanotype = {
  study:'cyanotype', fps:30, durationInFrames:420,
  shots:[{name:'Light-sensitive paper and a fern',frames:99},{name:'The fern blocks the light',frames:96},{name:'The print develops in water',frames:123},{name:'The finished cyanotype',frames:102}],
};
export const voxFunicular = {
  study:'funicular', fps:30, durationInFrames:432,
  shots:[{name:'A car climbs the hillside',frames:108},{name:'A cable connects the two cars',frames:108},{name:'The cars pass in opposite directions',frames:108},{name:'The descending car counterbalances the climb',frames:108}],
};
export const cyanotypeCues=[[.12,'paper'],[3.3,'paper'],[4.4,'press'],[6.5,'paper'],[8.7,'mark'],[10.6,'paper'],[11.2,'press']];
export const funicularCues=[[.1,'paper'],[.38,'press'],[1.11,'press'],[3.6,'paper'],[4.15,'mark'],[7.2,'press'],[8.2,'step'],[9.2,'step'],[10.8,'paper']];
