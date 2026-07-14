def richestCustomer(accounts):
    max_wealth=0
    for i in range(len(accounts)):
        wealth=0
        for j in range(len(accounts[i])):
            wealth=wealth+accounts[i][j]
        if wealth>max_wealth:
            max_wealth=wealth
    return max_wealth;

# better way of writing the same code in python
def richestCustomer(accounts):
    max_wealth = 0

    for customer in accounts:
        wealth = 0

        for money in customer:
            wealth += money

        if wealth > max_wealth:
            max_wealth = wealth

    return max_wealth