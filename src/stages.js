// ================================================================ stages: one per island, each with a permanent ID
// An ID is chapter, game and round, for example ch3-write-notes-2. It does not depend on how many stages a climb has or on
// where a stage sits in it, so a backend can store it. Never change a game's key (GAMES in realm-game.js) or a chapter's n.
//   window.STAGES   every stage of this climb, in order: { id, chapter, game, round, number, count }   ('stages' event)
//   window.STAGE    the stage being played, or null before the climb starts                           ('stagechange' event)
// How many stages a climb has, and where it starts, can come from a backend: a saved climb (see src/backend.js), or window.BACKEND.getPlan({ chapter }) may return
// (or promise) { stages: 12, start: 'ch3-write-notes-2' }, either part optional. ?stages= and ?stage= in the address win over
// it, for testing. With neither, or if the backend fails or takes over 4 seconds, a climb is four rounds of every game (at least eight islands).
const STAGES_MAX = 24, ROUNDS_DEFAULT = 4, STAGES_MIN = 8;   // a climb of one or two games still has eight islands
async function stagePlan(keys) {   // keys: the GAMES keys this climb plays
  const games = keys.length;
  let plan = null; const B = window.BACKEND;
  // a climb saved on the backend (src/backend.js) part-way through comes back with its own length, at its first unanswered stage
  const ask = async () => {
    const s = await LINK.session(), r = s && s.resume;
    // (only if its islands are the games played now: a course's question types can change)
    const ours = (id) => keys.some((k) => new RegExp(`^ch\\d+-${k}-\\d+$`).test(id));
    if (r && Array.isArray(r.ids) && r.ids.length === r.results.length && r.ids.every(ours)) return { stages: r.ids.length, start: r.ids[r.results.findIndex((x) => x == null)] };
    return B && B.getPlan ? B.getPlan({ chapter: CH.n }) : null;
  };
  if (params.has('ch')) try { plan = await Promise.race([ask(), new Promise((r) => setTimeout(r, 4000))]); } catch (err) { console.error('Stage plan:', err); }
  // every game appears at least once, so a climb has at least as many stages as there are games
  const count = (v) => (v != null && v !== '' && Number.isInteger(+v) ? Math.min(STAGES_MAX, Math.max(games, +v)) : null);
  return { count: count(params.get('stages')) ?? count(plan && plan.stages) ?? Math.max(STAGES_MIN, ROUNDS_DEFAULT * games), start: params.get('stage') || (plan && plan.start) || null };
}
