export interface TimeLeft {
  years: number | string;
  months: number | string;
  days: number | string;
}

export function calcularTempoParaEvento(day: number, month: number, year: number): TimeLeft | null {
  const eventDate = new Date(year, month - 1, day);
  const today = new Date();

  if (
    eventDate.getFullYear() !== year ||
    eventDate.getMonth() !== month - 1 ||
    eventDate.getDate() !== day
  ) {
    return null;
  }

  if (eventDate <= today) return null;

  let years = eventDate.getFullYear() - today.getFullYear();
  let months = eventDate.getMonth() - today.getMonth();
  let days = eventDate.getDate() - today.getDate();

  if (days < 0) {
    months--;
    const prevMonthLastDay = new Date(eventDate.getFullYear(), eventDate.getMonth(), 0).getDate();
    days += prevMonthLastDay;
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  return { years, months, days };
}
