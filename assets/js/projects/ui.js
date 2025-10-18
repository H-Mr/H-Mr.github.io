/**
 * UI 渲染模块 - 简化版
 */

/**
 * 渲染项目卡片
 */
export function renderProjectCard(project, index) {
    const isEven = index % 2 === 0;
    
    return `
        <article class="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 relative">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
                
                <!-- ${isEven ? '左侧' : '右侧'}：视频演示 -->
                <div class="lg:${isEven ? 'order-1' : 'order-2'}">
                    <div class="relative rounded-lg overflow-hidden bg-gray-900">
                        <video 
                            controls 
                            class="w-full aspect-video"
                            poster="assets/img/placeholder.png"
                        >
                            <source src="${project.video}" type="video/mp4">
                            您的浏览器不支持视频播放。
                        </video>
                    </div>
                </div>

                <!-- ${isEven ? '右侧' : '左侧'}：项目信息 -->
                <div class="lg:${isEven ? 'order-2' : 'order-1'} flex flex-col justify-center">
                    <!-- 日期 -->
                    <div class="text-sm text-gray-500 mb-3">${project.date}</div>

                    <!-- 项目名称 -->
                    <h2 class="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                        ${project.name}
                    </h2>

                    <!-- 项目描述 -->
                    <p class="text-gray-600 leading-relaxed mb-6">
                        ${project.description}
                    </p>

                    <!-- 技术标签 -->
                    <div class="flex flex-wrap gap-2">
                        ${project.tags.map(tag => `
                            <span class="px-3 py-1.5 text-sm font-medium bg-purple-50 text-purple-700 rounded-lg border border-purple-200">
                                ${tag}
                            </span>
                        `).join('')}
                    </div>
                </div>
            </div>
        </article>
    `;
}

/**
 * 渲染项目列表
 */
export function renderProjects(projects) {
    const container = document.getElementById('projects-container');
    const emptyState = document.getElementById('empty-state');
    
    if (!container) return;

    if (projects.length === 0) {
        container.classList.add('hidden');
        if (emptyState) emptyState.classList.remove('hidden');
        return;
    }

    container.classList.remove('hidden');
    if (emptyState) emptyState.classList.add('hidden');
    
    container.innerHTML = projects.map((project, index) => 
        renderProjectCard(project, index)
    ).join('');
}

/**
 * 切换加载状态
 */
export function toggleLoading(show) {
    const loading = document.getElementById('loading-state');
    const container = document.getElementById('projects-container');
    
    if (loading) loading.classList.toggle('hidden', !show);
    if (container) container.classList.toggle('hidden', show);
}