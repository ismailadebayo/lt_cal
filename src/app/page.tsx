"use client";
import Navbar from "../components/nav/Header";
import ActionCard from "@/components/ui/cards";
import NetWorthCard from "@/components/ui/NetWorth";
// import { PieChart, pieArcLabelClasses } from "@mui/x-charts/PieChart";
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  useTheme,
} from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/navigation";
import useWindowSize from "@/hooks/useWindowSize";
import { formatPrice } from "@/utils/formatPrice";
import { useTotals, useNetWorthDetailedTotals } from "@/hooks/useCalculators";
import { useEffect, useMemo, useState } from "react";
import DashboardIcon from "@mui/icons-material/Dashboard";
import CalculateIcon from "@mui/icons-material/Calculate";
import EventIcon from "@mui/icons-material/Event";
import MetricCard from "@/components/ui/metricCard";
import Footer from "@/components/nav/Footer";

const DashboardPage = () => {
  const router = useRouter();
  const { width } = useWindowSize();
  const theme = useTheme();
  const isMobile = useMemo(() => width > 0 && width < 640, [width]);
  const isNavMobile = useMemo(
    () => width > 0 && width < theme.breakpoints.values.lg,
    [width, theme.breakpoints.values]
  );

  const [drawerOpen, setDrawerOpen] = useState(false);
  const toggleDrawer = (open: boolean) => () => setDrawerOpen(open);

  // const [drawerOpen, setDrawerOpen] = useState(false);
  // const toggleDrawer = (open: boolean) => () => setDrawerOpen(open);

  const { totalAssets, totalLiabilities, netWorth } = useTotals();
  const detailed = useNetWorthDetailedTotals();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const assetSeries = useMemo(
    () => [
      {
        innerRadius: 60,
        outerRadius: 90,
        id: "assets-series",
        data: [
          {
            id: "investments",
            value:
              detailed.investments.shares +
              detailed.investments.pensions +
              detailed.investments.mutualFunds +
              detailed.investments.otherInvestments +
              detailed.investments.realEstate,
            color: "#BF0401",
            label: "Investments",
          },
          {
            id: "cash",
            value:
              detailed.cash.cashInHand +
              detailed.cash.cashInBank +
              detailed.cash.deposits +
              detailed.cash.loans,
            color: "#505050",
            label: "Cash",
          },
          {
            id: "other",
            value:
              detailed.assets.jewelry +
              detailed.assets.tradeInventory +
              detailed.assets.otherAssets +
              detailed.assets.vehicles +
              detailed.assets.furnishings,
            color: "#1C1C1C",
            label: "Other",
          },
        ].filter((d) => d.value > 0),
      },
    ],
    [detailed]
  );

  const liabilitySeries = useMemo(
    () => [
      {
        innerRadius: 60,
        outerRadius: 90,
        id: "liabilities-series",
        data: [
          {
            id: "debts",
            value:
              detailed.liabilities.borrowedMoney +
              detailed.liabilities.goodsBoughtOnCredit +
              detailed.liabilities.taxesDue +
              detailed.liabilities.rentDue +
              detailed.liabilities.mortgage,
            color: "#BF0401",
            label: "Debts & Mortgage",
          },
          {
            id: "other-bills",
            value: detailed.liabilities.otherBills,
            color: "#1C1C1C",
            label: "Other Bills",
          },
        ].filter((d) => d.value > 0),
      },
    ],
    [detailed]
  );

  if (!isMounted) return null;

  const DrawerList = (
    <Box
      sx={{
        width: 260,
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        backgroundColor: "#FFFFFF",
      }}
      role="presentation"
      onClick={toggleDrawer(false)}
    >
      <div className="flex items-center px-4 py-6">
        <Image
          width={150}
          height={35}
          src="/assets/images/logo2x 1.png"
          alt="Lotus Capital"
        />
      </div>

      <List>
        {[
          {
            text: "Dashboard",
            icon: <DashboardIcon />,
            disabled: false,
            action: () => router.push("/"),
          },
          {
            text: "Zakat Calculator",
            icon: <CalculateIcon />,
            disabled: false,
            action: () => router.push("/calculators/zakat"),
          },
          {
            text: "Financial Health Calculator",
            icon: <CalculateIcon />,
            disabled: true,
          },
          { text: "Hajj Calculator", icon: <EventIcon />, disabled: true },
        ].map(({ text, icon, disabled, action }) => (
          <ListItem
            key={text}
            disablePadding
          >
            <ListItemButton
              disabled={disabled}
              onClick={action}
              sx={{
                color: disabled ? "#BF0401" : "#000",
                opacity: disabled ? 0.5 : 1,
                "&:hover": {
                  backgroundColor: "#FFE4E3",
                  color: "#BF0401",
                },
              }}
            >
              <ListItemIcon sx={{ color: "#BF0401" }}>{icon}</ListItemIcon>
              <ListItemText primary={text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    // <div className="min-h-screen w-full bg-[#F0F0F0]">
    //   <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
    //     {/* Navbar */}
    //     <Navbar isMobile={isMobile} onMenuClick={toggleDrawer(true)} />
    //     <Drawer open={drawerOpen} onClose={toggleDrawer(false)}>
    //       {DrawerList}
    //     </Drawer>

    //     {/* Main Content */}
    //     <main className="w-full py-4 md:py-6">
    //       {/* Net Worth & Metrics Section */}
    //       <div className="w-full mb-10">
    //         <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-stretch">
    //           {/* Net Worth - Spans 8 columns */}
    //           <div className="lg:col-span-7">
    //             <NetWorthCard amount="₦2,500,321.01" />
    //           </div>

    //           {/* Metrics - Spans 4 column */}
    //           <div className="lg:col-span-5 grid grid-cols-2 lg:grid-cols-2 gap-4">
    //             <MetricCard title="Assets" series={assetSeries} />
    //             <MetricCard title="Liabilities" series={liabilitySeries} />
    //           </div>
    //         </div>
    //       </div>

    //       {/* Actions Section */}
    //       <div className="w-full">
    //         <h2 className="text-xl md:text-2xl font-semibold text-gray-800 mb-4 md:mb-6">
    //           Actions
    //         </h2>

    //           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
    //             <ActionCard
    //               icon="/assets/images/globalAssests.png"
    //               title="Manage Global Assets"
    //               description="Oversee assets like cash, personal assets, and investments."
    //               disabled
    //             />
    //             <ActionCard
    //               icon="/assets/images/family.png"
    //               title="Add family members"
    //               description="Add any of your family members or some other critical contacts."
    //               disabled
    //             />
    //             <ActionCard
    //               icon="/assets/images/calNetWorth.png"
    //               title="Calculate your Net Worth"
    //               description="Compute and see how your finances are performing."
    //               disabled
    //             />
    //             <ActionCard
    //               icon="/assets/images/bequest.png"
    //               title="Prepare a Bequest"
    //               description="Get assistance in capturing some data."
    //               disabled
    //             />
    //             <ActionCard
    //               icon="/assets/images/hajj.png"
    //               title="Hajj"
    //               afterBreak="Calculator"
    //               description="Number of monthly contributions to make your next Hajj."
    //               disabled
    //             />
    //             <ActionCard
    //               icon="/assets/images/calculators.png"
    //               title="Financial Health Plan Calculator"
    //               description="Assess your spending pattern by updating your income and expenses."
    //               disabled
    //             />
    //             <ActionCard
    //               icon="/assets/images/zakat.png"
    //               title="Zakat"
    //               afterBreak="Calculator"
    //               description="Compute and manage your Zakat donation."
    //               to="/calculators/zakat"
    //             />
    //         </div>
    //       </div>
    //     </main>
    //   </div>
    // </div>

    <div className="min-h-screen w-screen bg-[#F0F0F0]">
      <div className="w-full px-4 sm:px-6 lg:px-[70px] pb-8">
        <Navbar
          isMobile={isNavMobile}
          onMenuClick={toggleDrawer(true)}
        />
        <Drawer
          open={drawerOpen}
          onClose={toggleDrawer(false)}
        >
          {DrawerList}
        </Drawer>

        <main className="w-full py-4">

          <div className="mb-6 md:mb-8">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
              Welcome to your Personal Finance Dashboard
            </h1>
            <p className="text-sm md:text-base text-gray-600">
              Track your finances, plan smarter, and make informed money decisions—all in one place
            </p>
          </div>
          <div className="w-full mb-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7">
                <NetWorthCard
                  amount={formatPrice(netWorth)}
                  isMobile={isMobile}
                />
              </div>
              <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                <MetricCard
                  title="Assets"
                  series={assetSeries}
                  isMobile={isMobile}
                  total={formatPrice(totalAssets)}
                />
                <MetricCard
                  title="Liabilities"
                  series={liabilitySeries}
                  isMobile={isMobile}
                  total={formatPrice(totalLiabilities)}
                />
              </div>
            </div>
          </div>

          <div className="w-full">
            <h2 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">
              Actions
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4">
              {/* <ActionCard
                icon="/assets/images/globalAssests.png"
                title="Manage Global Assets"
                description="Oversee assets like cash, personal assets, and investments."
                disabled
                isMobile={isMobile}
              />
              <ActionCard
                icon="/assets/images/family.png"
                title="Add family members"
                description="Add any of your family members or some other critical contacts."
                disabled
                isMobile={isMobile}
              /> */}
              <ActionCard
                icon="/assets/images/calNetWorth.png"
                title="Calculate"
                afterBreak="your Net Worth"
                description="Compute and see how your finances are performing."
                to="/calculators/net-worth"
                isMobile={isMobile}
              />
              {/* <ActionCard
                icon="/assets/images/bequest.png"
                title="Prepare a Bequest"
                description="Get assistance in capturing some data."
                disabled
                isMobile={isMobile}
              /> */}
              <ActionCard
                icon="/assets/images/hajj.png"
                title="Hajj"
                afterBreak="Calculator"
                description="Number of monthly contributions to make your next Hajj."
                to="/calculators/hajj"
                isMobile={isMobile}
              />
              <ActionCard
                icon="/assets/images/calculators.png"
                title="Financial "
                afterBreak="Health Plan Calculator"
                description="Assess your spending pattern by updating your income and expenses."
                to="/calculators/financial-health-plan"
                isMobile={isMobile}
              />
              <ActionCard
                icon="/assets/images/zakatIcon.png"
                title="Zakat"
                afterBreak="Calculator"
                description="Compute and manage your Zakat donation."
                to="/calculators/zakat"
                isMobile={isMobile}
              />
            </div>
          </div>
        </main>
      </div>
        <Footer />
    </div>
  );
};

export default DashboardPage;
