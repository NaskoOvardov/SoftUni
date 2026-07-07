function pyramid(base, increment) {
    let stone = 0;
    let marble = 0;
    let lapis = 0;
    let gold = 0;
    let steps = 0;

    while (base > 2) {
        steps++;

        let inner = (base - 2) * (base - 2);
        let outer = base * 4 - 4;

        stone += inner * increment;

        if (steps % 5 === 0) {
            lapis += outer * increment;
        } else {
            marble += outer * increment;
        }

        base -= 2;
    }

    steps++;
    gold = base * base * increment;

    console.log(`Stone required: ${Math.ceil(stone)}`);
    console.log(`Marble required: ${Math.ceil(marble)}`);
    console.log(`Lapis Lazuli required: ${Math.ceil(lapis)}`);
    console.log(`Gold required: ${Math.ceil(gold)}`);
    console.log(`Final pyramid height: ${Math.floor(steps * increment)}`);
}