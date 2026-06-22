
// 倒计时（Node.js）
// 使用: node main.js [seconds]

const args = process.argv.slice(2);
let seconds = parseInt(args[0], 10);
if (isNaN(seconds) || seconds < 0) seconds = 10; // 默认 10 秒

function formatTime(s) {
	const m = Math.floor(s / 60);
	const sec = s % 60;
	return `${m}:${sec.toString().padStart(2, '0')}`;
}

console.log(`开始倒计时: ${formatTime(seconds)} (mm:ss)`);

const timer = setInterval(() => {
	if (seconds <= 0) {
		console.log('倒计时结束');
		clearInterval(timer);
		return;
	}
	seconds -= 1;
	process.stdout.clearLine();
	process.stdout.cursorTo(0);
	process.stdout.write(`剩余: ${formatTime(seconds)}`);
}, 1000);
