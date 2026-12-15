---
name: web-cobalt-designer
description: "Make a cobalt-blue freelance designer site with a portrait over giant type. A white and cobalt-blue freelance designer site. The first screen pairs an italic serif \"Hi, I'm Rosa —\" with a giant condensed DESIGNER across the page, a cut-out portrait overlapping the letters, and a cobalt marquee band reading ALL YOUR design NEEDS. Below are services with prices, a filterable work grid with code-drawn thumbnails, a seven-week process, client quotes and a contact form with budget chips, designed for desktop and mobile. Use when the user asks for freelance designer, illustrator and photographer homepages; one-person studio sites that take enquiries."
---

<!-- relay-assets-step -->
## Step 0: get the showcase assets

This Skill's images, audio and video clips are hosted on AI Relay, not inside the zip. Before anything else, run
`python3 scripts/fetch_assets.py` from this Skill's folder. It downloads every file listed in `assets.json` to its
path and checks each sha256, so you work with exactly the files used for the showcase. If it fails with 401, 402 or 403,
ask the user to reinstall this Skill from AI Relay (the download key is tied to their account).

# Cobalt Freelance Designer Site / 钴蓝自由设计师个人网站

A white and cobalt-blue freelance designer site. The first screen pairs an italic serif "Hi, I'm Rosa —" with a giant condensed DESIGNER across the page, a cut-out portrait overlapping the letters, and a cobalt marquee band reading ALL YOUR design NEEDS. Below are services with prices, a filterable work grid with code-drawn thumbnails, a seven-week process, client quotes and a contact form with budget chips, designed for desktop and mobile.

一个白底钴蓝的自由设计师个人网站：首屏是斜体衬线“Hi, I’m Rosa —”和横跨全屏的超大压缩字“DESIGNER”，抠好的人像压在字上，底部钴蓝跑马灯写着“ALL YOUR design NEEDS”。往下是服务与报价、可筛选的作品网格（缩略图全用代码绘制）、七周流程、客户评价和带预算选项的联系表单，桌面和手机都精心排版。

Format: multi-page website in one HTML file (home plus routed subpages, HTML/CSS/JS). Style: Cobalt, Bold Type, Portfolio, Cut-out Portrait.

## You get

- One cut-out designer portrait (GPT Image plus code background removal, or use your own photo)
- A cobalt hero with the portrait over giant type plus entrance animation and marquee, and full services / filterable work / process / quotes / contact sections
- Six code-drawn project thumbnails (poster, app, brand mark, packaging, magazine, website) recoloured and relabelled from data

## Good for

- Freelance designer, illustrator and photographer homepages
- One-person studio sites that take enquiries
- Job-hunting portfolios

## Not for

- Portfolios built on many large real project photos
- Multi-person agencies or online shops

## Generate the artwork first (GPT Image)

1. Ask for name, role word (6–9 letters reads best, e.g. DESIGNER, DEVELOPER, ILLUSTRATOR at smaller size), city, services with prices, 6 projects and 3 client quotes. If the user has a portrait, skip to step 4.
2. Portrait prompt (fictional person unless it is the user): 'editorial studio portrait, waist-up, arms crossed or relaxed, confident friendly expression, plain solid {cobalt or steel blue} seamless background, soft even light, sharp hair edges, no props, no text'. Landscape 1536x1024 with the head in the upper third and the body reaching the bottom edge.
3. Generate with GPT Image (in Codex just ask it to generate and save the image). Check: clean solid background with no gradient blotches, hands and fingers, eyes, hair not blending into the background colour, no text; regenerate (max 2 retries).
4. Cut out: alpha from colour distance to the background (e.g. alpha = clamp((62 − (B − R)) / 30) for blue), open with a 3 px min/max filter, 1 px Gaussian edge, pull residual blue out of semi-transparent edge pixels, crop to the person, save assets/portrait.webp (< 300 KB). For a user photo on a busy background, use a segmentation tool if available.
5. Edit only the SITE object (name, hello, role, intro, stats, band, services, work art colours/words, steps, quotes, clients, budgets); change --cobalt in CSS for another brand colour. Check desktop 1440 and mobile 390.

## How to use

1. Copy `template/` into the user's project (or serve it as is). Replace the sample brand, copy, prices and links with the user's; keep section structure unless asked.
2. Change colours and fonts through the CSS variables at the top of the style block.
3. Check desktop (1440 px) and mobile (390 px) widths before handing over.
4. The portrait is a GPT Image cut-out in `template/assets/` (downloaded in Step 0); the six project thumbnails are drawn in code from data. Swap in the user's own cut-out portrait or real project images.

## Reproduce the showcase

`template/index.html` is the exact site shown on the store page: the home page and every subpage (navigation, detail pages, booking or sign-up flows) are routed inside this one HTML file, and its images and fonts sit in `template/assets/` (after Step 0). To make the showcase, open it as is; do not rebuild it from scratch. Forms, baskets and sign-ups are demo-only (kept in memory, nothing is sent); wire them to the user's backend when going live.

## 照原样做出展示效果

`template/index.html` 就是商店页上展示的那个站：首页和所有子页面（导航、详情页、预约或注册流程）都在这一个 HTML 里切换，图片和字体在 `template/assets/`（做完 Step 0 后就位）。要做出和展示一样的效果就直接打开用，不要重写。表单、购物篮、注册只是演示（数据只在内存里，不会发出）；正式上线时接到用户自己的后端。

## Example requests

- Make a cobalt personal site from my photo — I'm Lena
- Make me a portfolio with a giant ILLUSTRATOR hero
- I'm a UI designer with no photo — generate a portrait and build my freelance site
