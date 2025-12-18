// JavaScript untuk interaktivitas website

document.addEventListener('DOMContentLoaded', function() {
    // Animasi scroll untuk cover page
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            window.scrollTo({
                top: window.innerHeight,
                behavior: 'smooth'
            });
        });
    }

    // Filter kategori untuk halaman edukasi
    const categoryBtns = document.querySelectorAll('.category-btn');
    const edukasiCards = document.querySelectorAll('.edukasi-card');
    
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            categoryBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const category = this.getAttribute('data-category');
            
            // Filter cards
            edukasiCards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-category') === category) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 100);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // Search functionality for edukasi page
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    
    if (searchInput && searchBtn) {
        searchBtn.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') performSearch();
        });
        
        function performSearch() {
            const searchTerm = searchInput.value.toLowerCase().trim();
            
            edukasiCards.forEach(card => {
                const title = card.querySelector('h3').textContent.toLowerCase();
                const content = card.querySelector('p').textContent.toLowerCase();
                
                if (title.includes(searchTerm) || content.includes(searchTerm)) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 100);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        }
    }

    // Pagination functionality
    const pageBtns = document.querySelectorAll('.page-btn');
    pageBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            pageBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Simulate page change (in a real app, this would load new content)
            const pageNum = this.textContent;
            if (!isNaN(pageNum)) {
                alert(`Loading page ${pageNum}... (This is a demo)`);
            }
        });
    });

    // Parallax effect for cover background elements
    const backgroundElements = document.querySelector('.background-elements');
    if (backgroundElements) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            const charts = document.querySelectorAll('.chart');
            const cryptoIcons = document.querySelectorAll('.crypto-icon');
            
            charts.forEach(chart => {
                chart.style.transform = `translateY(${rate * 0.3}px)`;
            });
            
            cryptoIcons.forEach(icon => {
                icon.style.transform = `translateY(${rate * 0.5}px)`;
            });
        });
    }

    // Smooth animations for cards on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all cards for animation
    document.querySelectorAll('.edukasi-card, .profile-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });

    // Add hover effect to profile image
    const profileImage = document.querySelector('.main-profile-image');
    if (profileImage) {
        profileImage.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05) rotate(5deg)';
        });
        
        profileImage.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    }

    // Theme toggle (optional feature)
    const themeToggle = document.createElement('button');
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    themeToggle.className = 'theme-toggle';
    themeToggle.style.position = 'fixed';
    themeToggle.style.bottom = '20px';
    themeToggle.style.right = '20px';
    themeToggle.style.zIndex = '1000';
    themeToggle.style.width = '50px';
    themeToggle.style.height = '50px';
    themeToggle.style.borderRadius = '50%';
    themeToggle.style.background = 'linear-gradient(45deg, #00d4ff, #0099ff)';
    themeToggle.style.color = 'white';
    themeToggle.style.border = 'none';
    themeToggle.style.cursor = 'pointer';
    themeToggle.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.2)';
    themeToggle.style.fontSize = '1.2rem';
    
    document.body.appendChild(themeToggle);
    
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-theme');
        const icon = this.querySelector('i');
        if (document.body.classList.contains('dark-theme')) {
            icon.className = 'fas fa-sun';
            // Add dark theme styles
            document.documentElement.style.setProperty('--bg-color', '#1a1a1a');
            document.documentElement.style.setProperty('--text-color', '#ffffff');
        } else {
            icon.className = 'fas fa-moon';
            // Remove dark theme styles
            document.documentElement.style.removeProperty('--bg-color');
            document.documentElement.style.removeProperty('--text-color');
        }
    });

    // Print current year in footer (if needed)
    const currentYear = new Date().getFullYear();
    const footer = document.createElement('footer');
    footer.style.textAlign = 'center';
    footer.style.padding = '20px';
    footer.style.color = '#666';
    footer.style.fontSize = '0.9rem';
    footer.innerHTML = `© ${currentYear} Edukasi Ekonomi & Kripto. All rights reserved.`;
    
    // Add footer to all pages except cover
    const pages = document.querySelectorAll('.page:not(#cover)');
    pages.forEach(page => {
        if (!page.querySelector('footer')) {
            page.appendChild(footer.cloneNode(true));
        }
    });
});

// Function to load more edukasi content (simulated)
function loadMoreContent() {
    const edukasiGrid = document.querySelector('.edukasi-grid');
    if (!edukasiGrid) return;
    
    // In a real application, this would fetch data from an API
    const newContent = [
        {
            category: "crypto",
            title: "Web3",
            content: "Evolusi internet generasi ketiga yang berbasis blockchain, bersifat terdesentralisasi, dan memberikan kendali penuh atas data kepada pengguna."
        },
        {
            category: "trading",
            title: "Volatility",
            content: "Ukuran seberapa besar harga suatu aset kripto naik atau turun dalam jangka waktu tertentu. Pasar kripto dikenal memiliki volatilitas yang sangat tinggi."
        },
        {
            category: "finance",
            title: "Market Cap",
            content: "Nilai total seluruh koin yang beredar. Dihitung dengan mengalikan harga satu koin dengan jumlah total koin yang ada di pasar."
        }
    ];
    
    newContent.forEach(item => {
        const card = document.createElement('div');
        card.className = 'edukasi-card';
        card.setAttribute('data-category', item.category);
        card.innerHTML = `
            <h3>${item.title} <span class="badge ${item.category === 'crypto' ? 'crypto' : item.category === 'trading' ? 'trading' : ''}">${item.category === 'crypto' ? 'Kripto' : item.category === 'trading' ? 'Trading' : item.category === 'economy' ? 'Ekonomi' : 'Keuangan'}</span></h3>
            <p>${item.content}</p>
        `;
        edukasiGrid.appendChild(card);
    });
    // Di dalam script.js, tambahkan fungsi pagination yang lebih baik:

function setupPagination() {
    const cardsPerPage = 12;
    const edukasiCards = document.querySelectorAll('.edukasi-card');
    const pageCount = Math.ceil(edukasiCards.length / cardsPerPage);
    
    // Hapus pagination lama jika ada
    const oldPagination = document.querySelector('.pagination');
    if (oldPagination) {
        oldPagination.innerHTML = '';
    }
    
    // Buat pagination baru
    for (let i = 1; i <= pageCount; i++) {
        const pageBtn = document.createElement('button');
        pageBtn.className = 'page-btn';
        pageBtn.textContent = i;
        pageBtn.addEventListener('click', function() {
            showPage(i, cardsPerPage, edukasiCards);
            
            // Update active button
            document.querySelectorAll('.page-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            this.classList.add('active');
        });
        
        if (oldPagination) {
            oldPagination.appendChild(pageBtn);
        }
    }
    
    // Set halaman pertama aktif
    if (pageCount > 0) {
        showPage(1, cardsPerPage, edukasiCards);
        document.querySelector('.page-btn')?.classList.add('active');
    }
}

function showPage(pageNumber, cardsPerPage, cards) {
    const startIndex = (pageNumber - 1) * cardsPerPage;
    const endIndex = startIndex + cardsPerPage;
    
    cards.forEach((card, index) => {
        if (index >= startIndex && index < endIndex) {
            card.style.display = 'block';
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 100);
        } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
                card.style.display = 'none';
            }, 300);
        }
    });
    
    // Scroll ke atas
    window.scrollTo({
        top: document.querySelector('.edukasi-grid').offsetTop - 100,
        behavior: 'smooth'
    });
}

// Panggil fungsi setup pagination saat halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
    // ... kode lainnya ...
    
    // Setup pagination
    setupPagination();
    
    // Update pagination saat filter berubah
    const categoryBtns = document.querySelectorAll('.category-btn');
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            setTimeout(setupPagination, 350); // Tunggu animasi selesai
        });
    });
});