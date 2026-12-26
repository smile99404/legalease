# LegalEase 部署说明（GitHub Pages 正式版）

## 正式线上地址

- 网址：`https://smile99404.github.io/legalease/`
- GitHub 仓库：`https://github.com/smile99404/legalease`（公开仓库 `public`）
- 分支与目录：`main` 分支根目录 `/`，已在仓库 Settings → Pages 开启（仓库根目录含 `.nojekyll`，避免 Jekyll 忽略文件）。
- 本网站为纯静态页面（HTML + CSS + 原生 JavaScript），不依赖任何后端、数据库或付费 API。

## 目录结构（保持相对路径）

```
web-prototype/  （即 GitHub 仓库根目录）
├─ index.html          入口页面
├─ style.css           全站样式
├─ app.js              阅读器、点词词典气泡、条款比较台、题库与错题/生词本逻辑
├─ .nojekyll           关闭 GitHub Pages Jekyll 处理
└─ data/
   ├─ vocab.js         法律核心词库（110 词）
   ├─ cases.js         判例辅助索引数据
   ├─ dict_core.js     离线词典核心词库（音标、词性、中文分义项、英文释义、柯林斯星级）
   ├─ dict_extra.js    离线词典扩展词库（按需动态 <script> 加载）
   ├─ dict_forms.js    词形变化 → 原形映射表
   ├─ docs_index.js    全文文献索引（首屏加载）
   ├─ docs/{id}.js     每份完整合同/条约/判例全文英中对照（按需动态 <script> 加载）
   ├─ topics.js        跨合同/条约法律主题对比索引
   └─ quiz_bank.js     实战题库（基于真实原文句子）
```

## 为什么本地双击 index.html 和 GitHub Pages 都能用

所有数据文件均通过动态 `<script src="data/...">` 加载，**不使用 `fetch()`**，因此：
1. 直接双击本地 `index.html`（`file://` 协议）可离线使用全部功能（发音调用浏览器自带语音合成）；
2. 部署在 GitHub Pages 子路径 `/legalease/` 下时所有相对路径依然正确，且支持 `#reading/C001` 或 `#reading?doc=C001&sec=3` 形式的深链分享。

## 如何更新线上版本

在本目录修改文件后执行：

```bash
git add .
git commit -m "Update LegalEase content/features"
git push origin main
```

推送后 GitHub Pages 自动重新构建，通常 1–2 分钟生效。可在仓库 Actions 或 `https://api.github.com/repos/smile99404/legalease/pages/builds/latest` 查看构建状态。

## 线上验收清单

- [ ] 打开 `https://smile99404.github.io/legalease/`，无 `workbuddy` 字样跳转。
- [ ] `#reading` 显示完整合同与国际条约全文库，点击 `C001` 打开长篇全文并单击单词弹出词典气泡。
- [ ] `#clauses` 显示 13 个法律主题的跨合同完整条款对比，支持一键跳转全文上下文。
- [ ] `#cases` 显示长篇判例原文研读与案例要点 Brief。
- [ ] `#train` 提供语境词义、逻辑连接词、条款逻辑、近义辨析、搭配完形 5 类实战题并附逐项解析。
- [ ] F12 Console 无 `Uncaught` 报错；390px 手机视口无横向滚动条。
