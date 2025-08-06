let number =15;

if (number % 5 === 0 && number % 3 === 0) {
    console.log("The number is divisible by 5 and 3");
}else if (number % 5 === 0) {
    console.log("The number is divisible by 5 only");

}else if (number % 3 === 0) {
    console.log("The number is divisible by 3 only");
}else {
    console.log("The number is not divisible by 5 or 3");
}