function study(study, beats) {
  const fps=30;
  let previous=0;
  const shots=beats.map(([name,end])=>{
    const next=Math.round(end*fps);
    const frames=next-previous;
    previous=next;
    return {name,frames};
  });
  return {study,fps,durationInFrames:previous,shots};
}

export const glassEditDemo=study('launch',[
  ['Refracted opener',2.70], ['Phone reveal',4.90], ['Creative montage',7.17],
  ['Color turn',10.43], ['Daymark introduction',12.23], ['Domain entry',15.30],
  ['Category switcher',21.43], ['Automation toggle',23.67], ['Day and night',26.17],
  ['Activity queue',28.50], ['Generated creative',35.23], ['Overhead phone',37.70],
  ['Growth result',41.27], ['End card',44.633333],
]);

// All cue times are absolute reference seconds at 30 fps.
export const launchDetail={
  pixels:2.70, screenIn:3.03, screenSettle:3.20, phoneTurn:4.43, whiteWipe:4.70,
  category:[15.30,16.80,18.43,19.97], advertisingRefresh:16.10, socialRefresh:17.88, cardClear:21.33,
};
export const workflowDetail={
  promptIn:5.03, type:[5.13,5.99], hover:5.52, submit:6.30, promptLift:[6.43,6.79],
  responseIn:6.92, responseType:[7.00,7.49], firstTag:8.30, secondTag:8.68, blackWipe:8.92,
  panelIn:18.36, rowsIn:[18.43,18.76], chapter:[17.57,18.16,18.93,19.80,20.87,21.54,22.38],
  rowWave:[19.10,19.95,21.72,22.50], icons:[18.98,21.05],
};

export const glassEditWorkflow=study('workflow',[
  ['The first draft',2.30], ['Through the clouds',4.87], ['Prompt and keyboard',9.10],
  ['Inspect the result',12.27], ['Comment stack',13.50], ['The method',17.57],
  ['Working through the outline',23.87], ['Prompt comparison',28.40],
  ['Result diagram',35.73], ['End card',41.60],
]);

export function assetTiming(shots){
  let point=0;
  return shots.map(({frames})=>{
    const start=point/30;
    point+=frames;
    return start;
  });
}
