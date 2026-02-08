// script.js
const months = [
    { date: 'February 8, 2025', photos: ['img/feb img.jpg'], message: 'It was our first month together, the time when you finally called us a couple and made it real. On that special day, you did not just take my heart, you got all of me. From that moment, I promised myself that this great woman would be the one I will marry. There was no wait or question, everything was out in the open. You became my guide and support, starting our big story that would last forever.'},
    { date: 'March 8, 2025', photos: ['img/march.jpeg'], message: 'March was our second month together, but it feels like we have shared a whole year of sweet moments. Every day with you brings new joys that make time fly by so fast. I have learned so much about love from being close to you. Our time together is always full of fun and laughter. Loving you never feels tiring; it just makes my heart happier.Our second month together' },
    { date: 'April 8, 2025', photos: ['img/april.jpg'], message: 'April taught me how deep and serious loving you truly is. It showed me the bravery I need to hold on tight to our love. I learned the strength it takes to keep going every day. Not because you are tough to love, but because my own tough times make it hard to show you all my heart sometimes. Yet, through it all, my love for you grows stronger and brighter.'},
    { date: 'May 8, 2025', photos: ['img/may.jpeg'], message: 'May taught me the true depth of patience needed to truly understand your heart. It showed me how to gently handle your emotions, not taking them too seriously when hormones play their part. Sometimes I stumble and fail in those moments, but I keep trying with all my love. As each day passes, I discover more about you, drawing us even closer. And loving you like this only grows more exciting every single time.'},
    { date: 'June 8, 2025', photos: ['img/jun.jpeg'], message: 'June taught me that to love you fully, I need to step up and be more of the man you deserve. It showed me where I am falling short, not in my heart, but in the ways I show my love every day. Yet, knowing this only makes me want to grow stronger for us. Your gentle love inspires me to bridge those gaps with tender care. In your arms, I find the courage to become better, just for you.'},
    { date: 'July 8, 2025', photos: ['img/july.jpeg'], message: 'July is your special birth month, and this year feels so much sweeter than the last one we shared. Unlike before when you saw me at my lowest, now I am shining at my best just for you. I braved the rain and storms to be by your side on your big day. Even if all I could give was my heart and myself, it was enough to make it magical. Loving you like this fills me with endless joy and warmth.'},
    { date: 'August 8, 2025', photos: ['img/aug.jpg'], message: 'August feels like a calm ocean in our love story, gentle and steady without big waves. Sometimes the spark fades a bit, but our hearts still hold each other close and true. It just shows we are at peace side by side, finding quiet joy in simple moments together. Your company brings me a sweet peace of mind that warms my soul. And that kind of love is priceless, something no money could ever buy.' },
    { date: 'September 8, 2025', photos: ['img/sept.jpeg'], message: 'September was one of our toughest months, filled with pain that tested our hearts. But this time, we turned it into something sweet and memorable, just you and me. I hope we never revisit that old hurt again, my love. With all my soul, I promise it will not happen anymore. I will ll keep showing you my true love every day, without ever getting tired.' },
    { date: 'October 8, 2025', photos: ['img/oct.jpg'], message: 'October was my birth month, and it brought the best birthday I have ever known, full of your sweet love. I know even better ones are coming, now that you are forever in my heart. It felt like the happiest day of my whole life, wrapped in your warm embrace. You made me feel every joyful emotion all at once, like a dream come true. With you by my side, I could never ask for anything more.' },
    { date: 'November 8, 2025', photos: ['img/nov.jpg'], message: 'November was our special anniversary month, where I made the best choice of my life by coming back to you. It felt so right to follow my heart and hold you close again. That decision filled me with pure joy and warmth every day. I am still sorry for the past hurts we faced together. But now, our love became stronger than ever before.'},
    { date: 'December 8, 2025', photos: ['img/dec.jpg'], message: 'December, the last sweet month of the year, wrapped us in cozy memories we built together. So much happened that made our love feel even deeper and warmer. I am truly thankful to end the old year right by your side, holding you close. We welcomed the new year together, with your family and mine. It was the best Year end I have ever experienced.'},
    { date: 'January 8, 2026', photos: [
        'img/jan.jpeg'
    ], message: 'Sweetheart, on January 8, 2026, twelve months in, our love has weathered a full year with grace and passion. You\'ve been my constant through changes and challenges. I cherish the way we complement each other, the adventures we\'ve had, and the quiet moments of connection. Your strength, beauty, and love inspire me endlessly. This month marks a year of growth, and I promise to continue evolving with you, to celebrate us, and to deepen our bond. You are my everything.'},
    { date: 'February 8, 2026', photos: ['img/feb.png'], message: 'My eternal love, February 8, 2026, our one-year anniversary, is a testament to the incredible love we share. Looking back, every month has been a chapter in our epic love story, filled with joy, growth, and unbreakable commitment. You\'ve made me a better person, filled my life with purpose, and shown me what true love means. I love you more than words can express, and I\'m excited for all the years ahead. Happy anniversary, my heart.'}
];
let currentMonth = 0;
let slideshowInterval;
const audio = document.getElementById('music');
const toggle = document.getElementById('music-toggle');
audio.volume = 0.3;
const songs = [
    "juan karlos - Through the Years (From Lolo and the Kid) Official Music Video.mp3",
    "Youre Still The One - Shania Twain (Boyce Avenue ft. Connie Talbot acoustic cover) Spotify & Apple.mp3",
    "Over October - Intertwine ft. The Ridleys.mp3"
];
let currentSong = 0;

audio.addEventListener('ended', () => {
    currentSong = (currentSong + 1) % songs.length;
    audio.src = songs[currentSong];
    audio.play().catch(() => {});
});

toggle.addEventListener('click', () => {
    if (audio.paused) {
        if (!audio.src) {
            audio.src = songs[currentSong];
        }
        audio.play().catch(() => {});
        toggle.textContent = '⏸️';
    } else {
        audio.pause();
        toggle.textContent = '▶️';
    }
});

function openGallery() {
    fadeOut(() => {
        document.getElementById('landing').style.display = 'none';
        document.getElementById('gallery').style.display = 'flex';
        loadMonth(currentMonth);
        if (localStorage.getItem('musicAllowed')) {
            audio.play().catch(() => {});
        } else {
            localStorage.setItem('musicAllowed', 'true');
        }
        fadeIn();
    });
}

function loadMonth(index) {
    const month = months[index];
    document.getElementById('progress').textContent = `Month ${index + 1} of 13`;
    document.getElementById('date').textContent = month.date;
    document.getElementById('photo').alt = month.alt;
    document.getElementById('message').textContent = month.message;
    document.getElementById('back').disabled = index === 0;
    document.getElementById('next').textContent = index === 12 ? 'Read Letter' : 'Next';

    // Clear existing slideshow if any
    clearInterval(slideshowInterval);

    const photos = month.photos;
    let photoIndex = 0;
    const photoElement = document.getElementById('photo');
    photoElement.src = photos[photoIndex];
    photoElement.style.opacity = 1;

    if (photos.length > 1) {
        slideshowInterval = setInterval(() => {
            photoElement.style.opacity = 0;
            setTimeout(() => {
                photoIndex = (photoIndex + 1) % photos.length;
                photoElement.src = photos[photoIndex];
                photoElement.style.opacity = 1;
            }, 1000); // Match transition duration
        }, 10000);
    }
}

function prevMonth() {
    if (currentMonth > 0) {
        fadeOut(() => {
            currentMonth--;
            loadMonth(currentMonth);
            fadeIn();
        });
    }
}

function nextMonth() {
    if (currentMonth < 12) {
        fadeOut(() => {
            currentMonth++;
            loadMonth(currentMonth);
            fadeIn();
        });
    } else {
        fadeOut(() => {
            document.getElementById('gallery').style.display = 'none';
            document.getElementById('letter').style.display = 'flex';
            fadeIn();
        });
    }
}

function fadeOut(callback) {
    document.body.style.opacity = 0;
    setTimeout(callback, 500);
}

function fadeIn() {
    document.body.style.opacity = 1;
}

function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 3 + 3 + 's';
    const hue = Math.random() * 20 + 340;
    heart.style.background = `hsl(${hue}, 70%, 70%)`;
    // Set before/after backgrounds
    const before = document.createElement('div');
    before.style.position = 'absolute';
    before.style.top = '0';
    before.style.width = '10px';
    before.style.height = '16px';
    before.style.background = heart.style.background;
    before.style.borderRadius = '10px 10px 0 0';
    before.style.left = '10px';
    before.style.transform = 'rotate(-45deg)';
    before.style.transformOrigin = '0 100%';
    heart.appendChild(before);

    const after = document.createElement('div');
    after.style.position = 'absolute';
    after.style.top = '0';
    after.style.width = '10px';
    after.style.height = '16px';
    after.style.background = heart.style.background;
    after.style.borderRadius = '10px 10px 0 0';
    after.style.left = '0';
    after.style.transform = 'rotate(45deg)';
    after.style.transformOrigin = '100% 100%';
    heart.appendChild(after);

    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}
setInterval(createFloatingHeart, 500);

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (document.getElementById('gallery').style.display === 'flex') {
        if (e.key === 'ArrowLeft' && !document.getElementById('back').disabled) prevMonth();
        if (e.key === 'ArrowRight' && !document.getElementById('next').disabled) nextMonth();
    }
});

// Anniversary confetti (simple CSS-based, since it's Feb 8, 2026)
if (new Date().toDateString() === 'Sun Feb 08 2026') { // Adjust for timezone if needed
    function createConfetti() {
        const confetti = document.createElement('div');
        confetti.style.position = 'absolute';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.background = `hsl(${Math.random()*360}, 100%, 50%)`;
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.animation = 'fall 3s linear';
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 3000);
    }
    setInterval(createConfetti, 200);
}