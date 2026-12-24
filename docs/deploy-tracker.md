# 官网部署记录

## 2026-10-27 官网影像与工作台入口

- 源码：`craft:/home/sivita/mijing/mijing-preview`，现有 `main` 分支；应用提交 `96b0a39734eb80d01e7728026c7a8e6b1da4e8e8`。未 push。
- 服务：`mjvia-web.service`，构建产物 `dist`，回环 3100；原 Nginx 3101 / edge39 18085 通路保持。
- 本次执行：页面 lint、全项目 TypeScript 检查、`npm run build` 通过；`systemctl --user restart mjvia-web.service` 后 active。
- 影像：MiniMax-H3，30 steps / exact，原生 1344×768、24fps；8秒原片制作16秒静音往返循环。中文由HTML/CSS呈现。旧外部视频已移出 public。
- 入口：页头、移动导航、收尾和页脚接入 `https://app.mjvia.com`；移动四章正文可读，按需动画，视频跟随页面可见性和减少动态偏好。
- 修复 `/etc/nginx/conf.d/mjvia-site.conf` 的 `server_name`，补入 www；补入 WebP MIME。先 nginx -t 再 reload；未改其他虚拟主机，未新增备份。
- 公网：mjvia.com / www.mjvia.com 均返回相同官网HTML；三个资源hash匹配源文件，视频Range返回206，图片image/webp。
- 证据：`evidence/20261027/`；生成请求/回执/哈希：`original-media-20261027.json`。
- 既有全仓 lint 在未使用的组件模板中有20项错误；本次页面lint零错误，TypeScript和构建通过。未将全仓lint称为通过。
- 用户要求先完成程序及生产部署，浏览器视觉和真实合同旅程留待部署完成后统一进行。本记录不宣称这两项已通过。

## 2026-10-27 手机正文与说明文字核验

真实Chrome中等待响应式过渡结束后，正文颜色与背景正确；首个章节small继承桌面0.75透明度，已统一手机端为1并关闭手机章节过渡。app目录oxlint零错误、vinext构建通过；全仓oxlint另有19条既有未用UI库诊断，未当作通过。MiniMax-H3视频实际1344×768/readyState4，三个生产工作台链接正确。浏览器出现React418，根因尚未确认，未用suppressHydrationWarning屏蔽。

## 2026-10-27 官网页面与React渲染统一

- 根因：craft nginx /etc/nginx/conf.d/mjvia-site.conf 在head后/main尾注入SEO与FAQ，RSC没有对应节点。
- 已将FAQ、分享元信息和JSON-LD写入app/page.tsx、app/faq.ts、app/layout.tsx；分享图使用实际存在的H3 poster。
- 移除两个sub_filter，保留3101、媒体Range及SEO静态路径；配置存ops/nginx-mjvia-site.conf。nginx -t后reload，mjvia-web.service重启active。
- app oxlint零错误；TypeScript与vinext构建通过。全仓既有UI库lint问题未扩大处理。
- 源站3100、代理3101、mjvia.com/www四份HTML SHA完全相同，中文无replacement字符；视频Range206。证据evidence/20261027/hydration-http.json。
- 真实当前Chrome导航、展开FAQ后pageerror为空，原React418未再出现。截图受当前Chrome小窗口与视口截图偏移影响，DOM/HTTP证据与视觉验收分开，不以截图文件存在冒称完整视觉通过。
- 未push，未新增备份。

## 2026-10-28 官网页面与代理一致性修复

- 发现实际 Nginx 配置在 React 页面外再次注入 SEO、H1 和页脚；民法典外链返回 404，源码与公网正文出现差异。
- 将有效分享元信息、订阅、图标、组织信息、视频元信息和备案页脚统一放入应用；法律资料入口改为已实测 200 的全国人大国家法律法规数据库。
- 保留代理现有安全响应头、静态 SEO/验证资源、404、媒体 Range、缓存与路由；候选配置移除 HTML sub_filter，不修改法务服务。
- app oxlint、TypeScript 与构建通过；全仓未用 UI 模板的历史 lint 问题未宣称通过。部署读回另附。
- MiniMax-H3 原片生成记录与线上视频 hash 对应原有 docs/original-media-20261027.json，本轮未再次调用视频生成。

部署完成：d7195c5，nginx -t通过后重载，mjvia-web.service重启active。使用正确Host核对3100/3101/官网/www四份HTML SHA一致，中文正常、备案与法律资料入口存在，失效链接消失；线上视频hash与MiniMax-H3生成回执一致。无push、新备份或法务服务重启。Nginx既有其他站点server_name警告保留，未改动无关站点。

## 2026-10-31 GEO 爬取面与分享资产补齐

- 背景：面向生成式引擎（GEO）的收录与引用。官网此前已有 OG/Twitter/JSON-LD（WebSite、Organization、SoftwareApplication、VideoObject、FAQPage）与 canonical，但缺爬取协议入口，且元数据引用了不存在的资产。
- 新增 `app/robots.ts`：放行全部爬虫，并显式放行 GPTBot、OAI-SearchBot、ChatGPT-User、ClaudeBot、Claude-Web、anthropic-ai、PerplexityBot、Google-Extended、Applebot-Extended、Bytespider，指向 sitemap。
- 新增 `app/sitemap.ts`：输出 mjvia.com 站点地图。
- 新增 `public/llms.txt`：面向大模型的结构化站点摘要（定位、能力、FAQ、链接）。
- 修复元数据中引用但缺失的资产：`/images/og-image.png`（由 H3 poster 转 1200×630）、`/images/apple-touch-icon.png` 与 192/512 图标（favicon.svg 生成）、`public/manifest.json`、`public/feed.xml`（alternates 中的 RSS 此前 404）。
- 验证：vinext 构建通过；wrangler dev 本地实测 /robots.txt、/sitemap.xml、/llms.txt、/manifest.json 均正确返回，首页 200。
- 未改动应用渲染与 nginx；未部署、未重启服务。

## 2026-12-09 16:29｜官网改为中性色与绿色点缀

- 在 craft 既有 main 工作区修改官网首页、共享样式、浏览器主题色及 manifest；保留已有未提交工作。产品、价格、指南与联系页共用新配色。公网 Nginx 单独提供的 manifest 同步仅调整主题色与启动背景色。
- 运行 npm run build，重启 mjvia-web.service。启动瞬间公网短暂返回 502；服务就绪后源站与公网首页、线上加载的新样式均返回 200。桌面和手机实看首页，同时查看产品页、工作方式与收尾区。
- 保留原视频、章节交互和工作台链接；未修改工作台服务、代理或数据库配置。未提交或推送既有工作区改动。

## 2026-12-09 16:55｜开卷版式与「纸页之间」新影像

- craft 官网 main 工作区原位更新：首页左右对页、条款对读示例、中文标题字与全站字号；保留已有业务页面、章节互动与工作台入口。标题使用 Noto Serif CJK SC 本地 WOFF2 子集，授权随字体发布。
- 以两段 Pexels 阅读素材剪成 12 秒无声循环，首屏桌面、手机分别使用 1600px 和 848px 宽版本；海报、分享图与 VideoObject 同步。来源见 ASSET-CREDITS.md。
- npm run build 完成，重启 mjvia-web.service。公网首页 200，桌面及 390px 手机实看、分别取得对应视频并在浏览器实际播放；本地托管标题字体加载，产品页沿用同一字号系统。未修改法务工作台、数据库、Nginx，未提交或推送其他在途工作。

## 2026-12-09 17:03｜恢复上一版城市影像官网

按用户要求撤回开卷版式、宋体及翻页短片，恢复居中首屏、城市影像、上一版页面与分享资源，保留中性色与绿色点缀和既有未提交修改。官网构建通过，mjvia-web.service 已重新加载；公网首页和样式返回 200，原视频 Range 返回 206。未改动法务工作台或代理。

## 2026-12-09｜微信公众号 JS 接口安全域名校验

将用户提供的 MP_verify_Tly2y05S7hBm2X9e.txt 放置于官网 public/ 与当前运行的 dist/client/。公网 mjvia.com 根路径 HTTPS 直返 200，响应与原件逐字节一致。未修改代理、重启服务或提交微信后台设置。

## 2026-12-13 18:15｜新增 /demo 预约演示页与独立收集通道

新增 app/demo（page.tsx + demo-form.tsx），字段为姓名、公司名称、手机号、邮箱、公司规模、所属行业、关注项、期望时间、补充说明、同意勾选；前端带蜜罐与 utm/referrer 采集。收集端为新服务 mjvia-demo.service（~/mjvia/demo-collector.js，127.0.0.1:3104），数据落 ~/mjvia/demo-data/leads.jsonl，含手机号校验与日志脱敏、同号 10 分钟去重、IP 限流 5 次/分、可选企业微信/飞书 webhook（DEMO_WEBHOOK）。nginx 新增 location = /api/demo 反代 3104，/api/survey 与 3100 规则未动。

入口：首页结尾双按钮（closing-actions）、/contact 顶部卡片、/pricing 价格卡下方链接、页脚与内容页导航、sitemap.ts。隐私政策「一、我们收集哪些信息」由四类改为五类，补「预约与咨询信息」。

sitemap.xml 实际由 jumphost39 的 Caddy 从 /srv/docker/nas-tunnel/seo/sitemap-mjvia.com.xml 提供（该目录以 ro 挂载进 caddy 容器，写入需另起临时容器 rw 挂载同一宿主目录），已由 28 条增至 29 条，含 /demo。craft 上 /var/www/seo/sitemap.xml 同步为同一份。

验证：公网 /demo、/contact、/pricing、/privacy 均 200；用真实 Chrome 在 390px 视口填完整表单提交，返回成功态，leads.jsonl 落盘字段正确（source.path=/demo），测试记录已删除，当前 0 条。

## 2026-12-13 19:45｜预约演示接入企业微信推送（自建应用 + 固定出口 IP）

收集端 ~/mjvia/demo-collector.js 增加多通道通知：wecomapp（企业微信自建应用）、wecom（群机器人）、feishu、dingtalk、slack、serverchan、pushplus、wxpusher。凭据放 /home/sivita/mjvia/demo-notify.env（600），经 systemd drop-in EnvironmentFile 注入，不进仓库。

企业微信参数：CorpID ww82e1963ca612a7a9、AgentId 1000002、touser=@all。

关键坑与解法：

1. 自建应用发消息报 60020「not allow to access from your ip」。企业微信按来源 IP 校验，必须先在应用里配「企业可信IP」。
2. craft 直连出口是办公宽带 221.198.238.204，会漂。改为经 39 出网：新建 mjvia-wecom-tunnel.service，`ssh -N -L 127.0.0.1:18443:qyapi.weixin.qq.com:443 bei@39.106.166.185`；collector 用 DEMO_WECOM_PROXY=127.0.0.1:18443 把 qyapi 请求走这条隧道，SNI/Host 仍为 qyapi.weixin.qq.com。企业微信看到的源 IP 变成固定值 39.106.166.185。
3. 配可信IP 前需先完成域名归属认证：把 WW_verify_TZGZTUZf4dFqqwrh.txt（16 字节，无换行）放 /var/www/seo/，nginx 通用验证规则扩展为含 `WW_verify_[A-Za-z0-9]+\.txt`。
4. 可信IP 保存后约 30 秒才生效，立即重试仍报 60020，等半分钟再试即可。

验证：POST https://mjvia.com/api/demo 真实提交 → 200，JSONL 落盘字段完整（source.path=/demo），企业微信返回 msgid，手机端收到消息。测试记录已删除，当前 0 条。ops/nginx-mjvia-site.conf 已与线上同步（此前缺 www 跳转、通用验证规则，且残留已废弃的 /about alias）。

## 2026-12-14｜官网 SEO/GEO 技术治理与内容可信度优化

- 在 craft 既有 main 工作区原位修改，已提交 `4e91a2e` 并推送 GitHub main；本地镜像同步到同一提交，未新建分支或备份。
- 删除会遮蔽应用路由的 `public/sitemap.xml`，sitemap 统一由 `app/sitemap.ts` 生成；craft Nginx 的 robots/sitemap 改为回源应用，AI/RSS/PWA 文件直接读同一份 `dist/client`，消除 `/var/www/seo` 静态副本漂移。边缘 Caddy 的 robots/sitemap/ai-catalog 也统一回源 craft，拼音域继续 301 到主域；配置片段记录在 `ops/caddy-mjvia-seo.conf`。
- 首页标题、描述与 H1 补齐“中小企业企业法务 AI”和合同审查、起草、Word 修订、用工预检、履约提醒等真实能力；强化 WebSite、Organization、WebPage、SoftwareApplication 的结构化关系、价格与受众信息。产品页和指南页补齐日期、页面实体与主实体关系。
- 11 篇法律指南新增“法规来源与核对”，统一链接国家法律法规数据库并标注 2026-12-14 核对日期；保留原有 publication date，不把历史月报旧价格当作当前价格。
- 新增入库的 `public/ai/summary.json`、`faq.json`、`service.json` 与 `ai-catalog.json`，同步 llms.txt、llms-full.txt、ai.txt、RSS 与 manifest；robots 显式放行 Claude-Agent 等搜索/助手爬虫。
- 验证：craft 定向 oxlint 0 警告/0 错误，vinext 构建通过，`mjvia-web.service` active；nginx `-t` 通过并 reload，Caddy `validate`/`reload` 通过。公网 29 个 sitemap URL 均 200，标题/描述/H1/canonical/JSON-LD 审计 0 问题，11 篇指南均含官方来源链接；robots/sitemap/ai-catalog 返回 200 且缓存头单一，www 与拼音域跳转正确。桌面、390px 手机首页及法律指南整页实看正常。29 个 URL 已通过 IndexNow 提交（HTTP 200）。

## 2026-12-14｜推广运营期 SEO 增强与自动化上线

- 安装并启用 SEO/GEO Skills：`seo-audit`、`ai-seo`、`schema`、`analytics`、`conversion-tracking`、`web-quality-audit`、`vercel-optimize`。
- 新增 `/use-cases` 与采购、销售、服务、租赁四个场景页，补齐 `Service/FAQ/Breadcrumb` 结构化数据、sitemap、AI 目录、llms、页脚与产品页内链；sitemap 由 29 条增至 34 条。
- 新增可选 Umami 分析与转化事件：工作台、预约、电话、邮件点击，以及预约/问卷成功事件；未配置环境变量时不加载第三方脚本。
- 新增 `npm run seo:submit` 与每周 IndexNow 工作流；SEO CI 修正主体名称，并加入 ai-catalog 与 Lighthouse 可访问性检查。
- 修复章节编号对比度，图片与视频缓存延长至 30 天；本地 Lighthouse 性能 98、可访问性 100、最佳实践 100、SEO 100。
- 发布前 craft 存在未提交改版 WIP，经用户确认先 stash 保存，仅构建本次 SEO 改动；发布后恢复 WIP，不覆盖在途改版。
- 验证：craft 定向 oxlint 0 警告/0 错误、vinext 构建通过、`mjvia-web.service` active、nginx `-t`/reload 通过；公网 34 个 sitemap URL 与 48 个内链均 200，元数据/JSON-LD/canonical 审计 0 问题，场景页桌面与手机实看正常。

## 2026-12-14｜首页品牌句恢复

- 首屏说明恢复为“小觅法务，天津觅径科技有限公司自研的企业法务智能操作系统”，同时保留合同审查、起草、Word 修订、用工预检、履约提醒与“确认后再修改”的业务与 SEO 信息。
- 本地构建通过，桌面与 390px 手机首屏实看正常；发布时继续保留 craft 既有改版 WIP。

## 2026-12-16｜Bing 品牌词收录与实体一致性修复

- 复现 Bing 国内版“小觅法务”结果：官网 `mjvia.com` 未展示，前列为 GitHub Pages、GitHub 仓库与“小米法务”相关结果；`site:mjvia.com` 无有效官网结果。Google 搜索已能正常展示官网。
- IndexNow 官方聚合端与 Bing 直连端均已返回 200，但提交成功不等于收录；将每周提交脚本改为同时直连 Bing，降低只依赖聚合转发的风险。
- 官方结构化数据补充 GitHub Pages 与产品文档仓库的 `sameAs`，加强“小觅法务—天津觅径科技有限公司—官网—产品文档”实体关系。
- 产品文档仓库 `mjvia-product-docs` 修正品牌表述为“企业法务智能操作系统”，添加指向官网产品页的 canonical，并将 robots 调整为 `noindex,follow`，减少同名演示页与官网竞争。
- 后续需在 Bing Webmaster Tools 人工提交 sitemap、检查 URL Inspection，并持续观察品牌词结果；收录与排名不由 IndexNow 提交结果保证。

## 2026-12-16｜Bing 页面质量建议修复

- Bing Webmaster Tools 显示 sitemap 成功、29 个 URL 已发现，但最后抓取为 12 月 14 日，早于本轮新增 5 个场景页；当前 sitemap 已为 34 个 URL。
- 修正 4 个过短标题、4 个过短描述，补充预约演示与适用场景页内容，消除当前审计中的短标题、短描述与低内容页面。
- 全部 34 页标题与描述保持唯一；更新改动页面的 `dateModified`、可见更新日期与 sitemap `lastmod` 为 2026-12-16。
- 本地构建通过，34 页元数据/JSON-LD/canonical 审计 0 问题；预约演示与场景页桌面、手机实看正常。

## 2026-12-16｜官网公共内容清理

- 删除公开的 `llms.txt`、`llms-full.txt`、`ai.txt`、`ai-catalog.json`、`ai/*.json` 与 RSS 等非用户 AI/实验入口；保留 robots、sitemap、manifest、搜索验证文件和 IndexNow key。
- 删除 3 个内部月报页面及 public 下的月报、指南、调研 Markdown 副本；sitemap 从 34 条降至 31 条，页脚与 README 不再链接月报。
- 删除 6 个未引用旧媒体（hero-v2、hero-v3、mijing-original 视频与海报），保留当前首页、分享图和图标资源。
- 元数据移除无用 `keywords`、非标准 `dateUpdate` 和 RSS alternate；保留 title、description、canonical、robots、OpenGraph、Twitter 与必要结构化数据。
- Nginx、Caddy 与 SEO CI 同步移除 AI/RSS 路由，并增加已下线入口 404 回归检查。
- 本地构建通过；31 个 sitemap URL、46 个内链均 200，标题与描述均唯一，已删除入口全部 404，桌面与手机首页实看正常。

## 2026-12-17 12:17｜预约产品演示使用 /booking

- 官网 main 代码 502eac1：统一站内预约链接、canonical、分享信息、结构化数据和 sitemap。旧文章、二维码使用的 /demo 由 vinext 永久跳转到 /booking，保留查询参数。/api/demo 收集接口及企微推送不变。
- craft:/home/sivita/mijing/mijing-preview 保留未发布的首页改版。D:/Development/mijing-web 干净镜像快进至同一提交，vinext 清理本地 dist 根目录遇到 EPERM，使用项目配置 vite build 构建。tar 经 SSH 传送生成的静态块、清单及服务端产物到既有 dist，执行 systemctl --user restart mjvia-web.service，未改动工作台或代理。
- 官网和收集服务 active；公网首页两个预约入口均指向 /booking，旧地址 308 后 200，带 utm_source=wechat 的链接保留参数。预约页标题、表单、canonical、sitemap 正常，表单脚本 HTTP 200。未提交预约。

## 2026-12-17 12:48｜官网预约表单与看板路径统一

- 官网 main 3bd1610，craft:/home/sivita/mijing/mijing-preview。表单改用 /api/booking，原 /api/demo 在 Nginx 内部转发，不对旧表单发客户端跳转。收集、去重、保存、企微通知仍由原 3104 服务处理。只读看板 /admin/booking/ 使用原 3106 服务、认证和禁止索引设置，旧书签迁移，既有数据和导出路径仍走认证。
- ops/nginx-mjvia-site.conf 与 ops/demo-admin/demo-admin.html 分别同步至 /etc/nginx/conf.d/mjvia-site.conf、~/mjvia/demo-admin.html。nginx -t 通过（保留其他域名原有警告），reload 后启用。D:/Development/mijing-web 快进至同一提交，项目 Vite 构建，tar 经 SSH 传输 dist 内生成文件，重启 mjvia-web.service。未上线的产品页改版只更新了链接，保留在原工作区，未纳入正式版本。
- 公网 /demo 保留来源参数转至 /booking；线上脚本请求 /api/booking。空请求收到表单必填提示，未创建预约。看板旧地址 308 跳至新址；新旧数据入口匿名访问均为 401，带 no-store/noindex。官网、看板、收集、企业微信隧道均 active，收集端健康响应正常，未发送企业微信消息。

## 2026-12-22 北京时间，官网试用入口与公开合同案例

- 官网发布 5401f04e859f9f9fe4e0d4708b647d10f9daaca8。沿用原有视觉，首页提供直接试用与真实案例。设备采购、节能服务和厂房租赁基于公开披露的合同条款，问答和 Word 修订为演示，均附出处。调整 360px 导航、案例锚点偏移和价格等页面的试用入口。
- Windows 主线执行项目 Vite 构建，经 SSH 传送既有 dist 的静态块、清单、3 份 docx 和服务端产物到 craft 既有运行目录，重启 mjvia-web.service，未覆盖服务器上未发布的源码改版。12 月 21 日 17:31:58 UTC 重新就绪。服务端入口与 3 份 Word 校验值均与本机构建相符。
- 桌面 Word 16 打开 3 个样例，每个 1 页、2 处原生修订。公网电脑 Chromium 与触屏模拟 WebKit 分别切换 3 个案例，查看依据与修订，6 次下载均与原产物字节一致。360px 和 1440px 直达案例定位、价格页宽度复核通过。两次从首页进入工作台注册页均正确预填，渠道请求 204，后台只增加 2 次该入口到访。未在生产提交预约、开户或创建订单。

## 2026-12-24 14:27 北京时间｜企业年包与试用说明

- 价格页、问答、服务条款、搜索摘要和商品数据复用 lib/trial.ts。年费按企业共享年度服务额度，试用说明区分开通、核验与提前体验。
- 核对旧入口摘要后同步 78 项变动，重启 mjvia-web。入口 SHA-256 为 06891681a99e9cd86684dacc0c968cb18a3a5a69cbe885c3c44dcc21d941fc5b。首次回读短暂返回 502，服务就绪后首页、价格、产品、条款、关于、legal-ai、enterprise-legal-agent 均 HTTP 200。78 项摘要与本次构建一致。
