// Currency Logic Engine
const startingBalance: number = 250;
const exchangeRate: number = 1600;
const transactionFeeRate: number = 0.02;
const convertedAmount: number = startingBalance * exchangeRate;
const transactionFee: number = convertedAmount * transactionFeeRate;
const finalAmount: number = convertedAmount - transactionFee;
console.log("==================================");
console.log("      CURRENCY RECEIPT");
console.log("==================================");
console.log("Starting Balance : USD" + startingBalance);
console.log("Exchange Rate    : NGN" + exchangeRate);
console.log("Converted Amount : NGN" + convertedAmount);
console.log("Transaction Fee  : NGN" + transactionFee);
console.log("Final Amount     : NGN" + finalAmount);
console.log("==================================");
console.log("Transaction Successful!");
console.log("==================================");

