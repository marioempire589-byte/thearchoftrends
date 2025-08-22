import React from 'react';
import { CalendarEvent } from '../App';

interface EventModalProps {
  event: CalendarEvent | null;
  slotInfo: { start: Date, end: Date } | null;
  onClose: () => void;
  onSave: (eventData: Omit<CalendarEvent, 'id'>) => void;
  onDelete: (eventId: number) => void;
}

const EventModal: React.FC<EventModalProps> = ({ event, slotInfo, onClose, onSave, onDelete }) => {
  // I will implement the modal UI and logic in the next step.
  return (
    <div className="modal" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{event ? 'Edit Event' : 'Create Event'}</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <p>Event form will be here.</p>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Close</button>
            <button type="button" className="btn btn-primary">Save changes</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventModal;
