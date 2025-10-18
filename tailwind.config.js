/** @type {import('tailwindcss').Config} */
// 配置 tailwind.config.js：告诉 Tailwind 去扫描哪些文件。
module.exports = {
  // 1. 核心配置：告诉 Tailwind 去扫描哪些文件
  // 它会寻找这些文件中使用的所有工具类 (like "text-center", "bg-blue-500")
  content: [
    "./index.html",
    "./note.html",       // 即使现在还没有，也先加上
    "./projects.html",   // 即使现在还没有，也先加上
    "./assets/js/**/*.js",       // 扫描 JS 文件 (以防未来用 JS 动态添加类)
    "./doc/**/*.html",
    "./*.js"
  ],
// 2. 主题扩展：我们可以在这里添加自定义字体、颜色或动画
 
  theme: {
    extend: {
      // 添加自定义动画
      animation: {
        'gradient-flow': 'gradient-flow 15s ease infinite',
        'spin-slow': 'spin 10s linear infinite',        // 头像旋转
        'gradient': 'gradient 3s ease infinite',         // 文字渐变
        'bounce': 'bounce 1s infinite',  // 确保 bounce 动画存在
      },
      
      // 添加关键帧
      keyframes: {
        'gradient-flow': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'gradient': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        }
      },
      
      // 可选：添加自定义背景大小
      backgroundSize: {
        '200': '200% 200%',
        '300': '300% 300%',
      }
    },
  },
  plugins: [],
}

