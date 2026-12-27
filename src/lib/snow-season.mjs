const sriLankaMonthFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Colombo',
  calendar: 'gregory',
  numberingSystem: 'latn',
  month: '2-digit',
});

export function isSnowSeason(date) {
  const month = sriLankaMonthFormatter
    .formatToParts(date)
    .find((part) => part.type === 'month').value;

  return month === '12';
}
