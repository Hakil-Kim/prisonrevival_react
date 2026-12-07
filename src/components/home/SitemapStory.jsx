import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronDown, ChevronUp, ArrowRight, ExternalLink, Globe } from 'lucide-react';
import './SitemapStory.css';

const MEDITATION_LANGS = [
  { code: 'ko', label: 'KO' },
  { code: 'en', label: 'EN' },
  { code: 'zh', label: '中文' },
  { code: 'es', label: 'ES' },
  { code: 'pt', label: 'PT' },
  { code: 'tl', label: 'TL' }
];

const SitemapStory = ({ onSelectMeditationLang }) => {
  const { t } = useTranslation();
  const [openCardIds, setOpenCardIds] = useState({});

  const toggleCard = (id) => {
    setOpenCardIds((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const storyCards = [
    {
      id: 'inside',
      tag: t('storyCard1Tag'),
      title: t('storyCard1Title'),
      desc: t('storyCard1Desc'),
      img: '/images/intro_hero_bg_bible.png',
      links: [
        { label: t('navIntro'), to: '/intro' },
        { label: t('navSubMissionary'), to: '/intro#missionary' },
        { label: t('navSubBible'), to: '/programs#bible' },
        { label: t('navSubMonastery'), to: '/programs#monastery' },
        { label: t('storyLinkPrayerFlowing'), to: '/programs#prayer' },
        { label: t('navSubHomeless'), to: '/volunteer-programs#homeless' }
      ]
    },
    {
      id: 'meditation',
      tag: t('storyCard2Tag'),
      title: t('storyCard2Title'),
      desc: t('storyCard2Desc'),
      img: '/images/hero-bright.png',
      showLangPicker: true,
      links: [
        { label: t('sitemapMeditationLink1'), to: '/meditation' },
        { label: t('sitemapMeditationLink2'), to: '/notice/matching' },
        { label: t('sitemapNoticeTitle'), to: '/notice/matching' }
      ]
    },
    {
      id: 'angeltree',
      tag: t('storyCard3Tag'),
      title: t('storyCard3Title'),
      desc: t('storyCard3Desc'),
      img: '/images/intro_bg.png',
      links: [
        { label: t('navSubAngelIntro'), to: '/angeltree' },
        { label: t('navSubChristmas'), to: '/angeltree#christmas' },
        { label: t('navSubMannaSeum'), to: '/angeltree#manna-seum' },
        { label: t('navSubMannaAngel'), to: '/angeltree#manna-angel' },
        { label: t('sitemapTestimonyLink'), to: '/youtube#inside' }
      ]
    },
    {
      id: 'join',
      tag: t('storyCard4Tag'),
      title: t('storyCard4Title'),
      desc: t('storyCard4Desc'),
      img: '/images/volunteer_guide_hero_bg.png',
      links: [
        { label: t('sitemapVolunteerApplyBtn'), to: 'http://pf.kakao.com/_ptYAG/chat' },
        { label: t('storyLinkGuideAndContributors'), to: '/volunteer-guide' },
        { label: t('storyLinkBookDonate'), to: '/programs#book-project' },
        { label: t('sitemapSeumTitle'), to: 'https://online.mrm.or.kr/sr5t4uf' },
        { label: t('sitemapMediaLink'), to: '/youtube' }
      ]
    }
  ];

  return (
    <section
      id="hero-sitemap"
      className="sitemap-story-section"
      aria-label={t('sitemapStoryHeading')}
    >
      <div className="sitemap-story-container">
        <header className="sitemap-story-header">
          <span className="sitemap-story-eyebrow">{t('sitemapStoryEyebrow')}</span>
          <h1 className="sitemap-story-heading">{t('sitemapStoryHeading')}</h1>
          <p className="sitemap-story-subheading">{t('sitemapStorySubheading')}</p>
        </header>

        <div className="sitemap-story-grid">
          {storyCards.map((card) => {
            const isOpen = !!openCardIds[card.id];
            const menuId = `story-menu-${card.id}`;

            return (
              <article
                key={card.id}
                className={`sitemap-story-card ${isOpen ? 'sitemap-story-card--open' : ''}`}
              >
                <div className="sitemap-story-media">
                  <img
                    src={card.img}
                    alt={card.title}
                    className="sitemap-story-img"
                    loading="eager"
                    decoding="async"
                  />
                  <span className="sitemap-story-tag">{card.tag}</span>
                </div>

                <div className="sitemap-story-body">
                  <div>
                    <h2 className="sitemap-story-title">{card.title}</h2>
                    <p className="sitemap-story-desc" style={{ marginTop: '0.45rem' }}>
                      {card.desc}
                    </p>
                  </div>

                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={menuId}
                    onClick={() => toggleCard(card.id)}
                    className="sitemap-story-toggle"
                  >
                    <span>
                      {isOpen ? t('sitemapStoryCloseMenu') : t('sitemapStoryOpenMenu')}
                    </span>
                    {isOpen ? (
                      <ChevronUp size={16} aria-hidden="true" />
                    ) : (
                      <ChevronDown size={16} aria-hidden="true" />
                    )}
                  </button>

                  {isOpen && (
                    <div id={menuId} className="sitemap-story-menu">
                      {card.links.map((item, idx) => {
                        const isExternal = item.to.startsWith('http');
                        return isExternal ? (
                          <a
                            key={idx}
                            href={item.to}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="sitemap-story-link"
                          >
                            <span>{item.label}</span>
                            <ExternalLink size={14} aria-hidden="true" style={{ flexShrink: 0 }} />
                          </a>
                        ) : (
                          <Link key={idx} to={item.to} className="sitemap-story-link">
                            <span>{item.label}</span>
                            <ArrowRight size={14} aria-hidden="true" style={{ flexShrink: 0 }} />
                          </Link>
                        );
                      })}

                      {card.showLangPicker && (
                        <div className="sitemap-story-lang-wrap">
                          <span
                            className="sitemap-story-lang-label"
                            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                          >
                            <Globe size={13} aria-hidden="true" />
                            {t('sitemapDownloadTitle')}
                          </span>
                          <div className="sitemap-story-lang-grid">
                            {MEDITATION_LANGS.map((lang) => (
                              <button
                                key={lang.code}
                                type="button"
                                onClick={() => onSelectMeditationLang(lang.code)}
                                className="sitemap-story-lang-btn"
                              >
                                {lang.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SitemapStory;
