import React from "react";
import AuthorFooter from "../../../components/AuthorFooter";
import ShareButton from "../../../components/ShareButton";

const RoundupArticleLayout = ({ title, postDate, authors, subtitle, stats, children }) => (
  <div className="single">
    <div className="content">
      <div className="title">{title}</div>
      {subtitle && <p className="dek">{subtitle}</p>}
      <div className="article-byline">
        <div className="article-authors">
          {authors.map((author) => (
            <AuthorFooter
              key={author.name}
              authorImageUrl={author.photo}
              postDate={postDate}
              authorName={author.name}
            />
          ))}
        </div>
        <ShareButton />
      </div>
      {stats?.length > 0 && (
        <ul className="isle-modal-stats">
          {stats.map((stat) => (
            <li key={stat.label}>
              <span className="isle-stat-value">{stat.value}</span>{" "}
              <span className="isle-stat-label">{stat.label}</span>
            </li>
          ))}
        </ul>
      )}
      {children}
    </div>
  </div>
);

export default RoundupArticleLayout;
