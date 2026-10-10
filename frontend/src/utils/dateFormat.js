// форматирует ISO-строку в человекочитаемый формат даты и времени
export const formatDateTime = (isoString) => {
  if (!isoString) return '';
  
  const date = new Date(isoString);
  
  // Format: "Dec 26, 2025 · 1:29 AM"
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  const month = monthNames[date.getUTCMonth()];
  const day = date.getUTCDate();
  const year = date.getUTCFullYear();
  
  let hours = date.getUTCHours();
  const minutes = String(date.getUTCMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  
  return `${month} ${day}, ${year} · ${hours}:${minutes} ${ampm}`;
};

// форматирует ISO-строку только во время (часы и минуты)
export const formatTime = (isoString) => {
  if (!isoString) return '';
  
  const date = new Date(isoString);
  
  let hours = date.getUTCHours();
  const minutes = String(date.getUTCMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  
  return `${hours}:${minutes} ${ampm}`;
};

// форматирует ISO-строку в формат даты (день, месяц, год)
export const formatDate = (isoString) => {
  if (!isoString) return '';
  
  const date = new Date(isoString);
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  const month = monthNames[date.getUTCMonth()];
  const day = date.getUTCDate();
  const year = date.getUTCFullYear();
  
  return `${month} ${day}, ${year}`;
};
