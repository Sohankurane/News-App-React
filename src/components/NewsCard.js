import React from 'react';
import styles from './NewsCard.module.css'; // Create this CSS module

export default function NewsCard({ article }) {
  return (
    <div className={styles.card}>
      {article.urlToImage && (
        <img src={article.urlToImage} alt="" className={styles.image} />
      )}
      <div className={styles.content}>
        <h3 className={styles.title}>{article.title}</h3>
        <p className={styles.description}>{article.description}</p>
        <a href={article.url} target="_blank" rel="noopener noreferrer" className={styles.link}>
          Read more
        </a>
      </div>
    </div>
  );
}
