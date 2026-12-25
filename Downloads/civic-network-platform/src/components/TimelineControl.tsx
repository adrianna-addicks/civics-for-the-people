import React from 'react'

interface TimelineControlProps {
  startDate: string
  endDate: string
  onDateChange: (start: string, end: string) => void
}

export const TimelineControl: React.FC<TimelineControlProps> = ({ startDate, endDate, onDateChange }) => {
  return (
    <div style={{ padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '8px', marginBottom: '20px' }}>
      <label>
        Start Date:
        <input
          type="date"
          value={startDate}
          onChange={(e) => onDateChange(e.target.value, endDate)}
          style={{ marginLeft: '10px', marginRight: '20px' }}
        />
      </label>
      <label>
        End Date:
        <input
          type="date"
          value={endDate}
          onChange={(e) => onDateChange(startDate, e.target.value)}
          style={{ marginLeft: '10px' }}
        />
      </label>
    </div>
  )
}
