const timeDay = document.querySelector(".timeDay");
const dayDiv = document.querySelector(".day");
const timeDiv = document.querySelector(".time");
const newYearDiv = document.querySelector(".newYear");

const getTimeOfDay = (hours) => {
    if (hours >= 6 && hours < 12) return "Доброе утро";
    if (hours >= 12 && hours < 18) return "Добрый день";
    if (hours >= 18 && hours < 24) return "Добрый вечер";
    return "Доброй ночи";
};

const getDayDate = (date) => {
    const days = [
        "Воскресенье",
        "Понедельник",
        "Вторник",
        "Среда",
        "Четверг",
        "Пятница",
        "Суббота",
    ];
    return days[date.getDay()];
};

const getTimeNow = (hours, minutes, seconds) => {
    let ampm = hours >= 12 ? "PM" : "AM";
    let fHours = hours < 10 ? "0" + hours : hours;
    let fMinutes = minutes < 10 ? "0" + minutes : minutes;
    let fSecond = seconds < 10 ? "0" + seconds : seconds;
    return {
        hours: fHours,
        minutes: fMinutes,
        seconds: fSecond,
        ampm: ampm,
    };
};

const getDayCounNewYear = (date) => {
    const newYearDay = new Date(2026, 11, 31);
    const current = Math.floor((newYearDay - date) / (1000 * 60 * 60 * 24));
    return current;
};

const upDateClock = () => {
    const date = new Date();
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();

    timeDay.textContent = getTimeOfDay(hours);
    dayDiv.textContent = `Сегодня: ${getDayDate(date)}`;
    const time = getTimeNow(hours, minutes, seconds);
    timeDiv.textContent = `Текущее время: ${time.hours}:${time.minutes}:${time.seconds} ${time.ampm}`;
    newYearDiv.textContent = `До нового года осталось: ${getDayCounNewYear(date)} дней`;
};
upDateClock();
