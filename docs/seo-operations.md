# 官网 SEO 运营手册

## 当前基线与原则

- 技术基线：Lighthouse 本地性能 98、可访问性 100、最佳实践 100、SEO 100；线上会受网络与缓存状态影响。
- 国内以百度为主，Google/Bing 用于补充收录与 AI 搜索信号；IndexNow 用于加速 Bing 等参与引擎发现 URL。
- 不发布 `llms.txt`、`ai.txt` 等非标准 AI 专用文件；依赖可索引页面、结构化数据、权威来源与事实一致性。
- Google 已不再展示 FAQ rich result；FAQ 仍有内容与语义价值，但不作为富结果目标。
- 不购买链接、不批量生成低价值页面、不虚构案例或评价、不频繁只改日期。

## 推荐 Skills

优先安装以下 5 个，按任务调用，不要一次全部加载：

| Skill                 | 用途                                | 来源与安装量                                 |
| --------------------- | ----------------------------------- | -------------------------------------------- |
| `seo-audit`           | 技术、收录、页面与内容审计          | `coreyhaines31/marketingskills`，285.3K 安装 |
| `ai-seo`              | AI 搜索引用、答案准确性与提示词矩阵 | 同上，190K 安装                              |
| `schema`              | Schema 与实体关系设计               | 同上，111.2K 安装                            |
| `analytics`           | 事件命名、UTM、分析方案             | 同上，115.2K 安装                            |
| `conversion-tracking` | 表单、电话、邮件等转化验证          | 同上，31.6K 安装                             |

按需补充：

- `programmatic-seo`：只有拥有真实、独特、可维护的数据页时才使用。
- `site-architecture`：扩展场景页、指南集群和导航时使用。
- `addyosmani/web-quality-skills@web-quality-audit`：Lighthouse 与 Core Web Vitals 审查。
- `vercel-labs/agent-skills@vercel-optimize`：Next.js/vinext 性能优化建议。

安装示例：

```bash
npx skills add coreyhaines31/marketingskills@seo-audit -g -y
npx skills add coreyhaines31/marketingskills@ai-seo -g -y
npx skills add coreyhaines31/marketingskills@schema -g -y
npx skills add coreyhaines31/marketingskills@analytics -g -y
npx skills add coreyhaines31/marketingskills@conversion-tracking -g -y
```

## 开源工具组合

### 已采用

- **Lighthouse**：性能、可访问性、最佳实践与 SEO 基线。
- **Lychee**：sitemap 与内外链检查。
- **IndexNow**：URL 变更提交；仓库提供 `npm run seo:submit` 和每周自动任务，同时提交 IndexNow 官方聚合端与 Bing 直连端。
- **Umami（可选接入）**：隐私优先的页面与转化统计；配置见 `docs/analytics.md`。

### 建议下一批

- **Unlighthouse**：每周对全站跑 Lighthouse，发现单页审计遗漏的性能问题。
- **Pa11y 或 axe-playwright**：把可访问性检查纳入 CI；当前 Lighthouse 已覆盖首页，后续覆盖表单与场景页。
- **schema-dts**：为 JSON-LD 增加 TypeScript 类型，减少字段与实体引用错误。
- **SerpBear**：自建关键词排名监控；先跟踪 20–30 个高意向词，不追求大而全。
- **Crawl4AI / Firecrawl**：只用于竞品 SERP、内容结构与外链线索研究，不直接照搬内容。

### 暂不采用

- OpenSpider、SEOpen 等新项目：stars 与维护历史不足，正式运营前继续观察。
- 重量级全站 crawler：当前 31 个页面，Lychee 与脚本已足够。
- 任何“AI 内容批量发布”工具：法律内容需要来源、审校与事实一致性。

## 30 / 60 / 90 天路线

### 0–30 天：把推广数据链路打通

1. 配置 Umami，验证 `click_workbench`、`click_demo`、`demo_submit`。
2. 在 Google Search Console、Bing Webmaster Tools、百度搜索资源平台提交 sitemap，检查抓取异常。
3. 每周运行 IndexNow 与 Lychee，关注 404、canonical、跳转和结构化数据。
4. 用 SerpBear 或表格跟踪 20–30 个高意向词。
5. 发布采购、销售、服务、租赁四个场景页的定向内容与外链入口。

### 31–60 天：补齐内容集群与信任内容

1. 每个场景页补充 2–3 篇实操指南，形成“场景页 → 清单 → 法条来源 → 产品”的内链。
2. 增加“数据安全与隐私”“企业数据如何用于模型”“如何开始使用”等购买前信任内容。
3. 发布 1–2 个真实匿名案例；没有真实数据时只写过程，不编数字。
4. 将调研结果整理成可引用的数据页，注明样本量、时间和便利样本限制。
5. 每月做一次 AI 提示词矩阵抽查，记录 ChatGPT、Perplexity、Gemini、Copilot 的引用与错误。

### 61–90 天：放大有效渠道

1. 根据 Search Console 查询和转化数据，把资源集中到排名 8–20 的页面。
2. 与财税、SaaS、 HR、园区、行业媒体等互补渠道合作，获取相关外链与品牌提及。
3. 对高转化场景页做 CRO 试验，只改变一个变量，并以预约成功为判断依据。
4. 每季度复核价格、能力、隐私政策、指南法条与结构化数据一致性。
5. 淘汰无流量、无转化、无引用价值的旧内容，重定向到最相关页面。

## 关键词与内容集群

| 集群     | 核心词                                     | 内容方向                       |
| -------- | ------------------------------------------ | ------------------------------ |
| 品牌     | 小觅法务、小觅法务官网、小觅法务价格       | 首页、关于、价格、联系         |
| 合同审查 | AI 合同审查、合同审查重点、合同风险审查    | 场景页、检查清单、法条指南     |
| 采购     | 采购合同审查、采购合同付款条款、验收标准   | 采购场景页与清单               |
| 销售     | 销售合同审查、销售合同回款、验收条款       | 销售场景页与清单               |
| 服务     | 服务合同审查、服务范围、变更条款、知识产权 | 服务场景页与清单               |
| 租赁     | 租赁合同审查、退租押金、维修责任           | 租赁场景页与清单               |
| 用工     | 入职文件、试用期、经济补偿、劳动仲裁       | 现有指南持续更新               |
| 选型     | 企业法务 AI、法务智能体、法务 AI 怎么选    | 选型页、对比标准、安全信任内容 |

## 每周运营节奏

- 周一：IndexNow、Lychee、Search Console 异常检查。
- 周二：关键词与页面排名变化，记录进 SerpBear 或表格。
- 周三：发布或更新一篇有真实需求的内容。
- 周四：外链与品牌提及线索，优先相关渠道。
- 周五：Umami 转化漏斗复查，记录预约来源与失败环节。
- 月末：AI 提示词矩阵抽查与事实一致性核对。

## 验证标准

- 技术：无新增 404、canonical 错误、跳转链或结构化数据解析失败。
- 内容：每个核心场景至少有一条完整清单、一个明确 CTA 和三个相关内链。
- 转化：预约表单成功事件与实际线索一致，不统计提交按钮点击。
- AI 搜索：记录“是否引用、引用哪页、价格与能力是否准确”，不只记录品牌是否出现。
