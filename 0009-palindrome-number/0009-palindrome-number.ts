function isPalindrome(x: number): boolean {
     let ans : number = 0;
    let original : number=x;

    if(x<0) return false;

    while (x != 0) {
        let digit : number = x % 10;
        ans = ans * 10 + digit;
        x = Math.floor(x / 10);
    }

    return original === ans;

};