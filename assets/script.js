document.addEventListener("DOMContentLoaded", function () {
    const btn = document.querySelector("button");
    const resultDiv = document.querySelector(".result");

    btn.addEventListener("click", function () {
        const year = parseInt(document.getElementById("year").value);
        const month = parseInt(document.getElementById("month").value);
        const day = parseInt(document.getElementById("day").value);

        // Remove any previous result state
        resultDiv.classList.remove("show", "success", "error");

        // Validate inputs
        if (isNaN(year) || isNaN(month) || isNaN(day)) {
            showResult("Please enter valid numbers for year, month, and day.", "error");
            return;
        }

        // Year check (no negative or zero)
        if (year <= 0) {
            showResult("Year must be a positive number.", "error");
            return;
        }

        // Month check (1–12)
        if (month < 1 || month > 12) {
            showResult("Month must be between 1 and 12.", "error");
            return;
        }

        // Day check (based on month and leap year)
        const daysInMonth = new Date(year, month, 0).getDate(); // JS auto-handles leap years
        if (day < 1 || day > daysInMonth) {
            showResult(`Invalid day for ${month}/${year}.`, "error");
            return;
        }

        // Calculate the day of the week
        const date = new Date(year, month - 1, day);
        const days = [
            "Sunday", "Monday", "Tuesday",
            "Wednesday", "Thursday", "Friday", "Saturday"
        ];
        const dayName = days[date.getDay()];

        // Show success result
        showResult(`That day was a ${dayName}.`, "success");
    });

    function showResult(message, type) {
        const resultDiv = document.querySelector(".result");
        resultDiv.textContent = message;
        resultDiv.classList.add(type);

        // Trigger fade-in with animation delay
        setTimeout(() => resultDiv.classList.add("show"), 50);
    }
});