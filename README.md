# zzsoq.com

个人网站。纯静态页面，没有构建步骤，文件放到 nginx 的网站目录就能用。

| 路径 | 内容 |
|---|---|
| `/` | 主页：一栋小楼，每扇亮灯的窗是一个页面（`index.html` 和 `home/`） |
| `/2026/birthday/` | 生日页。含个人照片，源码不放在这个公开仓库里 |

## 加一个新页面

1. 把页面放进自己的目录，例如 `2027/travel/index.html`，页面里用相对路径。
2. 在 `index.html` 的 `<nav class="wall">` 里加一个 `<a class="room" href="2027/travel/">`，写上名字和窗里的图。空窗会自动补齐。
3. 带 `big` 的是最显眼的大窗，只放一个。

招牌字体是 [Bungee](https://github.com/djrrb/Bungee)，许可见 `home/bungee-LICENSE.txt`。
