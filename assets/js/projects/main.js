/**
 * 项目页面主入口
 */

import { getAllProjects } from './data.js';
import { renderProjects, toggleLoading } from './ui.js';

/**
 * 初始化页面
 */
function init() {
    toggleLoading(true);
    
    setTimeout(() => {
        const projects = getAllProjects();
        renderProjects(projects);
        toggleLoading(false);
    }, 300);
}

// 页面加载完成后初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}