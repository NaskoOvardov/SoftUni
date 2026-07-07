function login(input) {
    let username = input.shift();
    let password = username.split("").reverse().join("");

    let attempts = 0;

    for (let guess of input) {
        if (guess === password) {
            console.log(`User ${username} logged in.`);
            return;
        }

        attempts++;

        if (attempts === 4) {
            console.log(`User ${username} blocked!`);
            return;
        }

        console.log("Incorrect password. Try again.");
    }
}
