import { Box } from "@mui/material";
import { PieChart, pieArcLabelClasses } from "@mui/x-charts/PieChart";
import React from "react";
import { PieChartSeries } from "@/types/calculator";

interface MetricCardProps {
  title: string;
  series: PieChartSeries[];
  isMobile?: boolean;
  total?: string;
}

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  series,
  isMobile = false,
  total,
}) => {
  // Adjust chart size based on screen
  const chartSize = isMobile ? 180 : 200;
  const fontSize = isMobile ? "14px" : "16px";
  const cardHeight = isMobile ? "230px" : "280px";

  // Check if there is actual data to display
  const hasData = series.some((s) => s.data && s.data.length > 0);

  return (
    <div
      className={`bg-white rounded-2xl shadow-md flex flex-col h-[280px] ${
        isMobile ? "p-3 pb-2" : "p-4 lg:p-5"
      }`}
      style={{ height: cardHeight }}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-1">
        <h3
          className={`font-semibold text-gray-800 ${
            isMobile ? "text-xs" : "text-sm lg:text-base"
          }`}
        >
          {title}
        </h3>

        {/* Details Button - Text on desktop, Icon on mobile */}
        {isMobile ? (
          <button className="text-[#BF0401] hover:text-[#9a0301] transition-colors p-1">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </button>
        ) : (
          <button className="flex items-center gap-1 text-xs text-[#BF0401] hover:text-[#9a0301] transition-colors">
            <span>Details</span>
            <svg
              className="w-3 h-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        )}
      </div>

      {/* Chart Container */}
      <Box
        sx={{
          width: "100%",
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <PieChart
          series={series}
          width={chartSize}
          height={chartSize}
          slotProps={{
            legend: { hidden: true },
          }}
          margin={{ top: 5, bottom: 5, left: 0, right: 0 }}
          sx={{
            [`& .${pieArcLabelClasses.root}`]: {
              fontWeight: "700",
              fontSize: fontSize,
            },
          }}
        />
        {total && hasData && (
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span
              className={`font-bold text-[#272727] ${
                isMobile ? "text-[14px]" : "text-[16px]"
              }`}
            >
              {total}
            </span>
          </div>
        )}
      </Box>
    </div>
  );
};

export default MetricCard;
