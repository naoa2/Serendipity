let num1, num2, correctAns;
let score = 0;

// 新しい問題を作る関数
function nextQuestion() {
    num1 = Math.floor(Math.random() * 90) + 10; // 10〜99
    num2 = Math.floor(Math.random() * 90) + 10; // 10〜99
    correctAns = num1 + num2;
    document.getElementById('question').innerText = `${num1} + ${num2} = ?`;
    document.getElementById('answer').value = '';
}

// 入力をチェックする
document.getElementById('answer').addEventListener('input', (e) => {
    if (parseInt(e.target.value) === correctAns) {
        score++;
        document.getElementById('count').innerText = score;
        nextQuestion(); // 正解したらすぐ次の問題へ
    }
});

// 最初の問題を表示
nextQuestion();
