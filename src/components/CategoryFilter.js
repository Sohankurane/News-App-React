import React from 'react';
import styles from './CategoryFilter.module.css'; // Create this CSS module

const CATEGORIES = ['business', 'entertainment', 'general', 'health', 'science', 'sports', 'technology'];

export default function CategoryFilter({ category, setCategory }) {
  return (
    <div className={styles.container}>
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          onClick={() => setCategory(cat)}
          className={`${styles.button} ${cat === category ? styles.active : ''}`}
        >
          {cat.charAt(0).toUpperCase() + cat.slice(1)}
        </button>
      ))}
    </div>
  );
}
