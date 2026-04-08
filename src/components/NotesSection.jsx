import React from 'react';

const NotesSection = ({ notes, onChange, title }) => {
  return (
    <div className="notes-container">
      <h3 className="notes-title">{title || "Notes"}</h3>
      <textarea 
        className="notes-textarea"
        value={notes}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Jot down memos for this date..."
        spellCheck="false"
      />
    </div>
  );
};

export default NotesSection;
