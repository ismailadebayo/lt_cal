"use client";
import React from "react";
import { UseFormReturn, Control, UseFormWatch, Path } from "react-hook-form";
import { RoundedTextField } from "@/components/input/Input";
import { RButton } from "../../nav/Button";
import Image from "next/image";
import { formatNumberWithCommas } from "@/utils/numberFormatting";
import { FinancialHealthFormValues } from "@/types/calculator";

interface IncomeItemProps {
  label: string;
  subtext?: string;
  actualName: Path<FinancialHealthFormValues>;
  budgetName: Path<FinancialHealthFormValues>;
  control: Control<FinancialHealthFormValues>;
  watch: UseFormWatch<FinancialHealthFormValues>;
}

const IncomeItem: React.FC<IncomeItemProps> = ({
  label,
  subtext,
  actualName,
  budgetName,
  control,
  watch,
}) => {
  const actualValue = watch(actualName) || "0";
  const budgetValue = watch(budgetName) || "0";
  const difference = Number(actualValue) - Number(budgetValue);

  return (
    <div className="mb-8 w-full bg-white p-8 rounded-[30px] shadow-sm border border-[#F0F0F0]">
      <div className="flex items-baseline gap-2 mb-6">
        <h3 className="text-[18px] font-bold text-[#272727]">{label}</h3>
        {subtext && (
          <span className="text-[12px] text-[#505050] font-light">
            {subtext}
          </span>
        )}
      </div>
      <div className="flex gap-6 mb-6">
        <div className="flex-1">
          <RoundedTextField
            name={actualName}
            label="Actual amount"
            control={control}
            isAmount
            variant="medium"
            placeholder="₦ 0"
          />
        </div>
        <div className="flex-1">
          <RoundedTextField
            name={budgetName}
            label="Budget amount"
            control={control}
            isAmount
            variant="medium"
            placeholder="₦ 0"
          />
        </div>
      </div>
      <div className="border-t border-[#F0F0F0] pt-4">
        <p className="text-[10px] text-[#505050] mb-1">Difference</p>
        <p className="text-[24px] font-bold text-[#272727]">
          ₦ {formatNumberWithCommas(difference.toFixed(2))}
        </p>
      </div>
    </div>
  );
};

interface FinancialHealthPlanIncomeAndAssetsProps {
  handleNext: () => void;
  handleBack: () => void;
  methods: UseFormReturn<FinancialHealthFormValues>;
}

const FinancialHealthPlanIncomeAndAssets: React.FC<
  FinancialHealthPlanIncomeAndAssetsProps
> = ({ handleNext, handleBack, methods }) => {
  const { control, watch } = methods;

  return (
    <div className="flex flex-row w-full max-w-5xl mx-auto py-[40px] gap-12 items-start justify-center">
      {/* Left Illustration */}
      <div className="w-[450px] shrink-0 sticky top-10">
        <Image
          width={400}
          height={350}
          src="/assets/images/FinancialHealthReal.jpeg"
          alt="Income & Assets"
          className="max-w-[450px] lg:w-[800px] mb-9 rounded-xl"
        />
      </div>

      {/* Right Content */}
      <div className="flex-1 max-w-[600px]">
        {/* Assets Section */}
        <div className="mb-12">
          <h2 className="text-[28px] font-bold text-[#BF0401] mb-8">
            Your Financial Overview
          </h2>

          <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#F0F0F0] space-y-6">
            <div>
              <h3 className="text-[18px] font-semibold text-[#272727] mb-4">
                Assets & Savings
              </h3>
              <div className="space-y-4">
                <RoundedTextField
                  name="totalSavings"
                  label="Total Savings (Cash in bank, savings accounts)"
                  control={control}
                  isAmount
                  variant="big"
                  placeholder="₦ 0"
                />
                <RoundedTextField
                  name="totalInvestments"
                  label="Total Investments (Stocks, mutual funds, real estate)"
                  control={control}
                  isAmount
                  variant="big"
                  placeholder="₦ 0"
                />
              </div>
            </div>

            <div>
              <h3 className="text-[18px] font-semibold text-[#272727] mb-4">
                Debts & Liabilities
              </h3>
              <div className="space-y-4">
                <RoundedTextField
                  name="totalDebt"
                  label="Total Debt (Loans, credit cards, mortgages)"
                  control={control}
                  isAmount
                  variant="big"
                  placeholder="₦ 0"
                />
              </div>
            </div>

            <div>
              <h3 className="text-[18px] font-semibold text-[#272727] mb-4">
                Emergency Preparedness
              </h3>
              <div className="space-y-4">
                <RoundedTextField
                  name="emergencyFundMonths"
                  label="Emergency Fund (in months of expenses)"
                  control={control}
                  variant="big"
                  placeholder="0"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Income Section */}
        <div>
          <h2 className="text-[28px] font-bold text-[#BF0401] mb-8">
            Enter your monthly income after tax
          </h2>

          <div className="space-y-2">
            <IncomeItem
              label="Wages and Bonuses"
              actualName="wagesActual"
              budgetName="wagesBudget"
              control={control}
              watch={watch}
            />
            <IncomeItem
              label="Fixed Return Income"
              subtext="(E.g. fixed deposit, term deposit)"
              actualName="fixedReturnActual"
              budgetName="fixedReturnBudget"
              control={control}
              watch={watch}
            />
            <IncomeItem
              label="Investment Income"
              subtext="(E.g. Equity, mutual funds, rental incomes)"
              actualName="investmentIncomeActual"
              budgetName="investmentIncomeBudget"
              control={control}
              watch={watch}
            />
            <IncomeItem
              label="Other Income"
              subtext="(E.g. Gifts, support incomes)"
              actualName="otherIncomeActual"
              budgetName="otherIncomeBudget"
              control={control}
              watch={watch}
            />
          </div>
        </div>

        <div className="flex gap-4 mt-12 pb-10">
          <RButton
            onClick={handleBack}
            variant="outlined"
            danger
            style={{
              width: "160px",
              height: "50px",
              borderRadius: "25px",
              backgroundColor: "#FFF",
            }}
          >
            Back
          </RButton>
          <RButton
            onClick={handleNext}
            danger
            style={{
              width: "160px",
              height: "50px",
              borderRadius: "25px",
            }}
          >
            Next
          </RButton>
        </div>
      </div>
    </div>
  );
};

export default FinancialHealthPlanIncomeAndAssets;
