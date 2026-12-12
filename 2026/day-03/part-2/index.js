const fs = require('fs');

const fileName = 'sample';
const file = `../${fileName}.txt`;

fs.readFile(file, async (err, data) => {
  if (err) console.error(err);

  const input = data
    .toString()
    .trim()
    .split('\n')
    .map((line) => line.split(''));

  let count = 0;

  // function isStandardSquare(row, col, squareSize) {
  //   const topRight = input[row][col + squareSize - 1];
  //   const bottomLeft = input[row + squareSize - 1][col];
  //   const bottomRight = input[row + squareSize - 1][col + squareSize - 1];
  //   return topRight === '#' && bottomLeft === '#' && bottomRight === '#';
  // }

  // function isRotatedSquare(row, col, squareSize) {
  //   const topRight = input[row + squareSize - 1][col + squareSize - 1];
  //   const bottomLeft = input[row][col];
  //   const bottomRight = input[row + squareSize - 1][col];
  //   return topRight === '#' && bottomLeft === '#' && bottomRight === '#';
  // }

  for (let squareSize = 2; squareSize <= input.length; squareSize++) {
    // If char starts with #, check if each corner of the potential square is also #
    // as well as rotated/diagonal squares. Rotated squares will have all their corners adjusted
    // by n-indexes. For example, if the first corner is at input[0][1] with a square size of 5,
    // the other corners would be at input[1][4], input[3][0], and input[4][3]
    for (let row = 0; row <= input.length - squareSize; row++) {
      for (let col = 0; col <= input[row].length - squareSize; col++) {
        if (input[row][col] === '#') {
          const topRight = input[row][col + squareSize - 1];
          const bottomLeft = input[row + squareSize - 1][col];
          const bottomRight = input[row + squareSize - 1][col + squareSize - 1];
          const isStandard =
            topRight === '#' && bottomLeft === '#' && bottomRight === '#';

          const topRightRotated =
            input[row + squareSize - 1][col + squareSize - 1];
          const bottomLeftRotated = input[row][col];
          const bottomRightRotated = input[row + squareSize - 1][col];
          const isRotated =
            topRightRotated === '#' &&
            bottomLeftRotated === '#' &&
            bottomRightRotated === '#';

          count += Number(isStandard || isRotated);
        }
      }
    }
  }

  console.table({ count });
});
