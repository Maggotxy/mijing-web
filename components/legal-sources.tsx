const LEGAL_DATABASE = 'https://flk.npc.gov.cn/';

export default function LegalSources({ laws }: { laws: string[] }) {
  return (
    <section className="guide-sources" aria-labelledby="legal-sources-title">
      <h2 id="legal-sources-title">法规来源与核对</h2>
      <p>
        本页依据{laws.join('、')}的一般规则整理。具体条文、效力与地方适用， 请以{' '}
        <a href={LEGAL_DATABASE} target="_blank" rel="noopener noreferrer">
          国家法律法规数据库
        </a>{' '}
        及有权机关发布的最新文本为准。本页最后核对于
        2026-12-14，仅作一般信息整理， 不构成针对具体事项的法律意见。
      </p>
    </section>
  );
}
