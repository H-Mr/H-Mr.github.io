/**
 * 笔记页面主入口
 */

import { getAllArticles} from './data.js';
import { renderArticles,toggleLoading } from './ui.js';

/**
 * 初始化页面
 */
function init() {
    toggleLoading(true);
    
    setTimeout(() => {
        const articles = getAllArticles();
        
        renderArticles(articles);
        toggleLoading(false);
    }, 300);
}

// 页面加载完成后初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}