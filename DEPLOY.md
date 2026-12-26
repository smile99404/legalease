# LegalEase 纯静态部署与迁移说明

> 本目录是**纯静态网站**，不需要后端、数据库、账号系统或构建工具；上传以下文件即可运行。
> 当前已验证的线上演示链接（原平台）：`https://legalease-law-english.app.workbuddy.host/?sharecode=6XDHXPM3C7#cover`
> 本文档只说明迁移方法，不列举未经核验的第三方网址；具体仓库/站点地址以你在对应平台创建后实际显示的为准。

## 1. 需要上传的文件（保持相对目录结构）

```
web-prototype/
├─ index.html         入口页面
├─ style.css          样式
├─ app.js             前端逻辑
└─ data/
   ├─ vocab.js        110 条术语
   ├─ readings.js     16 篇文本（由 .research/w3w4/readings.json 生成）
   ├─ clauses.js      12 条条款（由 .research/w3w4/clauses.json 生成）
   ├─ cases.js        8 条案例与规范文本（由 .research/w3w4/cases.json 生成）
   └─ writing.js      写作模块占位（第 9 周填充）
```

**关键约束**：`index.html` 必须在根目录，且 `data/` 子目录与 `index.html` 同级；不要只上传单个 HTML 文件，也不要改动 `<script src="data/*.js">` 的加载顺序。`index.html` 中唯一的外部脚本是可选的统计脚本，离线或被拦截时不影响平台功能；如需完全零外部请求，可删除该 `<script async ...>` 一行。

## 2. 本地预览（上线前先自测）

```bash
cd web-prototype
python -m http.server 8000 --bind 127.0.0.1
```

浏览器打开本机地址，依次点封面、工作台、术语学习、文本阅读与翻译、合同条款精读、案例与条约、写作、术语训练、错词本、数据与维护、关于项目；按 F12 确认 Console 无 `Uncaught` 报错，再切到 390px 手机视口检查无横向滚动条。

## 3. 迁移到第三方静态托管（任选其一）

三个平台都只托管静态文件，**无需改代码、无需安装依赖、无需后端**。

### A. GitHub Pages
1. 注册并登录 GitHub，新建一个公开仓库（仓库名自定，如 `legalease`）。
2. 把上面「需要上传的文件」原样提交到仓库根目录（可用网页上传，也可用 Git 命令）。
3. 仓库 Settings → Pages → Build and deployment → Source 选 `Deploy from a branch`，Branch 选 `main`、目录选 `/ (root)`，保存。
4. 等待约 1–2 分钟，页面构建完成后，在 Pages 设置页查看平台分配的访问地址；网址不含 `workbuddy` 字样。
5. 若想用自有域名，在同一 Pages 设置页填写已购买的域名并配置 DNS（CNAME 记录）。

### B. Cloudflare Pages
1. 注册并登录 Cloudflare，进入 Workers & Pages → Create → Pages → `Upload assets`（直接拖拽上传文件夹）。
2. 项目名自定（如 `legalease`），上传整个 `web-prototype` 文件夹（确保 `index.html` 在根目录）。
3. 部署完成后在概览页查看平台分配的访问地址；网址不含 `workbuddy` 字样。
4. 自有域名可在 Custom domains 中绑定并按提示配置 DNS。

### C. Netlify
1. 注册并登录 Netlify，进入 Sites → `Add new site` → `Deploy manually`。
2. 直接把 `web-prototype` 文件夹拖进上传区。
3. 部署完成后在站点概览页查看平台分配的访问地址；网址不含 `workbuddy` 字样。
4. 自有域名可在 Domain settings 中添加并配置 DNS。

## 4. 迁移后验收清单

- [ ] 打开新地址，封面显示「平台原型 v1.4」，目录 01–04 为「已开放」、05 为「建设」。
- [ ] `#reading` 显示 16 篇文本、筛选计数「显示 16 / 16 篇」；`#clauses` 显示 12 行；`#cases` 典型案例 5 行、国际条约 3 行。
- [ ] 点击任一阅读条目、任一条款行、任一案例行，能正常显示双语内容、来源与完整 `sourceUrl`，案例抽屉「分析模板 · 五步法实例」默认折叠。
- [ ] F12 Console 无 `Uncaught` 报错；390px 手机视口逐视图无横向滚动条。
- [ ] 术语训练答 1 题、错词本出现该词、草稿保存后刷新仍在（localStorage 正常）。
- [ ] 在结题材料中用新地址替换旧演示链接；旧链接在确认新地址稳定前可暂留作备份。

## 5. 后续内容更新如何保持链接不变

1. 内容侧修改 `.research/w3w4/*.json` 后运行：
   ```bash
   python .research/w3w4/build_data.py
   ```
   脚本会重新生成 `data/readings.js`、`data/clauses.js`、`data/cases.js`，并做回读一致性校验。
2. 用新的 `web-prototype` 文件夹覆盖托管平台上的同名文件（GitHub Pages 为提交推送；Cloudflare Pages / Netlify 为重新上传）。
3. 同一平台、同一项目/仓库更新，**访问地址保持不变**。
