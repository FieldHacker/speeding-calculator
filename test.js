// Checks the math inside index.html. Run: node test.js
const assert = require('assert'), fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const m = new Function(html.split('//MODEL')[1].split('//END')[0] + ';return{sims,risk,death,impact,pedDeath}')();
const near = (a, b, t) => assert(Math.abs(a - b) <= t, `${a} is not ${b}`);
const hwy = { sMi: 0, sLim: 35, lights: 0, stops: 0, hMi: 60, hLim: 60, sync: 'timed', traf: 0 };
const town = { sMi: 5, sLim: 35, lights: 9, stops: 1, hMi: 0, hLim: 65, sync: 'timed', traf: 0 };
const tests = {
  '60 miles at 75 instead of 60 saves 12 minutes': () => near(m.sims(hwy, 15, 'mph').mean / 60, 12, .1),
  'traffic on half the way halves that': () => near(m.sims({ ...hwy, traf: 50 }, 15, 'mph').mean / 60, 6, .1),
  '25% over 60 is the same as 15 mph over': () => near(m.sims(hwy, 25, 'pct').mean, m.sims(hwy, 15, 'mph').mean, 1e-6),
  'at the limit nothing is saved and risk is 1': () => { near(m.sims(town, 0, 'mph').mean, 0, 1e-9); near(m.risk(town, 0, 'mph', m.death)[1], 1, 1e-9) },
  'timed lights leave less saved than untimed ones': () => assert(m.sims(town, 10, 'mph').mean < m.sims({ ...town, sync: 'random' }, 10, 'mph').mean),
  '45 in a 35: death risk range': () => { const [a, b] = m.death(35, 45); near(a, Math.exp(.061 * 16.0934), .001); near(b, (45 / 35) ** 5.5, .001) },
  'risk stops at 10 times': () => assert.strictEqual(m.death(25, 60)[1], 10),
  'same speed stops in time, faster does not': () => { near(m.impact(35, 35), 0, 1e-6); assert(m.impact(35, 45) > 30) },
  'pedestrian points match the source': () => [[23, .1], [32, .25], [42, .5], [50, .75], [58, .9]].forEach(([v, p]) => near(m.pedDeath(v), p, .001)),
};
for (const [name, run] of Object.entries(tests)) { run(); console.log('ok', name) }
console.log(Object.keys(tests).length, 'passed');
