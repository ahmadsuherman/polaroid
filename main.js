// Ahmad Suherman Polaroid Gallery - Main JavaScript
class AhmadSuhermanGallery {
    constructor() {
        this.polaroids = [];
        this.isDragging = false;
        this.currentDrag = null;
        this.dragOffset = { x: 0, y: 0 };
        this.audioContext = null;
        this.ambientAudio = null;
        this.flipSound = null;
        this.isMuted = false;
        this.lastVolume = 0.3;
        
        // Polaroid data with percent-based relative coordinates for responsiveness
        this.polaroidData = [
            {
                id: 'web_programming_unpas',
                character: 'Web Programming Unpas',
                location: 'Bandung',
                image: 'resources/img/1.jpg',
                caption: 'Web Programming Unpas',
                description: 'The platform covers various topics such as programming languages, algorithms, data structures, and software development principles. It’s not just about writing code, but understanding how systems work and how to think like an engineer.',
                date: '',
                tags: ['Modern', 'Educational', 'Practical', 'Creative'],
                position: { xPercent: 15, yPercent: 20 },
                rotation: 5
            },
            {
                id: 'kelas_terbuka',
                character: 'Kelas Terbuka',
                location: 'Bandung',
                image: 'resources/img/2.jpg',
                caption: 'Kelas Terbuka',
                description: 'Kelas Terbuka provides open and accessible education for everyone. It fosters a community of learners who share knowledge and grow together.',
                date: '',
                tags: ['Open', 'Structured', 'Educational', 'Progressive'],
                position: { xPercent: 40, yPercent: 15 },
                rotation: -3
            },
            {
                id: 'programmer_zaman_now',
                character: 'Programmer Zaman Now',
                location: 'Bandung',
                image: 'resources/img/3.jpg',
                caption: 'Programmer Zaman Now',
                description: 'Programmer Zaman Now represents the modern coder, embracing new technologies and methodologies to solve complex problems efficiently.',
                date: '',
                tags: ['Modern', 'Practical', 'Efficient', 'Scalable'],
                position: { xPercent: 65, yPercent: 25 },
                rotation: 2
            },
            {
                id: 'erico_darmawan_handoyo',
                character: 'Erico Darmawan Handoyo',
                location: 'Bandung',
                image: 'resources/img/4.jpg',
                caption: 'Erico Darmawan Handoyo',
                description: 'Erico Darmawan Handoyo is known for his innovative contributions to the tech community. His work inspires many aspiring developers.',
                date: '',
                tags: ['Insightful', 'Practical', 'Modern', 'Impactful'],
                position: { xPercent: 20, yPercent: 45 },
                rotation: -4
            },
            {
                id: 'doddy_ferdiansyah',
                character: 'Doddy Ferdiansyah',
                location: 'Bandung',
                image: 'resources/img/5.jpg',
                caption: 'Doddy Ferdiansyah',
                description: 'The platform explores front-end design, interactivity, and development best practices. It’s not just about writing code — it’s about crafting experiences that work smoothly and look great.',
                date: '',
                tags: ['Friendly', 'Practical', 'Creative', 'Modern'],
                position: { xPercent: 50, yPercent: 40 },
                rotation: 6
            },
            {
                id: 'fini_charisa',
                character: 'Fini Charisa',
                location: 'Bandung',
                image: 'resources/img/6.jpg',
                caption: 'Fini Charisa',
                description: 'Fini Charisa is a tech and creative education channel that shares practical programming knowledge, design insights, and real-world development experiences in a simple and relatable way.',
                date: '',
                tags: ['Creative', 'Friendly', 'Practical', 'Inspirational'],
                position: { xPercent: 75, yPercent: 35 },
                rotation: -2
            },
        ];
        
        this.init();
    }
    
    async init() {
        // Wait for page load
        window.addEventListener('load', async () => {
            // Hide loading screen
            setTimeout(() => {
                document.getElementById('loadingScreen').classList.add('hidden');
            }, 1000);
            
            // Initialize audio
            this.initAudio();
            
            // Create polaroids
            this.createPolaroids();
            
            // Initialize physics
            this.initPhysics();
            
            // Setup controls
            this.setupControls();
            
            // Initialize particles
            this.initParticles();
            
            // Start ambient audio
            this.startAmbientAudio();

            // Handle window resize for responsiveness
            window.addEventListener('resize', () => this.handleResize());
        });
    }

    handleResize() {
        this.polaroids.forEach(p => {
            const data = p.data;
            const container = document.getElementById('polaroidContainer');
            const containerRect = container.getBoundingClientRect();
            
            // Calculate new positions based on percentages
            const x = (data.position.xPercent / 100) * (containerRect.width - 200);
            const y = (data.position.yPercent / 100) * (containerRect.height - 240);
            
            anime({
                targets: p.element,
                left: x,
                top: y,
                duration: 500,
                easing: 'easeOutQuad'
            });
        });
    }
    
    initAudio() {
        this.ambientAudio = document.getElementById('ambientAudio');
        this.flipSound = document.getElementById('flipSound');
        
        // Set initial volume
        this.ambientAudio.volume = 0.3;
        
        // Volume control
        const volumeSlider = document.getElementById('volumeSlider');
        const muteBtn = document.getElementById('muteBtn');

        volumeSlider.addEventListener('input', (e) => {
            const val = e.target.value / 100;
            this.ambientAudio.volume = val;
            this.lastVolume = val;
            if (val > 0) {
                this.isMuted = false;
                muteBtn.textContent = '🔊';
            } else {
                this.isMuted = true;
                muteBtn.textContent = '🔇';
            }
        });

        muteBtn.addEventListener('click', () => {
            this.isMuted = !this.isMuted;
            if (this.isMuted) {
                this.ambientAudio.volume = 0;
                muteBtn.textContent = '🔇';
                volumeSlider.value = 0;
            } else {
                const vol = this.lastVolume > 0 ? this.lastVolume : 0.3;
                this.ambientAudio.volume = vol;
                muteBtn.textContent = '🔊';
                volumeSlider.value = vol * 100;
            }
        });
    }
    
    startAmbientAudio() {
        // Start playing ambient audio (requires user interaction first)
        document.addEventListener('click', () => {
            if (this.ambientAudio.paused) {
                this.ambientAudio.play().catch(e => console.log('Audio play failed:', e));
            }
        }, { once: true });
    }
    
    createPolaroids() {
        const container = document.getElementById('polaroidContainer');
        const containerRect = container.getBoundingClientRect();
        
        this.polaroidData.forEach((data, index) => {
            const polaroid = document.createElement('div');
            polaroid.className = 'polaroid';
            polaroid.id = data.id;
            
            // Calculate initial positions based on percentages
            const x = (data.position.xPercent / 100) * (containerRect.width - 200);
            const y = (data.position.yPercent / 100) * (containerRect.height - 240);
            
            polaroid.style.left = x + 'px';
            polaroid.style.top = y + 'px';
            polaroid.style.transform = `rotate(${data.rotation}deg)`;
            polaroid.style.zIndex = index + 1;
            
            polaroid.innerHTML = `
                <div class="polaroid-front">
                    <img src="${data.image}" alt="${data.character}" class="photo-image" loading="lazy">
                    <div class="photo-caption">${data.caption}</div>
                </div>
                <div class="polaroid-back">
                    <div class="photo-description handwritten">${data.description}</div>
                    <div class="photo-date">${data.date}</div>
                </div>
            `;
            
            // Add event listeners
            polaroid.addEventListener('click', (e) => this.flipPolaroid(e, polaroid, data));
            polaroid.addEventListener('mousedown', (e) => this.startDrag(e, polaroid));
            polaroid.addEventListener('touchstart', (e) => this.startDrag(e, polaroid));
            
            container.appendChild(polaroid);
            this.polaroids.push({ element: polaroid, data: data });
        });
        
        // Animate polaroids in
        anime({
            targets: '.polaroid',
            opacity: [0, 1],
            scale: [0.8, 1],
            rotate: (el, i) => this.polaroidData[i].rotation,
            duration: 800,
            delay: anime.stagger(100),
            easing: 'easeOutElastic(1, .8)'
        });
    }
    
    flipPolaroid(event, polaroid, data) {
        event.stopPropagation();
        
        // Don't flip if dragging
        if (this.isDragging) return;
        
        // Play flip sound
        this.flipSound.currentTime = 0;
        this.flipSound.play().catch(e => console.log('Sound play failed:', e));
        
        const isFlipped = polaroid.classList.contains('flipped');
        
        if (isFlipped) {
            polaroid.classList.remove('flipped');
            anime({
                targets: polaroid,
                rotateY: 0,
                duration: 600,
                easing: 'easeInOutQuad'
            });
        } else {
            polaroid.classList.add('flipped');
            anime({
                targets: polaroid,
                rotateY: 180,
                duration: 600,
                easing: 'easeInOutQuad'
            });
        }
        
        // Bring to front
        this.bringToFront(polaroid);
    }
    
    startDrag(event, polaroid) {
        event.preventDefault();
        
        this.isDragging = true;
        this.currentDrag = polaroid;
        
        const rect = polaroid.getBoundingClientRect();
        const clientX = event.clientX || event.touches[0].clientX;
        const clientY = event.clientY || event.touches[0].clientY;
        
        this.dragOffset.x = clientX - rect.left;
        this.dragOffset.y = clientY - rect.top;
        
        polaroid.style.cursor = 'grabbing';
        polaroid.style.zIndex = 1000;
        
        // Add move and end event listeners
        document.addEventListener('mousemove', this.drag.bind(this));
        document.addEventListener('mouseup', this.endDrag.bind(this));
        document.addEventListener('touchmove', this.drag.bind(this));
        document.addEventListener('touchend', this.endDrag.bind(this));
    }
    
    drag(event) {
        if (!this.isDragging || !this.currentDrag) return;
        
        event.preventDefault();
        
        const clientX = event.clientX || event.touches[0].clientX;
        const clientY = event.clientY || event.touches[0].clientY;
        
        const x = clientX - this.dragOffset.x;
        const y = clientY - this.dragOffset.y;
        
        this.currentDrag.style.left = x + 'px';
        this.currentDrag.style.top = y + 'px';
        
        // Add slight rotation during drag
        const rotation = Math.random() * 4 - 2;
        this.currentDrag.style.transform = `rotate(${rotation}deg)`;
    }
    
    endDrag() {
        if (!this.isDragging || !this.currentDrag) return;
        
        this.isDragging = false;
        this.currentDrag.style.cursor = 'pointer';
        
        // Reset rotation to original
        const data = this.polaroidData.find(p => p.id === this.currentDrag.id);
        if (data) {
            this.currentDrag.style.transform = `rotate(${data.rotation}deg)`;
        }
        
        this.currentDrag = null;
        
        // Remove event listeners
        document.removeEventListener('mousemove', this.drag.bind(this));
        document.removeEventListener('mouseup', this.endDrag.bind(this));
        document.removeEventListener('touchmove', this.drag.bind(this));
        document.removeEventListener('touchend', this.endDrag.bind(this));
    }
    
    bringToFront(polaroid) {
        // Find current max z-index
        const maxZIndex = Math.max(...this.polaroids.map(p => 
            parseInt(p.element.style.zIndex) || 0
        ));
        
        polaroid.style.zIndex = maxZIndex + 1;
    }
    
    initPhysics() {
        // Initialize Matter.js for collision detection
        const Engine = Matter.Engine;
        const World = Matter.World;
        const Bodies = Matter.Bodies;
        
        this.engine = Engine.create();
        this.world = this.engine.world;
        
        // Create boundaries (invisible walls)
        const container = document.getElementById('polaroidContainer');
        const width = window.innerWidth;
        const height = window.innerHeight;
        
        const boundaries = [
            Bodies.rectangle(width/2, -25, width, 50, { isStatic: true }), // Top
            Bodies.rectangle(width/2, height + 25, width, 50, { isStatic: true }), // Bottom
            Bodies.rectangle(-25, height/2, 50, height, { isStatic: true }), // Left
            Bodies.rectangle(width + 25, height/2, 50, height, { isStatic: true }) // Right
        ];
        
        World.add(this.world, boundaries);
        
        // Start physics engine
        Engine.run(this.engine);
    }
    
    setupControls() {
        // Shuffle button
        document.getElementById('shuffleBtn').addEventListener('click', () => {
            this.shufflePolaroids();
        });
        
        // Grid button
        document.getElementById('gridBtn').addEventListener('click', () => {
            this.arrangeInGrid();
        });
        
        // Stack button
        document.getElementById('stackBtn').addEventListener('click', () => {
            this.stackPolaroids();
        });
        
        // Timeline button
        document.getElementById('timelineBtn').addEventListener('click', () => {
            this.arrangeInTimeline();
        });
    }
    
    shufflePolaroids() {
        const container = document.getElementById('polaroidContainer');
        const containerRect = container.getBoundingClientRect();
        const isMobile = window.innerWidth <= 768;
        const pWidth = isMobile ? 160 : 200;
        const pHeight = isMobile ? 200 : 240;
        
        this.polaroids.forEach((polaroid, index) => {
            const randomX = Math.random() * (containerRect.width - pWidth);
            const randomY = Math.random() * (containerRect.height - pHeight - 100) + 100;
            const randomRotation = Math.random() * 20 - 10;
            
            anime({
                targets: polaroid.element,
                left: randomX,
                top: randomY,
                rotate: randomRotation,
                duration: 800,
                delay: index * 50,
                easing: 'easeOutElastic(1, .8)'
            });
        });
    }
    
    arrangeInGrid() {
        const cols = 4;
        const spacing = 220;
        const startX = 100;
        const startY = 150;

        this.polaroids.forEach((polaroid, index) => {
            const col = index % cols;
            const row = Math.floor(index / cols);
            const x = startX + col * spacing;
            const y = startY + row * (spacing + 20);
            
            anime({
                targets: polaroid.element,
                left: x,
                top: y,
                rotate: 0,
                duration: 600,
                delay: index * 100,
                easing: 'easeOutQuad'
            });
        });
    }
    
    stackPolaroids() {
        const stackX = window.innerWidth / 2 - 100;
        const stackY = window.innerHeight / 2 - 120;
        
        this.polaroids.forEach((polaroid, index) => {
            const offsetX = (Math.random() - 0.5) * 20;
            const offsetY = index * 3;
            const rotation = (Math.random() - 0.5) * 10;
            
            anime({
                targets: polaroid.element,
                left: stackX + offsetX,
                top: stackY + offsetY,
                rotate: rotation,
                duration: 600,
                delay: index * 50,
                easing: 'easeOutQuad'
            });
        });
    }
    
    arrangeInTimeline() {
        const startX = 50;
        const startY = window.innerHeight / 2;
        const spacing = 180;
        
        this.polaroids.forEach((polaroid, index) => {
            const x = startX + index * spacing;
            const y = startY + Math.sin(index * 0.5) * 30;
            const rotation = Math.sin(index * 0.3) * 5;
            
            anime({
                targets: polaroid.element,
                left: x,
                top: y,
                rotate: rotation,
                duration: 600,
                delay: index * 80,
                easing: 'easeOutQuad'
            });
        });
    }
    
    initParticles() {
        // Simple particle system using p5.js
        const particleContainer = document.getElementById('particleContainer');
        
        // Create floating dust particles
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.width = '2px';
            particle.style.height = '2px';
            particle.style.background = 'rgba(212, 175, 55, 0.3)';
            particle.style.borderRadius = '50%';
            particle.style.pointerEvents = 'none';
            
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight;
            
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            
            particleContainer.appendChild(particle);
            
            // Animate particle
            anime({
                targets: particle,
                translateY: -100,
                translateX: Math.random() * 100 - 50,
                opacity: [0, 0.6, 0],
                duration: Math.random() * 10000 + 5000,
                loop: true,
                easing: 'linear'
            });
        }
    }
}

// Initialize gallery when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new AhmadSuhermanGallery();
});

// Handle window resize
window.addEventListener('resize', () => {
    // Recalculate positions if needed
    console.log('Window resized - consider implementing responsive adjustments');
});

// Add some easter eggs for true Ahmad Suherman fans
const konamiCode = [];
const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.keyCode);
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        // Easter egg activated!
        document.body.style.filter = 'hue-rotate(180deg) invert(1)';
        setTimeout(() => {
            document.body.style.filter = 'none';
        }, 3000);
        
        // Show special message
        const message = document.createElement('div');
        message.innerHTML = '🕷️ You rang? 🕷️';
        message.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(26, 26, 26, 0.95);
            color: #d4af37;
            padding: 20px 40px;
            border-radius: 10px;
            font-size: 24px;
            font-family: 'Playfair Display', serif;
            z-index: 10000;
            border: 2px solid #d4af37;
        `;
        document.body.appendChild(message);
        
        setTimeout(() => {
            message.remove();
        }, 2000);
    }
});