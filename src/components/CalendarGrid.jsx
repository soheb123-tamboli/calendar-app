import React, { useMemo, useState, useEffect } from 'react';

const CalendarGrid = ({ currentDate, selection, setSelection, onPrevMonth, onNextMonth }) => {
  const [animationKey, setAnimationKey] = useState(0);

  useEffect(() => {
    setAnimationKey(prev => prev + 1);
  }, [currentDate]);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // Calendar math
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayObj = new Date(year, month, 1);
  let firstDayIndex = firstDayObj.getDay(); 
  // JS getDay(): 0 is Sunday, 1 is Monday. 
  // We want Monday (0) to Sunday (6) for our grid.
  firstDayIndex = firstDayIndex === 0 ? 6 : firstDayIndex - 1;

  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const handleDayClick = (dayStr) => {
    const clickedDate = new Date(dayStr);
    
    // If no start, set start
    if (!selection.start || (selection.start && selection.end)) {
      setSelection({ start: dayStr, end: null });
    } 
    // If start exists and no end, logic to handle end or reverse start
    else if (selection.start && !selection.end) {
      const startDateObj = new Date(selection.start);
      if (clickedDate < startDateObj) {
        // Clicked before start, make it new start
        setSelection({ start: dayStr, end: selection.start });
      } else {
        // Normal end date selection
        setSelection({ start: selection.start, end: dayStr });
      }
    }
  };

  const getDayClasses = (dayStr, isCurrentMonth, dayOfWeekIndex) => {
    let classes = ['day-cell'];
    if (!isCurrentMonth) classes.push('prev-month');
    if (dayOfWeekIndex === 5 || dayOfWeekIndex === 6) classes.push('weekend'); // Saturday/Sunday styling

    if (!isCurrentMonth) return classes.join(' '); // No selection logic for outer month visually for simplicity

    const currentObj = new Date(dayStr);
    currentObj.setHours(0,0,0,0);

    const today = new Date();
    today.setHours(0,0,0,0);

    if (currentObj.getTime() === today.getTime()) {
      classes.push('today');
    }

    const startObj = selection.start ? new Date(selection.start).setHours(0,0,0,0) : null;
    const endObj = selection.end ? new Date(selection.end).setHours(0,0,0,0) : null;

    if (startObj && currentObj === startObj) {
      classes.push('selected-start');
      if (endObj) classes.push('has-end');
    }
    
    if (endObj && currentObj === endObj) {
      classes.push('selected-end');
      if (startObj) classes.push('has-start');
    }

    if (startObj && endObj && currentObj > startObj && currentObj < endObj) {
      classes.push('selected-in-range');
    }

    return classes.join(' ');
  };

  return (
    <div className="calendar-grid-container">
      <div className="calendar-nav">
        <button className="nav-btn" onClick={onPrevMonth}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
        </button>
        <button className="nav-btn" onClick={onNextMonth}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
        </button>
      </div>
      
      <div className="days-header">
        <span>MON</span>
        <span>TUE</span>
        <span>WED</span>
        <span>THU</span>
        <span>FRI</span>
        <span>SAT</span>
        <span>SUN</span>
      </div>

      <div className="days-grid animate-fade" key={animationKey}>
        {/* Previous month filler */}
        {Array.from({ length: firstDayIndex }).map((_, i) => {
          const prevDay = daysInPrevMonth - firstDayIndex + i + 1;
          const dayStr = `${month === 0 ? year - 1 : year}-${month === 0 ? 12 : month}-${prevDay}`;
          return <div key={`prev-${i}`} className={getDayClasses(dayStr, false, i)}>{prevDay}</div>;
        })}
        
        {/* Current month days */}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1;
          const dayStr = `${year}-${month + 1}-${day}`; // Using 1-indexed month for Date parseable string format consistently
          const dayOfWeekIndex = (firstDayIndex + i) % 7;
          return (
            <div 
              key={`curr-${day}`} 
              className={getDayClasses(dayStr, true, dayOfWeekIndex)}
              onClick={() => handleDayClick(dayStr)}
            >
              {day}
            </div>
          );
        })}
        
        {/* Next month filler */}
        {Array.from({ length: 42 - (firstDayIndex + daysInMonth) }).map((_, i) => {
          const nextDay = i + 1;
          const dayStr = `${month === 11 ? year + 1 : year}-${month === 11 ? 1 : month + 2}-${nextDay}`;
          const dayOfWeekIndex = (firstDayIndex + daysInMonth + i) % 7;
          return <div key={`next-${i}`} className={getDayClasses(dayStr, false, dayOfWeekIndex)}>{nextDay}</div>;
        })}
      </div>
    </div>
  );
};

export default CalendarGrid;
