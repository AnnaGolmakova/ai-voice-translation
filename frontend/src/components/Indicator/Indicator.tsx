import "./Indicator.css";

export interface IndicatorProps {
  animated?: boolean;
}

function Indicator({ animated = true }: IndicatorProps) {
  return (
    <div
      className="indicator"
      style={!animated ? { animation: "unset" } : undefined}
    ></div>
  );
}

export default Indicator;
