import Button from "../atoms/Button";

interface Props {
  chartType: string;
  setChartType: (type: string) => void;
}

export default function ChartSwitcher({ chartType, setChartType }: Props) {
  return (
    <div className="flex gap-3 mb-6">
      <Button
        label="Bar"
        onClick={() => setChartType("bar")}
        active={chartType === "bar"}
      />
      <Button
        label="Line"
        onClick={() => setChartType("line")}
        active={chartType === "line"}
      />
      <Button
        label="Pie"
        onClick={() => setChartType("pie")}
        active={chartType === "pie"}
      />
    </div>
  );
}
