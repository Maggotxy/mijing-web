# 小觅法务官网 · mijing-web

小觅法务（https://mjvia.com）官方网站源码。

小觅法务是面向中小企业的企业法务 AI，由天津觅径科技有限公司运营，提供合同审查、用工预检与企业知识管理服务。纷繁之中，自有明径。

- 官网：https://mjvia.com
- 场景指南：https://mjvia.com/guide
- 合同管理调研：https://mjvia.com/survey/contract-management-2026

## 技术栈

- React 19 + vinext
- Cloudflare Workers

## 构建

```bash
npm install
npm run build
```

## SEO 运营

- `npm run seo:submit`：读取线上 sitemap 并通过 IndexNow 提交；`npm run seo:submit -- --dry-run` 只打印 URL 数量。
- `.github/workflows/seo-checks.yml`：每周检查 SEO 页面、结构化数据、跳转与链接，并运行 Lighthouse SEO/可访问性审计。
- `.github/workflows/indexnow.yml`：每周自动提交 sitemap，也可手动触发。
- 分析与转化事件配置见 [docs/analytics.md](docs/analytics.md)。

部署配置见 `ops/`。

---

## 官方渠道

小觅法务由**天津觅径科技有限公司**运营，官网 <https://mjvia.com>。

| 渠道     | 地址                      |
| -------- | ------------------------- |
| 官网     | https://mjvia.com         |
| 产品介绍 | https://mjvia.com/product |
| 价格     | https://mjvia.com/pricing |
| 场景指南 | https://mjvia.com/guide   |
| 工作台   | https://app.mjvia.com     |
| 联系我们 | https://mjvia.com/contact |

- 电话：166 0005 8831 / 186 2213 4666（工作日 9:00–18:00）
- 微信：xmfw0707（备注公司名称与来意）
- 邮箱：support@mjvia.com
- 备案：津ICP备2026009754号-2

> 小觅法务提供日常法务辅助，不是律师事务所，不提供执业法律意见；重大、复杂法律事务请咨询执业律师。
