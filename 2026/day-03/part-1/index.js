const fs = require('fs');

const fileName = 'input';
const file = `../${fileName}.txt`;

fs.readFile(file, async (err, data) => {
  if (err) console.error(err);

  const input = data
    .toString()
    .trim()
    .split('\n')
    .map((line) => line.split(''));

  let count = 0;

  for (let squareSize = 2; squareSize <= input.length; squareSize++) {
    // If char starts with #, check if each corner of the potential square is also #
    for (let row = 0; row <= input.length - squareSize; row++) {
      for (let col = 0; col <= input[row].length - squareSize; col++) {
        if (input[row][col] === '#') {
          const topRight = input[row][col + squareSize - 1];
          const bottomLeft = input[row + squareSize - 1][col];
          const bottomRight = input[row + squareSize - 1][col + squareSize - 1];
          const isSquare =
            topRight === '#' && bottomLeft === '#' && bottomRight === '#';

          count += Number(isSquare);
        }
      }
    }
  }

  console.table({ count });
});
