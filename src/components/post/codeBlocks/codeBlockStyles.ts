/**
 * 代码块增强功能样式
 * 为语言标签和复制按钮提供样式定义
 */

/**
 * 主题相关的颜色变量。颜色通过 CSS 变量输出，主题切换时只需更新
 * html[theme-mode]，已注入的样式表会自动生效（原生 Blogger 页面
 * 在构建时只能生成一份样式，因此不能把颜色写死在生成结果里）。
 */
const themeVariables = (theme: 'dark' | 'light'): string => `
    .blog-content {
      --code-border-color: ${theme === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'};
      --code-bg-color: ${theme === 'dark' ? '#282a36' : '#f8f9fa'};
      --code-inline-bg-color: ${theme === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'};
      --code-header-bg: ${theme === 'dark'
    ? 'linear-gradient(135deg, #1e1e2e 0%, #24243e 100%)'
    : 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)'
};
      --code-header-shadow: ${theme === 'dark' ? '0 1px 3px rgba(0, 0, 0, 0.3)' : '0 1px 3px rgba(0, 0, 0, 0.1)'};
      --code-label-bg: ${theme === 'dark' ? 'rgba(255, 255, 255, 0.15)' : 'rgba(0, 0, 0, 0.15)'};
      --code-label-fg: ${theme === 'dark' ? 'rgba(255, 255, 255, 0.8)' : 'rgba(0, 0, 0, 0.7)'};
      --code-label-border: ${theme === 'dark' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.2)'};
      --code-button-bg: ${theme === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'};
      --code-button-hover-bg: ${theme === 'dark' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.2)'};
      --code-button-hover-fg: ${theme === 'dark' ? 'rgba(255, 255, 255, 0.95)' : 'rgba(0, 0, 0, 0.9)'};
      --code-button-hover-border: ${theme === 'dark' ? 'rgba(255, 255, 255, 0.3)' : 'rgba(0, 0, 0, 0.3)'};
      --code-button-focus-ring: ${theme === 'dark' ? 'rgba(255, 255, 255, 0.3)' : 'rgba(0, 0, 0, 0.3)'};
      --code-button-hover-shadow: ${theme === 'dark' ? '0 2px 8px rgba(0, 0, 0, 0.3)' : '0 2px 8px rgba(0, 0, 0, 0.1)'};
      --code-copied-bg: ${theme === 'dark' ? 'rgba(34, 197, 94, 0.2)' : 'rgba(34, 197, 94, 0.1)'};
      --code-copied-fg: ${theme === 'dark' ? '#22c55e' : '#16a34a'};
      --code-copied-border: ${theme === 'dark' ? 'rgba(34, 197, 94, 0.3)' : 'rgba(34, 197, 94, 0.2)'};
      --code-error-bg: ${theme === 'dark' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)'};
      --code-error-fg: ${theme === 'dark' ? '#ef4444' : '#dc2626'};
      --code-error-border: ${theme === 'dark' ? 'rgba(239, 68, 68, 0.3)' : 'rgba(239, 68, 68, 0.2)'};
      --code-cm-fg: ${theme === 'dark' ? '#f8f8f2' : '#333'};
      --code-contrast-bg: ${theme === 'dark' ? 'rgba(255, 255, 255, 0.3)' : 'rgba(0, 0, 0, 0.3)'};
    }
  `;

/**
 * 主题切换时覆盖变量。该规则只依赖 HTML 上的 theme-mode 属性，
 * 因此不需要重新生成样式表即可响应主题变化。
 */
const themeOverrides = `
    html[theme-mode='dark'] .blog-content {
      --code-border-color: rgba(255, 255, 255, 0.1);
      --code-bg-color: #282a36;
      --code-inline-bg-color: rgba(255, 255, 255, 0.1);
      --code-header-bg: linear-gradient(135deg, #1e1e2e 0%, #24243e 100%);
      --code-header-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
      --code-label-bg: rgba(255, 255, 255, 0.15);
      --code-label-fg: rgba(255, 255, 255, 0.8);
      --code-label-border: rgba(255, 255, 255, 0.2);
      --code-button-bg: rgba(255, 255, 255, 0.1);
      --code-button-hover-bg: rgba(255, 255, 255, 0.2);
      --code-button-hover-fg: rgba(255, 255, 255, 0.95);
      --code-button-hover-border: rgba(255, 255, 255, 0.3);
      --code-button-focus-ring: rgba(255, 255, 255, 0.3);
      --code-button-hover-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
      --code-copied-bg: rgba(34, 197, 94, 0.2);
      --code-copied-fg: #22c55e;
      --code-copied-border: rgba(34, 197, 94, 0.3);
      --code-error-bg: rgba(239, 68, 68, 0.2);
      --code-error-fg: #ef4444;
      --code-error-border: rgba(239, 68, 68, 0.3);
      --code-cm-fg: #f8f8f2;
      --code-contrast-bg: rgba(255, 255, 255, 0.3);
    }
    html:not([theme-mode='dark']) .blog-content {
      --code-border-color: rgba(0, 0, 0, 0.1);
      --code-bg-color: #f8f9fa;
      --code-inline-bg-color: rgba(0, 0, 0, 0.1);
      --code-header-bg: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
      --code-header-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
      --code-label-bg: rgba(0, 0, 0, 0.15);
      --code-label-fg: rgba(0, 0, 0, 0.7);
      --code-label-border: rgba(0, 0, 0, 0.2);
      --code-button-bg: rgba(0, 0, 0, 0.1);
      --code-button-hover-bg: rgba(0, 0, 0, 0.2);
      --code-button-hover-fg: rgba(0, 0, 0, 0.9);
      --code-button-hover-border: rgba(0, 0, 0, 0.3);
      --code-button-focus-ring: rgba(0, 0, 0, 0.3);
      --code-button-hover-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      --code-copied-bg: rgba(34, 197, 94, 0.1);
      --code-copied-fg: #16a34a;
      --code-copied-border: rgba(34, 197, 94, 0.2);
      --code-error-bg: rgba(239, 68, 68, 0.1);
      --code-error-fg: #dc2626;
      --code-error-border: rgba(239, 68, 68, 0.2);
      --code-cm-fg: #333;
      --code-contrast-bg: rgba(0, 0, 0, 0.3);
    }
  `;

/**
 * 生成代码块增强功能的 CSS 样式
 * @param theme 当前主题 ('dark' | 'light')
 * @returns CSS 样式字符串
 */
export const generateCodeBlockEnhancementStyles = (theme: 'dark' | 'light'): string => `
    ${themeVariables(theme)}

    /* 代码块容器整体样式 */
    .enhanced-code-block {
      position: relative; /* 改为非 important，避免不必要的覆盖 */
      border-radius: 8px;
      overflow: hidden;
      margin: 16px 0;
      border: 1px solid var(--code-border-color);
    }

    /* 代码块头部，用于容纳工具栏 */
    .code-header {
      background: var(--code-header-bg);
      border-bottom: 1px solid var(--code-border-color);
      padding: 8px 12px;
      display: flex;
      justify-content: flex-end; /* 修改为 flex-end 使工具栏靠右 */
      align-items: center;
      min-height: 36px;
      box-shadow: var(--code-header-shadow);
    }

    /* 工具栏，包含语言和复制按钮 */
    .code-toolbar {
      display: flex;
      gap: 8px;
    }

    /* 语言标签样式 */
    .code-language-label {
      background-color: var(--code-label-bg);
      color: var(--code-label-fg);
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 11px;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      font-family: 'JetBrains Mono', 'Consolas', 'Monaco', 'SF Mono', 'Cascadia Code', 'Roboto Mono', 'Courier New', "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", monospace;
      border: 1px solid var(--code-label-border);
      user-select: none;
    }

    /* 复制按钮样式 */
    .code-copy-button {
      background-color: var(--code-button-bg);
      color: var(--code-label-fg);
      border: 1px solid var(--code-label-border);
      border-radius: 4px;
      padding: 4px 8px;
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 11px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s ease;
      outline: none;
      font-family: system-ui, -apple-system, sans-serif;
    }

    .code-copy-button:hover {
      background-color: var(--code-button-hover-bg);
      color: var(--code-button-hover-fg);
      border-color: var(--code-button-hover-border);
      transform: translateY(-1px);
      box-shadow: var(--code-button-hover-shadow);
    }

    .code-copy-button:active {
      transform: translateY(0);
      box-shadow: none;
    }

    .code-copy-button:focus-visible {
      box-shadow: 0 0 0 2px var(--code-button-focus-ring);
    }

    /* 代码内容区域样式，应用于 <pre> 元素。
       覆盖外部 Prism 主题对 pre 背景的设置，并保留阴影等物理样式。 */
    .code-content {
      background-color: var(--code-bg-color) !important;
      margin: 0 !important;
      border: none !important;
      border-radius: 0 !important;
    }

    /* 复制成功状态 */
    .code-copy-button.copied {
      background-color: var(--code-copied-bg);
      color: var(--code-copied-fg);
      border-color: var(--code-copied-border);
    }

    /* 复制失败状态 */
    .code-copy-button.error {
      background-color: var(--code-error-bg);
      color: var(--code-error-fg);
      border-color: var(--code-error-border);
    }

    .copy-icon {
      width: 12px;
      height: 12px;
      flex-shrink: 0;
    }

    .copy-text {
      white-space: nowrap;
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    /* 其他媒体查询和状态样式保持不变... */
    @media (max-width: 768px) {
      /* 新增：移动端抵消列表缩进 */
      li .enhanced-code-block {
        width: 100vw;
        max-width: 90vw;
        margin-left: calc(50% - 50vw + 0.55rem);
        box-sizing: border-box;
      }

      .code-header {
        padding: 6px 8px;
        min-height: 32px;
      }
      .code-toolbar { gap: 6px; }
      .code-language-label { padding: 3px 6px; font-size: 10px; }
      .code-copy-button { padding: 3px 6px; font-size: 10px; }
      .copy-icon { width: 10px; height: 10px; }
      .copy-text { font-size: 9px; }
    }
    @media (prefers-contrast: high) {
      .code-language-label, .code-copy-button {
        background-color: var(--code-contrast-bg);
        border-width: 2px;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .code-copy-button { transition: none; }
      .code-copy-button:hover { transform: none; box-shadow: none; }
      .code-copy-button:active { transform: none; }
    }
    @media print {
      .code-header { display: none; }
    }

    ${themeOverrides}
  `;
