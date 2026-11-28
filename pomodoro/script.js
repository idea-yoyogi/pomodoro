// 1. HTMLの部品（名札）をつかまえる
const statusEl = document.getElementById('status');
const timerEl = document.getElementById('timer');
const startBtn = document.getElementById('start-btn');
const stopBtn = document.getElementById('stop-btn');
const resetBtn = document.getElementById('reset-btn');

// 2. タイマーの状態を管理する変数
const WORK_TIME = 25 * 60;  // 作業時間：25分（1500秒）
const BREAK_TIME = 5 * 60;  // 休憩時間：5分（300秒）

let timeLeft = WORK_TIME;   // 残り時間（秒）
let isWorkMode = true;      // 今が「作業中」かどうか
let timerId = null;         // 動いているタイマーの番号（止めるために使う）

// 3. 画面の数字を更新する関数
function updateDisplay() {
  const minutes = Math.floor(timeLeft / 60); // 分を計算
  const seconds = timeLeft % 60;             // 残りの秒を計算

  // 1桁のときに「05」のように0を足して2桁にする
  const formattedMin = String(minutes).padStart(2, '0');
  const formattedSec = String(seconds).padStart(2, '0');

  timerEl.textContent = `${formattedMin}:${formattedSec}`;
}

// 4. スタートボタンの処理
function startTimer() {
  // すでに動いていたら何もしない（連打で加速するのを防ぐ）
  if (timerId !== null) return;

  // 1000ミリ秒（1秒）ごとに中の処理を繰り返す
  timerId = setInterval(() => {
    timeLeft--; // 残り時間を1秒減らす
    updateDisplay();

    // 0秒になったら作業と休憩を切り替える
    if (timeLeft <= 0) {
      clearInterval(timerId);
      timerId = null;

      isWorkMode = !isWorkMode; // trueとfalseを反転

      if (isWorkMode) {
        statusEl.textContent = '作業中';
        statusEl.style.color = '#ff6b6b';
        timeLeft = WORK_TIME;
      } else {
        statusEl.textContent = '休憩中';
        statusEl.style.color = '#4caf50';
        timeLeft = BREAK_TIME;
      }

      updateDisplay();
      alert(isWorkMode ? '休憩終了！作業を始めましょう。' : 'お疲れ様でした！5分休憩しましょう。');
    }
  }, 1000);
}

// 5. ストップボタンの処理
function stopTimer() {
  clearInterval(timerId);
  timerId = null;
}

// 6. リセットボタンの処理
function resetTimer() {
  stopTimer();
  isWorkMode = true;
  statusEl.textContent = '作業中';
  statusEl.style.color = '#ff6b6b';
  timeLeft = WORK_TIME;
  updateDisplay();
}

// 7. ボタンがクリックされたときにそれぞれの処理を動かす
startBtn.addEventListener('click', startTimer);
stopBtn.addEventListener('click', stopTimer);
resetBtn.addEventListener('click', resetTimer);