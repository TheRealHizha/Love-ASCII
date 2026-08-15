const subtitleData = [
  { time: 0, ar: "🌙 حبيبي یا نور العين... 🌙", fa: "🌙 عزیزم ای روشنی چشمان من  🌙", color: "#00ff00", glow: "rgba(0, 255, 0, 0.4)" },    // سبز
  { time: 3, ar: "💜 یا ساکن خیالی 💜", fa: "💜 ای کسیکه فکرمرا مشغول کرده ای 💜", color: "#00ffff", glow: "rgba(0, 255, 255, 0.5)" },  // فیروزه‌ای
  { time: 5, ar: "✨ عاشع بعالی سنین و لا غیرک فی بالی ✨", fa: "✨ سالهاست که من عاشق توهستم و کسی نتوانست جای تو را بگیرد ✨", color: "#ff00ff", glow: "rgba(255, 0, 255, 0.5)" }, // بنفش-صورتی
  { time: 10, ar: "🌙 حبيبي یا نور العين... 🌙", fa: "🌙 عزیزم ای روشنی چشمان من  🌙", color: "#00ff00", glow: "rgba(0, 255, 0, 0.4)" },    // سبز
  { time: 13, ar: "💜 یا ساکن خیالی 💜", fa: "💜 ای کسیکه فکرمرا مشغول کرده ای 💜", color: "#00ffff", glow: "rgba(0, 255, 255, 0.5)" },  // فیروزه‌ای
  { time: 15, ar: "✨ عاشع بعالی سنین و لا غیرک فی بالی ✨", fa: "✨ سالهاست که من عاشق توهستم و کسی نتوانست جای تو را بگیرد ✨", color: "#ff00ff", glow: "rgba(255, 0, 255, 0.5)" }, // بنفش-صورتی
  { time: 20, ar: "🌹 اجمل عیون فی الکون انا شفتاها 🌹", fa: "🌹 من دارم به زیباترین چشمان روی زمین نگاه میکنم 🌹", color: "#ffaa00", glow: "rgba(255, 170, 0, 0.6)" }, // طلایی
  { time: 24, ar: "💫 الله علیک الله علی سحراها 💫", fa: "💫 واااای چه قدر زیبایی و جادویی که در چشمان توست قشنگ است 💫", color: "#ff4444", glow: "rgba(255, 68, 68, 0.6)" }, // قرمز
  { time: 28, ar: "🌹 اجمل عیون فی الکون انا شفتاها 🌹", fa: "🌹 من دارم به زیباترین چشمان روی زمین نگاه میکنم 🌹", color: "#ffaa00", glow: "rgba(255, 170, 0, 0.6)" }, // طلایی
  { time: 34, ar: "💫 الله علیک الله علی سحراها 💫", fa: "💫 واااای چه قدر زیبایی و جادویی که در چشمان توست قشنگ است 💫", color: "#ff4444", glow: "rgba(255, 68, 68, 0.6)" }, // قرمز
  { time: 38, ar: "🌌 عیونک معایا عیونک کفایا 🌌", fa: "🌌 چشمان تو مال من هستند و نور چشمان تو کافیست 🌌", color: "#44ff44", glow: "rgba(68, 255, 68, 0.5)" }, // سبز روشن‌تر
  { time: 43, ar: "🌙 عیونک معایا عیونک کفایا 🌙", fa: "🌙 چشمان تو مال من هستند و نور چشمان تو کافیست 🌙", color: "#ffcc00", glow: "rgba(255, 204, 0, 0.6)" }, // زرد طلایی
  { time: 47, ar: "🌹 تنور لیالی 🌹", fa: "🌹 که شبهای من را روشن کند 🌹", color: "#ffaa00", glow: "rgba(255, 170, 0, 0.6)" }, // طلایی
];

const asciiElement = document.getElementById('ascii-art');
const subtitleAr = document.getElementById('subtitle-ar');
const subtitleFa = document.getElementById('subtitle-fa');
const toggleBtn = document.getElementById('toggle-btn');
const audio = document.getElementById('bg-music');

let isActive = false;
let blinkInterval = null;
let subtitleInterval = null;
let currentSubtitleIndex = 0;
let asciiLoaded = false;

async function loadAndMirrorAscii() {
  try {
    const response = await fetch('ascii.txt');
    if (!response.ok) throw new Error('فایل ascii.txt پیدا نشد');
    const text = await response.text();
    
    const lines = text.split('\n');
    const mirroredLines = lines.map(line => line.split('').reverse().join(''));
    const mirroredText = mirroredLines.join('\n');
    
    asciiElement.textContent = mirroredText;
    asciiLoaded = true;
  } catch (error) {
    console.error('خطا در لود کد ASCII:', error);
    asciiElement.textContent = 'خطا در بارگذاری کد ASCII! لطفاً فایل ascii.txt را بررسی کنید.';
  }
}

function startBlink() {
  let toggle = true;
  blinkInterval = setInterval(() => {
    toggle = !toggle;
    asciiElement.style.opacity = toggle ? '1' : '0.3';
    const currentColor = subtitleData[currentSubtitleIndex] || subtitleData[0];
    asciiElement.style.textShadow = toggle 
      ? `0 0 20px ${currentColor.color}, 0 0 40px ${currentColor.glow}` 
      : `0 0 5px ${currentColor.color}`;
  }, 700);
}

function stopBlink() {
  clearInterval(blinkInterval);
  asciiElement.style.opacity = '1';
  const currentColor = subtitleData[currentSubtitleIndex] || subtitleData[0];
  asciiElement.style.textShadow = `0 0 15px ${currentColor.color}, 0 0 30px ${currentColor.glow}`;
}


function changeSubtitlesAndColorWithFade(arText, faText, colorData) {
  subtitleAr.classList.add('fade-out');
  subtitleFa.classList.add('fade-out');

  
  asciiElement.style.color = colorData.color;
  asciiElement.style.textShadow = `0 0 20px ${colorData.color}, 0 0 40px ${colorData.glow}`;

  
  setTimeout(() => {
    subtitleAr.textContent = arText;
    subtitleFa.textContent = faText;
    
    subtitleAr.classList.remove('fade-out');
    subtitleFa.classList.remove('fade-out');
  }, 500);
}

function startSubtitles() {
  subtitleAr.classList.remove('fade-out');
  subtitleFa.classList.remove('fade-out');
  subtitleAr.textContent = subtitleData[0].ar;
  subtitleFa.textContent = subtitleData[0].fa;
  
  
  asciiElement.style.color = subtitleData[0].color;
  asciiElement.style.textShadow = `0 0 15px ${subtitleData[0].color}, 0 0 30px ${subtitleData[0].glow}`;
  
  currentSubtitleIndex = 0;

  subtitleInterval = setInterval(() => {
    const currentTime = audio.currentTime;
    let newIndex = 0;
    
    
    for (let i = subtitleData.length - 1; i >= 0; i--) {
      if (currentTime >= subtitleData[i].time) {
        newIndex = i;
        break;
      }
    }

    
    if (newIndex !== currentSubtitleIndex) {
      currentSubtitleIndex = newIndex;
      changeSubtitlesAndColorWithFade(
        subtitleData[newIndex].ar, 
        subtitleData[newIndex].fa, 
        subtitleData[newIndex]
      );
    }
  }, 300); 
}

function stopSubtitles() {
  clearInterval(subtitleInterval);
  subtitleAr.classList.remove('fade-out');
  subtitleFa.classList.remove('fade-out');
  subtitleAr.textContent = '✨ انقر لتبدأ الحب ✨';
  subtitleFa.textContent = '✨ کلیک کن تا عشق شروع بشه ✨';
  
  
  asciiElement.style.color = '#00ff00';
  asciiElement.style.textShadow = '0 0 10px rgba(0, 255, 0, 0.3)';
  currentSubtitleIndex = 0;
}

toggleBtn.addEventListener('click', () => {
  if (!asciiLoaded) {
    alert('لطفاً صبر کنید تا کد ASCII بارگذاری شود!');
    return;
  }

  isActive = !isActive;

  if (isActive) {
    toggleBtn.textContent = '💜 خاموش کردن افکت 💜';
    document.getElementById('ascii-box').classList.add('active');
    audio.play();
    startBlink();
    startSubtitles();
  } else {
    toggleBtn.textContent = '💜 روشن کردن افکت 💜';
    document.getElementById('ascii-box').classList.remove('active');
    audio.pause();
    audio.currentTime = 0;
    stopBlink();
    stopSubtitles();
    asciiElement.style.opacity = '1';
    asciiElement.style.color = '#00ff00';
    asciiElement.style.textShadow = '0 0 10px rgba(0, 255, 0, 0.3)';
  }
});


audio.addEventListener('ended', () => {
  if (isActive) {
    
    isActive = false;
    toggleBtn.textContent = '💜 روشن کردن افکت 💜';
    document.getElementById('ascii-box').classList.remove('active');
    stopBlink();
    stopSubtitles();
    asciiElement.style.opacity = '1';
    asciiElement.style.color = '#00ff00';
    asciiElement.style.textShadow = '0 0 10px rgba(0, 255, 0, 0.3)';
    
    
    audio.currentTime = 0;
  }
});


loadAndMirrorAscii();
subtitleAr.textContent = '✨ انقر لتبدأ الحب ✨';
subtitleFa.textContent = '✨ کلیک کن تا افکت شروع بشه ✨';