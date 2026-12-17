# joye-g3s2

《佳宜时光》三年级下学期（G3-S2），35 篇原创儿童校园成长故事。骨架来自 joye-g3s1。

## 这一册讲什么

- 二月下旬开学，妈妈的肚子已经藏不住了，四楼的走廊里人人都知道佳宜要当姐姐。
- 三月到四月，全家人一件一件地准备：待产包、月子菜谱、爸爸的假期申请、阳台上的薄荷。
- 五月日子变慢：妈妈请假在家，奶奶的毛线袜子织好了，四叶草小队开了一次会，议题是“怎么当哥哥姐姐”。
- 六月一日，弟弟出生。他挑了一个全世界都热闹的日子，名字叫于清华。
- 期末作文写《我家里多了一个人》；暑假计划表上，多了一行“每天给他念一首诗”。

## 插图

暂未生成，全部故事封面先落回 `public/images/placeholder.svg`。图片路径已按约定写好：

- 故事封面：`public/images/stories/NN.webp`（1024×768）
- 章节封面：`public/images/chapters/chapter-N.webp`（1536×1024）
- 人物：`public/images/characters/*.webp`（900×1200）
- 首页大图：`public/images/hero/hero.webp`（1792×1024）
- 场景图：`public/images/scenes/*.webp`（1024×768）

把原图放进 `raw-images/generated/`，再跑 `npm run images` 即可转成 WebP。

## 命令

```bash
npm install
npm run dev       # 本地开发，端口 5178
npm run validate  # 校验 35 篇故事的结构、字数与时间线
npm run build     # 生成 sitemap 并打包到 dist
npm run preview   # 预览打包结果，端口 4178
```
