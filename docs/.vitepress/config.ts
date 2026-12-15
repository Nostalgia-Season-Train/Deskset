// @ts-ignore 忽略 defineConfig 类型导出错误
import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  // base: '/Deskset/',  // 通过 username.github.io/projectname 访问时需要
  head: [['link', { rel: 'icon', href: '/Deskset LOGO v3.svg' }]],
  title: '数字桌搭 Deskset',

  // https://vitepress.dev/reference/default-theme-config
  themeConfig: {
    logo: '/Deskset LOGO v3.svg',
    siteTitle: '数字桌搭 Deskset',

    // 导航栏右侧菜单（左侧 LOGO + 名称 自动渲染，亮色暗色切换内置，GitHub 在 socialLinks）
    nav: [
      { text: '下载', link: '/download' },
      { text: '用户手册', link: '/manual/what-is-deskset' },
      { text: '开发文档', link: '/develop/' },
      { text: '贡献指南', link: '/contribute/' },
      { text: '关于', link: '/about' }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/Nostalgia-Season-Train/Deskset' }
    ],

    // 页脚（仅在首页显示）
    footer: {
      message: '基于 AGPL-3.0 许可发布',
      copyright: '版权所有 © Nostalgia-Season-Train'
    },

    outlineTitle: '导航',  // 替换右侧大纲 On this page 文本

    sidebar: {
      '/manual/': [
        { text: '介绍', collapsed: false, items: [
          { text: '什么是数字桌搭？', link: '/manual/what-is-deskset' },
          { text: '快速开始', link: '/manual/get-started' }
        ]},
        { text: '部件', collapsed: false, items: [
          { text: '部件简介', link: '/manual/widget/widget-overview' },
          { text: '笔记', collapsed: true, items: [
            { text: '数据库', link: '/manual/widget/note/base' },
            { text: '数字统计', link: '/manual/widget/note/num-stats' },
            { text: '日记', link: '/manual/widget/note/diary' },
            { text: '热力图', link: '/manual/widget/note/heatmap' },
            { text: '仓库状态', link: '/manual/widget/note/vault-status' }
          ]},
          { text: '时间和日期', collapsed: true, items: [
            { text: '时钟', link: '/manual/widget/datetime/clock' },
            { text: '日历', link: '/manual/widget/datetime/calendar' },
            { text: '秒表', link: '/manual/widget/datetime/stopwatch' },
            { text: '定时器', link: '/manual/widget/datetime/timer' },
            { text: '日期计数器' },
            { text: '闹钟' },
            { text: '番茄钟' },
            { text: '时间进度条' },
            { text: '日期进度条' },
            { text: '世界时钟' }
          ]},
          { text: '设备信息', collapsed: true, items: [
            { text: '硬件监控', link: '/manual/widget/device/hardware-monitor' },
            { text: '硬盘存储值', link: '/manual/widget/device/disk-storage' },
            { text: '电池电量', link: '/manual/widget/device/battery' }
          ]}
        ]},
        { text: '主题', collapsed: false, items: [
          { text: '主题简介', link: '/manual/theme/theme-overview' }
        ]},
        { text: 'AI', collapsed: false, items: [
          { text: 'AI 简介', link: '/manual/ai/ai-overview' }
        ]}
      ],
      '/develop/': [
        { text: '基础', collapsed: false, items: [
          { text: '开发概览', link: '/develop/' },
          { text: '环境搭建', link: '/develop/getting-started' }
        ]},
        { text: '部件开发', collapsed: false, items: [
          { text: '部件结构', link: '/develop/widget-structure' },
          { text: '部件 API', link: '/develop/widget-api' }
        ]},
        { text: '插件开发', collapsed: false, items: [
          { text: '插件结构', link: '/develop/plugin-structure' }
        ]}
      ],
      '/contribute/': [
        { text: '基础', collapsed: false, items: [
          { text: '贡献概览', link: '/contribute/' },
          { text: '环境搭建' },
          { text: '开发规范', link: '/contribute/develop-spec' },
          { text: '设计规范', link: '/contribute/design-spec' }
        ]}
      ]
    }
  }
})
