function vacation(people, type, day) {
    let price = 0;

    switch (type) {
        case "Students":
            switch (day) {
                case "Friday": price = 8.45; break;
                case "Saturday": price = 9.80; break;
                case "Sunday": price = 10.46; break;
            }
            break;

        case "Business":
            switch (day) {
                case "Friday": price = 10.90; break;
                case "Saturday": price = 15.60; break;
                case "Sunday": price = 16.00; break;
            }

            if (people >= 100) {
                people -= 10;
            }
            break;

        case "Regular":
            switch (day) {
                case "Friday": price = 15.00; break;
                case "Saturday": price = 20.00; break;
                case "Sunday": price = 22.50; break;
            }
            break;
    }

    let total = people * price;

    if (type === "Students" && people >= 30) {
        total *= 0.85;
    }

    if (type === "Regular" && people >= 10 && people <= 20) {
        total *= 0.95;
    }

    console.log(`Total price: ${total.toFixed(2)}`);
}