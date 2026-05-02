"use client";
import React from "react";
import { RButton } from "../../nav/Button";
import { UseFormReturn } from "react-hook-form";
import Typography from "@mui/material/Typography";
import { Box } from "@mui/material";
import Image from "next/image";

import { FinancialHealthFormValues } from "@/types/calculator";

interface FinancialHealthPlanIntroProps {
  handleNext: () => void;
  handleBack: () => void;
  methods: UseFormReturn<FinancialHealthFormValues>;
}

const FinancialHealthPlanIntro: React.FC<FinancialHealthPlanIntroProps> = ({
  handleNext,
  handleBack,
  // methods
}) => {
  return (
    <div className="flex flex-row w-full max-w-5xl mx-auto px-8 py-12 items-center justify-between gap-12">
      <div>
          <Image
            width={350}
            height={314}
            src="/assets/images/FinancialHealthReal.jpeg"
            alt="Financial Health Plan"
            className="max-w-[450px] lg:w-[800px] mb-9 rounded-xl object-contain border-0 rounded-xl"
          />
      </div>

      <div className="w-[482px] ml-[45px]">
        <h2 className="w-[409px] font-[500] text-[24px] leading-[25px]">
          Calculate your monthly investment
        </h2>
        <Box
          sx={{
            margin: "30px 0px",
            fontSize: "16px",
            fontWeight: "300",
            lineHeight: "25px",
            textAlign: "justify",
          }}
        >
          <Typography
            className="text-[#505050]"
            sx={{
              margin: "30px 0px",
              fontSize: "16px",
              fontWeight: "300",
              lineHeight: "25px",
            }}
          >
            A Financial Health Plan is a comprehensive evaluation of an
            individual&apos;s current and future financial state by using
            currently known variables to predict future cash flows, asset values
            and withdrawal plans.
          </Typography>
          <Typography
            className="text-[#505050]"
            sx={{
              margin: "30px 0px",
              fontSize: "16px",
              fontWeight: "300",
              lineHeight: "25px",
            }}
          >
            This calculator helps you assess your current financial standing by
            comparing your actual monthly income and expenses against your
            budget. Understanding your spending patterns is the first step
            towards achieving your financial goals and building long-term
            wealth.
          </Typography>
          <Typography
            className="text-[#505050]"
            sx={{
              margin: "30px 0px",
              fontSize: "16px",
              fontWeight: "300",
              lineHeight: "25px",
              fontStyle: "italic",
            }}
          >
            Please note that the results provided by this calculator are for
            informational purposes only and should not be considered as
            professional financial advice.
          </Typography>
        </Box>
        <RButton
          onClick={handleBack}
          danger
          mdWidth
          variant="outlined"
        >
          Back
        </RButton>
        <RButton
          onClick={handleNext}
          danger
          mdWidth
          style={{ marginLeft: "10px" }}
        >
          Start
        </RButton>
      </div>
    </div>
  );
};

export default FinancialHealthPlanIntro;
