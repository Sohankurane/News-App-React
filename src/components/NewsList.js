import React from 'react';
import NewsCard from './NewsCard';
import styles from './NewsList.module.css';

export default function NewsList({ articles }) {
  if (!articles.length) {
    return <p className={styles.noArticles}>No articles found.</p>;
  }

  return (
    <div className={styles.list}>
      {articles.map((article, index) => (
        <NewsCard key={index} article={article} />
      ))}
    </div>
  );
}
