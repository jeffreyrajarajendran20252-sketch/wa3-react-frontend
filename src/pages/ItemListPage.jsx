import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import Loader from '../components/Loader';
import ErrorBanner from '../components/ErrorBanner';

export default function ItemListPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchItems = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.getAll();
      setItems(Array.isArray(data) ? data : data.results || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  if (loading) return <Loader />;
  if (error) return <ErrorBanner message={error} onRetry={fetchItems} />;

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>Tasks</h1>
          <p className="subtitle">Live records fetched from your REST API</p>
        </div>
        <Link to="/create" className="btn btn-primary">
          + Create Task
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="empty-box">
          <p>No records found in the database yet.</p>
          <Link to="/create" className="btn btn-primary">
            Add First Task
          </Link>
        </div>
      ) : (
        <div className="card-grid">
          {items.map((item) => {
            const label =
              item.status || (typeof item.completed === 'boolean' ? (item.completed ? 'completed' : 'pending') : 'active');
            return (
              <article key={item.id} className="card">
                <div className="card-top">
                  <span className={`badge ${label}`}>{label}</span>
                  <span className="muted">#{item.id}</span>
                </div>
                <h2>{item.title || item.name}</h2>
                <p className="card-desc">
                  {item.description || 'No description provided.'}
                </p>
                <div className="card-actions">
                  <Link to={`/items/${item.id}`} className="btn btn-secondary">
                    View Details
                  </Link>
                  <Link to={`/items/${item.id}/edit`} className="btn btn-outline">
                    Edit
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
