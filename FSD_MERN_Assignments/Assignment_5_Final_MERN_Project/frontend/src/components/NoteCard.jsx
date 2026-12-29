function NoteCard({ note, downloadUrl, onDelete, deleting }) {
  const createdLabel = note.createdAt
    ? new Date(note.createdAt).toLocaleDateString(undefined, {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      })
    : '';

  return (
    <article className="note-card">
      <div className="note-card-topline">
        <span className="note-category">{note.category}</span>
        {createdLabel && <span className="note-date">{createdLabel}</span>}
      </div>

      <div className="note-card-body">
        <h2>{note.title}</h2>
        <p className="note-file-name">{note.fileName}</p>
        <p className="note-description">{note.description || 'No description added.'}</p>
      </div>

      <div className="note-card-actions">
        <a className="download-button" href={downloadUrl} download>
          Download PDF <span aria-hidden="true">↓</span>
        </a>
        <button
          type="button"
          className="delete-button"
          onClick={() => onDelete(note)}
          disabled={deleting}
        >
          {deleting ? 'Deleting…' : 'Delete'}
        </button>
      </div>
    </article>
  );
}

export default NoteCard;
