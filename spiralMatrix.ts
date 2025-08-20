// bake your code here
function Order(
  startx = 0,
  starty = 0,
  len_x: number,
  len_y: number,
  matrix: number[][],
  flag: number[][]
): number[] {
  let spiral: number[] = [];
  while (starty < len_y && flag[startx][starty] == 0) {
    spiral.push(matrix[startx][starty]);
    flag[startx][starty] = 1;
    starty++;
  }
  startx++;
  while (startx < len_x && flag[startx][starty - 1] == 0) {
    spiral.push(matrix[startx][starty - 1]);
    flag[startx][starty - 1] = 1;
    startx++;
  }
  starty--;
  while (starty > 0 && flag[startx - 1][starty - 1] == 0) {
    spiral.push(matrix[startx - 1][starty - 1]);
    flag[startx - 1][starty - 1] = 1;
    starty--;
  }
  startx--;
  while (startx > 1 && flag[startx - 1][starty] == 0) {
    spiral.push(matrix[startx - 1][starty]);
    flag[startx - 1][starty] = 1;

    startx--;
  }
  return spiral;
}

function spiralOrder(matrix: number[][]): number[] {
  const len_x = matrix.length;
  const len_y = matrix[0].length;
  let flag: number[][] = Array.from({ length: len_x }, () =>
    new Array(len_y).fill(0)
  );
  let spiral: number[] = [];
  for (let index = 0; index < len_x; index++) {
    if (flag[index][index] == 0) {
      let spiral1 = Order(index, index, len_x, len_y, matrix, flag);
      spiral.push(...spiral1);
    }
  }
  return spiral;
}
console.log(
  spiralOrder([
    [1, 2],
    [4, 3],
  ])
);
console.log(
  spiralOrder([
    [1, 2, 3],
    [8, 9, 4],
    [7, 6, 5],
  ])
);
console.log(
  spiralOrder([
    [1, 2, 3, 4],
    [12, 13, 14, 5],
    [11, 16, 15, 6],
    [10, 9, 8, 7],
  ])
);
console.log(
  spiralOrder([
    [1, 2, 3, 4, 5],
    [14, 15, 16, 17, 6],
    [13, 20, 19, 18, 7],
    [12, 11, 10, 9, 8],
  ])
);
console.log(
  spiralOrder([
    [1, 2, 3, 4, 5, 6],
    [12, 11, 10, 9, 8, 7],
  ])
);
console.log(
  spiralOrder([
    [1, 2],
    [10, 3],
    [9, 4],
    [8, 5],
    [7, 6],
  ])
);
