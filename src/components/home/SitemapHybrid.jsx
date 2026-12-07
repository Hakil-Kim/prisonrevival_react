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
import './SitemapHybrid.css';

const MEDITATION_LANGS = [
  { code: 'ko', label: 'KO' },
  { code: 'en', label: 'EN' },
  { code: 'zh', label: '中文' },
  { code: 'es', label: 'ES' },
  { code: 'pt', label: 'PT' },
  { code: 'tl', label: 'TL' }
];

const GlassCard = ({ icon: Icon, title, theme, links }) => (
  <article className={`sitemap-glass-card sitemap-glass-card--${theme}`}>
    <div className="sitemap-glass-card-head">
      <Icon size={16} className="sitemap-glass-card-icon" aria-hidden="true" />
      <h3 className="sitemap-glass-card-title">{title}</h3>
    </div>
    <ul className="sitemap-glass-links">
      {links.map((item, idx) => {
        const isExternal = item.to.startsWith('http');
        return (
          <li key={idx}>
            {isExternal ? (
              <a
                href={item.to}
                target="_blank"
                rel="noopener noreferrer"
                className="sitemap-glass-link"
              >
                <span>· {item.label}</span>
                <ExternalLink size={11} aria-hidden="true" style={{ opacity: 0.65 }} />
              </a>
            ) : (
              <Link to={item.to} className="sitemap-glass-link">
                <span>· {item.label}</span>
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  </article>
);

const SitemapHybrid = ({ onSelectMeditationLang }) => {
  const { t } = useTranslation();

  const insideCards = [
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
      icon: BookOpen,
      theme: 'inside',
      title: `3. ${t('sitemapAllianceTitle')}`,
      links: [{ label: t('navSubBible'), to: '/programs#bible' }]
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
      icon: Users,
      theme: 'inside',
      title: `7. ${t('navSubHomeless')}`,
      links: [{ label: t('navSubHomeless'), to: '/volunteer-programs#homeless' }]
    },
    {
      icon: Sparkles,
      theme: 'inside',
      title: `4. ${t('navSubMonastery')}`,
      links: [{ label: t('navSubMonastery'), to: '/programs#monastery' }]
    },
    {
      icon: Heart,
      theme: 'inside',
      title: `6. ${t('navSubFlowing')}`,
      links: [{ label: t('navSubFlowing'), to: '/programs#flowing' }]
    },
    {
      icon: HandHeart,
      theme: 'inside',
      title: `5. ${t('navSubPrayer')}`,
      links: [
        { label: t('navSubSaturdayPrayer'), to: '/volunteer-programs#saturday-prayer' },
        { label: t('navSubPersonalPrayer'), to: '/volunteer-programs#personal-prayer' }
      ]
    }
  ];

  const outsideCards = [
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
      className="sitemap-hybrid-section"
      aria-label={t('sitemapBentoTitle')}
    >
      <div className="sitemap-hybrid-canvas">
        {/* 상단 타이틀 바 */}
        <header className="sitemap-hybrid-header">
          <span className="sitemap-hybrid-village-tag sitemap-hybrid-village-tag--inside">
            {t('sitemapLegendInside')} (1~7)
          </span>
          <div className="sitemap-hybrid-title-group">
            <h1 className="sitemap-hybrid-title">{t('sitemapBentoTitle')}</h1>
            <p className="sitemap-hybrid-subtitle">{t('sitemapBentoSubtitle')}</p>
          </div>
          <span className="sitemap-hybrid-village-tag sitemap-hybrid-village-tag--outside">
            {t('sitemapLegendOutside')} (8~12)
          </span>
        </header>

        {/* 3단 브릿지 맵 (좌: 담장안 / 중: 회복의 다리 / 우: 담장밖) */}
        <div className="sitemap-hybrid-bridge-grid">
          <div className="sitemap-hybrid-zone sitemap-hybrid-zone--inside">
            <div className="sitemap-hybrid-zone-cards">
              {insideCards.map((card, idx) => (
                <GlassCard key={idx} {...card} />
              ))}
            </div>
          </div>

          <div className="sitemap-hybrid-center">
            <div className="sitemap-bridge-connector" aria-hidden="true">
              <span className="sitemap-bridge-line" />
              <span className="sitemap-bridge-pill">{t('sitemapBridgeBadge')}</span>
              <span className="sitemap-bridge-line" />
            </div>

            <div className="sitemap-bridge-hub">
              <h2 className="sitemap-bridge-hub-title">{t('sitemapBridgeTitle')}</h2>
              <p className="sitemap-bridge-hub-desc">{t('sitemapBridgeDesc')}</p>
              <a
                href="http://pf.kakao.com/_ptYAG/chat"
                target="_blank"
                rel="noopener noreferrer"
                className="sitemap-hybrid-cta-primary"
              >
                {t('sitemapVolunteerApplyBtn')}
              </a>
              <Link to="/programs#book-project" className="sitemap-hybrid-cta-secondary">
                {t('sitemapDonateShortcutBtn')}
              </Link>
            </div>
          </div>

          <div className="sitemap-hybrid-zone sitemap-hybrid-zone--outside">
            <div className="sitemap-hybrid-zone-cards sitemap-hybrid-zone-cards--outside">
              {outsideCards.map((card, idx) => (
                <GlassCard key={idx} {...card} />
              ))}
            </div>
          </div>
        </div>

        {/* 하단 6열 독(Dock) 바 */}
        <div className="sitemap-hybrid-bottom-dock">
          {bottomCards.map((card, idx) => (
            <GlassCard key={idx} {...card} />
          ))}

          {/* 18. 다국어 묵상편지 다운로드 */}
          <article className="sitemap-glass-card sitemap-glass-card--support">
            <div className="sitemap-glass-card-head">
              <Globe size={16} className="sitemap-glass-card-icon" aria-hidden="true" />
              <h3 className="sitemap-glass-card-title">{`18. ${t('sitemapDownloadTitle')}`}</h3>
            </div>
            <div className="sitemap-hybrid-lang-grid">
              {MEDITATION_LANGS.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => onSelectMeditationLang(lang.code)}
                  className="sitemap-hybrid-lang-btn"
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

export default SitemapHybrid;
