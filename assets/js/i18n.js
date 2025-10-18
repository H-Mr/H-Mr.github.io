/**
 * 筛选和排序模块
 */

import { getArticlesByCategory, searchArticles, sortArticles } from './data.js';
import { renderArticles } from './ui.js';

let currentCategory = 'all';
let currentSort = 'newest';
let currentSearchQuery = '';

/**
 * 初始化分类切换
 */
export function initCategoryFilter() {
    const categoryButtons = document.querySelectorAll('.category-btn');
    
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // 更新激活状态
            categoryButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // 更新当前分类
            currentCategory = btn.dataset.category;
            
            // 重新渲染
            filterAndRender();
        });
    });
}

/**
 * 初始化搜索功能
 */
export function initSearch() {
    const searchInput = document.getElementById('search-input');
    
    if (searchInput) {
        // 防抖处理
        let debounceTimer;
        searchInput.addEventListener('input', (e) => {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => {
                currentSearchQuery = e.target.value.trim();
                filterAndRender();
            }, 300);
        });
    }
}

/**
 * 初始化排序功能
 */
export function initSort() {
    const sortSelect = document.getElementById('sort-select');
    
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            filterAndRender();
        });
    }
}

/**
 * 筛选并渲染文章
 */
function filterAndRender() {
    // 1. 获取分类文章
    let articles = getArticlesByCategory(currentCategory);
    
    // 2. 搜索过滤
    if (currentSearchQuery) {
        articles = searchArticles(currentSearchQuery);
        // 如果有搜索，只在搜索结果中筛选分类
        if (currentCategory !== 'all') {
            articles = articles.filter(article => article.category === currentCategory);
        }
    }
    
    // 3. 排序
    articles = sortArticles(articles, currentSort);
    
    // 4. 渲染
    renderArticles(articles);
}

/**
 * 重置筛选
 */
export function resetFilters() {
    currentCategory = 'all';
    currentSort = 'newest';
    currentSearchQuery = '';
    
    document.getElementById('search-input').value = '';
    document.getElementById('sort-select').value = 'newest';
    
    filterAndRender();
}