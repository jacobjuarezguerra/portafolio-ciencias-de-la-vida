/**
 * Ciencias de la Vida - Portafolio JavaScript
 * Funcionalidades de interacción y navegación
 */

// Network Background Animation
(function() {
    const canvas = document.getElementById('network-bg');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;
    
    const config = {
        particleCount: 100,
        particleColor: 'rgba(1, 128, 1, ',
        lineColor: 'rgba(1, 128, 1, ',
        particleRadius: 4,
        lineWidth: 1.5,
        maxDistance: 180,
        speed: 0.5
    };
    
    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    function createParticles() {
        particles = [];
        for (let i = 0; i < config.particleCount; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * config.speed,
                vy: (Math.random() - 0.5) * config.speed
            });
        }
    }
    
    function drawParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw connections
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < config.maxDistance) {
                    const opacity = 1 - (dist / config.maxDistance);
                    ctx.beginPath();
                    ctx.strokeStyle = config.lineColor + (opacity * 0.7) + ')';
                    ctx.lineWidth = config.lineWidth;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
        
        // Draw particles
        for (const p of particles) {
            ctx.beginPath();
            ctx.fillStyle = config.particleColor + '1)';
            ctx.arc(p.x, p.y, config.particleRadius, 0, Math.PI * 2);
            ctx.fill();
        }
        
        // Update positions
        for (const p of particles) {
            p.x += p.vx;
            p.y += p.vy;
            
            if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
            if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        }
        
        animationId = requestAnimationFrame(drawParticles);
    }
    
    resize();
    createParticles();
    drawParticles();
    
    window.addEventListener('resize', function() {
        resize();
        createParticles();
    });
})();

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const sidebar = document.getElementById('sidebar');
    
    if (mobileMenuBtn && sidebar) {
        mobileMenuBtn.addEventListener('click', function() {
            sidebar.classList.toggle('open');
        });
        
        // Close sidebar when clicking outside on mobile
        document.addEventListener('click', function(event) {
            if (window.innerWidth <= 768) {
                if (!sidebar.contains(event.target) && !mobileMenuBtn.contains(event.target)) {
                    sidebar.classList.remove('open');
                }
            }
        });
    }
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // Image gallery lightbox effect
    const galleryImages = document.querySelectorAll('.corto-item img, .corto-lab-item img');
    galleryImages.forEach(img => {
        img.addEventListener('click', function() {
            if (this.src && !this.src.includes('undefined')) {
                openLightbox(this.src, this.alt);
            }
        });
    });
    
    // Lightbox functionality
    function openLightbox(src, alt) {
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-overlay"></div>
            <div class="lightbox-content">
                <img src="${src}" alt="${alt || 'Imagen'}">
                <button class="lightbox-close" aria-label="Cerrar">
                    <span class="material-symbols-outlined">close</span>
                </button>
            </div>
        `;
        
        document.body.appendChild(lightbox);
        document.body.style.overflow = 'hidden';
        
        // Close lightbox
        lightbox.querySelector('.lightbox-overlay').addEventListener('click', closeLightbox);
        lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
        
        function closeLightbox() {
            lightbox.remove();
            document.body.style.overflow = '';
        }
        
        // Close on Escape key
        document.addEventListener('keydown', function handler(e) {
            if (e.key === 'Escape') {
                closeLightbox();
                document.removeEventListener('keydown', handler);
            }
        });
    }
    
    // Add lightbox styles dynamically
    const lightboxStyles = document.createElement('style');
    lightboxStyles.textContent = `
        .lightbox {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 1000;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .lightbox-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            cursor: pointer;
        }
        .lightbox-content {
            position: relative;
            max-width: 90%;
            max-height: 90%;
            z-index: 1;
        }
        .lightbox-content img {
            max-width: 100%;
            max-height: 80vh;
            object-fit: contain;
            border-radius: 8px;
            box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5);
        }
        .lightbox-close {
            position: absolute;
            top: -40px;
            right: 0;
            background: none;
            border: none;
            color: white;
            cursor: pointer;
            padding: 8px;
            border-radius: 50%;
            transition: background-color 0.3s ease;
        }
        .lightbox-close:hover {
            background-color: rgba(255, 255, 255, 0.1);
        }
        .lightbox-close .material-symbols-outlined {
            font-size: 32px;
        }
    `;
    document.head.appendChild(lightboxStyles);
    
    // Handle responsive sidebar
    function handleResize() {
        if (window.innerWidth > 768 && sidebar) {
            sidebar.classList.remove('open');
        }
    }
    
    window.addEventListener('resize', handleResize);
    
    // PDF.js Thumbnail Rendering
    if (typeof pdfjsLib !== 'undefined') {
        pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        
        const pdfCanvases = document.querySelectorAll('.pdf-canvas[data-pdf]');
        
        pdfCanvases.forEach(canvas => {
            const pdfUrl = canvas.getAttribute('data-pdf');
            const container = canvas.parentElement;
            
            pdfjsLib.getDocument(pdfUrl).promise.then(pdf => {
                return pdf.getPage(1);
            }).then(page => {
                const context = canvas.getContext('2d');
                const containerWidth = container.clientWidth;
                const viewport = page.getViewport({ scale: 1 });
                const scale = containerWidth / viewport.width;
                const scaledViewport = page.getViewport({ scale: scale });
                
                canvas.width = scaledViewport.width;
                canvas.height = scaledViewport.height;
                
                page.render({
                    canvasContext: context,
                    viewport: scaledViewport
                });
            }).catch(error => {
                container.innerHTML = '<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;color:#94a3b8;"><span class="material-symbols-outlined" style="font-size:48px;">picture_as_pdf</span><p style="font-size:12px;margin-top:8px;">Vista previa no disponible</p></div>';
            });
        });
    }
});
