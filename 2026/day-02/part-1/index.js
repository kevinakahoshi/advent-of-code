const fs = require('fs');

const fileName = 'input';
const file = `../${fileName}.txt`;

const waypoints = ['o', 'y', 'g', 'b', 'v', 'r'];

fs.readFile(file, async (err, data) => {
  if (err) console.error(err);

  const input = data.toString().trim().split('');
  let steps = 0;

  input.forEach((char, index) => {
    while (waypoints.at(0) !== char) {
      steps++;
      waypoints.push(waypoints.shift());
    }

    steps++;
    waypoints.push(waypoints.shift());
  });

  console.table({ steps });
});
