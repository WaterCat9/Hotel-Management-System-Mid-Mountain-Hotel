'use strict';

window.appPages = window.appPages || {};

window.appPages.landing = (function () {
  // 调整选择器匹配酒店页面的核心元素
  const REVEAL_SELECTORS = '.hero-container, .product-card';
  const REVEAL_ANIMATION_CLASSES = ['fade-in', 'slide-up', 'scale-in'];
  const REVEAL_DELAY_CLASSES = [
    'delay-0',
    'delay-100',
    'delay-200',
    'delay-300',
    'delay-400',
    'delay-500',
    'delay-600',
    'delay-700',
    'delay-800'
  ];
  const REVEAL_STATE_CLASSES = [
    'landing-reveal',
    'landing-reveal--slide',
    'landing-reveal--scale',
    'landing-reveal--fade'
  ];
  // 调整动画分组匹配酒店页面元素
  const REVEAL_GROUPS = [
    { selector: '.hero-container', type: 'fade', delayStep: 0, delayLimit: 0 },
    { selector: '.product-card', type: 'slide', delayStep: 100, delayLimit: 5 }
  ];

  /**
   * 批量为页面上所有锚点链接绑定平滑滚动事件。
   */
  function initSmoothScroll() {
    const anchors = document.querySelectorAll('a[href^="#"]');
    anchors.forEach(anchor => {
      anchor.addEventListener('click', handleAnchorClick);
    });
  }

  /**
   * 处理单个锚点链接的点击事件。
   */
  function handleAnchorClick(e) {
    const targetId = this.getAttribute('href');
    if (!targetId || targetId === '#') {
      return;
    }

    let target = null;
    try {
      target = document.querySelector(targetId);
    } catch {
      return;
    }

    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  /**
   * 控制落地页移动端菜单展开与收起。
   */
  function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    if (!mobileMenuBtn || !mobileMenu) return;

    mobileMenuBtn.addEventListener('click', function () {
      mobileMenu.classList.toggle('active');
    });

    // 链接点击后收起菜单
    document.querySelectorAll('.mobile-menu-nav a').forEach(link => {
      link.addEventListener('click', function () {
        mobileMenu.classList.remove('active');
      });
    });
  }

  /**
   * 批量为落地页核心展示模块绑定进入视口动画。
   */
  function initAnimations() {
    const revealElements = Array.from(document.querySelectorAll(REVEAL_SELECTORS));
    if (!revealElements.length) {
      return;
    }

    prepareRevealGroups();

    if (!('IntersectionObserver' in window) || prefersReducedMotion()) {
      revealElements.forEach(revealElementImmediately);
      return;
    }

    const observer = new IntersectionObserver(handleIntersection, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
      observer.observe(el);
    });
  }

  /**
   * 预设动画分组状态
   */
  function prepareRevealGroups() {
    REVEAL_GROUPS.forEach(group => {
      document.querySelectorAll(group.selector).forEach((element, index) => {
        prepareRevealElement(element, group, index);
      });
    });
  }

  /**
   * 预设单个元素的动画状态
   */
  function prepareRevealElement(element, group, index) {
    const delayIndex = Math.min(index, group.delayLimit);
    element.dataset.revealDelay = String(delayIndex * group.delayStep);
    element.classList.add('landing-reveal');

    if (group.type === 'scale') {
      element.classList.add('landing-reveal--scale');
    } else if (group.type === 'fade') {
      element.classList.add('landing-reveal--fade');
    } else {
      element.classList.add('landing-reveal--slide');
    }
  }

  /**
   * 判断是否需要减少动画
   */
  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /**
   * 处理视口交叉事件
   */
  function handleIntersection(entries, observer) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        revealElement(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }

  /**
   * 触发元素入场动画
   */
  function revealElement(element) {
    if (element.classList.contains('is-revealed')) {
      return;
    }

    element.classList.add('is-revealed');
    applyElementAnimation(element);
    element.addEventListener('animationend', handleRevealAnimationEnd);
  }

  /**
   * 无动画场景直接展示元素
   */
  function revealElementImmediately(element) {
    element.classList.add('is-revealed');
    cleanupRevealClasses(element);
  }

  /**
   * 动画结束后清理类名
   */
  function handleRevealAnimationEnd(event) {
    if (!['fadeIn', 'slideUp', 'scaleIn'].includes(event.animationName)) {
      return;
    }

    cleanupRevealClasses(event.currentTarget);
    event.currentTarget.removeEventListener('animationend', handleRevealAnimationEnd);
  }

  /**
   * 清理动画相关类名
   */
  function cleanupRevealClasses(element) {
    element.classList.remove(...REVEAL_ANIMATION_CLASSES, ...REVEAL_DELAY_CLASSES, ...REVEAL_STATE_CLASSES);
    delete element.dataset.revealDelay;
  }

  /**
   * 分配动画效果和延迟
   */
  function applyElementAnimation(element) {
    const delayClass = getRevealDelayClass(element);

    if (element.classList.contains('hero-container')) {
      element.classList.add('fade-in');
    } else if (element.classList.contains('product-card')) {
      element.classList.add('slide-up', delayClass);
    }
  }

  /**
   * 获取延迟类名
   */
  function getRevealDelayClass(element) {
    const delay = Number(element.dataset.revealDelay || 0);
    return `delay-${Math.min(delay, 800)}`;
  }

  return {
    /**
     * 初始化落地页交互
     */
    init: function () {
      initSmoothScroll();
      initMobileMenu();
      initAnimations();
    }
  };
})();