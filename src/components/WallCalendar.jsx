import React, { useState, useEffect } from 'react';
import CalendarHero from './CalendarHero';
import CalendarGrid from './CalendarGrid';
import NotesSection from './NotesSection';
import './WallCalendar.css';

const WallCalendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selection, setSelection] = useState({ start: null, end: null });
  
  // Persist notes per month. Default generic notes empty.
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('calendarNotes');
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem('calendarNotes', JSON.stringify(notes));
  }, [notes]);

  const activeNoteKey = selection.start ? selection.start : `${currentDate.getFullYear()}-${currentDate.getMonth()}`;
  
  const handleNotesChange = (text) => {
    setNotes(prev => ({ ...prev, [activeNoteKey]: text }));
  };

  const currentNotes = notes[activeNoteKey] || '';

  let notesTitle = `Notes for ${new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}`;
  if (selection.start) {
     const [y, m, d] = selection.start.split('-');
     notesTitle = `Notes for ${new Date(y, m - 1, d).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}`;
  }

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  return (
    <div className="calendar-container">
      {/* Visual rings mimicking the physical wire binding */}
      <div className="calendar-binding">
        {[...Array(24)].map((_, i) => (
          <div key={i} className="binding-ring"></div>
        ))}
      </div>

      <CalendarHero currentDate={currentDate} />
      
      <div className="calendar-bottom-panel">
        <NotesSection notes={currentNotes} onChange={handleNotesChange} title={notesTitle} />
        <CalendarGrid 
          currentDate={currentDate}
          selection={selection}
          setSelection={setSelection}
          onPrevMonth={handlePrevMonth}
          onNextMonth={handleNextMonth}
        />
      </div>
    </div>
  );
};

export default WallCalendar;
