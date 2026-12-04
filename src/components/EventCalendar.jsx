import React, { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

function EventCalendar() {
  const [date, setDate] = useState(new Date());

  return (
    <Calendar
      value={date}
      onChange={setDate}
    />
  );
}

export default EventCalendar;