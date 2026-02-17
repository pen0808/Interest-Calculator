function calculateInterest(principal, rate, time, type) {

    if (principal <= 0 || rate <= 0 || time <= 0) {
        return "Invalid input values.";
    }

    if (type === "simple") {
        return (principal * rate * time) / 100;
    }

    else if (type === "compound") {
        let amount = principal * Math.pow((1 + rate / 100), time);
        return (amount - principal).toFixed(2);
    }

    else {
        return "Invalid interest type.";
    }
}

// Usage
console.log(calculateInterest(50000, 4, 3, "simple"));
console.log(calculateInterest(41000, 4, 3, "compound"));
