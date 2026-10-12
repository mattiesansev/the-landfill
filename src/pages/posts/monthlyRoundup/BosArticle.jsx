import React, { useEffect, lazy, Suspense, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const LandmarkMap = lazy(() => import("./LandmarkMap"));
const LandmarkMapJuly2026 = lazy(() => import("./LandmarkMapJuly2026"));
const HousingTrustFundMap = lazy(() => import("./HousingTrustFundMap"));

function renderInlineLinks(text) {
  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
  if (!linkRegex.test(text)) return text;
  linkRegex.lastIndex = 0;
  const parts = [];
  let lastIndex = 0;
  let match;
  let i = 0;
  while ((match = linkRegex.exec(text)) !== null) {
    if (match.index > lastIndex) parts.push(text.slice(lastIndex, match.index));
    parts.push(<a key={i++} href={match[2]} target="_blank" rel="noopener noreferrer">{match[1]}</a>);
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) parts.push(text.slice(lastIndex));
  return parts;
}

const BosArticle = () => {
  const { month, isleId } = useParams();
  const navigate = useNavigate();
  const [isle, setIsle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadIsle() {
      setLoading(true);
      setError(null);
      setIsle(null);

      try {
        const response = await fetch(`/roundups/${month}.json`);
        if (!response.ok) throw new Error("Roundup data not found");
        const data = await response.json();
        const matchingIsle = data.isles?.find((item) => item.id === isleId);

        if (!matchingIsle) throw new Error("Article not found");
        if (!cancelled) setIsle(matchingIsle);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadIsle();
    return () => {
      cancelled = true;
    };
  }, [month, isleId]);

  if (loading) return <div className="weekly-report-loading">Loading...</div>;
  if (error) return <div className="weekly-report-error">Error: {error}</div>;
  if (!isle) return null;

  return (
    <div className="monthly-roundup bos-article">
      <button className="back-link" onClick={() => navigate(`/post/monthly-roundup/${month}`)}>
        ← Back to {month} roundup
      </button>
      <article>
        <div className="isle-modal-header">
          <h1>{isle.title}</h1>
        </div>
        {isle.stats && isle.stats.length > 0 && (
          <ul className="isle-modal-stats">
            {isle.stats.map((stat, i) => (
              <li key={i}>
                <span className="isle-stat-value">{stat.value}</span>{" "}
                <span className="isle-stat-label">{stat.label}</span>
              </li>
            ))}
          </ul>
        )}
        {isle.sections &&
          isle.sections.map((section, i) => (
            <div key={i} className="isle-modal-section">
              <div className="isle-modal-section-title">{section.title}</div>
              {section.body && section.body.split("\n\n").map((para, k) => (
                <p key={k}>{renderInlineLinks(para)}</p>
              ))}
              {section.list && section.list.length > 0 && (
                <ol className="isle-section-list">
                  {section.list.map((item, j) => <li key={j}>{item}</li>)}
                </ol>
              )}
              {section.body_after && section.body_after.split("\n\n").map((para, k) => (
                <p key={k}>{renderInlineLinks(para)}</p>
              ))}
              {section.prompt && (
                <div className="section-card-prompt">
                  {section.prompt}
                </div>
              )}
              {section.links && section.links.filter((l) => l.url).length > 0 && (
                <ul className="isle-modal-links">
                  {section.links
                    .filter((l) => l.url)
                    .map((link, j) => (
                      <li key={j}>
                        <a href={link.url} target="_blank" rel="noopener noreferrer">
                          {link.text}
                        </a>
                      </li>
                    ))}
                </ul>
              )}
              {section.image && (
                <img src={section.image} alt="" className="isle-section-image" />
              )}
              {section.landmarks_map && (
                <Suspense fallback={<div className="landmark-map-loading">Loading map…</div>}>
                  <LandmarkMap />
                </Suspense>
              )}
              {section.landmarks_map_july_2026 && (
                <Suspense fallback={<div className="landmark-map-loading">Loading map…</div>}>
                  <LandmarkMapJuly2026 />
                </Suspense>
              )}
              {section.housing_map && (
                <Suspense fallback={<div className="landmark-map-loading">Loading map…</div>}>
                  <HousingTrustFundMap />
                </Suspense>
              )}
            </div>
          ))}
      </article>
    </div>
  );
};

export default BosArticle;
