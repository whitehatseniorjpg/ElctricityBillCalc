function calculateBill() {
    let units = document.getElementById("units").value;
    let totalBill = 0;
    let error = document.getElementById("error");
    let result = document.getElementById("result");

    error.innerHTML = "";
    result.innerHTML = "";

    if (units === "" || units < 0) {
        error.innerHTML = "Please enter a valid number of units.";
        return;
    }

    units = parseInt(units);

    if (units <= 100) {
        totalBill = units * 5;
    } 
    else if (units <= 200) {
        totalBill = (100 * 5) + ((units - 100) * 7);
    } 
    else {
        totalBill = (100 * 5) + (100 * 7) + ((units - 200) * 10);
    }

    result.innerHTML = "Total Electricity Bill: ₹ " + totalBill.toFixed(2);
}
