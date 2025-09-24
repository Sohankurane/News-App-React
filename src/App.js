import React, { useEffect, useState } from 'react';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import NewsList from './components/NewsList';
import './App.css';

const API_KEY = '367f6630a09b4f0da9e3b4c4127032ad';
const PAGE_SIZE = 10;

export default function App() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('general');
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  const fetchNews = async () => {
    setLoading(true);
    setError(null);
    try {
      let url = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${API_KEY}&category=${category}&pageSize=${PAGE_SIZE}&page=${page}`;
      if (search.trim()) url += `&q=${encodeURIComponent(search.trim())}`;
      if (fromDate) url += `&from=${fromDate}`;
      if (toDate) url += `&to=${toDate}`;

      const response = await fetch(url);
      const data = await response.json();

      if (data.status !== 'ok') throw new Error(data.message || 'Failed to fetch news');

      setArticles(data.articles);
      setTotalResults(data.totalResults);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  useEffect(() => {
    setPage(1);
  }, [category, fromDate, toDate]);

  useEffect(() => {
    fetchNews();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, page, fromDate, toDate]);

  const handleSearch = () => {
    setPage(1);
    fetchNews();
  };

  const totalPages = Math.ceil(totalResults / PAGE_SIZE);

  return (
    <div className="container">
      <h1 className="title">Today's Top News</h1>

      <SearchBar search={search} setSearch={setSearch} onSearch={handleSearch} />
      <CategoryFilter category={category} setCategory={setCategory} />

      <div className="dateFilterContainer">
        <label>
          From:{' '}
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="dateInput"
          />
        </label>
        <label>
          To:{' '}
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            max={new Date().toISOString().split('T')[0]}
            className="dateInput"
          />
        </label>
      </div>

      {loading && <p className="loading">Loading news...</p>}
      {error && <p className="error">Error: {error}</p>}

      {!loading && !error && (
        <>
          <NewsList articles={articles} />
          {totalPages > 1 && (
            <div className="pagination">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => Math.max(p - 1, 1))}
                className="pageButton"
              >
                Previous
              </button>
              <span className="pageInfo">
                Page {page} of {totalPages}
              </span>
              <button
                disabled={page === totalPages}
                onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                className="pageButton"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
