import {createFilesScene} from './files.mjs';
import {createGreenwichScene} from './greenwich.mjs';
import {createPeopleScene} from './people.mjs';

export {voxFiles, voxGreenwich, voxPeople} from './timing.mjs';

export function createVoxScene(canvas, settings) {
  const create = {files:createFilesScene, greenwich:createGreenwichScene, people:createPeopleScene}[settings.study] ?? createFilesScene;
  return create(canvas, settings);
}
