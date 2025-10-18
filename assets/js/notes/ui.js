/**
 * UI 渲染模块
 */

const categoryNames = {
    'frontend': '前端开发',
    'backend': '后端开发',
    'ai': 'AI Agent',
    'tools': '工具效率',
    'other': '其他'
};

/**
 * 渲染文章卡片
 */
export function renderArticleCard(article) {
    return `
        <article class="article-card group">
            <a href="${article.link}" class="block p-6">
                <!-- Header -->
                <div class="flex items-center justify-between mb-3">
                    <span class="article-category">
                        ${categoryNames[article.category] || '未分类'}
                    </span>
                    <span class="text-xs text-gray-500">${article.date}</span>
                </div>

                <!-- Title -->
                <h3 class="text-lg font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                    ${article.title}
                </h3>

                <!-- Summary -->
                <p class="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-2">
                    ${article.summary}
                </p>

                <!-- Tags -->
                <div class="flex flex-wrap gap-2 mb-4">
                    ${article.tags.map(tag => `<span class="article-tag">${tag}</span>`).join('')}
                </div>

                <!-- Footer -->
                <div class="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div class="flex items-center gap-1 text-xs text-gray-500">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                        </svg>
                        <span>${article.readTime}</span>
                    </div>
                    <svg class="w-5 h-5 text-indigo-600 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                    </svg>
                </div>
            </a>
        </article>
    `;
}

/**
 * 渲染文章列表
 */
export function renderArticles(articles) {
    const container = document.getElementById('articles-grid');
    const emptyState = document.getElementById('empty-state');
    
    if (!container) return;

    if (articles.length === 0) {
        container.classList.add('hidden');
        if (emptyState) emptyState.classList.remove('hidden');
        return;
    }

    container.classList.remove('hidden');
    if (emptyState) emptyState.classList.add('hidden');
    
    container.innerHTML = articles.map(article => renderArticleCard(article)).join('');
}

/**
 * 切换加载状态
 */
export function toggleLoading(show) {
    const loading = document.getElementById('loading-state');
    const grid = document.getElementById('articles-grid');
    
    if (loading) loading.classList.toggle('hidden', !show);
    if (grid) grid.classList.toggle('hidden', show);
}