import fs from 'node:fs';
import path from 'node:path';

const fileExists = file => { try { return fs.statSync(file).isFile(); } catch { return false; } };
const quoted = JSON.stringify;

function guideInstructions({ studio, skill, installed, exists }) {
  const index = path.join(studio, 'STYLE-DOCS.json');
  if (exists(index)) return [
    'Before planning, writing, or rendering a film, open the original style documentation index first: ' + quoted(index),
    'Resolve its paths relative to the directory containing STYLE-DOCS.json. Read the full original files listed in shared, then the full original files under styles for the chosen lane (basic, vice-city, vice-city-pro, 3d-film, wojak, wojak-pro, glass-edit, pixel-explain, explainer-pro, vox, ps2, or lemo-opuscar). Use the recorded measurements and rules, not the index alone, thumbnails, summaries, or rewritten copies.',
    'For an Alternative (Lemo-Opuscar) style, the lane files to read are the shared Lemo instructions and the original STYLE.md and DEMO.md for the selected slug only. The other slugs are not required.',
    'The files list identifies the exact originals by SHA-256. If the chosen style or any of its required guides, skills, measurements, or reference analyses is missing or does not match, stop and tell me which file or entry is unavailable. Do not improvise the missing style.',
  ];
  if (installed) return [
    'The installed original style documentation index is missing: ' + quoted(index),
    'You can connect and open my existing projects, but do not plan, author, or render a new styled film. Tell me the installed style documents are missing; do not infer the style from previews, summaries, or a different lane.',
  ];
  const creator = path.join(studio, 'SKILL.md');
  const workflow = path.join(studio, 'references', 'VIDEOHUB_WORKFLOW.md');
  return [
    'Read the original VideoHub workflow skill: ' + quoted(skill),
    ...(exists(creator) ? ['Read the original creator and style routing guide: ' + quoted(creator)] : []),
    ...(exists(workflow) ? ['Read the original production and reference-measurement workflow: ' + quoted(workflow)] : []),
    'If this checkout has no index, open the complete original rule, measurement, reference-analysis, and skill files linked for the selected style before working on it. For an Alternative style, use the original shared Lemo guides and only the selected slug. If any required original is missing, stop and tell me which one instead of guessing.',
  ];
}

// No configuration is written: these strings are shown locally and only copied on request.
export function agentSetup({hub, data, workspace, port, executable = process.execPath, inherited = process.env, exists = fileExists}) {
  const studio = path.dirname(hub);
  const agentServer = path.join(hub, 'server', 'studio-agent.mjs');
  const skill = path.join(hub, 'skill', 'videohub', 'SKILL.md');
  if (!exists(agentServer) || !exists(skill)) return {available:false};
  const installed = path.basename(path.dirname(studio)).toLowerCase() === 'resources'
    && path.basename(path.dirname(path.dirname(executable))).toLowerCase() === 'runtime';
  const member = installed && inherited.VIDEOHUB_MEDIA_SETUP === 'member';
  const name = installed ? (member && inherited.VIDEOHUB_SHARED_RELEASE !== '1' ? 'videohub-studio-community' : 'videohub-studio') : 'videohub';
  const env = {VIDEOHUB_PORT:String(port), VIDEOHUB_DATA_DIR:data};
  if (installed || inherited.VIDEOHUB_BASE_DIR) env.VIDEOHUB_BASE_DIR = inherited.VIDEOHUB_BASE_DIR || workspace;
  if (member) {
    env.VIDEOHUB_MEDIA_SETUP = 'member';
    for(const key of ['VIDEOHUB_SHARED_RELEASE','VIDEOHUB_LEGACY_WORKSPACE']) {
      if(inherited[key] === '1') env[key]='1';
    }
    if (path.isAbsolute(inherited.VIDEOHUB_FFMPEG_DIR || '')) env.VIDEOHUB_FFMPEG_DIR = inherited.VIDEOHUB_FFMPEG_DIR;
  }
  const common = [
    'Before editing settings, confirm the paths are on this computer. Keep unrelated configuration and existing MCP entries intact.',
    'If an entry with this name already points at another installation, stop and ask before replacing it.',
    'After setup, start a new local agent session, then run hub_workspace to confirm the connection uses this VideoHub workspace.',
    'Active workspace: ' + quoted(workspace),
    'Never edit installed resources as a way to customize styles. Updates replace app files, not the workspace.',
    'For one film, edit its own src/style and assets. For a reusable custom or Main Style variant, save the tested source in asset-library/styles/<id>/src inside the active workspace (with src/scene.js exporting createScene) and optional assets in its public subfolder; use new-film.mjs with custom:<id>.',
    'Save custom sound effects under sounds/studio and keep other libraries in the active workspace. Do not overwrite existing workspace files without my approval.',
    ...guideInstructions({studio, skill, installed, exists}),
    'Use hub_live for the first review; do not render until I ask.',
  ].join('\n');
  const codex = [
    'Connect this local VideoHub to Codex. Add only the MCP table below to my Codex config.toml (use CODEX_HOME if set). Do not reset settings or disable approvals.',
    '',
    '[mcp_servers.' + name + ']',
    'command = ' + quoted(executable),
    'args = ' + quoted([agentServer]),
    'tool_timeout_sec = 600',
    '',
    '[mcp_servers.' + name + '.env]',
    ...Object.entries(env).map(([k,v]) => k + ' = ' + quoted(v)),
    '',
    common,
  ].join('\n');
  const claude = [
    'Connect this local VideoHub to Claude Code. Run "claude mcp add-json" with the server name and JSON below, and use the --scope user flag. Pass the JSON as one literal argument. Make no other configuration changes.',
    '',
    'Server name: ' + name,
    JSON.stringify({type:'stdio',command:executable,args:[agentServer],env}, null, 2),
    '',
    common,
  ].join('\n');
  return {available:true, installed, member:member && inherited.VIDEOHUB_SHARED_RELEASE !== '1', prompts:{codex, claude}};
}

