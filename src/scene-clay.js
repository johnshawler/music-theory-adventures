// ================================================================ Theory 1's scenery: the clay realm (Chapters 1-5)
// Each of the five clay worlds (clay-worlds.js) as a chapter's scenery: its islands, trees, decorations, stepping stones,
// landmark and the ground below, the card hills behind, its light and its colours for the game's props, and the spot on top
// of the landmark where the dragon lands at the summit. The game turns its own props to clay (CLAYED, below).
const CLAY_SCENES = {
  metronome: { props: {}, summit: { r: 3.0, y: 1.2 }, caption: 'You made it to the top of the metronome! Tick, tock: next stop, Tuba Volcano.' },
  volcano: { props: { stone: ['#7a6a66', '#94807a'], cover: ['#3a3238', '#5a4a50'], leather: ['#5a3a78', '#7a5a98'], frame: ['#e0a020', '#f6d050'] }, summit: { r: 15.2, y: 5.0 }, caption: 'You made it to the rim of Tuba Volcano! Next stop: Drum Lagoon.' },
  drums: { props: { stone: ['#d89a68', '#e8b884'], cover: ['#12808a', '#2aa0a0'] }, summit: { r: 4.4, y: -0.6, d: 7.5 }, caption: 'You made it to the top of the drums! Next stop: Organ Glacier.' },
  organ: { props: { stone: ['#a8c8ee', '#c4e2f4'], cover: ['#253677', '#4467b8'], leather: ['#7a5ad0', '#a888f0'] }, summit: { r: 1.2, y: 1.72 }, caption: 'You made it to the top of the tallest pipe! Next stop: Piano Key Tower.' },
  piano: { props: { stone: ['#c8b0e0', '#e0d0f0'], cover: ['#1d1a22', '#2e2a3a'] }, summit: { r: 3.4, y: 4.42 }, caption: 'You made it to the top of the Piano Key Tower. You have finished Theory 1!' },
};
// is this chapter in clay? (its scenery is one of the clay worlds)
const CLAYED = !!CLAY_SCENES[CH.scene];
// the page's fonts: Fredoka for the clay chapters, the high-fantasy faces for the others
const FONT_TITLE = CLAYED ? '"Fredoka"' : '"Texturina"', FONT_TEXT = CLAYED ? '"Fredoka"' : '"Alegreya"', FONT_CAPS = CLAYED ? '"Fredoka"' : '"Oswald"';

function clayLook(key) {
  const L = CLAY_WORLDS[key].look, C = CLAY_SCENES[key];
  // the props' colours: the storyboard's clay set (stone, cover, leather, page, frame, face), with each chapter's own changes
  const P = Object.assign({ stone: ['#c8a878', '#dcc094'], cover: ['#7a4a2c', '#9a6440'], leather: ['#de3a26', '#f2814f'], page: ['#f3e6cd', '#eec78c'], frame: ['#f4ad08', '#ee7f14'], face: ['#253677', '#4467b8'] }, C.props);
  const shade = (hex, k) => '#' + new THREE.Color(hex).multiplyScalar(k).getHexString();
  return {
    clay: key, P,
    props: {
      stone: P.stone[0], stoneDark: shade(P.stone[0], 0.82), stoneLight: P.stone[1], wood: P.cover[1], woodDark: P.cover[0], gold: P.frame[0], goldSmooth: P.frame[0],
      banner: P.face[0], bannerDark: shade(P.face[0], 0.75), pale: P.page[0], frost: P.page[0], skin: P.page[0], leather: P.leather[0], parchDark: P.page[1],
      slab: P.stone[0], glass: P.face[0], shield: 'circle', shieldRims: ['#de3a26', '#12808a', '#f4ad08'], shieldFace: P.page[0], shieldMetal: 0,
      flame: ['#c85a10', '#ffb050'], rune: ['#253677', '#4467b8'],
    },
    // one soft key light from the upper left (the game's sun, which follows the camera), the card's colours as the sky light
    env: { top: L.env.top, horizon: L.env.horizon, bottom: L.env.bottom, intensity: 0.42, blur: 0.08, panels: [{ pos: [-22, 26, 40], size: [36, 26], color: '#fff2df', power: 2.2 }] },
    hemi: [L.env.top, L.env.bottom, 0.55], sun: L.key, sunPower: 2.5, fog: L.fog, fogNear: 160, fogFar: 1500,
    sky: L.sky, skyGlow: [], glowRGB: '255,255,255', stars: false, moon: false, moon2: false, peaks: false, cloudSea: false, drift: false,
    peak: '#8a8a8a', cloud: '#ffffff', shards: ['#c8a878', '#f4ad08', '#12808a', '#2aa0a0'],
  };
}

function sceneClay(key) {
  return (X) => {
    const { THREE, K, scene, anims, SIG, SUM, A0, DA, NS } = X, C = CLAY_SCENES[key], look = CLAY_WORLDS[key].look;
    const W = CLAY_WORLDS[key].make({ THREE, K, scene, RAD: X.RAD, SUM, STEP: X.STEP, A0, DA, NS, spireA: X.spireA, lite: true }), kit = W.kit;
    anims.push((t) => W.update(CLAY.pose(t)));
    // small islets floating by: the far ones smaller than the game's own, all bobbing on twos
    const rocklet = (a, r, y, size, seed) => { const g = W.rocklet(a, r, y, size > 2 ? size * 0.6 : size, seed); anims.push((t) => { g.position.y = y + 0.25 * Math.sin(CLAY.pose(t) * 0.5 + seed); }); return g; };
    // the clay accent beside some props: a few balls of clay in the chapter's colours
    const accent = (g, x, y, z, s, seed) => { for (let k = 0; k < 3; k++) { const r = s * (0.16 + 0.07 * K.hash(seed, k)), c = [look.signC.slab, ['#f4ad08', '#ffd35a'], ['#de3a26', '#f2814f']][k]; kit.put(g, kit.ball(r, seed * 5 + k), kit.M(c), x + (k - 1) * s * 0.34, y + r * 0.8, z + (k % 2) * s * 0.2); } };
    const landmark = () => { W.backdrop(look, { dome: false, fog: false, mat: X.dim }); W.landmark(); W.below(); };
    // the summit: the dragon lands on top of the landmark, a little round from the stair's last island, and cheers
    const out = A0 + (NS - 1) * DA - 0.15;
    SIG.summit = { dur: 8, caption: C.caption, dist: C.summit.d, spot: [Math.sin(out) * C.summit.r, SUM + C.summit.y, Math.cos(out) * C.summit.r], out, cam: () => ({ pos: [0, SUM + 20, 60], aim: [0, SUM, 0] }) };
    return { islet: W.islet, tree: W.tree, decor: W.decor, step: W.step, rocklet, landmark, distant: () => {}, accent, sign: (p, text, n) => W.sign(p, text, n, look.signC), W, kit };
  };
}
for (const key of Object.keys(CLAY_SCENES)) SCENE_REG[key] = { look: clayLook(key), make: sceneClay(key) };
