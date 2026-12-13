import React, {useLayoutEffect, useRef, useState} from 'react';
import {AbsoluteFill, Composition, Html5Audio, getStaticFiles, registerRoot, staticFile, useCurrentFrame, useDelayRender} from 'remotion';
import film from '../film.json';
import {filmSettings} from '../profiles.mjs';
import {createScene} from './scene.js';
import {captionAt} from './captions.js';
import './captions.css';

const settings = filmSettings(film);
if (settings.style === '3d-film') settings.assetsBase = staticFile('film3d/');
if (settings.style === '3d-film-pro') settings.assetsBase = staticFile('film3dpro/');
const {width, height, fps, durationInFrames} = settings;
const mix = 'audio/mix.wav';

function Film({captions = []}) {
  const frame = useCurrentFrame();
  const caption = captionAt(captions,frame/fps);
  const canvas = useRef(null);
  const scene = useRef(null);
  const frameRef = useRef(frame);
  frameRef.current = frame;
  const {delayRender, continueRender, cancelRender} = useDelayRender();
  const [handle] = useState(() => delayRender('Preparing the film scene'));

  useLayoutEffect(() => {
    const instance = createScene(canvas.current, settings);
    let active = true;
    const ready = Promise.resolve(instance.ready);
    ready.then(() => {
      if (!active) return;
      scene.current = instance;
      instance.drawFrame(frameRef.current);
      continueRender(handle);
    }).catch((error) => { if (active) cancelRender(error); });
    return () => {
      active = false;
      scene.current = null;
      ready.then(() => instance.dispose(), () => instance.dispose());
    };
  }, [handle, continueRender, cancelRender]);

  useLayoutEffect(() => {
    scene.current?.drawFrame(frame);
  }, [frame]);

  return (
    <AbsoluteFill className={width>height?'vh-caption-frame landscape':'vh-caption-frame'}>
      <canvas ref={canvas} width={width} height={height} />
      {caption && <div className="vh-film-caption">{caption}</div>}
      {getStaticFiles().some((file) => file.name === mix) && <Html5Audio src={staticFile(mix)} />}
    </AbsoluteFill>
  );
}

function Root() {
  return <Composition id="Film" component={Film} width={width} height={height} fps={fps} durationInFrames={durationInFrames} defaultProps={{captions:[]}} />;
}

registerRoot(Root);
