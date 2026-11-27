import { useEffect, useState, useCallback } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../api/client';
import Loader from '../components/Loader';
import ErrorBanner from '../components/ErrorBanner';

export default function ItemDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');

  const fetchDetail = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.getById(id);
      setItem(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchDetail();
  }, [fetchDetail]);

  const handleDelete = async () => {
    if (!window.confirm('Delete this task permanently?')) return;
    setDeleting(true);
    try {
      await api.remove(id);
      navigate('/');
    } catch (err) {
      setError(err.message);
      setDeleting(false);
    }
  };

  if (loading) return <Loader message="Fetching task details..." />;
  if (error) return <ErrorBanner message={error} onRetry={fetchDetail} />;
  if (!item) return null;

  const label =
    item.status || (typeof item.completed === 'boolean' ? (item.completed ? 'completed' : 'pending') : 'active');

  return (
    <section className="detail-card">
      <div className="page-header">
        <Link to="/" className="back-link">
          &larr; Back to List
        </Link>
        <span className={`badge ${label}`}>{label}</span>
      </div>

      <h1>{item.title || item.name}</h1>
      <p className="detail-body">{item.description || 'No description available.'}</p>

      <dl className="meta-list">
        <div>
          <dt>Record ID</dt>
          <dd>{item.id}</dd>
        </div>
        {item.created_at && (
          <div>
            <dt>Created At</dt>
            <dd>{new Date(item.created_at).toLocaleString()}</dd>
          </div>
        )}
      </dl>

      <div className="card-actions">
        <Link to={`/items/${item.id}/edit`} className="btn btn-primary">
          Edit Task
        </Link>
        <button
          type="button"
          className="btn btn-danger"
          onClick={handleDelete}
          disabled={deleting}
        >
          {deleting ? 'Deleting...' : 'Delete'}
        </button>
      </div>
    </section>
  );
}
