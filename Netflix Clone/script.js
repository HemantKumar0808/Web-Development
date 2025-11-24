// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Row scrolling functionality
function initializeScroll() {
    document.querySelectorAll('.row-content').forEach((rowContent) => {
        // Skip if already initialized
        if (rowContent.dataset.initialized === 'true') return;
        rowContent.dataset.initialized = 'true';
        const rowNum = rowContent.getAttribute('data-row');
        const scrollRightBtn = document.querySelector(`.scroll-right[data-row="${rowNum}"]`);
        const scrollLeftBtn = document.querySelector(`.scroll-left[data-row="${rowNum}"]`);
        const row = rowContent.closest('.row');
        
        // Function to update button visibility
        function updateScrollButtons() {
            const scrollLeft = rowContent.scrollLeft;
            const maxScroll = rowContent.scrollWidth - rowContent.clientWidth;
            
            // Show/hide left button
            if (scrollLeft > 10) {
                if (scrollLeftBtn) scrollLeftBtn.style.display = 'flex';
            } else {
                if (scrollLeftBtn) scrollLeftBtn.style.display = 'none';
            }
            
            // Show/hide right button
            if (scrollLeft >= maxScroll - 10) {
                if (scrollRightBtn) scrollRightBtn.style.display = 'none';
            } else {
                if (scrollRightBtn) scrollRightBtn.style.display = 'flex';
            }
        }
        
        // Initial check
        updateScrollButtons();
        
        // Right scroll
        if (scrollRightBtn) {
            scrollRightBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const scrollAmount = rowContent.clientWidth * 0.75;
                rowContent.scrollBy({
                    left: scrollAmount,
                    behavior: 'smooth'
                });
            });
        }
        
        // Left scroll
        if (scrollLeftBtn) {
            scrollLeftBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const scrollAmount = rowContent.clientWidth * 0.75;
                rowContent.scrollBy({
                    left: -scrollAmount,
                    behavior: 'smooth'
                });
            });
        }
        
        // Update button visibility on scroll
        rowContent.addEventListener('scroll', updateScrollButtons);
        
        // Update on resize
        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(updateScrollButtons, 250);
        });
        
        // Mouse wheel horizontal scroll (only when hovering over row)
        rowContent.addEventListener('wheel', (e) => {
            if (e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
                e.preventDefault();
                rowContent.scrollLeft += e.deltaX || e.deltaY;
            }
        }, { passive: false });
    });
}

// Initialize on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeScroll);
} else {
    // DOM already loaded
    initializeScroll();
}

// Re-initialize after images load to get correct scroll widths
window.addEventListener('load', () => {
    setTimeout(() => {
        scrollInitialized = false;
        initializeScroll();
    }, 100);
});

// Content card hover effects with delay
document.querySelectorAll('.content-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'transform 0.3s ease, z-index 0.3s ease';
    });
    
    card.addEventListener('click', function() {
        const overlay = this.querySelector('.card-overlay');
        const title = overlay.querySelector('h3').textContent;
        alert(`You clicked on: ${title}`);
    });
    
    // Handle image load errors
    const img = card.querySelector('img');
    if (img) {
        img.addEventListener('error', function() {
            this.src = 'https://via.placeholder.com/300x450/141414/FFFFFF?text=Poster';
            this.alt = 'Poster not available';
        });
    }
});

// Play button functionality
document.querySelector('.btn-play')?.addEventListener('click', () => {
    alert('Play button clicked! This would start playing the featured content.');
});

// Info button functionality
document.querySelector('.btn-info')?.addEventListener('click', () => {
    alert('More Info button clicked! This would show more details about the featured content.');
});

// Search button functionality
document.querySelector('.search-btn')?.addEventListener('click', () => {
    const searchTerm = prompt('Search for movies or TV shows:');
    if (searchTerm) {
        alert(`Searching for: ${searchTerm}`);
        // In a real app, this would trigger a search API call
    }
});

// Profile icon functionality
document.querySelector('.profile-icon')?.addEventListener('click', () => {
    alert('Profile menu would open here.');
});

// Navigation link functionality
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        // Remove active class from all links
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        // Add active class to clicked link
        link.classList.add('active');
        
        // Scroll to relevant section (if exists)
        const section = link.textContent.toLowerCase().replace(/\s+/g, '-');
        console.log(`Navigating to: ${section}`);
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Intersection Observer for fade-in animations on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all rows
document.querySelectorAll('.row').forEach(row => {
    row.style.opacity = '0';
    row.style.transform = 'translateY(20px)';
    row.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(row);
});

// Keyboard navigation (arrow keys for horizontal scrolling)
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const focusedRow = document.activeElement.closest('.row-content');
        if (focusedRow) {
            e.preventDefault();
            const scrollAmount = focusedRow.clientWidth * 0.8;
            if (e.key === 'ArrowRight') {
                focusedRow.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            } else {
                focusedRow.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
            }
        }
    }
});

// Initialize on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeScroll);
} else {
    // DOM already loaded
    initializeScroll();
}

// Re-initialize after images load to get correct scroll widths
window.addEventListener('load', () => {
    setTimeout(() => {
        // Reset initialization flags and re-init
        document.querySelectorAll('.row-content').forEach(rowContent => {
            rowContent.dataset.initialized = 'false';
        });
        initializeScroll();
    }, 100);
});

console.log('Netflix Clone loaded successfully!');

