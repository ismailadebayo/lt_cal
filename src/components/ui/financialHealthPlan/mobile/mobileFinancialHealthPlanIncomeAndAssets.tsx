"use client";
import React from "react";
import { UseFormReturn, Control, UseFormWatch, Path } from "react-hook-form";
import { RoundedTextField } from "@/components/input/Input";
import { RButton } from "@/components/nav/Button";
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
    <div className="mb-6 w-full last:mb-0">
      <h4 className="text-[16px] font-semibold text-[#272727] mb-3">{label}</h4>
      {subtext && (
        <p className="text-[12px] text-[#505050] mb-2">{subtext}</p>
      )}
      <div className="flex gap-3 mb-3">
        <div className="flex-1">
          <RoundedTextField
            name={actualName}
            label="Actual"
            control={control}
            isAmount
            variant="big"
            placeholder="₦ 0"
          />
        </div>
        <div className="flex-1">
          <RoundedTextField
            name={budgetName}
            label="Budget"
            control={control}
            isAmount
            variant="big"
            placeholder="₦ 0"
          />
        </div>
      </div>
      <div className="border-t border-[#E0E0E0] pt-2">
        <p className="text-[10px] text-[#505050] mb-0.5">Difference</p>
        <p className="text-[18px] font-bold text-[#272727]">
          ₦ {formatNumberWithCommas(difference.toFixed(2))}
        </p>
      </div>
    </div>
  );
};

interface MobileFinancialHealthPlanIncomeAndAssetsProps {
  handleNext: () => void;
  handleBack: () => void;
  methods: UseFormReturn<FinancialHealthFormValues>;
}

const MobileFinancialHealthPlanIncomeAndAssets: React.FC<
  MobileFinancialHealthPlanIncomeAndAssetsProps
> = ({ handleNext, handleBack, methods }) => {
  const { control, watch } = methods;

  return (
    <div className="flex flex-col w-full pb-10 px-4">
      {/* Illustration */}
      <div className="w-full h-[180px] flex items-center justify-center rounded-2xl bg-white shadow-sm overflow-hidden p-6 mb-8">
        <Image
          width={120}
          height={120}
          src="/assets/images/FinancialHealthReal.jpeg"
          alt="Income & Assets"
          className="object-contain"
        />
      </div>

      {/* Assets Section */}
      <div className="mb-10">
        <h2 className="text-[18px] font-bold text-[#BF0401] mb-4">
          Your Financial Overview
        </h2>

        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#F0F0F0]">
            <h3 className="text-[14px] font-semibold text-[#272727] mb-4">
              Assets & Savings
            </h3>
            <div className="space-y-4">
              <RoundedTextField
                name="totalSavings"
                label="Total Savings"
                control={control}
                isAmount
                variant="big"
                placeholder="₦ 0"
                style={{ width: "100%" }}
              />
              <RoundedTextField
                name="totalInvestments"
                label="Total Investments"
                control={control}
                isAmount
                variant="big"
                placeholder="₦ 0"
                style={{ width: "100%" }}
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#F0F0F0]">
            <h3 className="text-[14px] font-semibold text-[#272727] mb-4">
              Debts & Liabilities
            </h3>
            <RoundedTextField
              name="totalDebt"
              label="Total Debt"
              control={control}
              isAmount
              variant="big"
              placeholder="₦ 0"
              style={{ width: "100%" }}
            />
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#F0F0F0]">
            <h3 className="text-[14px] font-semibold text-[#272727] mb-4">
              Emergency Fund
            </h3>
            <RoundedTextField
              name="emergencyFundMonths"
              label="Months of expenses covered"
              control={control}
              variant="big"
              placeholder="0"
              style={{ width: "100%" }}
            />
          </div>
        </div>
      </div>

      {/* Income Section */}
      <div>
        <h2 className="text-[18px] font-bold text-[#BF0401] mb-4">
          Monthly Income (After Tax)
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
            subtext="(E.g. Equity, mutual funds, rental)"
            actualName="investmentIncomeActual"
            budgetName="investmentIncomeBudget"
            control={control}
            watch={watch}
          />
          <IncomeItem
            label="Other Income"
            subtext="(E.g. Gifts, support)"
            actualName="otherIncomeActual"
            budgetName="otherIncomeBudget"
            control={control}
            watch={watch}
          />
        </div>
      </div>

      <div className="flex flex-col gap-3 mt-10">
        <RButton
          onClick={handleNext}
          fullWidth
          style={{
            height: "50px",
            borderRadius: "25px",
            backgroundColor: "#BF0401",
          }}
        >
          Continue
        </RButton>
        <RButton
          onClick={handleBack}
          variant="outlined"
          fullWidth
          danger
          style={{
            height: "50px",
            borderRadius: "25px",
            backgroundColor: "#FFF",
          }}
        >
          Back
        </RButton>
      </div>
    </div>
  );
};

export default MobileFinancialHealthPlanIncomeAndAssets;
