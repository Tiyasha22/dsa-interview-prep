var maximumWealth = function (accounts) {
  let maxWealth = 0;
  //loop over each customer
  for (let i = 0; i < accounts.length; i++) {
    let wealth = 0;
    // Sum all bank accounts of the current customer
    for (let j = 0; j < accounts[i].length; j++) {
      wealth += accounts[i][j];
    }
    // Update maximum wealth if needed
    if (wealth > maxWealth) {
      maxWealth = wealth;
    }
  }
  return maxWealth;
};

//cleaner code
var maximumWealth = function (accounts) {
  let maxWealth = 0;

  for (const customer of accounts) {
    let wealth = 0;

    for (const money of customer) {
      wealth += money;
    }

    maxWealth = Math.max(maxWealth, wealth);
  }

  return maxWealth;
};
