function getMonthlyIncome(income: number, period: string): number {
  switch (period) {
    case "Yearly":
      return income / 12;
    case "Half Yearly":
      return income / 6;
    case "Quarterly":
      return income / 3;
    case "Monthly":
      return income;
    case "Fornightly":
      return (income * 26) / 12;
    case "Weekly":
      return (income * 52) / 12;
    default:
      throw new Error("Invalid income period");
  }
}

export { getMonthlyIncome };
