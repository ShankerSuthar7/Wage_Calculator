let checkbox = document.getElementById("checkboxes");
function togglebtn() {
    if (checkbox.checked) {
        document.getElementById("overtime").classList.remove("OT");
        document.getElementById("labelOT").classList.remove("OT");
    } else {
        document.getElementById("overtime").classList.add("OT");
        document.getElementById("labelOT").classList.add("OT");
    }
}
function calculate() {
    let wage = parseFloat(document.getElementById("wage").value);
    let days = parseFloat(document.getElementById("days").value);
    let overtime = parseFloat(document.getElementById("overtime").value);

    const year = document.getElementById("year").value;
    const month = document.getElementById("month").value;
    const wageType = document.getElementById("wageType").value;
    if (!wage || !days) {
        alert("Enter valid values");
        return;
    }
    if (wage < 285) {
        alert("Wage Can't be Less than 285 INR");
        return;

    } else if (days > 31 || days < 0.5) {
        alert("Min Allowed 0.5 & Max Allowed 31");
        return;
    } else if ((days * 2) % 1 !== 0) {
        alert("Days must be in multiples of 0.5");
        return;
    }

    let dailyWage
    let pfDays;
    let extraDays = 0;
    let salaryAmount;
    let pfAmount;
    if (checkbox.checked && !overtime) {
        alert("Enter valid values");
        return;
    }
    let count = countSundays(year, month);
    let Tdays = getDaysInMonth(year, month);
    if (Tdays < days) {
        alert(`Max Allowed Days for selected Month is ${Tdays}`);
        return;
    }
    if (year > 0 && month > 0 && wageType === "daily") {
        if (wage > 3000) {
            setTimeout(function () {
                document.getElementById("spans").textContent = "Calculate";
                document.getElementById("spans").style.background = "#4CAF50";
            }, 3000);
            document.getElementById("spans").textContent = "Confirm Wage Type";
            document.getElementById("spans").style.background = "#000";
        }
        let maxPfDaycount = Tdays - count;
        dailyWage = wage;
        pfDays = Math.min(days, maxPfDaycount);
        extraDays = days > maxPfDaycount ? days - maxPfDaycount : 0;
        if (overtime && checkbox.checked) {
            extraDays += overtime;
        }
        salaryAmount = dailyWage * pfDays;
        pfAmount = (salaryAmount * 0.12) > 1800 ? 1800 : salaryAmount * 0.12;
        console.log("Daily");
    } else if (year > 0 && month > 0 && wageType === "monthly") {
        if (wage < 3000) {
            setTimeout(function () {
                document.getElementById("spans").textContent = "Calculate";
                document.getElementById("spans").style.background = "#4CAF50";
            }, 3000);
            document.getElementById("spans").textContent = "Confirm Wage Type";
            document.getElementById("spans").style.background = "#000";
        }
        pfDays = days;
        dailyWage = wage / Tdays;
        salaryAmount = dailyWage * pfDays;
        let basic = dailyWage * pfDays * 0.6;
        pfAmount = (basic * 0.12) > 1800 ? 1800 : basic * 0.12;
        if(overtime && checkbox.checked){
            extraDays+=overtime;
        }
    } else {
        alert("Missing Selection");
        return;
    }
    salaryAmount = salaryAmount - pfAmount;
    let extraAmount = dailyWage * extraDays;

    let totalAmount = salaryAmount + extraAmount;
    let GrandAmount = salaryAmount + extraAmount + pfAmount;

    let table = document.getElementById("resultTable");

    while (table.rows.length > 1) {
        table.deleteRow(1);
    }
    let newRow = table.insertRow(1);

    newRow.innerHTML = `
  <td>${pfDays}</td>
  <td>${extraDays}</td>
  <td>${pfAmount.toFixed()}</td>
  <td>${extraAmount.toFixed()}</td>
  <td>${salaryAmount.toFixed()}</td>
  <td>${totalAmount.toFixed()}</td>
   <td>${GrandAmount.toFixed()}</td>
`;
}
function countSundays(year, month) {
    let count = 0;
    let date = new Date(year, month - 1, 1);

    while (date.getMonth() === month - 1) {
        if (date.getDay() === 0) count++; // Sunday = 0
        date.setDate(date.getDate() + 1);
    }

    return count;
}
function getDaysInMonth(year, month) {
    return new Date(year, month, 0).getDate();
}
