import { withMermaid } from 'vitepress-plugin-mermaid'

// https://vitepress.dev/reference/site-config
export default withMermaid({
    title: "灵动MC文档库",
    description: "灵动MC 服务器文档、玩家手册与管理员指南",
    lang: "zh-CN",
    base: "/docs/",
    outDir: "../dist/docs",
    srcExclude: ["Writerside/**", "About/**", "Announcement/**", "PlayerGuide/**", "README.md"],
    themeConfig: {
        // https://vitepress.dev/reference/default-theme-config
        search: {
            provider: "local"
        },
        nav: [
            { text: "文档首页", link: "/" },
            { text: "关于我们", link: "/01-about/" },
            { text: "玩家手册", link: "/02-player-guide/" },
            { text: "管理员手册", link: "/03-admin-guide/" },
            { text: "← 返回主站", link: "https://minecraft.neboer.site", target: "_self" }
        ],
        sidebar: {
            "/01-about/": [
                {
                    text: "关于我们",
                    collapsible: true,
                    collapsed: false,
                    items: [
                        { text: "简介", link: "/01-about/" },
                        { text: "服务器历史", link: "/01-about/history" },
                        { text: "官方网站", link: "/01-about/website" },
                        { text: "服务条款", link: "/01-about/terms-of-service" }
                    ]
                }
            ],
            "/02-player-guide/": [
                {
                    text: "玩家手册",
                    collapsible: true,
                    collapsed: false,
                    items: [
                        { text: "欢迎", link: "/02-player-guide/" },
                        { text: "账号与登录", link: "/02-player-guide/account-and-login" },
                        { text: "权限说明", link: "/02-player-guide/permissions-overview" },
                        { text: "家园与传送", link: "/02-player-guide/homes-and-teleport" },
                        { text: "领地与锁箱", link: "/02-player-guide/dominion-and-locks" },
                        { text: "挂机（AFK）", link: "/02-player-guide/afk" },
                        { text: "娱乐与网页功能", link: "/02-player-guide/fun-and-web" }
                    ]
                }
            ],
            "/03-admin-guide/": [
                {
                    text: "管理员手册",
                    collapsible: true,
                    collapsed: false,
                    items: [
                        { text: "管理员指南", link: "/03-admin-guide/" },
                        { text: "权限参考", link: "/03-admin-guide/permissions-reference" },
                        { text: "LuckPerms 命令", link: "/03-admin-guide/lp-commands" },
                        { text: "管理工具", link: "/03-admin-guide/moderation-tools" }
                    ]
                }
            ]
        },
        outline: {
            label: "页面导航",
            level: [2, 3]
        },
        docFooter: {
            prev: "上一页",
            next: "下一页"
        },
        returnToTopLabel: "返回顶部",
        sidebarMenuLabel: "菜单",
        darkModeSwitchLabel: "深色模式",
        lightModeSwitchTitle: "切换到浅色模式",
        darkModeSwitchTitle: "切换到深色模式",
        socialLinks: [
            { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
        ]
    }
})
