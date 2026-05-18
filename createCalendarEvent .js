/**
 * カレンダーに予定を作成し、招待メールを送信する
 */
function createCalendarEvent(data) {
  try {
    const { title, date, startTime, endTime, emails, calendarId } = data;

    const startDateTime = new Date(`${date}T${startTime}:00`);
    const endDateTime = new Date(`${date}T${endTime}:00`);

    let calendar;
    if (calendarId) {
      calendar = CalendarApp.getCalendarById(calendarId);
    }
    if (!calendar) {
      calendar = CalendarApp.getDefaultCalendar();
    }

    const options = { sendInvites: true };

    if (emails && emails.length > 0) {
      options.guests = emails.join(",");
    }

    calendar.createEvent(title, startDateTime, endDateTime, options);

    return {
      success: true,
      message: "予定を作成し、招待メールを送信しました。",
    };
  } catch (error) {
    return { success: false, message: error.toString() };
  }
}
