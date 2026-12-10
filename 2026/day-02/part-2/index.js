const fs = require('fs');

const fileName = 'input';
const file = `../${fileName}.txt`;

// rybryb -> rrbbyy
// vrvbvg -> rvvvbg
const waypoints = ['o', 'y', 'g', 'b', 'v', 'r'];
const distances = waypoints.reduce((acc, waypoint, index) => {
  acc[waypoint] = index + 1;
  return acc;
}, {});

fs.readFile(file, async (err, data) => {
  if (err) console.error(err);

  const input = data
    .toString()
    .trim()
    .split('')
    .sort((a, b) => distances[b] - distances[a]);

  const steps = input.reduce((s, char) => {
    let count = 0;

    while (waypoints.at(0) !== char) {
      count++;
      waypoints.push(waypoints.shift());
    }

    count++;
    waypoints.push(waypoints.shift());

    return s + count;
  }, 0);

  console.table({ steps });
});
