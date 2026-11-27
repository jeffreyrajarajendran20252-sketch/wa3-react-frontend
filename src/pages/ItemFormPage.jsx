import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../api/client';
import Loader from '../components/Loader';
import ErrorBanner from '../components/ErrorBanner';

export default function ItemFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: '',
    description: '',
    status: 'pending',
    completed: false,
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(isEdit);
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');

  useEffect(() => {
    if (!isEdit) return;
    let ignore = false;

    async function loadExisting() {
      try {
        const data = await api.getById(id);
        if (!ignore) {
          setForm({
            title: data.title || data.name || '',
            description: data.description || '',
            status: data.status || (data.completed ? 'completed' : 'pending'),
            completed: Boolean(data.completed),
          });
        }
      } catch (err) {
        if (!ignore) setApiError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadExisting();
    return () => {
      ignore = true;
    };
  }, [id, isEdit]);

  const validate = () => {
    const errors = {};
    if (!form.title.trim()) {
      errors.title = 'Title is required.';
    } else if (form.title.trim().length < 3) {
      errors.title = 'Title must be at least 3 characters.';
    }

    if (!form.description.trim()) {
      errors.description = 'Description is required.';
    } else if (form.description.trim().length < 10) {
      errors.description = 'Description must be at least 10 characters.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
      ...(name === 'status' ? { completed: value === 'completed' } : {}),
    }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setApiError('');
    try {
      if (isEdit) {
        await api.update(id, form);
        navigate(`/items/${id}`);
      } else {
        const created = await api.create(form);
        navigate(created?.id ? `/items/${created.id}` : '/');
      }
    } catch (err) {
      setApiError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader message="Loading task into form..." />;

  return (
    <section className="form-card">
      <div className="page-header">
        <h1>{isEdit ? `Edit Task #${id}` : 'Create New Task'}</h1>
        <Link to={isEdit ? `/items/${id}` : '/'} className="back-link">
          Cancel
        </Link>
      </div>

      {apiError && <ErrorBanner message={apiError} />}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="title">Title *</label>
          <input
            id="title"
            name="title"
            type="text"
            value={form.title}
            onChange={handleChange}
            placeholder="e.g., Integrate REST API endpoints"
            aria-invalid={Boolean(fieldErrors.title)}
          />
          {fieldErrors.title && <span className="field-error">{fieldErrors.title}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="status">Status</label>
          <select id="status" name="status" value={form.status} onChange={handleChange}>
            <option value="pending">Pending</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            name="description"
            rows="4"
            value={form.description}
            onChange={handleChange}
            placeholder="Describe the task in at least 10 characters..."
            aria-invalid={Boolean(fieldErrors.description)}
          />
          {fieldErrors.description && (
            <span className="field-error">{fieldErrors.description}</span>
          )}
        </div>

        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Saving...' : isEdit ? 'Update Task' : 'Create Task'}
        </button>
      </form>
    </section>
  );
}
