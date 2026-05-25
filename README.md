# 个人站点

AI 工作流定制师作品集站。Astro + Tailwind v4，部署到 Cloudflare Pages。

## 本地开发

```bash
npm install
npm run dev          # 本地开 http://localhost:4321
npm run build        # 产物到 dist/
npm run preview      # 预览 build 产物
```

## 项目结构

```
src/
├── components/      共享组件（Header / Footer / CaseCard）
├── content/work/    案例 MDX 文件，加一个文件就多一个案例
├── layouts/         Base.astro 是全局布局
├── pages/           路由：/、/work、/work/[slug]、/about、/contact
├── styles/          全局 CSS 与 Tailwind 主题变量
├── config.ts        站点配置（名字、定位、联系方式、导航）
└── content.config.ts  案例 collection schema
public/
└── favicon.svg
```

## 修改内容的常用入口

- 改首页那句话 → src/config.ts 的 tagline / subtitle
- 改导航菜单 → src/config.ts 的 nav
- 改联系方式 → src/config.ts 的 contact
- 改关于页 → src/pages/about.astro
- 加新案例 → 在 src/content/work/ 复制一个 .mdx 文件，改 frontmatter
- 案例封面图 → 放在 src/content/work/images/ 下，frontmatter 里写相对路径

## 案例 MDX frontmatter

```yaml
---
title: 案例标题
client: 客户名（可匿名为"某 XX 公司"）
industry: 所属行业
summary: 一句话概括（卡片和列表会显示）
cover: ./images/your-cover.jpg     # 可选
videoUrl: https://...               # 可选，B 站/YouTube 嵌入地址
tags: [标签1, 标签2]
metrics:
  - label: 指标名
    value: 指标值
order: 1                             # 排序，小的在前
published: true                      # 设为 false 暂时下线
---
```

## 部署到 Cloudflare Pages

1. 把项目 push 到 GitHub
2. Cloudflare Dashboard → Pages → Connect to Git
3. 构建配置：
   - Framework preset: Astro
   - Build command: `npm run build`
   - Build output directory: `dist`
4. 第一次构建完成后会拿到 `xxx.pages.dev` 二级域名

后续每次 git push 自动部署。

## 待办

- [ ] 替换 src/config.ts 里的占位文字
- [ ] 替换 3 个案例为真实内容
- [ ] 替换 about.astro 里的时间线和工作方式
- [ ] 准备一张 OG 图放到 /public 下，在 Base.astro 里加上 og:image
- [ ] 上线后买域名指向 Cloudflare Pages
