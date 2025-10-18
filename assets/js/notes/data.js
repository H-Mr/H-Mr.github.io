/**
 * 文章数据模块
 * 
 *  {
        id: 1,
        title: "LangChain 入门指南",
        summary: "深入学习 LangChain 框架，构建强大的 LLM 应用",
        category: "ai",
        tags: ["LangChain", "AI", "Python"],
        date: "2025-01-15",
        readTime: "10 分钟",
        link: "articles/langchain-guide.html"
    }
 */

export const articles = [
    {
        id: 1,
        title: "LangChain 入门指南",
        summary: "深入学习 LangChain 框架，构建强大的 LLM 应用",
        category: "ai",
        tags: ["LangChain", "AI", "Python"],
        date: "2025-01-15",
        readTime: "10 分钟",
        link: "articles/langchain-guide.html"
    },
    {
        id: 2,
        title: "Python 异步编程详解",
        summary: "深入理解 Python asyncio 和异步编程模式",
        category: "backend",
        tags: ["Python", "异步", "高级"],
        date: "2025-01-03",
        readTime: "12 分钟",
        link: "articles/python-async.html"
    },
    {
        id: 3,
        title: "Git 工作流最佳实践",
        summary: "团队协作中的 Git 分支管理和工作流策略",
        category: "tools",
        tags: ["Git", "团队协作", "工具"],
        date: "2024-12-28",
        readTime: "10 分钟",
        link: "articles/git-workflow.html"
    },
    {
        id: 4,
        title: "LangGraph 状态管理",
        summary: "使用 LangGraph 构建复杂的 AI Agent 应用",
        category: "ai",
        tags: ["LangGraph", "AI Agent", "状态管理"],
        date: "2024-12-25",
        readTime: "18 分钟",
        link: "articles/langgraph-state.html"
    }
];

/**
 * 获取所有文章
 */
export function getAllArticles() {
    return articles;
}

/**
 * 按分类获取文章
 */
export function getArticlesByCategory(category) {
    if (category === 'all') {
        return articles;
    }
    return articles.filter(article => article.category === category);
}

/**
 * 搜索文章
 */
export function searchArticles(query) {
    const lowerQuery = query.toLowerCase();
    return articles.filter(article => 
        article.title.toLowerCase().includes(lowerQuery) ||
        article.summary.toLowerCase().includes(lowerQuery) ||
        article.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
    );
}

/**
 * 排序文章
 */
export function sortArticles(articles, sortBy) {
    const sorted = [...articles];
    
    switch(sortBy) {
        case 'newest':
            return sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
        case 'oldest':
            return sorted.sort((a, b) => new Date(a.date) - new Date(b.date));
        case 'title':
            return sorted.sort((a, b) => a.title.localeCompare(b.title, 'zh-CN'));
        default:
            return sorted;
    }
}

/**
 * 获取分类统计
 */
export function getCategoryCounts() {
    const counts = {
        all: articles.length,
        frontend: 0,
        backend: 0,
        ai: 0,
        tools: 0,
        other: 0
    };

    articles.forEach(article => {
        if (counts.hasOwnProperty(article.category)) {
            counts[article.category]++;
        }
    });

    return counts;
}