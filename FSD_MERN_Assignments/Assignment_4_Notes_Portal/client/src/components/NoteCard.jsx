function NoteCard({ note, downloadUrl }) {
  return (
    <article className="note-card">
      <div className="note-card-topline">
        <span className="note-subject">{note.subject}</span>
        <span className="note-extension">PDF</span>
      </div>

      <div className="note-card-body">
        <h2>{note.title}</h2>
        <p className="note-file-name">{note.fileName}</p>
        <p className="note-description">{note.description}</p>
      </div>

      <a className="download-button" href={downloadUrl} download>
        Download PDF
        <span aria-hidden="true">↓</span>
      </a>
    </article>
  );
}

export default NoteCard;
