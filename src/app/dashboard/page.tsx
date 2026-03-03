"use client";

import { useState } from "react";
import SalesChart from "@/components/organisms/SalesChart";
import ChartSwitcher from "@/components/molecules/ChartSwitcher";
import Select from "@/components/atoms/Select";
import Input from "@/components/atoms/Input";
import { salesData } from "@/data/salesData";

export default function Dashboard() {
  const [year, setYear] = useState("2024");
  const [chartType, setChartType] = useState("bar");
  const [threshold, setThreshold] = useState(0);

  const filteredData = salesData[year as keyof typeof salesData].filter(
    (item) => item.sales >= threshold,
  );

  return (
    <div className="min-h-screen p-8 bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">Sales Dashboard</h1>

      <div className="flex gap-4 mb-6">
        <Select value={year} onChange={setYear} />
        <Input value={threshold} onChange={setThreshold} />
      </div>

      <ChartSwitcher chartType={chartType} setChartType={setChartType} />

      <SalesChart data={filteredData} chartType={chartType} />
    </div>
  );
}
