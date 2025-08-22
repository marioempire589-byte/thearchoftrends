import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import './App.css';
import CalendarView from './components/CalendarView';
import EventModal from './components/EventModal';

export interface CalendarEvent {
  id: number;
  title: string;
  start: Date;
  end: Date;
  description: string;
  location: string;
}

function App() {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [modalState, setModalState] = useState({
    isOpen: false,
    event: null as CalendarEvent | null,
    slotInfo: null as { start: Date, end: Date } | null,
  });

  useEffect(() => {
    const storedEvents = localStorage.getItem('events');
    if (storedEvents) {
      const parsedEvents = JSON.parse(storedEvents, (key, value) => {
        if (key === 'start' || key === 'end') {
          return new Date(value);
        }
        return value;
      });
      setEvents(parsedEvents);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('events', JSON.stringify(events));
  }, [events]);

  const handleSelectEvent = (event: CalendarEvent) => {
    setModalState({ isOpen: true, event, slotInfo: null });
  };

  const handleSelectSlot = (slotInfo: { start: Date, end: Date }) => {
    setModalState({ isOpen: true, event: null, slotInfo });
  };

  const handleCloseModal = () => {
    setModalState({ isOpen: false, event: null, slotInfo: null });
  };

  const handleSaveEvent = (eventData: Omit<CalendarEvent, 'id'>) => {
    if (modalState.event) {
      // Update existing event
      setEvents(
        events.map(e => {
          if (e.id === modalState.event!.id) {
            return { ...e, ...eventData };
          }
          return e;
        })
      );
    } else {
      // Create new event
      const newEvent: CalendarEvent = {
        id: Date.now(),
        ...eventData,
      };
      setEvents([...events, newEvent]);
    }
    handleCloseModal();
  };

  const handleDeleteEvent = (eventId: number) => {
    setEvents(events.filter(e => e.id !== eventId));
    handleCloseModal();
  };

  return (
    <Router>
      <div className="app-container">
        <div className="sidebar">
          <h2><i className="bi bi-calendar-week"></i> TODO Quest</h2>
          <ul className="nav flex-column">
            <li className="nav-item">
              <NavLink to="/calendar" className="nav-link">
                <i className="bi bi-calendar-event"></i> Calendar
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/board" className="nav-link">
                <i className="bi bi-kanban"></i> Board
              </NavLink>
            </li>
          </ul>
        </div>
        <div className="content">
          <Routes>
            <Route path="/" element={<Navigate to="/calendar" />} />
            <Route path="/calendar" element={
              <>
                <h1 className="mb-4">Calendar</h1>
                <CalendarView 
                  events={events} 
                  onSelectEvent={handleSelectEvent}
                  onSelectSlot={handleSelectSlot}
                />
              </>
            } />
            <Route path="/board" element={
              <>
                <h1 className="mb-4">Board</h1>
                <p>Kanban board coming soon!</p>
              </>
            } />
          </Routes>
        </div>
        {modalState.isOpen && (
          <EventModal
            event={modalState.event}
            slotInfo={modalState.slotInfo}
            onClose={handleCloseModal}
            onSave={handleSaveEvent}
            onDelete={handleDeleteEvent}
          />
        )}
      </div>
    </Router>
  );
}

export default App;