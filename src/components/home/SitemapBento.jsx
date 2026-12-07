import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Shield,
  Mail,
  BookOpen,
  Heart,
  Users,
  Video,
  Globe,
  Megaphone,
  Sparkles,
  HandHeart,
  ExternalLink
} from 'lucide-react';
import './SitemapBento.css';

const MEDITATION_LANGS = [
  { code: 'ko', label: 'KO' },
  { code: 'en', label: 'EN' },
  { code: 'zh', label: '中文' },
  { code: 'es', label: 'ES' },
  { code: 'pt', label: 'PT' },
  { code: 'tl', label: 'TL' }
];

const SitemapCard = ({ icon: Icon, title, theme, links }) => (
  <article className={`sitemap-card sitemap-card--${theme}`}>
    <div className="sitemap-card-header">
      <Icon size={18} className="sitemap-card-icon" aria-hidden="true" />
      <h3 className="sitemap-card-title">{title}</h3>
    </div>
    <ul className="sitemap-card-links">
      {links.map((item, idx) => {
        const isExternal = item.to.startsWith('http');
        return (
          <li key={idx}>
            {isExternal ? (
              <a
                href={item.to}
                target="_blank"
                rel="noopener noreferrer"
                className="sitemap-card-link"
              >
                <span>· {item.label}</span>
                <ExternalLink size={12} aria-hidden="true" style={{ opacity: 0.6 }} />
              </a>
            ) : (
              <Link to={item.to} className="sitemap-card-link">
                <span>· {item.label}</span>
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  </article>
);

const SitemapBento = ({ onSelectMeditationLang }) => {
  const { t } = useTranslation();

  const featuredCards = [
    {
      icon: Shield,
      theme: 'inside',
      title: `1. ${t('navIntro')}`,
      links: [
        { label: t('navSubMinistry'), to: '/intro' },
        { label: t('navSubMissionary'), to: '/intro#missionary' },
        { label: t('navSubPartners'), to: '/intro#partners' }
      ]
    },
    {
      icon: Mail,
      theme: 'inside',
      title: `2. ${t('sitemapMeditationTitle')}`,
      links: [
        { label: t('sitemapMeditationLink1'), to: '/meditation' },
        { label: t('sitemapMeditationLink2'), to: '/notice/matching' }
      ]
    },
    {
      icon: Heart,
      theme: 'outside',
      title: `8. ${t('navAngelTree')}`,
      links: [
        { label: t('navSubAngelIntro'), to: '/angeltree' },
        { label: t('navSubChristmas'), to: '/angeltree#christmas' },
        { label: t('navSubMannaSeum'), to: '/angeltree#manna-seum' }
      ]
    },
    {
      icon: Users,
      theme: 'outside',
      title: `9. ${t('sitemapVolunteerJoinTitle')}`,
      links: [
        { label: t('navSubKakaoSupport'), to: 'http://pf.kakao.com/_ptYAG/chat' },
        { label: t('navSubGuide'), to: '/volunteer-guide' },
        { label: t('sitemapContributorsLabel'), to: '/volunteer-guide#contributors' }
      ]
    }
  ];

  const midCards = [
    {
      icon: BookOpen,
      theme: 'inside',
      title: `3. ${t('sitemapAllianceTitle')}`,
      links: [{ label: t('navSubBible'), to: '/programs#bible' }]
    },
    {
      icon: Sparkles,
      theme: 'inside',
      title: `4. ${t('navSubMonastery')}`,
      links: [{ label: t('navSubMonastery'), to: '/programs#monastery' }]
    },
    {
      icon: HandHeart,
      theme: 'inside',
      title: `5. ${t('navSubPrayer')}`,
      links: [
        { label: t('navSubSaturdayPrayer'), to: '/volunteer-programs#saturday-prayer' },
        { label: t('navSubPersonalPrayer'), to: '/volunteer-programs#personal-prayer' }
      ]
    },
    {
      icon: Heart,
      theme: 'inside',
      title: `6. ${t('navSubFlowing')}`,
      links: [{ label: t('navSubFlowing'), to: '/programs#flowing' }]
    },
    {
      icon: Users,
      theme: 'inside',
      title: `7. ${t('navSubHomeless')}`,
      links: [{ label: t('navSubHomeless'), to: '/volunteer-programs#homeless' }]
    },
    {
      icon: Heart,
      theme: 'outside',
      title: `10. ${t('sitemapDonateTitle')}`,
      links: [{ label: t('navSubBookProject'), to: '/programs#book-project' }]
    },
    {
      icon: Mail,
      theme: 'outside',
      title: `11. ${t('sitemapTestimonyTitle')}`,
      links: [{ label: t('sitemapTestimonyLink'), to: '/youtube#inside' }]
    },
    {
      icon: Video,
      theme: 'outside',
      title: `12. ${t('sitemapMediaTitle')}`,
      links: [{ label: t('sitemapMediaLink'), to: '/youtube' }]
    }
  ];

  const bottomCards = [
    {
      icon: Users,
      theme: 'support',
      title: `13. ${t('sitemapVolunteerShort')}`,
      links: [
        { label: t('sitemapVolunteerApplyBtn'), to: 'http://pf.kakao.com/_ptYAG/chat' },
        { label: t('sitemapContributorsLabel'), to: '/volunteer-guide#contributors' }
      ]
    },
    {
      icon: Megaphone,
      theme: 'support',
      title: `14. ${t('sitemapNoticeTitle')}`,
      links: [{ label: t('sitemapNoticeLink'), to: '/notice/matching' }]
    },
    {
      icon: BookOpen,
      theme: 'support',
      title: `15. ${t('sitemapBibleFlowingTitle')}`,
      links: [
        {
          label: t('sitemapDonateBtn'),
          to: 'https://mall.godpeople.com/?G=1721883418-5'
        }
      ]
    },
    {
      icon: BookOpen,
      theme: 'support',
      title: `16. ${t('sitemapBooksFlowingTitle')}`,
      links: [
        {
          label: t('sitemapBook1'),
          to: 'https://mall.godpeople.com/?G=1780560102-5'
        },
        {
          label: t('sitemapBook2'),
          to: 'https://mall.godpeople.com/?G=1780557148-0'
        },
        {
          label: t('sitemapBook3'),
          to: 'https://mall.godpeople.com/?G=1780558629-1'
        }
      ]
    },
    {
      icon: Heart,
      theme: 'support',
      title: `17. ${t('sitemapSeumTitle')}`,
      links: [
        {
          label: t('sitemapSeumDonateBtn'),
          to: 'https://online.mrm.or.kr/sr5t4uf'
        }
      ]
    }
  ];

  return (
    <section
      id="hero-sitemap"
      className="sitemap-bento-section"
      aria-label={t('sitemapBentoTitle')}
    >
      <div className="sitemap-bento-shell">
        {/* 상단 은은한 배경 배너 */}
        <div className="sitemap-bento-hero">
          <div className="sitemap-bento-hero-text">
            <h1 className="sitemap-bento-title">{t('sitemapBentoTitle')}</h1>
            <p className="sitemap-bento-subtitle">{t('sitemapBentoSubtitle')}</p>
          </div>
          <div className="sitemap-bento-legend" aria-hidden="true">
            <span className="sitemap-legend-pill">
              <span className="sitemap-dot sitemap-dot--inside" />
              {t('sitemapLegendInside')}
            </span>
            <span className="sitemap-legend-pill">
              <span className="sitemap-dot sitemap-dot--outside" />
              {t('sitemapLegendOutside')}
            </span>
            <span className="sitemap-legend-pill">
              <span className="sitemap-dot sitemap-dot--support" />
              {t('sitemapLegendSupport')}
            </span>
          </div>
        </div>

        {/* 상단 2+1 벤토 영역 */}
        <div className="sitemap-bento-top-grid">
          <div className="sitemap-bento-featured-grid">
            {featuredCards.map((card, idx) => (
              <SitemapCard key={idx} {...card} />
            ))}
          </div>

          <aside className="sitemap-bento-bridge-card">
            <div>
              <span className="sitemap-bridge-badge">{t('sitemapBridgeBadge')}</span>
              <h2 className="sitemap-bridge-title">{t('sitemapBridgeTitle')}</h2>
              <p className="sitemap-bridge-desc">{t('sitemapBridgeDesc')}</p>
            </div>
            <div className="sitemap-bridge-actions">
              <a
                href="http://pf.kakao.com/_ptYAG/chat"
                target="_blank"
                rel="noopener noreferrer"
                className="sitemap-bridge-btn-primary"
              >
                {t('sitemapVolunteerApplyBtn')}
              </a>
              <Link to="/programs#book-project" className="sitemap-bridge-btn-secondary">
                {t('sitemapDonateShortcutBtn')}
              </Link>
            </div>
          </aside>
        </div>

        {/* 중단 4열 사역 그리드 */}
        <div className="sitemap-bento-mid-grid">
          {midCards.map((card, idx) => (
            <SitemapCard key={idx} {...card} />
          ))}
        </div>

        {/* 하단 6열 참여·공지·후원·다국어 그리드 */}
        <div className="sitemap-bento-bottom-grid">
          {bottomCards.map((card, idx) => (
            <SitemapCard key={idx} {...card} />
          ))}

          {/* 18. 다국어 묵상편지 다운로드 */}
          <article className="sitemap-card sitemap-card--support">
            <div className="sitemap-card-header">
              <Globe size={18} className="sitemap-card-icon" aria-hidden="true" />
              <h3 className="sitemap-card-title">{`18. ${t('sitemapDownloadTitle')}`}</h3>
            </div>
            <div className="sitemap-lang-grid">
              {MEDITATION_LANGS.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => onSelectMeditationLang(lang.code)}
                  className="sitemap-lang-btn"
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default SitemapBento;
