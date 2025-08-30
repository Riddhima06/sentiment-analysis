import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const COLORS = {
  Positive: "#10b981",
  Negative: "#ef4444",
  Neutral: "#8b5cf6",
};

export function SentimentPieChart({ summary }) {
  if (!summary) return null;

  const data = [
    { name: "Positive", value: summary.positive, color: COLORS.Positive },
    { name: "Negative", value: summary.negative, color: COLORS.Negative },
    { name: "Neutral", value: summary.neutral, color: COLORS.Neutral },
  ].filter((item) => item.value > 0);

  if (data.length === 0) return null;

  return (
    <div className="bg-purple-900/30 rounded-lg p-6 border border-purple-700/30">
      <h3 className="text-xl font-semibold mb-4 text-white text-shadow">
        Sentiment Distribution
      </h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={120}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "#2d1b4e",
                border: "1px solid #6b46c1",
                borderRadius: "8px",
                color: "white",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="flex justify-center gap-4 mt-4">
        {data.map((entry) => (
          <div key={entry.name} className="flex items-center gap-2">
            <div
              className="w-4 h-4 rounded-full"
              style={{ backgroundColor: entry.color }}
            ></div>
            <span className="text-sm text-gray-300">
              {entry.name}: {entry.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ConfidenceBarChart({ results }) {
  if (!results || results.length === 0) return null;

  const data = results.map((result, index) => ({
    id: `Review ${index + 1}`,
    confidence: result.confidence,
    sentiment: result.sentiment,
    fill: COLORS[result.sentiment] || COLORS.Neutral,
  }));

  return (
    <div className="bg-purple-900/30 rounded-lg p-6 border border-purple-700/30">
      <h3 className="text-xl font-semibold mb-4 text-white text-shadow">
        Confidence Scores
      </h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#6b46c1"
              opacity={0.3}
            />
            <XAxis
              dataKey="id"
              stroke="#a78bfa"
              fontSize={12}
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis stroke="#a78bfa" domain={[0, 100]} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#2d1b4e",
                border: "1px solid #6b46c1",
                borderRadius: "8px",
                color: "white",
              }}
              formatter={(value, name) => [`${value}%`, "Confidence"]}
            />
            <Bar dataKey="confidence" radius={4}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
