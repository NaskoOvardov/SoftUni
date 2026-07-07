function solve(day, age) {
  let type = ""
  let price = 0;

  if (0 <= age && age <= 18) {
    type = "kid"
  }
  else if (18 < age && age <= 64) {
    type = "adult"
  }
  else if (64 < age && age <= 122) {
    type = "gramps"
  }

  switch (day) {
    case "Weekday":
      if (type === "kid") {
        price = 12
        console.log(`${price}$`)
      } else if (type === "adult") {
        price = 18
        console.log(`${price}$`)
      } else if (type === "gramps") {
        price = 12
        console.log(`${price}$`)
      }
      else {
        console.log("Error!")
      }
      break;
    case "Weekend":
      if (type === "kid") {
        price = 15
        console.log(`${price}$`)
      } else if (type === "adult") {
        price = 20
        console.log(`${price}$`)
      } else if (type === "gramps") {
        price = 15
        console.log(`${price}$`)
      } else {
        console.log("Error!")
      }
      break;
    case "Holiday":
      if (type === "kid") {
        price = 5
        console.log(`${price}$`)
      } else if (type === "adult") {
        price = 12
        console.log(`${price}$`)
      } else if (type === "gramps") {
        price = 10
        console.log(`${price}$`)
      } else {
        console.log("Error!")
      }
      break;
      default: console.log("Error!")
  }


}

solve("Weekday", "-12")