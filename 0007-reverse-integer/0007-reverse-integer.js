/**
 * @param {number} x
 * @return {number}
 */
var reverse = function (x) {
    let ans = 0;

    while (x != 0) {
        let digit = x % 10;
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