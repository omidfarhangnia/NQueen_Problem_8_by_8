// check if it is safe to place
function isSafe(mat, row, col) {
  let n = mat.length;
  let i, j;

  for (i = 0; i < row; i++) if (mat[i][col]) return 0;

  for (i = row - 1, j = col - 1; i >= 0 && j >= 0; i--, j--)
    if (mat[i][j]) return 0;

  for (i = row - 1, j = col + 1; j < n && i >= 0; i--, j++)
    if (mat[i][j]) return 0;

  return 1;
}

// place queens
function placeQueens(row, mat, result) {
  let n = mat.length;

  if (row === n) {
    let ans = [];
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (mat[i][j]) {
          ans.push(j + 1);
        }
      }
    }
    result.push(ans);
    return;
  }

  for (let i = 0; i < n; i++) {
    if (isSafe(mat, row, i)) {
      mat[row][i] = 1;
      placeQueens(row + 1, mat, result);

      mat[row][i] = 0;
    }
  }
}

// find solutions
function nQueen(n) {
  let mat = Array.from({ length: n }, () => Array(n).fill(0));
  let result = [];

  placeQueens(0, mat, result);

  return result;
}

let n = 8;
let result = nQueen(n);
console.log("Output");
for (let ans of result) {
  console.log(ans.join(" "));
}

// Output
// 1 5 8 6 3 7 2 4
// 1 6 8 3 7 4 2 5
// 1 7 4 6 8 2 5 3
// 1 7 5 8 2 4 6 3
// 2 4 6 8 3 1 7 5
// 2 5 7 1 3 8 6 4
// 2 5 7 4 1 8 6 3
// 2 6 1 7 4 8 3 5
// 2 6 8 3 1 4 7 5
// 2 7 3 6 8 5 1 4
// 2 7 5 8 1 4 6 3
// 2 8 6 1 3 5 7 4
// 3 1 7 5 8 2 4 6
// 3 5 2 8 1 7 4 6
// 3 5 2 8 6 4 7 1
// 3 5 7 1 4 2 8 6
// 3 5 8 4 1 7 2 6
// 3 6 2 5 8 1 7 4
// 3 6 2 7 1 4 8 5
// 3 6 2 7 5 1 8 4
// 3 6 4 1 8 5 7 2
// 3 6 4 2 8 5 7 1
// 3 6 8 1 4 7 5 2
// 3 6 8 1 5 7 2 4
// 3 6 8 2 4 1 7 5
// 3 7 2 8 5 1 4 6
// 3 7 2 8 6 4 1 5
// 3 8 4 7 1 6 2 5
// 4 1 5 8 2 7 3 6
// 4 1 5 8 6 3 7 2
// 4 2 5 8 6 1 3 7
// 4 2 7 3 6 8 1 5
// 4 2 7 3 6 8 5 1
// 4 2 7 5 1 8 6 3
// 4 2 8 5 7 1 3 6
// 4 2 8 6 1 3 5 7
// 4 6 1 5 2 8 3 7
// 4 6 8 2 7 1 3 5
// 4 6 8 3 1 7 5 2
// 4 7 1 8 5 2 6 3
// 4 7 3 8 2 5 1 6
// 4 7 5 2 6 1 3 8
// 4 7 5 3 1 6 8 2
// 4 8 1 3 6 2 7 5
// 4 8 1 5 7 2 6 3
// 4 8 5 3 1 7 2 6
// 5 1 4 6 8 2 7 3
// 5 1 8 4 2 7 3 6
// 5 1 8 6 3 7 2 4
// 5 2 4 6 8 3 1 7
// 5 2 4 7 3 8 6 1
// 5 2 6 1 7 4 8 3
// 5 2 8 1 4 7 3 6
// 5 3 1 6 8 2 4 7
// 5 3 1 7 2 8 6 4
// 5 3 8 4 7 1 6 2
// 5 7 1 3 8 6 4 2
// 5 7 1 4 2 8 6 3
// 5 7 2 4 8 1 3 6
// 5 7 2 6 3 1 4 8
// 5 7 2 6 3 1 8 4
// 5 7 4 1 3 8 6 2
// 5 8 4 1 3 6 2 7
// 5 8 4 1 7 2 6 3
// 6 1 5 2 8 3 7 4
// 6 2 7 1 3 5 8 4
// 6 2 7 1 4 8 5 3
// 6 3 1 7 5 8 2 4
// 6 3 1 8 4 2 7 5
// 6 3 1 8 5 2 4 7
// 6 3 5 7 1 4 2 8
// 6 3 5 8 1 4 2 7
// 6 3 7 2 4 8 1 5
// 6 3 7 2 8 5 1 4
// 6 3 7 4 1 8 2 5
// 6 4 1 5 8 2 7 3
// 6 4 2 8 5 7 1 3
// 6 4 7 1 3 5 2 8
// 6 4 7 1 8 2 5 3
// 6 8 2 4 1 7 5 3
// 7 1 3 8 6 4 2 5
// 7 2 4 1 8 5 3 6
// 7 2 6 3 1 4 8 5
// 7 3 1 6 8 5 2 4
// 7 3 8 2 5 1 6 4
// 7 4 2 5 8 1 3 6
// 7 4 2 8 6 1 3 5
// 7 5 3 1 6 8 2 4
// 8 2 4 1 7 5 3 6
// 8 2 5 3 1 7 4 6
// 8 3 1 6 2 5 7 4
// 8 4 1 3 6 2 7 5
