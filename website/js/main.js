/* ============================================================
   思亿欧外贸快车 - 全站 JavaScript
   ============================================================ */

// ===== Header 滚动效果 =====
const header = document.getElementById('header');
if (header) {
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 50);
    });
}

// ===== 移动端菜单 =====
const mobileBtn = document.getElementById('mobileMenuBtn');
const mainNav = document.getElementById('mainNav');
if (mobileBtn && mainNav) {
    mobileBtn.addEventListener('click', () => {
        mainNav.classList.toggle('mobile-open');
        const isOpen = mainNav.classList.contains('mobile-open');
        mobileBtn.setAttribute('aria-expanded', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    });
    // 点击导航链接后关闭菜单
    mainNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('mobile-open');
            document.body.style.overflow = '';
        });
    });
}

// ===== FAQ 折叠展开 =====
document.querySelectorAll('.faq-q').forEach(q => {
    q.addEventListener('click', () => {
        const item = q.closest('.faq-item');
        const wasActive = item.classList.contains('active');
        document.querySelectorAll('.faq-item.active').forEach(i => i.classList.remove('active'));
        if (!wasActive) item.classList.add('active');
        const icon = q.querySelector('span');
        if (icon) icon.textContent = item.classList.contains('active') ? '−' : '+';
    });
});

// ===== 滚动动画（Intersection Observer）=====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// 添加 fade-in 动画
document.addEventListener('DOMContentLoaded', () => {
    const animatedEls = document.querySelectorAll(
        '.pain-card, .solution-card, .advantage-card, .honor-card, .case-card, .receipt-card, .flow-step, .banner-card'
    );
    animatedEls.forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(24px)';
        el.style.transition = `opacity 0.5s ease ${i * 0.06}s, transform 0.5s ease ${i * 0.06}s`;
        observer.observe(el);
    });
});

// 让元素变可见的样式
document.head.insertAdjacentHTML('beforeend', `
<style>
.pain-card.visible,.solution-card.visible,.advantage-card.visible,
.honor-card.visible,.case-card.visible,.receipt-card.visible,
.flow-step.visible,.banner-card.visible {
    opacity: 1 !important;
    transform: translateY(0) !important;
}
</style>
`);

// ===== 数字计数动画 =====
function animateCounter(el) {
    const target = parseFloat(el.getAttribute('data-target'));
    const duration = 1800;
    const step = target / (duration / 16);
    let current = 0;
    const isDecimal = target < 10 && target % 1 !== 0;
    const timer = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);
        if (current >= target) clearInterval(timer);
    }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.querySelectorAll('[data-target]').forEach(animateCounter);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.hero-stats, .counter-section').forEach(el => {
    counterObserver.observe(el);
});

// ===== 表单提交处理 =====
const ctaForms = document.querySelectorAll('.cta-form, .contact-form');
ctaForms.forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.textContent;
        btn.textContent = '提交中...';
        btn.disabled = true;
        // 模拟提交（替换为实际接口）
        setTimeout(() => {
            btn.textContent = '✅ 提交成功，我们将尽快联系您！';
            btn.style.background = '#10b981';
            form.querySelectorAll('input, select, textarea').forEach(el => el.value = '');
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
                btn.disabled = false;
            }, 4000);
        }, 1200);
    });
});

// ===== 平滑滚动 =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
        const target = document.querySelector(a.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ===== 当前页面导航高亮 =====
(function() {
    const path = window.location.pathname;
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') && path.includes(link.getAttribute('href').replace('../', ''))) {
            link.classList.add('active');
        }
    });
})();

// ===== 下拉菜单 hover 增强 =====
// 解决鼠标从导航项滑到下拉菜单时容易丢失 hover 的问题
(function() {
    let closeTimer = null;
    document.querySelectorAll('.nav-dropdown').forEach(dd => {
        dd.addEventListener('mouseenter', () => {
            clearTimeout(closeTimer);
            dd.querySelector('.dropdown-menu').style.display = 'block';
        });
        dd.addEventListener('mouseleave', () => {
            closeTimer = setTimeout(() => {
                dd.querySelector('.dropdown-menu').style.display = 'none';
            }, 250); // 250ms 关闭延迟，给用户足够时间移动鼠标
        });
    });
})();
