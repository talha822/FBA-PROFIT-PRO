import { useEffect, useRef } from "react";
import { Chart, registerables } from "chart.js";
import type { CalculationResult } from "@/types/calculator";

Chart.register(...registerables);

interface ProfitChartProps {
  calculationResult: CalculationResult;
}

export function ProfitChart({ calculationResult }: ProfitChartProps) {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<Chart | null>(null);

  useEffect(() => {
    if (!chartRef.current || !calculationResult) return;

    // Destroy existing chart
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    const ctx = chartRef.current.getContext("2d");
    if (!ctx) return;

    // Generate price points and corresponding profits
    const pricePoints: number[] = [];
    const profitPoints: number[] = [];
    
    const basePrice = 15;
    const maxPrice = 60;
    const step = 2;
    
    for (let price = basePrice; price <= maxPrice; price += step) {
      pricePoints.push(price);
      
      // Calculate profit for this price point
      // Approximate calculation based on the current result structure
      const fixedCosts = calculationResult.totalCosts - calculationResult.fees.referralFee;
      const referralRate = calculationResult.fees.referralFee / (calculationResult.totalCosts + calculationResult.netProfit);
      const newReferralFee = price * referralRate;
      const profit = price - fixedCosts - newReferralFee;
      
      profitPoints.push(profit);
    }

    chartInstance.current = new Chart(ctx, {
      type: "line",
      data: {
        labels: pricePoints,
        datasets: [
          {
            label: "Profit per Unit ($)",
            data: profitPoints,
            borderColor: "hsl(159, 61%, 41%)",
            backgroundColor: "hsla(159, 61%, 41%, 0.1)",
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: "hsl(159, 61%, 41%)",
            pointBorderColor: "#fff",
            pointBorderWidth: 2,
            pointRadius: 6,
            pointHoverRadius: 8,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false,
          },
        },
        scales: {
          x: {
            title: {
              display: true,
              text: "Selling Price ($)",
              color: "hsl(215.4, 16.3%, 46.9%)",
            },
            grid: {
              color: "hsl(214.3, 31.8%, 91.4%)",
            },
            ticks: {
              color: "hsl(215.4, 16.3%, 46.9%)",
            },
          },
          y: {
            title: {
              display: true,
              text: "Profit ($)",
              color: "hsl(215.4, 16.3%, 46.9%)",
            },
            grid: {
              color: "hsl(214.3, 31.8%, 91.4%)",
            },
            ticks: {
              color: "hsl(215.4, 16.3%, 46.9%)",
            },
          },
        },
        interaction: {
          intersect: false,
          mode: "index",
        },
      },
    });

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [calculationResult]);

  return (
    <div className="h-64">
      <canvas ref={chartRef} data-testid="canvas-profit-chart" />
    </div>
  );
}
