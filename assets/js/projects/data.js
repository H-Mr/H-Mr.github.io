/**
 * 项目数据模块 - 简化版
 */

export const projects = [
    {
        id: 1,
        name: "AI 智能对话助手",
        description: "基于 LangChain 和 GPT-4 构建的智能对话系统，支持多轮对话、上下文理解和知识库检索。实现了 RAG（检索增强生成）架构，提供准确、相关的回答。",
        tags: ["LangChain", "Python", "GPT-4", "RAG"],
        date: "2025-01",
        video: "assets/videos/test.mp4",
        github: "https://github.com/H-Mr/ai-chat-assistant"
    }
];

/**
 * 获取所有项目
 */
export function getAllProjects() {
    return projects;
}