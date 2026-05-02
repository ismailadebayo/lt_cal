"use client";
import { create } from "zustand";
import { getSharedData, ALL_STORAGE_KEYS } from "@/utils/localData";
import {
  CalculatorItem,
  ZakatDetailedTotals,
  NetWorthDetailedTotals,
  FinancialHealthPlanTotals,
  HajjTotals,
  FinancialHealthScoreResult,
} from "@/types/calculator";

interface CalculatorState {
  storage: Record<string, CalculatorItem[]>;
  setData: (key: string, value: CalculatorItem[]) => void;
  refreshData: () => void;
}

export const useCalculatorStore = create<CalculatorState>((set) => {
  const initialStorage: Record<string, CalculatorItem[]> = {};
  if (typeof window !== "undefined") {
    ALL_STORAGE_KEYS.forEach((key) => {
      initialStorage[key] = getSharedData(key);
    });
  }

  return {
    storage: initialStorage,
    setData: (key, value) => {
      if (typeof window !== "undefined") {
        localStorage.setItem(key, JSON.stringify(value));
      }
      set((state) => ({
        storage: { ...state.storage, [key]: value },
      }));
    },
    refreshData: () => {
      if (typeof window !== "undefined") {
        const refreshed: Record<string, CalculatorItem[]> = {};
        ALL_STORAGE_KEYS.forEach((key) => {
          refreshed[key] = getSharedData(key);
        });
        set({ storage: refreshed });
      }
    },
  };
});

// Selector hooks for specific data
export const useCashInHand = () =>
  useCalculatorStore((state) => state.storage.cashInHand || []);
export const useCashInBank = () =>
  useCalculatorStore((state) => state.storage.cashInBank || []);
export const useDeposits = () =>
  useCalculatorStore((state) => state.storage.deposits || []);
export const useLoans = () =>
  useCalculatorStore((state) => state.storage.loans || []);
export const useShares = () =>
  useCalculatorStore((state) => state.storage.shares || []);
export const usePensions = () =>
  useCalculatorStore((state) => state.storage.pensions || []);
export const useMutualFunds = () =>
  useCalculatorStore((state) => state.storage.mutualFunds || []);
export const useOtherInvestments = () =>
  useCalculatorStore((state) => state.storage.otherInvestments || []);
export const useRealEstate = () =>
  useCalculatorStore((state) => state.storage.realEstateProperties || []);
export const useAssets = () =>
  useCalculatorStore((state) => state.storage.assets || []);
export const useTradeInventory = () =>
  useCalculatorStore((state) => state.storage.tradeInventory || []);
export const useOtherAssets = () =>
  useCalculatorStore((state) => state.storage.otherAssets || []);
export const useVehicles = () =>
  useCalculatorStore((state) => state.storage.vehicles || []);
export const useFurnishings = () =>
  useCalculatorStore((state) => state.storage.furnishings || []);
export const useMortgage = () =>
  useCalculatorStore((state) => state.storage.mortgage || []);
export const useBorrowedMoney = () =>
  useCalculatorStore((state) => state.storage.borrowedMoney || []);
export const useGoodsBoughtOnCredit = () =>
  useCalculatorStore((state) => state.storage.goodsBoughtOnCredit || []);
export const useTaxesDue = () =>
  useCalculatorStore((state) => state.storage.taxesDue || []);
export const useOtherBills = () =>
  useCalculatorStore((state) => state.storage.otherBills || []);
export const useRentDue = () =>
  useCalculatorStore((state) => state.storage.rentDue || []);

export const useTotals = () => {
  const storage = useCalculatorStore((state) => state.storage);

  const getSum = (key: string) => {
    // Check both potential keys (with and without netWorth_ prefix)
    const data = storage[key] || [];
    const nwData = storage[`netWorth_${key}`] || [];

    const sumData = (d: CalculatorItem[]) =>
      d.reduce(
        (total: number, item: CalculatorItem) =>
          total +
          parseFloat(item.amount || item.value || item.liabilityValue || "0"),
        0
      );

    return sumData(data) + sumData(nwData);
  };

  const assetKeys = [
    "cashInHand",
    "cashInBank",
    "deposits",
    "loans",
    "shares",
    "pensions",
    "mutualFunds",
    "otherInvestments",
    "realEstateProperties",
    "assets",
    "tradeInventory",
    "otherAssets",
    "vehicles",
    "furnishings",
  ];
  const liabilityKeys = [
    "mortgage",
    "borrowedMoney",
    "goodsBoughtOnCredit",
    "taxesDue",
    "otherBills",
    "rentDue",
  ];

  const totalAssets = assetKeys.reduce((sum, key) => sum + getSum(key), 0);
  const totalLiabilities = liabilityKeys.reduce(
    (sum, key) => sum + getSum(key),
    0
  );
  const netWorth = totalAssets - totalLiabilities;

  let classification = "Neutral Net Worth";
  if (netWorth > 0) classification = "Positive Net Worth";
  else if (netWorth < 0) classification = "Negative Net Worth";

  return { totalAssets, totalLiabilities, netWorth, classification };
};

export const useZakatDetailedTotals = (): ZakatDetailedTotals => {
  const storage = useCalculatorStore((state) => state.storage);
  const getSum = (key: string) => {
    const data = storage[key] || [];
    return data.reduce(
      (total: number, item: CalculatorItem) =>
        total +
        parseFloat(item.amount || item.value || item.liabilityValue || "0"),
      0
    );
  };

  return {
    cashInHand: getSum("cashInHand"),
    cashInBank: getSum("cashInBank"),
    deposits: getSum("deposits"),
    loans: getSum("loans"),
    shares: getSum("shares"),
    pensions: getSum("pensions"),
    mutualFunds: getSum("mutualFunds"),
    otherInvestments: getSum("otherInvestments"),
    realEstate: getSum("realEstateProperties"),
    goldAndSilver: getSum("assets"),
    tradeInventory: getSum("tradeInventory"),
    otherAssets: getSum("otherAssets"),
    borrowedMoney: getSum("borrowedMoney"),
    goodsBoughtOnCredit: getSum("goodsBoughtOnCredit"),
    taxesDue: getSum("taxesDue"),
    rentDue: getSum("rentDue"),
    otherBills: getSum("otherBills"),
  };
};

export const useZakatTotals = (nisab: number) => {
  const detailed = useZakatDetailedTotals();

  const totalAssets =
    detailed.cashInHand +
    detailed.cashInBank +
    detailed.deposits +
    detailed.loans +
    detailed.shares +
    detailed.pensions +
    detailed.mutualFunds +
    detailed.otherInvestments +
    detailed.realEstate +
    detailed.goldAndSilver +
    detailed.tradeInventory +
    detailed.otherAssets;

  const totalLiabilities =
    detailed.borrowedMoney +
    detailed.goodsBoughtOnCredit +
    detailed.taxesDue +
    detailed.rentDue +
    detailed.otherBills;

  const netWorth = totalAssets - totalLiabilities;
  const zakatDue = netWorth >= nisab ? netWorth * 0.025 : 0;

  return { totalAssets, totalLiabilities, netWorth, zakatDue };
};

export const useNetWorthDetailedTotals = (): NetWorthDetailedTotals => {
  const storage = useCalculatorStore((state) => state.storage);
  const getSum = (key: string) => {
    // Check both potential keys (with and without netWorth_ prefix)
    const data = storage[key] || [];
    const nwData = storage[`netWorth_${key}`] || [];

    const sumData = (d: CalculatorItem[]) =>
      d.reduce(
        (total: number, item: CalculatorItem) =>
          total +
          parseFloat(item.amount || item.value || item.liabilityValue || "0"),
        0
      );

    return sumData(data) + sumData(nwData);
  };

  return {
    cash: {
      cashInHand: getSum("cashInHand"),
      cashInBank: getSum("cashInBank"),
      deposits: getSum("deposits") + getSum("futureDeposits"),
      loans: getSum("loans") + getSum("loansGiven"),
    },
    assets: {
      vehicles: getSum("vehicles"),
      furnishings: getSum("furnishings"),
      jewelry: getSum("assets"),
      tradeInventory: getSum("tradeInventory"),
      otherAssets: getSum("otherAssets"),
    },
    investments: {
      shares: getSum("shares"),
      pensions: getSum("pensions"),
      mutualFunds: getSum("mutualFunds"),
      otherInvestments: getSum("otherInvestments"),
      realEstate: getSum("realEstateProperties"),
    },
    liabilities: {
      mortgage: getSum("mortgage"),
      borrowedMoney: getSum("borrowedMoney"),
      goodsBoughtOnCredit: getSum("goodsBoughtOnCredit"),
      taxesDue: getSum("taxesDue"),
      rentDue: getSum("rentDue"),
      otherBills: getSum("otherBills"),
    },
  };
};

export const useFinancialHealthPlanTotals = (): FinancialHealthPlanTotals => {
  const storage = useCalculatorStore((state) => state.storage);
  const data = (storage.financial_health_plan_data?.[0] as any) || {};

  const getNum = (key: string) => parseFloat(data[key] || "0") || 0;

  // Calculate total income from all actual income fields
  const income = {
    wages: getNum("wagesActual"),
    fixedReturn: getNum("fixedReturnActual"),
    investmentIncome: getNum("investmentIncomeActual"),
    otherIncome: getNum("otherIncomeActual"),
    total: 0,
  };
  income.total = income.wages + income.fixedReturn + income.investmentIncome + income.otherIncome;

  // Calculate total expenses from all actual expense fields
  const expenses = {
    housing: getNum("housingMortgageActual") + getNum("housingRepairsActual"),
    utilities: getNum("utilitiesActual"),
    food: getNum("foodActual"),
    family: getNum("familyActual"),
    health: getNum("healthActual"),
    transport: getNum("transportActual"),
    debts: getNum("debtsActual"),
    fun: getNum("funActual"),
    others: getNum("othersActual"),
    total: 0,
  };

  expenses.total =
    expenses.housing +
    expenses.utilities +
    expenses.food +
    expenses.family +
    expenses.health +
    expenses.transport +
    expenses.debts +
    expenses.fun +
    expenses.others;

  // Fallback to aggregate field if no details provided
  // if (expenses.total === 0 && data.monthlyExpenses) {
  //   expenses.total = getNum("monthlyExpenses");
  // }

  const potentialSavings = income.total - expenses.total;

  return { income, expenses, potentialSavings };
};

export const useFinancialHealthScore = (): FinancialHealthScoreResult => {
  const storage = useCalculatorStore((state) => state.storage);
  const data = (storage.financial_health_plan_data?.[0] as any) || {};
  const { income, expenses } = useFinancialHealthPlanTotals();

  const monthly_income = income.total;
  const monthly_expenses = expenses.total;
  const monthly_debt_payments = expenses.debts; // Extract monthly debt payments from expenses

  // Calculate potential savings
  const potential_savings = monthly_income - monthly_expenses;
  const total_investments = parseFloat(data.totalInvestments) || 0;
  const emergency_fund_months = parseFloat(data.emergencyFundMonths) || 0;

  // A. Savings Rate (quality of financial discipline)
  const savings_rate =
    monthly_income > 0
      ? (potential_savings) / monthly_income
      : 0;
  let savings_score = 1;
  if (savings_rate >= 0.2) savings_score = 3;
  else if (savings_rate >= 0.1) savings_score = 2;

  // B. Debt Service Ratio (monthly debt payments as % of income)
  // This is more practical than total debt, which we don't have
  const debt_service_ratio = monthly_income > 0 ? monthly_debt_payments / monthly_income : 0;
  let debt_score = 1;
  if (monthly_income > 0) {
    if (debt_service_ratio <= 0.15) debt_score = 3; // Healthy: <15% of income
    else if (debt_service_ratio <= 0.25) debt_score = 2; // Fair: 15-25% of income
    // else debt_score = 1 (Poor: >25% of income)
  }

  // C. Emergency Fund Score
  let emergency_score = 1;
  if (emergency_fund_months >= 6) emergency_score = 3;
  else if (emergency_fund_months >= 3) emergency_score = 2;

  // D. Investment Participation
  const investment_ratio =
    monthly_income > 0 ? total_investments / monthly_income : 0;
  let investment_score = 1;
  if (investment_ratio >= 1) investment_score = 3;
  else if (investment_ratio >= 0.5) investment_score = 2;

  const user_score =
    savings_score + debt_score + emergency_score + investment_score;

  let financial_health: "Good" | "Fair" | "Poor" = "Poor";
  if (user_score >= 10) financial_health = "Good";
  else if (user_score >= 7) financial_health = "Fair";

  const doing_well: string[] = [];
  if (savings_rate >= 0.2)
    doing_well.push("You maintain a strong savings habit.");
  if (monthly_income > 0 && debt_service_ratio <= 0.15)
    doing_well.push("Your debt payments are well managed relative to income.");
  if (emergency_fund_months >= 6)
    doing_well.push("You have a solid emergency fund.");
  if (total_investments > 0)
    doing_well.push("You are actively investing for the future.");

  const improve: string[] = [];
  if (savings_rate < 0.2)
    improve.push("Increase your savings to at least 20% of income.");
  if (debt_service_ratio > 0.25)
    improve.push("Reduce debt payments to less than 25% of your income.");
  if (emergency_fund_months < 6)
    improve.push("Build an emergency fund covering 6 months of expenses.");
  if (total_investments === 0)
    improve.push("Start investing to protect your money from inflation.");

  const stop_doing: string[] = [];
  if (debt_service_ratio > 0.35)
    stop_doing.push("Stop accumulating more debt—focus on paying down existing obligations.");
  if (monthly_expenses >= monthly_income && monthly_income > 0)
    stop_doing.push("Stop spending more than you earn.");
  if (savings_rate < 0.05)
    stop_doing.push("Stop deferring savings—even small amounts matter.");

  if (doing_well.length === 0 && monthly_income > 0) {
    doing_well.push("You have a steady income source.");
  }

  return {
    financial_health,
    score: user_score,
    doing_well,
    improve,
    stop_doing,
  };
};

export const useHajjTotals = (): HajjTotals => {
  const storage = useCalculatorStore((state) => state.storage);
  const data = storage.hajj_data?.[0] || {};

  return {
    package: data.package || "Not Selected",
    cost: Number(data.cost) || 0,
    targetYear: data.targetYear || "",
    monthlyContribution: Number(data.monthlyContribution) || 0,
    duration: Number(data.duration) || 0,
    expectedReturn: Number(data.expectedReturn) || 0,
    totalAtJourney: Number(data.totalAtJourney) || 0,
  };
};

export const useHajjSavingsCalculation = () => {
  const storage = useCalculatorStore((state) => state.storage);
  const data = storage.hajj_data?.[0] || {};

  const initialHajjCost = parseFloat(data.cost) || 8500000;
  const monthlySavings = parseFloat(data.monthlyContribution) || 0;

  let totalSavings = 0;
  let currentHajjCost = initialHajjCost;
  let monthsElapsed = 0;

  // Start Date handling
  const startDateStr = data.startDate;
  const startDate = startDateStr ? new Date(startDateStr) : new Date();

  if (monthlySavings > 0) {
    while (totalSavings < currentHajjCost && monthsElapsed < 600) {
      // Cap at 50 years to prevent infinite loop
      totalSavings += monthlySavings;
      monthsElapsed += 1;

      if (monthsElapsed > 0 && monthsElapsed % 12 === 0) {
        currentHajjCost = currentHajjCost * 1.1; // 10% inflation
      }
    }
  }

  const withdrawalDate = new Date(startDate);
  withdrawalDate.setMonth(withdrawalDate.getMonth() + monthsElapsed);

  return {
    yearsRequired: (monthsElapsed / 12).toFixed(1),
    finalHajjCost: currentHajjCost,
    totalSavings,
    monthsElapsed,
    expectedWithdrawalDate: withdrawalDate,
    oneYearContribution: monthlySavings * 12,
  };
};
