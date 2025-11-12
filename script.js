window.addEventListener("load", () => {
  function clock() {
    const today = new Date();

    // Get time components (24-hour format)
    const hours = today.getHours();
    const minutes = today.getMinutes();

    // Add leading '0' to hour and minute when less than 10
    const hour = hours < 10 ? "0" + hours : hours;
    const minute = minutes < 10 ? "0" + minutes : minutes;

    // Get date components
    const month = today.getMonth();  // 0-11
    const day = today.getDate();

    // Declare a list of abbreviated month names
    const monthList = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];

    // Format day with leading zero (e.g., "10" for day 10)
    const dayStr = day < 10 ? "0" + day : day;

    // Get current date and time in custom format (no seconds)
    const datePart = dayStr + monthList[month];
    const time = hour + ":" + minute;
    const dateTime = datePart + ", " + time;

    // Print current date and time to the DOM (with safety check)
    const dateTimeElement = document.getElementById("date-time");
    if (dateTimeElement) {
      dateTimeElement.innerHTML = dateTime;
    } else {
      console.error('Element with id "date-time" not found! Check your HTML.');
    }

    // Update every minute (60 seconds) since seconds are not shown
    setTimeout(clock, 60000);
  }

  // Initial call
  clock();
});

