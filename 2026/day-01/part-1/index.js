const fs = require('fs');

const fileName = 'input';
const file = `../${fileName}.txt`;

fs.readFile(file, async (err, data) => {
  if (err) console.error(err);

  const input = data.toString().trim().split('\n').map(Number);
  const counts = input.reduce(
    (map, id) => map.set(id, (map.get(id) || 0) + 1),
    new Map(),
  );
  const sortedCounts = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  const [[id1], [id2], [id3]] = sortedCounts;

  console.log({ id1, id2, id3, product: id1 * id2 * id3 });
});
