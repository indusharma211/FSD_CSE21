import { useState } from 'react';

const NOTE_FILES = ['FSD-Node.pdf', 'React-Notes.pdf', 'JavaScript-Notes.pdf'];
const CATEGORIES = ['Backend', 'Frontend', 'Language', 'Database', 'Other'];

const initialForm = {
  title: '',
  category: 'Backend',
  description: '',
  fileName: NOTE_FILES[0]
};

function AddNoteForm({ onCreate }) {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setForm(current => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await onCreate(form);
      setForm(initialForm);
    } catch (err) {
      setError(err.message || 'Unable to add note');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="add-note-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <span className="eyebrow">MongoDB CRUD</span>
        <h2>Add a note</h2>
        <p>Create a note record linked to one of the PDF resources on the server.</p>
      </div>

      <div className="form-field">
        <label htmlFor="note-title">Title</label>
        <input
          id="note-title"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="e.g. Express Routing Cheatsheet"
          maxLength={120}
          required
        />
      </div>

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="note-category">Category</label>
          <select
            id="note-category"
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            {CATEGORIES.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="note-file">PDF file</label>
          <select
            id="note-file"
            name="fileName"
            value={form.fileName}
            onChange={handleChange}
          >
            {NOTE_FILES.map(fileName => (
              <option key={fileName} value={fileName}>
                {fileName}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="note-description">Description</label>
        <textarea
          id="note-description"
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Short summary of what this note covers"
          maxLength={500}
          rows={3}
        />
      </div>

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="primary-button" disabled={submitting}>
        {submitting ? 'Saving…' : 'Save note'}
      </button>
    </form>
  );
}

export default AddNoteForm;
