/**
 * 内容页（指南 / 主题页 / 法律页）顶部导航条。
 * 这些页面原先没有任何导航入口，手机上滚不到底就无法返回；
 * 移动端还额外出现 150px 顶部留白，内容整体下沉。此组件一并解决。
 */
export default function GuideHeader() {
  return (
    <header className="guide-header">
      <a className="guide-brand" href="/" aria-label="小觅法务首页">
        <svg width="26" height="26" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <path
            d="M4.26 2 L20.31 9.89 V30.02 L4.17 38 Z M35.74 11.22 L24.03 17.07 L23.95 30.02 L35.83 38 Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="square"
          />
        </svg>
        <span>小觅法务</span>
      </a>
      <nav className="guide-header-nav" aria-label="站内导航">
        <a href="/product">产品</a>
        <a href="/pricing">价格</a>
        <a href="/guide">指南</a>
        <a href="/booking">预约演示</a>
        <a href="/contact">联系</a>
      </nav>
    </header>
  );
}
