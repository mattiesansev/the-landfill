import React from "react";
import AuthorFooter from "../../../components/AuthorFooter";

const RoundupArticleLayout = ({ title, postDate, authors, subtitle, stats, children }) => (
  <div className="single">
    <div className="content">
      <div className="title">{title}</div>
      {authors.map((author) => (
        <AuthorFooter
          key={author.name}
          authorImageUrl={author.photo}
          postDate={postDate}
          authorName={author.name}
        />
      ))}
      {subtitle && <div className="subtitle">{subtitle}</div>}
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
