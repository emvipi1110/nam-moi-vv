const app = {
    // Data
    loiChucGiaDinh: [
        "Phúc như Đông Hải - Thọ tỷ Nam Sơn",
        "Tấn Tài Tấn Lộc - Mã Đáo Thành Công",
        "Sức khỏe dồi dào - Vạn sự như ý",
        "Tiền vào như nước - Tiền ra nhỏ giọt",
        "Gia đạo bình an - Hạnh phúc viên mãn"
    ],
    loiChucBanBe: [
        "Năm mới bình an nhé! ✨",
        "Cảm ơn vì đã luôn ở bên tớ ❤️",
        "Mọi lo âu sẽ tan biến, năm mới rực rỡ nhé! 🌟",
        "Chúc cậu luôn yêu đời và được yêu thương 🌸",
        "Tiền đầy túi, tình đầy tim! 💰❤️",
        "Năm mới, khởi đầu mới, thành công mới! 🚀"
    ],
    loiDanChoDe: [
        "Tuổi trẻ chưa trải sự đời, năm mới bớt 'ngáo' đi nhé đệ.",
        "Lì xì không quan trọng, quan trọng là tấm lòng... mà lòng anh thì đang rỗng.",
        "Chúc chú em năm mới sớm có người yêu, chứ ế hoài anh nhìn cũng chán.",
        "Học hành cho tử tế, sau này làm sếp thì nhớ tuyển anh.",
        "Tiền lì xì anh giữ dùm cho, khi nào lấy vợ anh trả (chắc thế).",
        "Năm nay bớt báo đi nha mày.",
        "Học cho giỏi vào rồi anh dẫn đi nét.",
        "Cố gắng lên, sau này làm giàu nuôi anh.",
        "Ghi nợ nhé! Khi nào anh giàu anh trả gấp đôi."
    ],
    thuThach: [
        "Muốn nhận lì xì? Qua đấm lưng cho anh 5 phút.",
        "Rót nước mời Đại Ca chưa?",
        "Khen anh Phong đẹp trai 3 lần đi rồi tính.",
        "Đứng lên ngồi xuống 10 cái cho khỏe người nào.",
        "Cười 3 cái thật to: HA HA HA!"
    ],

    // State
    currentMode: null,
    isEnvelopeOpen: false,

    currentMusic: null, // Track currently playing music



    // Methods
    // Sound Context
    audioContext: null,

    init() {
        // Prepare DOM elements
        this.introScreen = document.getElementById('intro-screen');
        this.familyScreen = document.getElementById('family-screen');
        this.friendsScreen = document.getElementById('friends-screen');
        this.juniorScreen = document.getElementById('junior-screen');


        // ... existing DOM ...

        this.familyWishesContainer = document.getElementById('family-wishes');
        this.friendsListContainer = document.getElementById('friends-list');
        this.friendHint = document.getElementById('friend-hint');
        this.envelope = document.getElementById('envelope');
        this.heartsContainer = document.getElementById('hearts-container');

        this.questContent = document.getElementById('quest-content'); // NEW
        this.rewardContent = document.getElementById('reward-content'); // NEW

        // Audio Elements
        this.musicFamily = document.getElementById('bg-music-family');
        this.musicFriends = document.getElementById('bg-music-friends');
        this.musicJunior = document.getElementById('bg-music-junior');

        // Sound Effects



        // Init Audio on first interaction
        document.body.addEventListener('click', () => {
            if (!this.audioContext) {
                this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            }
        }, { once: true });
    },

    setMode(mode) {
        this.currentMode = mode;
        this.stopFallingEffect(); // Clear previous effect

        // Hide Intro
        this.introScreen.classList.remove('active');
        this.playSound('click');

        // Play Music
        this.playMusic(mode);

        setTimeout(() => {
            this.introScreen.classList.add('hidden');

            if (mode === 'family') {
                this.showFamilyMode();
                this.startFallingEffect('lixi'); // Changed from flower to lixi
                // Trigger Fireworks
                this.launchFireworks();
            } else if (mode === 'friends') {
                this.showFriendsMode();
                this.startFallingEffect('confetti');
            } else { // JUNIOR
                this.showJuniorMode();
                // Matrix falling text effect could go here
            }
        }, 500);
    },

    goBack() {
        this.playSound('click');
        this.stopFallingEffect();
        this.stopMusic();

        // Hide current screen
        if (this.currentMode === 'family') {
            this.familyScreen.classList.remove('active');
            setTimeout(() => this.familyScreen.classList.add('hidden'), 500);
        } else if (this.currentMode === 'friends') {
            this.friendsScreen.classList.remove('active');
            this.resetEnvelope();
            setTimeout(() => this.friendsScreen.classList.add('hidden'), 500);
        } else { // JUNIOR
            this.juniorScreen.classList.remove('active');
            setTimeout(() => this.juniorScreen.classList.add('hidden'), 500);
        }


        // Show Intro
        this.introScreen.classList.remove('hidden');
        setTimeout(() => {
            this.introScreen.classList.add('active');
        }, 100);

        this.currentMode = null;
    },

    showFamilyMode() {
        // Render wishes with Typewriter effect
        this.familyWishesContainer.innerHTML = ''; // Clear first
        this.familyScreen.classList.remove('hidden');
        setTimeout(() => {
            this.familyScreen.classList.add('active');
            this.renderFamilyWishesAnimated();
        }, 50);
    },



    showFriendsMode() {
        this.friendsScreen.classList.remove('hidden');
        setTimeout(() => this.friendsScreen.classList.add('active'), 50);
    },

    showJuniorMode() {
        this.juniorScreen.classList.remove('hidden');
        setTimeout(() => this.juniorScreen.classList.add('active'), 50);
    },

    // --- JUNIOR LOGIC ---
    async handleJuniorClick() {
        console.log("Junior Clicked!");
        this.playSound('click');

        if (!this.questModal || !this.questContent) {
            console.error("Modal elements not found!");
            // Retry finding them
            this.questModal = document.getElementById('quest-modal');
            this.questContent = document.getElementById('quest-content');
            if (!this.questModal) return;
        }

        this.questModal.classList.remove('hidden');
        console.log("Quest modal shown", this.questModal.classList);

        // Prepare list
        this.questContent.innerHTML = '';
        const ul = document.createElement('ul');
        ul.className = 'modal-list';
        this.questContent.appendChild(ul);

        // Show challenges one by one with typewriter
        for (const quest of this.thuThach) {
            const li = document.createElement('li');
            li.classList.add('typewriter-cursor');
            ul.appendChild(li);
            // Type fast
            await this.typeWriterEffect(li, `- ${quest}`, 50);
            li.classList.remove('typewriter-cursor');
        }
    },

    async finishQuest() {
        this.playSound('click');
        this.questModal.classList.add('hidden');

        // Show reward modal
        this.rewardContent.innerHTML = '';
        const ul = document.createElement('ul');
        ul.className = 'modal-list';
        this.rewardContent.appendChild(ul);

        setTimeout(async () => {
            this.playSound('tada');
            this.rewardModal.classList.remove('hidden');

            // Show messages one by one with typewriter
            for (const msg of this.loiDanChoDe) {
                const li = document.createElement('li');
                li.classList.add('typewriter-cursor');
                ul.appendChild(li);
                // Type fast
                await this.typeWriterEffect(li, `> ${msg}`, 80);
                li.classList.remove('typewriter-cursor');
            }
        }, 300);
    },

    closeReward() {
        this.rewardModal.classList.add('hidden');
    },
    // --------------------

    async renderFamilyWishesAnimated() {
        // Render sequentially
        for (const wish of this.loiChucGiaDinh) {
            const div = document.createElement('div');
            div.className = 'wish-item typewriter-cursor';
            this.familyWishesContainer.appendChild(div);

            await this.typeWriterEffect(div, wish, 100); // 100ms per char
            div.classList.remove('typewriter-cursor'); // Remove cursor after done
            await new Promise(r => setTimeout(r, 300)); // Pause between wishes
        }
    },


    toggleQRModal(show) {
        this.playSound('pop');
        if (show) {
            this.qrModal.classList.remove('hidden');
        } else {
            this.qrModal.classList.add('hidden');
        }
    },

    openFriendWish() {
        if (this.isEnvelopeOpen) return;
        this.playSound('paper'); // Paper sound

        this.isEnvelopeOpen = true;
        this.envelope.classList.add('open');
        this.friendHint.style.opacity = '0';

        // Visual effects
        this.createFloatingHearts(); // Existing small effect
        this.launchFireworks(); // NEW: Fireworks
        this.startHeartRain(); // NEW: Rain of hearts

        // Sound effect for reveal
        setTimeout(() => this.playSound('tada'), 1200); // Delayed sound

        // Reveal all wishes
        setTimeout(() => {
            this.renderFriendsList();
        }, 1500); // 1.5s match CSS transition
    },

    async renderFriendsList() {
        this.friendsListContainer.classList.add('show');
        this.friendsListContainer.innerHTML = '';

        const wishes = this.loiChucBanBe;
        for (let i = 0; i < wishes.length; i++) {
            const card = document.createElement('div');
            card.className = 'friend-wish-card typewriter-cursor';
            // Start transparent to allow slide up, but we want typewriter logic
            // We combine slideUp CSS with Typewriter JS? 
            // Better: Let CSS handle slide up, JS handle text.

            this.friendsListContainer.appendChild(card);

            // Wait for slide up animation a bit? No, start typing immediately
            await this.typeWriterEffect(card, wishes[i], 80);
            card.classList.remove('typewriter-cursor');
        }
    },

    resetEnvelope() {
        this.isEnvelopeOpen = false;
        this.envelope.classList.remove('open');
        this.friendsListContainer.classList.remove('show');
        this.friendsListContainer.innerHTML = '';
        this.friendHint.style.opacity = '1';
        this.heartsContainer.innerHTML = '';
        this.stopHeartRain(); // Cleanup
    },

    createFloatingHearts() {
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.classList.add('heart');
                heart.innerHTML = '❤️';
                heart.style.left = Math.random() * 100 + '%';
                heart.style.top = '50%';

                // Random size variation
                const size = 15 + Math.random() * 20;
                heart.style.fontSize = size + 'px';

                this.heartsContainer.appendChild(heart);

                // Remove after animation
                setTimeout(() => heart.remove(), 2000);
            }, i * 100);
        }
    },

    startHeartRain() {
        this.heartRainInterval = setInterval(() => {
            const heart = document.createElement('div');
            heart.classList.add('falling-heart');
            heart.innerHTML = ['❤️', '💖', '💘', '💝', '💕'][Math.floor(Math.random() * 5)];

            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = (3 + Math.random() * 3) + 's';
            heart.style.fontSize = (20 + Math.random() * 20) + 'px';

            document.body.appendChild(heart);

            // Remove after animation
            setTimeout(() => heart.remove(), 6000);
        }, 200); // Spawn every 200ms
    },

    stopHeartRain() {
        if (this.heartRainInterval) {
            clearInterval(this.heartRainInterval);
        }
        document.querySelectorAll('.falling-heart').forEach(el => el.remove());
    },

    // --- MUSIC CONTROL ---
    playMusic(mode) {
        this.stopMusic(); // Stop any currently playing music

        let musicToPlay = null;
        if (mode === 'family') musicToPlay = this.musicFamily;
        else if (mode === 'friends') musicToPlay = this.musicFriends;
        else if (mode === 'junior') musicToPlay = this.musicJunior;

        if (musicToPlay) {
            musicToPlay.currentTime = 0;
            musicToPlay.play().catch(e => console.log("Auto-play blocked:", e));
            this.currentMusic = musicToPlay;
        }
    },

    stopMusic() {
        if (this.currentMusic) {
            this.currentMusic.pause();
            this.currentMusic.currentTime = 0;
            this.currentMusic = null;
        }
    },

    // --- EFFECTS & UTILS ---

    typeWriterEffect(element, text, speed) {
        return new Promise(resolve => {
            let i = 0;
            element.textContent = '';

            const typing = setInterval(() => {
                if (i < text.length) {
                    element.textContent += text.charAt(i);
                    i++;
                } else {
                    clearInterval(typing);
                    resolve();
                }
            }, speed);
        });
    },

    startFallingEffect(type) {
        // type: 'flower' or 'confetti'
        this.fallingInterval = setInterval(() => {
            const item = document.createElement('div');
            item.classList.add('falling-item');

            if (type === 'flower') {
                item.classList.add('flower');
                item.textContent = ['🌸', '🌼', '🌺'][Math.floor(Math.random() * 3)];
            } else {
                item.classList.add('confetti');
                item.style.backgroundColor = ['#FFD700', '#FF6F61', '#81D4FA', '#A5D6A7'][Math.floor(Math.random() * 4)];
            }

            item.style.left = Math.random() * 100 + 'vw';
            item.style.animationDuration = (3 + Math.random() * 5) + 's';

            document.body.appendChild(item);

            // Cleanup
            setTimeout(() => item.remove(), 8000);
        }, 300); // Spawn rate
    },

    stopFallingEffect() {
        if (this.fallingInterval) {
            clearInterval(this.fallingInterval);
        }
        document.querySelectorAll('.falling-item').forEach(el => el.remove());
    },

    playSound(type) {
        if (!this.audioContext) return;

        try {
            const osc = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();

            osc.connect(gainNode);
            gainNode.connect(this.audioContext.destination);

            const now = this.audioContext.currentTime;

            if (type === 'click') {
                osc.frequency.setValueAtTime(600, now);
                osc.frequency.exponentialRampToValueAtTime(300, now + 0.1);
                gainNode.gain.setValueAtTime(0.3, now);
                gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
                osc.start(now);
                osc.stop(now + 0.1);
            } else if (type === 'pop') {
                osc.frequency.setValueAtTime(800, now);
                osc.frequency.exponentialRampToValueAtTime(100, now + 0.1);
                gainNode.gain.setValueAtTime(0.5, now);
                gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
                osc.start(now);
                osc.stop(now + 0.1);
            } else if (type === 'paper') {
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(100, now);
                gainNode.gain.setValueAtTime(0.2, now);
                gainNode.gain.linearRampToValueAtTime(0, now + 0.2);
                osc.start(now);
                osc.stop(now + 0.2);
            } else if (type === 'tada') {
                this.playNote(523.25, now, 0.1); // C5
                this.playNote(659.25, now + 0.1, 0.1); // E5
                this.playNote(783.99, now + 0.2, 0.3); // G5
            }
        } catch (e) {
            console.error("Audio error:", e);
        }
    },

    playNote(freq, time, duration) {
        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();
        osc.connect(gain);
        gain.connect(this.audioContext.destination);

        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.3, time);
        gain.gain.exponentialRampToValueAtTime(0.01, time + duration);

        osc.start(time);
        osc.stop(time + duration);
    },

    // --- FIREWORKS ---
    launchFireworks() {
        let duration = 8000; // Run for 8 seconds (Longer)
        let end = Date.now() + duration;

        let interval = setInterval(() => {
            if (Date.now() > end) {
                return clearInterval(interval);
            }

            // Random x, y near center/top
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * (window.innerHeight / 2);

            this.createFireworkExplosion(x, y);
            this.playSound('pop');
        }, 300); // Faster explosions (Denser)
    },

    createFireworkExplosion(x, y) {
        const colors = ['#ff0000', '#ffd700', '#ff6600', '#00ff00', '#00ffff', '#ff00ff', '#ffffff'];
        const particleCount = 60; // More particles (Bolder)

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('firework-particle');
            document.body.appendChild(particle);

            const color = colors[Math.floor(Math.random() * colors.length)];
            particle.style.backgroundColor = color;
            particle.style.color = color; // For box-shadow currentColor
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';

            // Random velocity & Spread
            const angle = Math.random() * Math.PI * 2;
            const velocity = 3 + Math.random() * 5; // Faster spread
            const tx = Math.cos(angle) * velocity * 150; // Wider radius
            const ty = Math.sin(angle) * velocity * 150;

            // Animate
            const animation = particle.animate([
                { transform: 'translate(0, 0) scale(1)', opacity: 1 },
                { transform: `translate(${tx}px, ${ty}px) scale(0)`, opacity: 0 }
            ], {
                duration: 1500 + Math.random() * 1500, // Longer life
                easing: 'cubic-bezier(0, .9, .57, 1)',
            });

            animation.onfinish = () => particle.remove();
        }
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});

// Remove Loading Screen when fully loaded
window.addEventListener('load', () => {
    const loader = document.getElementById('loading-screen');
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.classList.add('hidden'); // Use hidden class or remove
                loader.style.display = 'none';
            }, 500);
        }, 1500); // Display for at least 1.5s
    }
});
