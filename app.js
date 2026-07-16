"use strict";
// Currency Logic Engine
const startingBalance = 250;
const exchangeRate = 1600;
const transactionFeeRate = 0.02;
const convertedAmount = startingBalance * exchangeRate;
const transactionFee = convertedAmount * transactionFeeRate;
const finalAmount = convertedAmount - transactionFee;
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
