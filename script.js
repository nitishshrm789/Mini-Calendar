class MiniCalendar {
  constructor() {
    this.currentDate = new Date();
    this.selectedDate = null;
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.renderCalendar();
  }

  setupEventListeners() {
    document
      .getElementById("prevBtn")
      .addEventListener("click", () => this.previousMonth());
    document
      .getElementById("nextBtn")
      .addEventListener("click", () => this.nextMonth());
    document
      .getElementById("todayBtn")
      .addEventListener("click", () => this.goToToday());
  }

  previousMonth() {
    this.currentDate.setMonth(this.currentDate.getMonth() - 1);
    this.renderCalendar();
  }

  nextMonth() {
    this.currentDate.setMonth(this.currentDate.getMonth() + 1);
    this.renderCalendar();
  }

  goToToday() {
    this.currentDate = new Date();
    this.renderCalendar();
  }

  renderCalendar() {
    const year = this.currentDate.getFullYear();
    const month = this.currentDate.getMonth();
    const today = new Date();

    // Update month-year display
    const monthNames = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    document.getElementById(
      "monthYear"
    ).textContent = `${monthNames[month]} ${year}`;

    // Get first day of month and number of days
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    const daysContainer = document.getElementById("daysContainer");
    daysContainer.innerHTML = "";

    // Previous month's days
    for (let i = firstDay - 1; i >= 0; i--) {
      const dayElement = this.createDayElement(daysInPrevMonth - i, true);
      daysContainer.appendChild(dayElement);
    }

    // Current month's days
    for (let day = 1; day <= daysInMonth; day++) {
      const dayElement = this.createDayElement(
        day,
        false,
        year,
        month,
        day,
        today
      );
      daysContainer.appendChild(dayElement);
    }

    // Next month's days
    const totalCells = daysContainer.children.length;
    const remainingCells = 42 - totalCells; // 6 weeks * 7 days
    for (let day = 1; day <= remainingCells; day++) {
      const dayElement = this.createDayElement(day, true);
      daysContainer.appendChild(dayElement);
    }
  }

  createDayElement(day, isOtherMonth, year, month, currentDay, today) {
    const dayElement = document.createElement("div");
    dayElement.className = "day";
    dayElement.textContent = day;

    if (isOtherMonth) {
      dayElement.classList.add("other-month");
      return dayElement;
    }

    // Check if this is today
    if (
      year === today.getFullYear() &&
      month === today.getMonth() &&
      currentDay === today.getDate()
    ) {
      dayElement.classList.add("today");
    }

    // Check if this is selected date
    if (
      this.selectedDate &&
      year === this.selectedDate.getFullYear() &&
      month === this.selectedDate.getMonth() &&
      currentDay === this.selectedDate.getDate()
    ) {
      dayElement.classList.add("selected");
    }

    // Add click event
    dayElement.addEventListener("click", () =>
      this.selectDate(year, month, currentDay)
    );

    return dayElement;
  }

  selectDate(year, month, day) {
    this.selectedDate = new Date(year, month, day);
    this.updateSelectedDateDisplay();
    this.renderCalendar();
  }

  updateSelectedDateDisplay() {
    if (!this.selectedDate) return;

    const options = {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    };

    const formattedDate = this.selectedDate.toLocaleDateString(
      "en-US",
      options
    );
    const dayOfYear = this.getDayOfYear(this.selectedDate);
    const daysUntilEndOfYear = this.getDaysUntilEndOfYear(this.selectedDate);

    const displayText = `
            ${formattedDate}<br>
            <small>Day ${dayOfYear} of 365 </small>
        `;

    document.getElementById("selectedDateDisplay").innerHTML = displayText;
  }

  getDayOfYear(date) {
    const start = new Date(date.getFullYear(), 0, 0);
    const diff = date - start;
    const oneDay = 1000 * 60 * 60 * 24;
    return Math.floor(diff / oneDay);
  }

  getDaysUntilEndOfYear(date) {
    const endOfYear = new Date(date.getFullYear(), 11, 31);
    const diff = endOfYear - date;
    const oneDay = 1000 * 60 * 60 * 24;
    return Math.ceil(diff / oneDay);
  }
}

// Initialize calendar when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  new MiniCalendar();
});
