function reverse(x: number): number {
    let ans:number = 0;

    while (x != 0) {
        let digit:number = x % 10;
        x = Math.trunc(x / 10);


        if (ans > 214748364 ||
            (ans === 214748364 && digit > 7)) {
            return 0;
        }

        if (ans < -214748364 ||
            (ans === -214748364 && digit < -8)) {
            return 0;
        }

        ans = ans * 10 + digit;

    }

    return ans;
};