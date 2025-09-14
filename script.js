const prizes = ['10%', '20%', '40%', '50%'];
const angles = [0, 90, 180, 270];
const wheel = document.getElementById('wheel');
const spinBtn = document.getElementById('spin');
const result = document.getElementById('result');
let spinning = false;

spinBtn.addEventListener('click', () => {
    if (spinning) return;
    spinning = true;

    // Random segment
    let idx = Math.floor(Math.random() * prizes.length);
    // Choose angle for the segment, add spins for animation
    let spins = 5; // number of times to spin
    let angle = 360 * spins + angles[idx];

    wheel.style.transition = "transform 4s cubic-bezier(0.44,-0.205,0,1.13)";
    wheel.style.transform = `rotate(${angle}deg)`;

    setTimeout(() => {
        result.innerText = `Congratulations! You won ${prizes[idx]}`;
        spinning = false;
        // Reset for next spin (optional)
        wheel.style.transition = "none";
        wheel.style.transform = `rotate(${angles[idx]}deg)`;
    }, 4000);
});
