import { Heart, ThumbsDown, Minus, Globe, MessageSquare } from "lucide-react";

const sentimentConfig = {
  Positive: {
    icon: Heart,
    color: "text-green-400",
    bgColor: "bg-green-500/20",
    borderColor: "border-green-500/30",
  },
  Negative: {
    icon: ThumbsDown,
    color: "text-red-400",
    bgColor: "bg-red-500/20",
    borderColor: "border-red-500/30",
  },
  Neutral: {
    icon: Minus,
    color: "text-purple-400",
    bgColor: "bg-purple-500/20",
    borderColor: "border-purple-500/30",
  },
};

export function ResultCard({ result, index }) {
  const config = sentimentConfig[result.sentiment] || sentimentConfig.Neutral;
  const SentimentIcon = config.icon;

  return (
    <div
      className={`bg-purple-900/40 rounded-lg p-6 border ${config.borderColor} backdrop-blur-sm hover:bg-purple-900/50 transition-all duration-300`}
    >
      {index !== undefined && (
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white text-shadow">
            Review #{index + 1}
          </h3>
          <div className="text-xs text-gray-400">
            {new Date(result.timestamp).toLocaleString()}
          </div>
        </div>
      )}

      <div className="space-y-4">
        {/* Original Text */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <MessageSquare className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-medium text-purple-300">
              Original Text
            </span>
          </div>
          <p className="text-gray-300 bg-purple-950/50 rounded p-3 text-sm border border-purple-800/30">
            {result.originalText}
          </p>
        </div>

        {/* Language Detection */}
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-blue-400" />
          <span className="text-sm text-gray-400">Detected Language:</span>
          <span className="text-blue-300 font-medium">
            {result.detectedLanguage}
          </span>
        </div>

        {/* Translation (if different) */}
        {result.translatedText &&
          result.translatedText !== result.originalText && (
            <div>
              <span className="text-sm font-medium text-purple-300 mb-2 block">
                English Translation:
              </span>
              <p className="text-gray-300 bg-purple-950/30 rounded p-3 text-sm border border-purple-800/20">
                {result.translatedText}
              </p>
            </div>
          )}

        {/* Sentiment & Confidence */}
        <div className="flex items-center justify-between">
          <div
            className={`flex items-center gap-3 px-4 py-2 rounded-lg ${config.bgColor} border ${config.borderColor}`}
          >
            <SentimentIcon className={`w-5 h-5 ${config.color}`} />
            <span className={`font-semibold ${config.color}`}>
              {result.sentiment}
            </span>
          </div>

          <div className="text-right">
            <div className="text-sm text-gray-400">Confidence</div>
            <div className="text-2xl font-bold text-white text-shadow">
              {result.confidence}%
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-purple-950 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all duration-700 ${
              result.sentiment === "Positive"
                ? "bg-green-500"
                : result.sentiment === "Negative"
                ? "bg-red-500"
                : "bg-purple-500"
            }`}
            style={{ width: `${result.confidence}%` }}
          ></div>
        </div>

        {/* Insight */}
        <div>
          <span className="text-sm font-medium text-purple-300 mb-2 block">
            AI Insight:
          </span>
          <p className="text-gray-300 italic bg-purple-950/20 rounded p-3 text-sm border-l-4 border-purple-500">
            {result.insight}
          </p>
        </div>
      </div>
    </div>
  );
}
