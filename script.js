let count = 0;
const counterElement = document.getElementById('counter');

function updateCounter() {
    count += Math.floor(Math.random() * 10) + 1; // 1〜10をランダムに足す
    counterElement.innerText = count.toLocaleString(); // カンマ区切りで表示
}

// 0.1秒ごとに数字を増やす
setInterval(updateCounter, 100);
