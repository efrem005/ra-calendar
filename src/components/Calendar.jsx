const MONTHS_NOMINATIVE = [
  'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
];

const MONTHS_GENITIVE = [
  'Января', 'Февраля', 'Марта', 'Апреля', 'Мая', 'Июня',
  'Июля', 'Августа', 'Сентября', 'Октября', 'Ноября', 'Декабря'
];

const DAYS_SHORT = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
const DAYS_FULL = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье'];

function Calendar({ date }) {
  const year = date.getFullYear();
  const month = date.getMonth();
  const day = date.getDate();
  const dayOfWeek = date.getDay();

  const dayIndex = dayOfWeek === 0 ? 6 : dayOfWeek - 1;

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);

  let firstDayWeekday = firstDayOfMonth.getDay();
  firstDayWeekday = firstDayWeekday === 0 ? 6 : firstDayWeekday - 1;

  const daysInMonth = lastDayOfMonth.getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const weeks = [];
  let currentDay = 1;
  let nextMonthDay = 1;

  const totalCells = Math.ceil((firstDayWeekday + daysInMonth) / 7) * 7;

  for (let i = 0; i < totalCells; i++) {
    const weekIndex = Math.floor(i / 7);
    if (!weeks[weekIndex]) {
      weeks[weekIndex] = [];
    }

    if (i < firstDayWeekday) {
      const prevDay = daysInPrevMonth - firstDayWeekday + i + 1;
      weeks[weekIndex].push({ day: prevDay, otherMonth: true });
    } else if (currentDay <= daysInMonth) {
      const isToday = currentDay === day;
      weeks[weekIndex].push({ day: currentDay, otherMonth: false, isToday });
      currentDay++;
    } else {
      weeks[weekIndex].push({ day: nextMonthDay, otherMonth: true });
      nextMonthDay++;
    }
  }

  return (
    <div className="ui-datepicker">
      <div className="ui-datepicker-material-header">
        <div className="ui-datepicker-material-day">{DAYS_FULL[dayIndex]}</div>
        <div className="ui-datepicker-material-date">
          <div className="ui-datepicker-material-day-num">{day}</div>
          <div className="ui-datepicker-material-month">{MONTHS_GENITIVE[month]}</div>
          <div className="ui-datepicker-material-year">{year}</div>
        </div>
      </div>
      <div className="ui-datepicker-header">
        <div className="ui-datepicker-title">
          <span className="ui-datepicker-month">{MONTHS_NOMINATIVE[month]}</span>&nbsp;<span className="ui-datepicker-year">{year}</span>
        </div>
      </div>
      <table className="ui-datepicker-calendar">
        <colgroup>
          <col />
          <col />
          <col />
          <col />
          <col />
          <col className="ui-datepicker-week-end" />
          <col className="ui-datepicker-week-end" />
        </colgroup>
        <thead>
          <tr>
            {DAYS_SHORT.map((d, i) => (
              <th key={i} scope="col" title={DAYS_FULL[i]}>{d}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, weekIndex) => (
            <tr key={weekIndex}>
              {week.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className={`${cell.otherMonth ? 'ui-datepicker-other-month' : ''} ${cell.isToday ? 'ui-datepicker-today' : ''}`.trim()}
                >
                  {cell.day}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Calendar;
