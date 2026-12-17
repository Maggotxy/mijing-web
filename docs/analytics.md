# 官网分析与转化追踪

官网使用可选的 Umami 统计，未配置环境变量时不会加载任何第三方脚本，也不会发送分析请求。

## 配置

在 craft 的官网运行环境或构建环境中设置：

- `NEXT_PUBLIC_UMAMI_SRC`：Umami 脚本地址，例如自建实例的 `https://stats.example.com/script.js`
- `NEXT_PUBLIC_UMAMI_WEBSITE_ID`：Umami 中本站对应的 website ID

重新构建并重启 `mjvia-web.service` 后生效。不要将 website ID 当作密钥，也不要在仓库中保存 Umami 管理凭证。

## 自动事件

- `click_workbench`：点击进入 `app.mjvia.com`
- `click_demo`：点击站内 `/booking` 预约演示入口
- `click_phone`：点击 `tel:` 电话链接
- `click_email`：点击 `mailto:` 邮箱链接
- `demo_submit`：预约演示接口确认成功后触发，只带公司规模、行业和关注项，不带姓名、手机号或邮箱
- `survey_submit`：调研接口确认成功后触发

表单事件只在 HTTP 成功后发送，提交按钮点击本身不算转化。Umami 自动记录页面浏览量；事件名可在 Umami 后台查看。

## 验证

1. 配置后打开官网，确认网络请求中出现 Umami 脚本。
2. 点击一个工作台入口，确认 Umami 实时视图出现 `click_workbench`。
3. 用测试信息提交预约表单，确认 `demo_submit` 只出现一次；测试线索按现有流程删除。
4. 未配置环境变量时，确认官网不请求 Umami 域名。
