# 森宝 SENBO · PWA App

## 🚀 一键部署到 Vercel（推荐，最简单）

### 步骤：

1. **注册 Vercel**（免费）
   → 打开 https://vercel.com 用 GitHub 账号登录

2. **上传代码到 GitHub**
   → 在 GitHub 新建一个仓库（比如叫 `senbo-app`）
   → 把这个文件夹的所有文件上传上去

3. **Vercel 一键部署**
   → 在 Vercel 点 "New Project"
   → 选择你刚才的 GitHub 仓库
   → Framework 选 "Vite"
   → 点 "Deploy"
   → 等大约 30 秒，部署完成！

4. **获取链接**
   → Vercel 会给你一个链接，比如 `senbo-app.vercel.app`
   → 把这个链接发给投资人，手机打开就是完整 App 体验

5. **添加到手机主屏幕**
   → iPhone: Safari 打开链接 → 点分享按钮 → "添加到主屏幕"
   → Android: Chrome 打开链接 → 菜单 → "添加到主屏幕"
   → 这样就像一个真正的 App 了，有图标、全屏、开屏动画

---

## 💻 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

---

## 📱 自定义域名（可选）

在 Vercel 项目设置里可以绑定自己的域名，比如 `app.senbo.ai`
这样发给投资人更专业。

---

## 📦 项目结构

```
senbo-pwa/
├── index.html          # 入口 HTML（含开屏动画）
├── package.json        # 依赖配置
├── vite.config.js      # Vite 构建配置
├── public/
│   ├── manifest.json   # PWA 配置（图标、名称、颜色）
│   ├── sw.js           # Service Worker（离线缓存）
│   └── icons/          # App 图标（32/192/512px）
└── src/
    ├── main.jsx        # React 入口
    └── App.jsx         # 森宝 App 完整代码
```

---

## ✨ 功能清单

- 🏠 首页 — 森宝实时状态、对话气泡、环境数据
- 📸 拍摄 — 每日生长记录、365天时间线
- 🎨 灯光 — 8种情绪光色、6个场景预设、亮度/呼吸/色温
- 😊 表情 — 12种情绪表情、触摸互动区、专属台词
- 🧬 性格 — 8维雷达图、性格类型、进化日志
- 🌙 月相 — 28天周期、性格影响可视化
- 🎵 声景 — 9种环境音、性格影响值
