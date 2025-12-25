// AOS 動畫庫 - 本地簡化版 JavaScript

(function() {
    'use strict';

    // AOS 配置預設值
    let aosConfig = {
        duration: 1000,
        once: true,
        offset: 100,
        delay: 0
    };

    // 初始化 AOS
    function init(config) {
        if (config) {
            aosConfig = { ...aosConfig, ...config };
        }
        
        // 設定所有 AOS 元素
        const aosElements = document.querySelectorAll('[data-aos]');
        
        // 建立 Intersection Observer
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        // 添加動畫類別
                        entry.target.classList.add('aos-animate');
                        
                        // 如果設定為 once，則停止觀察
                        if (aosConfig.once) {
                            observer.unobserve(entry.target);
                        }
                    } else if (!aosConfig.once) {
                        // 如果不是 once，則移除動畫類別
                        entry.target.classList.remove('aos-animate');
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: `0px 0px -${aosConfig.offset}px 0px`
            }
        );

        // 觀察所有 AOS 元素
        aosElements.forEach((element) => {
            // 設定過渡時間
            const duration = element.getAttribute('data-aos-duration') || aosConfig.duration;
            element.style.transitionDuration = `${duration}ms`;
            
            // 設定延遲
            const delay = element.getAttribute('data-aos-delay') || 0;
            if (delay) {
                element.style.transitionDelay = `${delay}ms`;
            }
            
            observer.observe(element);
        });
    }

    // 刷新 AOS（重新計算元素位置）
    function refresh() {
        init(aosConfig);
    }

    // 暴露 AOS 物件到全域
    window.AOS = {
        init: init,
        refresh: refresh
    };

    // 頁面載入完成後自動初始化
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            init();
        });
    } else {
        init();
    }

})();
