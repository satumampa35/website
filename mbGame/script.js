
//盤面のサイズ
let width = 3;
let height = 3;

//勝利条件
let vicCond = 3;

//盤面データの作成
let board = Array.from({ length: height }, () => Array(width).fill(0));
let currentPlayer = 1;

//試合の設定・進行状況
let totalGames = 1;
let currentGame = 1;

//プレイヤーの勝利
let player1Wins = 0;
let player2Wins = 0;

/*const tanehachiCnt = document.getElementById("tanehachiCount");
const tanehachiButton = document.getElementById("tanehachiButton");

 // 初期表示の取得
    fetch('counter.php')
      .then(res => res.text())
      .then(data => tanehachiCnt.textContent = data);

    // ボタン押下時の処理
    tanehachiButton.addEventListener('click', () => {
      fetch('counter.php', { method: 'POST' })
        .then(res => res.text())
        .then(data => tanehachiCnt.textContent = data);
    });
*/


//盤面を表示
function drawBoard() {
    const boardElement = document.getElementById("board");

    boardElement.style.gridTemplateColumns = `repeat(${width},80px)`;

    //盤面を空に
    boardElement.innerHTML = "";

    //２次元配列を順番に読み取る
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            //マスの作成
            const cell = document.createElement("div");
            cell.classList.add("cell");
            

            //セルごとに座標を保存
            cell.dataset.x = x;
            cell.dataset.y = y;

            //配列の値を取得
            const value = board[y][x];

            //値に応じて表示を変更
            if (value === 1) {
                cell.textContent = "⭕";
            }
            else if (value === 2) {
                cell.textContent = "❌";
            }

            cell.addEventListener("click", function () {
                //すでにマークがある場合は何もしない
                if (board[y][x] !== 0) {
                    return;
                }

                //現在のプレイヤーのマークを配置
                board[y][x] = currentPlayer;

                //勝利判定
                if (checkWin(currentPlayer, x, y))
                {
                    drawBoard();
                    endGame(currentPlayer === 1 ? "1Pの勝利!" : "2Pの勝利");

                    return;
                }

                //ドロー判定
                if (checkDraw()) {
                    drawBoard();
                    endGame("引き分け!!!")
                    return;
                }

                //プレイヤーの交代
                currentPlayer = currentPlayer === 1 ? 2 : 1;

                //盤面の描画
                drawBoard();

                //ターン表示を更新
                document.getElementById("turn").textContent =
                    currentPlayer === 1 ? "1Pのターン" : "2Pのターン";
            });

            //マスを盤面に追加
            boardElement.appendChild(cell);
        }
    }
}

//勝利判定
function checkWin(player, x, y) {

    // 横方向
    let horizontalCount = 1;

    for (let i = 1; i < width; i++) {
        const checkX = x - i;
        if (checkX < 0 || board[y][checkX] !== player) break;
        horizontalCount++;
    }

    for (let i = 1; i < width; i++) {
        const checkX = x + i;
        if (checkX >= width || board[y][checkX] !== player) break;
        horizontalCount++;
    }

    // 縦方向
    let verticalCount = 1;

    for (let i = 1; i < height; i++) {
        const checkY = y - i;
        if (checkY < 0 || board[checkY][x] !== player) break;
        verticalCount++;
    }

    for (let i = 1; i < height; i++) {
        const checkY = y + i;
        if (checkY >= height || board[checkY][x] !== player) break;
        verticalCount++;
    }

    // 右下・左上方向
    let diagonalDownCount = 1;

    for (let i = 1; i < Math.max(width, height); i++) {
        const checkX = x - i;
        const checkY = y - i;

        if (checkX < 0 || checkY < 0 ||
            board[checkY][checkX] !== player) break;

        diagonalDownCount++;
    }

    for (let i = 1; i < Math.max(width, height); i++) {
        const checkX = x + i;
        const checkY = y + i;

        if (checkX >= width || checkY >= height ||
            board[checkY][checkX] !== player) break;

        diagonalDownCount++;
    }

    // 右上・左下方向
    let diagonalUpCount = 1;

    for (let i = 1; i < Math.max(width, height); i++) {
        const checkX = x - i;
        const checkY = y + i;

        if (checkX < 0 || checkY >= height ||
            board[checkY][checkX] !== player) break;

        diagonalUpCount++;
    }

    for (let i = 1; i < Math.max(width, height); i++) {
        const checkX = x + i;
        const checkY = y - i;

        if (checkX >= width || checkY < 0 ||
            board[checkY][checkX] !== player) break;

        diagonalUpCount++;
    }

    return horizontalCount >= vicCond ||
        verticalCount >= vicCond ||
        diagonalDownCount >= vicCond ||
        diagonalUpCount >= vicCond;
}

//ドロー判定
function checkDraw() {
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            if (board[y][x] === 0) {
                return false;
            }
        }
    }

    return true;
}

//プレイ開始
document.getElementById("startButton").addEventListener("click", function () {

    //入力値を取得
    const inputWidth = Number(document.getElementById("widthInput").value);
    const inputHeight = Number(document.getElementById("heightInput").value);
    const inputVicCond = Number(document.getElementById("victoryConditions").value);

    //横幅のチェック
    if (!Number.isInteger(inputWidth) || inputWidth < 3) {
        alert("横幅は3以上の整数にしてください。");
        return;
    }

    //縦幅のチェック
    if (!Number.isInteger(inputHeight) || inputHeight < 3) {
        alert("縦幅は3以上の整数にしてください。");
        return;
    }

    //勝利条件のチェック
    if (!Number.isInteger(inputVicCond) ||
        inputVicCond < 3 ||
        inputVicCond > Math.max(inputWidth, inputHeight)) {

        alert("勝利条件は3以上、盤面の長い辺以下にしてください。");
        return;
    }

    //設定を反映
    width = inputWidth;
    height = inputHeight;
    vicCond = inputVicCond;

    //盤面を新しく生成
    board = Array.from({ length: height }, () => Array(width).fill(0));

    //先攻を1Pに設定
    currentPlayer = 1;

    //メニュー画面を非表示
    document.getElementById("menu").style.display = "none";

    //ゲーム画面を表示
    document.getElementById("game").style.display = "block";

    //ターン表示を初期化
    document.getElementById("turn").textContent = "1Pのターン";

    //盤面を描画
    drawBoard();
});

function endGame(result)
{
    if (result === "1Pの勝利!") {
        player1Wins++;
    }
    else if (result === "2Pの勝利")
    {
        player2Wins ++;
    }
    //結果を表示
    document.getElementById("turn").textContent = result;

    //メニューボタンの表示
    document.getElementById("backButton").style.display = "block";
}

document.getElementById("backButton").addEventListener("click", function () {
    //ゲーム画面を非表示
    document.getElementById("game").style.display = "none";

    //メニューを表示
    document.getElementById("menu").style.display = "block";

    //メニューボタンの非表示
    document.getElementById("backButton").style.display = "none";
});