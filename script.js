// Fortune sticks database
const fortunes = [
    {
        number: 1,
        title: "Supreme Fortune",
        content: "Riding the wind with joy, seeing all the flowers of Chang'an in one day",
        interpretation: "This is an extremely auspicious sign. Your fortune is prosperous, and your wishes will come true. Your career will be smooth, wealth will flourish, and relationships will be harmonious. Seize opportunities and move forward actively—success is guaranteed."
    },
    {
        number: 2,
        title: "Supreme Fortune",
        content: "Beyond mountains and rivers, a village appears where light shines through willows",
        interpretation: "This sign indicates that hardship is about to pass, and a turning point is near. Even if you encounter difficulties now, maintain your confidence and persevere—light will surely come."
    },
    {
        number: 3,
        title: "Excellent Fortune",
        content: "When I reach the mountain's peak, all other peaks seem small below",
        interpretation: "This sign suggests success is within reach. Through effort, you can reach your ideal heights. There will be breakthroughs in your career and achievements in your studies, but continuous effort is required."
    },
    {
        number: 4,
        title: "Excellent Fortune",
        content: "Even if separated by oceans, true friends feel close as neighbors",
        interpretation: "This sign indicates good relationships and the support of helpful people. Friends will aid you at crucial moments, collaborative projects will succeed easily, and emotional relationships will be stable."
    },
    {
        number: 5,
        title: "Good Fortune",
        content: "A sharp sword comes from grinding; plum blossoms' fragrance comes from bitter cold",
        interpretation: "This sign reminds you that success comes through effort and perseverance. Current difficulties are part of the path to growth. As long as you persist, hardship will eventually turn to sweetness."
    },
    {
        number: 6,
        title: "Good Fortune",
        content: "How can the pond be so clear? Because fresh water flows in from its source",
        interpretation: "This sign suggests you need continuous learning and progress. Maintain an open mind, constantly absorb new knowledge, and update your perspectives. Only then can you maintain vitality and competitiveness."
    },
    {
        number: 7,
        title: "Moderate Fortune",
        content: "The road ahead is long and winding; I will search high and low",
        interpretation: "This sign indicates the path ahead may be long, but the direction is correct. Maintain your spirit of exploration, be patient, take one step at a time, and you will eventually reach your goal."
    },
    {
        number: 8,
        title: "Moderate Fortune",
        content: "Plucking chrysanthemums by the eastern fence, I see the southern mountains serenely",
        interpretation: "This sign suggests peace and stability. It's suitable to maintain the status quo and enjoy the present moment. Avoid being too aggressive; keep your heart calm, and good results will come naturally."
    },
    {
        number: 9,
        title: "Moderate Fortune",
        content: "Viewed from the side, it's a ridge; from the front, a peak—different perspectives reveal different truths",
        interpretation: "This sign reminds you to view things from different angles. The current situation may have multiple interpretations. Think comprehensively, don't stick to one viewpoint, and respond flexibly."
    },
    {
        number: 10,
        title: "Fair Fortune",
        content: "Wishing to cross the Yellow River, ice blocks the way; wanting to climb Mount Taihang, snow covers the peaks",
        interpretation: "This sign suggests you may encounter some obstacles. However, difficulties are temporary. Be patient and wait for the right moment, or find alternative paths. Do not rush forward impulsively."
    },
    {
        number: 11,
        title: "Fair Fortune",
        content: "There will be a time when I ride the wind and break the waves; I'll set my sail and cross the vast sea",
        interpretation: "Although things may not be going smoothly now, the future will get better. Maintain your confidence, prepare well, and when the time comes, you'll be able to ride the wind and waves."
    },
    {
        number: 12,
        title: "Challenging Fortune",
        content: "Before the battle was won, the hero fell, leaving tears of regret for all time",
        interpretation: "This sign warns you to proceed with caution and avoid failure due to impulsiveness. Prepare thoroughly before taking action, consider all aspects, and avoid regrets caused by insufficient preparation."
    }
];

// DOM elements
const drawBtn = document.getElementById('drawBtn');
const resetBtn = document.getElementById('resetBtn');
const signTube = document.getElementById('signTube');
const signs = document.getElementById('signs');
const resultContainer = document.getElementById('resultContainer');
const signNumber = document.getElementById('signNumber');
const signTitle = document.getElementById('signTitle');
const signContent = document.getElementById('signContent');
const signInterpretation = document.getElementById('signInterpretation');

// Initialize sticks
function initSigns() {
    signs.innerHTML = '';
    for (let i = 0; i < 25; i++) {
        const sign = document.createElement('div');
        sign.className = 'sign-item';
        sign.style.top = `${i * 13}px`;
        sign.style.opacity = '0.85';
        signs.appendChild(sign);
    }
}

// Drawing animation
function animateDrawing() {
    signTube.classList.add('shaking');
    drawBtn.disabled = true;
    drawBtn.querySelector('.btn-text').textContent = 'Drawing...';
    
    // Animate sticks randomly
    const signItems = signs.querySelectorAll('.sign-item');
    signItems.forEach((item, index) => {
        setTimeout(() => {
            item.style.transform = `translateX(${Math.random() * 50 - 25}px) rotate(${Math.random() * 10 - 5}deg)`;
            item.style.opacity = Math.random() * 0.4 + 0.5;
        }, index * 40);
    });
}

// Show result
function showResult(fortune) {
    setTimeout(() => {
        signTube.classList.remove('shaking');
        signNumber.textContent = `Stick #${fortune.number}`;
        signTitle.textContent = fortune.title;
        signContent.textContent = `"${fortune.content}"`;
        signInterpretation.textContent = fortune.interpretation;
        resultContainer.classList.add('show');
        drawBtn.style.display = 'none';
    }, 1800);
}

// Main drawing function
function drawFortune() {
    // Animation
    animateDrawing();
    
    // Randomly select a fortune stick
    const randomIndex = Math.floor(Math.random() * fortunes.length);
    const selectedFortune = fortunes[randomIndex];
    
    // Show result
    showResult(selectedFortune);
}

// Reset
function reset() {
    resultContainer.classList.remove('show');
    drawBtn.style.display = 'block';
    drawBtn.disabled = false;
    drawBtn.querySelector('.btn-text').textContent = 'Draw Your Fortune';
    initSigns();
}

// Event listeners
drawBtn.addEventListener('click', drawFortune);
resetBtn.addEventListener('click', reset);

// Initialize on page load
window.addEventListener('load', () => {
    initSigns();
});