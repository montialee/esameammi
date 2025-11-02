// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Highlight the section briefly
            highlightSection(target);
        }
    });
});

// Cross-Reference Links
document.querySelectorAll('.ref-link').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('data-target');
        const target = document.querySelector(targetId);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Highlight the referenced section
            highlightSection(target);
        }
    });
});

// Quick Links
document.querySelectorAll('.quick-link-item').forEach(item => {
    item.addEventListener('click', function () {
        const targetId = this.getAttribute('data-target');
        const target = document.querySelector(targetId);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            highlightSection(target);
        }
    });
});

// Highlight Section Function
function highlightSection(element) {
    element.style.transition = 'background-color 0.5s ease';
    const originalBg = element.style.backgroundColor;
    element.style.backgroundColor = '#fff9c4';

    setTimeout(() => {
        element.style.backgroundColor = originalBg;
    }, 1500);
}

// Search Functionality
const searchBox = document.getElementById('searchBox');
let searchTimeout;

searchBox.addEventListener('input', function () {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        performSearch(this.value.toLowerCase());
    }, 300);
});

function performSearch(query) {
    // Remove previous highlights
    removeHighlights();

    if (query.length < 2) {
        return;
    }

    const sections = document.querySelectorAll('.subsection, .content-section');
    let firstMatch = null;

    sections.forEach(section => {
        const text = section.textContent.toLowerCase();

        if (text.includes(query)) {
            // Highlight matching text
            highlightText(section, query);

            if (!firstMatch) {
                firstMatch = section;
            }
        }
    });

    // Scroll to first match
    if (firstMatch) {
        firstMatch.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

function highlightText(element, query) {
    const walker = document.createTreeWalker(
        element,
        NodeFilter.SHOW_TEXT,
        null,
        false
    );

    const nodesToReplace = [];
    let node;

    while (node = walker.nextNode()) {
        if (node.parentElement.tagName !== 'SCRIPT' &&
            node.parentElement.tagName !== 'STYLE' &&
            !node.parentElement.classList.contains('highlight')) {

            const text = node.textContent.toLowerCase();
            if (text.includes(query)) {
                nodesToReplace.push(node);
            }
        }
    }

    nodesToReplace.forEach(node => {
        const regex = new RegExp(`(${query})`, 'gi');
        const newHTML = node.textContent.replace(regex, '<span class="highlight">$1</span>');

        if (newHTML !== node.textContent) {
            const span = document.createElement('span');
            span.innerHTML = newHTML;
            node.parentElement.replaceChild(span, node);
        }
    });
}

function removeHighlights() {
    document.querySelectorAll('.highlight').forEach(highlight => {
        const parent = highlight.parentElement;
        parent.replaceChild(document.createTextNode(highlight.textContent), highlight);
        parent.normalize();
    });
}

// Back to Top Button
const backToTopButton = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopButton.classList.add('show');
    } else {
        backToTopButton.classList.remove('show');
    }
});

backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Active Navigation Link Highlighting
const sections = document.querySelectorAll('.content-section, .subsection');
const navLinks = document.querySelectorAll('.nav-menu a');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (window.pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Mobile Menu Toggle
if (window.innerWidth <= 768) {
    const sidebar = document.getElementById('sidebar');

    document.body.addEventListener('click', (e) => {
        // Check if clicked on the mobile menu icon (pseudo-element area)
        if (e.clientX < 60 && e.clientY < 60) {
            sidebar.classList.toggle('active');
        }
        // Close sidebar when clicking on content
        else if (!sidebar.contains(e.target) && sidebar.classList.contains('active')) {
            sidebar.classList.remove('active');
        }
    });

    // Close sidebar when clicking on a nav link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            sidebar.classList.remove('active');
        });
    });
}

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    // ESC to clear search
    if (e.key === 'Escape') {
        searchBox.value = '';
        removeHighlights();
    }

    // Ctrl/Cmd + K to focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchBox.focus();
    }
});

// Copy Code Functionality
document.querySelectorAll('.command-box code, code').forEach(codeBlock => {
    codeBlock.style.cursor = 'pointer';
    codeBlock.title = 'Clicca per copiare';

    codeBlock.addEventListener('click', function () {
        const text = this.textContent;
        navigator.clipboard.writeText(text).then(() => {
            // Visual feedback
            const originalText = this.textContent;
            this.textContent = '✓ Copiato!';
            setTimeout(() => {
                this.textContent = originalText;
            }, 1000);
        }).catch(err => {
            console.error('Errore durante la copia:', err);
        });
    });
});

// Add active class style for navigation
const style = document.createElement('style');
style.textContent = `
    .nav-menu a.active {
        background: rgba(52, 152, 219, 0.3) !important;
        border-left: 3px solid #3498db;
        color: white !important;
    }
`;
document.head.appendChild(style);

// Print Function
function printGuide() {
    window.print();
}

// Add keyboard shortcut for printing (Ctrl/Cmd + P is default, but we can add custom)
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
        // Let browser handle default print
    }
});

// Enhanced Tooltip for Reference Links
document.querySelectorAll('.ref-link').forEach(link => {
    link.addEventListener('mouseenter', function (e) {
        const targetId = this.getAttribute('data-target');
        const target = document.querySelector(targetId);

        if (target) {
            const tooltip = document.createElement('div');
            tooltip.className = 'custom-tooltip';
            tooltip.textContent = getPreviewText(target);
            tooltip.style.cssText = `
                position: fixed;
                background: #2c3e50;
                color: white;
                padding: 8px 12px;
                border-radius: 6px;
                font-size: 12px;
                max-width: 250px;
                z-index: 10000;
                pointer-events: none;
                box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            `;

            document.body.appendChild(tooltip);

            const rect = this.getBoundingClientRect();
            tooltip.style.left = rect.left + 'px';
            tooltip.style.top = (rect.bottom + 5) + 'px';

            this._tooltip = tooltip;
        }
    });

    link.addEventListener('mouseleave', function () {
        if (this._tooltip) {
            this._tooltip.remove();
            this._tooltip = null;
        }
    });
});

function getPreviewText(element) {
    let text = '';
    const heading = element.querySelector('h2, h3, h4');
    if (heading) {
        text = heading.textContent;
    } else {
        text = element.textContent.substring(0, 100) + '...';
    }
    return text;
}

// Local Storage for Scroll Position (Optional - Resume Reading)
window.addEventListener('beforeunload', () => {
    localStorage.setItem('scrollPosition', window.pageYOffset);
});

window.addEventListener('load', () => {
    const savedPosition = localStorage.getItem('scrollPosition');
    if (savedPosition) {
        // Ask user if they want to resume
        const resume = confirm('Vuoi continuare da dove avevi lasciato?');
        if (resume) {
            window.scrollTo(0, parseInt(savedPosition));
        } else {
            localStorage.removeItem('scrollPosition');
        }
    }
});

// Section Progress Tracker
function updateProgress() {
    const sections = document.querySelectorAll('.content-section');
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;
    const scrollTop = window.pageYOffset;

    const progress = (scrollTop / (documentHeight - windowHeight)) * 100;

    // You could add a progress bar here if desired
    // For now, we'll just log it
    // console.log(`Progress: ${progress.toFixed(2)}%`);
}

window.addEventListener('scroll', updateProgress);

// Initialize
console.log('Guida Esame - Website loaded successfully!');
console.log('Shortcuts:');
console.log('- Ctrl/Cmd + K: Focus search');
console.log('- ESC: Clear search');
console.log('- Click on code blocks to copy');
