// =======================================
// 等待 DOM 完全載入後再執行
// =======================================
document.addEventListener('DOMContentLoaded', function() {
    
    // 初始化 AOS 動畫庫
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100
        });
    }

    // =======================================
    // 導覽列控制
    // =======================================
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const allNavLinks = document.querySelectorAll('.nav-link');

// 滾動時改變導覽列背景
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = '#ffffff';
    }
});

// 漢堡選單切換
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// 點擊導覽連結時關閉選單
allNavLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// 點擊選單外部關閉選單
document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target)) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    }
});

// =======================================
// 平滑滾動
// =======================================
allNavLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 70; // 70px 為導覽列高度
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// =======================================
// 數字動畫計數器
// =======================================
const countUpAnimation = () => {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        const duration = 2000; // 動畫持續時間（毫秒）
        const increment = target / (duration / 16); // 每幀增加的數值
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target + '+';
            }
        };
        
        // 檢查元素是否在視窗內
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(counter);
    });
};

// 執行數字計數器動畫
countUpAnimation();

// =======================================
// 聯絡表單處理 (Formspree 整合)
// =======================================
const contactForm = document.querySelector('.contact-form');
const formStatus = document.querySelector('.form-status');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        
        // 顯示載入狀態
        submitButton.textContent = '發送中...';
        submitButton.disabled = true;
        
        try {
            // 發送到 Formspree
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: new FormData(contactForm),
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                // 成功
                if (formStatus) {
                    formStatus.style.display = 'block';
                    formStatus.style.color = '#10b981';
                    formStatus.textContent = '✓ 訊息已成功發送！我們會盡快與您聯繫。';
                }
                contactForm.reset();
                
                // 3 秒後隱藏訊息
                setTimeout(() => {
                    if (formStatus) formStatus.style.display = 'none';
                }, 5000);
            } else {
                throw new Error('表單提交失敗');
            }
        } catch (error) {
            // 錯誤處理
            if (formStatus) {
                formStatus.style.display = 'block';
                formStatus.style.color = '#ef4444';
                formStatus.textContent = '✗ 發送失敗，請稍後再試或直接聯絡我們：weilight1225@gmail.com';
            }
        } finally {
            // 恢復按鈕
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }
    });
}

// =======================================
// 主動高亮當前區塊的導覽連結
// =======================================
const sections = document.querySelectorAll('section, header');

const highlightNavLink = () => {
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    allNavLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
};

window.addEventListener('scroll', highlightNavLink);

// =======================================
// 作品集圖片懶加載
// =======================================
const portfolioImages = document.querySelectorAll('.portfolio-image img');

const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.src; // 觸發圖片加載
            observer.unobserve(img);
        }
    });
}, {
    rootMargin: '50px'
});

portfolioImages.forEach(img => {
    imageObserver.observe(img);
});

// =======================================
// 回到頂部按鈕（選用）
// =======================================
const createBackToTopButton = () => {
    const button = document.createElement('button');
    button.innerHTML = '<i class="fas fa-arrow-up"></i>';
    button.className = 'back-to-top';
    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #6366f1, #8b5cf6);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 999;
        font-size: 1.2rem;
        box-shadow: 0 5px 15px rgba(99, 102, 241, 0.3);
    `;
    
    document.body.appendChild(button);
    
    // 顯示/隱藏按鈕
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            button.style.opacity = '1';
            button.style.visibility = 'visible';
        } else {
            button.style.opacity = '0';
            button.style.visibility = 'hidden';
        }
    });
    
    // 點擊回到頂部
    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // 懸停效果
    button.addEventListener('mouseenter', () => {
        button.style.transform = 'translateY(-5px)';
        button.style.boxShadow = '0 10px 25px rgba(99, 102, 241, 0.4)';
    });
    
    button.addEventListener('mouseleave', () => {
        button.style.transform = 'translateY(0)';
        button.style.boxShadow = '0 5px 15px rgba(99, 102, 241, 0.3)';
    });
};

// =======================================
// 頁面加載完成後執行
// =======================================
window.addEventListener('load', () => {
    // 移除加載動畫（如果有的話）
    document.body.classList.add('loaded');
});

// =======================================
// 滾動進度條（選用）
// =======================================
const createScrollProgress = () => {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(to right, #6366f1, #8b5cf6);
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
};

// 創建滾動進度條
createScrollProgress();

// 執行數字計數器動畫
countUpAnimation();

// 初始化當前導覽連結高亮
highlightNavLink();

}); // DOMContentLoaded 結束

// =======================================
// Console 訊息
// =======================================
console.log('%c🎨 W & L Studio 微光工作室', 'font-size: 20px; font-weight: bold; color: #6366f1;');
console.log('%c歡迎來到 W & L Studio 微光工作室官方網站！', 'font-size: 14px; color: #8b5cf6;');
console.log('%c如有任何問題，歡迎聯絡我們：weilight1225@gmail.com', 'font-size: 12px; color: #64748b;');
