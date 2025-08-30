"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import {
  FileText,
  Send,
  Loader2,
  History,
  BarChart3,
  Trash2,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { ResultCard } from "../components/ResultCard";
import {
  SentimentPieChart,
  ConfidenceBarChart,
} from "../components/SentimentCharts";

export default function Home() {
  const [inputText, setInputText] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("analyze");
  const [history, setHistory] = useState([]);
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    if (activeTab === "history") {
      fetchHistory();
    }
  }, [activeTab]);

  const fetchHistory = async () => {
    try {
      const response = await axios.get("/api/history");
      setHistory(response.data.history || []);
    } catch (error) {
      console.error("Error fetching history:", error);
    }
  };

  const clearHistory = async () => {
    try {
      await axios.delete("/api/history");
      setHistory([]);
    } catch (error) {
      console.error("Error clearing history:", error);
    }
  };

  const analyzeText = async () => {
    if (!inputText.trim()) return;

    setLoading(true);
    setResults([]);
    setSummary(null);

    try {
      // Split by double newlines for multiple reviews
      const texts = inputText
        .split("\n\n")
        .filter((t) => t.trim())
        .map((t) => t.trim());

      const response = await axios.post("/api/analyze", {
        texts: texts.length > 1 ? texts : undefined,
        text: texts.length === 1 ? texts[0] : undefined,
      });

      if (Array.isArray(response.data.results)) {
        setResults(response.data.results);
        setSummary(response.data.summary);
      } else {
        setResults([response.data.results]);
        setSummary(null);
      }
    } catch (error) {
      console.error("Error analyzing text:", error);
      alert("Error analyzing text. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && e.ctrlKey) {
      analyzeText();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-purple-900 to-black text-white">
      {/* Header */}
      <header className="border-b border-purple-800/30 bg-purple-950/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-600 rounded-lg animate-glow">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-white text-shadow-lg">
                AI Sentiment Analyzer
              </h1>
            </div>
            <div className="flex gap-1 bg-purple-900/50 rounded-lg p-1">
              <button
                onClick={() => setActiveTab("analyze")}
                className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all ${
                  activeTab === "analyze"
                    ? "bg-purple-600 text-white shadow-lg"
                    : "text-purple-300 hover:text-white hover:bg-purple-800/50"
                }`}
              >
                <BarChart3 className="w-4 h-4" />
                Analyze
              </button>
              <button
                onClick={() => setActiveTab("history")}
                className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all ${
                  activeTab === "history"
                    ? "bg-purple-600 text-white shadow-lg"
                    : "text-purple-300 hover:text-white hover:bg-purple-800/50"
                }`}
              >
                <History className="w-4 h-4" />
                History
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        {activeTab === "analyze" && (
          <>
            {/* Input Section */}
            <div className="mb-8">
              <div className="bg-purple-900/30 rounded-xl p-6 border border-purple-700/30 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-4">
                  <FileText className="w-5 h-5 text-purple-400" />
                  <h2 className="text-xl font-semibold text-white text-shadow">
                    Enter Reviews for Analysis
                  </h2>
                </div>

                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="Paste your reviews here... (Separate multiple reviews with double line breaks)"
                  className="w-full h-32 bg-purple-950/50 border border-purple-700/50 rounded-lg p-4 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 resize-none"
                />

                <div className="flex items-center justify-between mt-4">
                  <p className="text-sm text-gray-400">
                    Tip: Press Ctrl+Enter to analyze quickly
                  </p>
                  <button
                    onClick={analyzeText}
                    disabled={!inputText.trim() || loading}
                    className="flex items-center gap-2 bg-purple-600 hover:bg-purple-500 disabled:bg-purple-800 disabled:cursor-not-allowed text-white px-6 py-2 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl disabled:shadow-none"
                  >
                    {loading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                    {loading ? "Analyzing..." : "Analyze Sentiment"}
                  </button>
                </div>
              </div>
            </div>

            {/* Results Section */}
            {(results.length > 0 || loading) && (
              <div className="space-y-6">
                {loading && (
                  <div className="flex items-center justify-center py-12">
                    <div className="text-center">
                      <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-purple-400" />
                      <p className="text-gray-400">
                        Analyzing sentiment with AI...
                      </p>
                    </div>
                  </div>
                )}

                {results.length > 0 && (
                  <>
                    {/* Summary Stats for Multiple Results */}
                    {summary && (
                      <div className="bg-purple-900/20 rounded-xl p-6 border border-purple-700/20 backdrop-blur-sm">
                        <div className="flex items-center gap-3 mb-6">
                          <TrendingUp className="w-5 h-5 text-purple-400" />
                          <h2 className="text-xl font-semibold text-white text-shadow">
                            Analysis Summary
                          </h2>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
                          <div className="text-center">
                            <div className="text-2xl font-bold text-white">
                              {summary.total}
                            </div>
                            <div className="text-sm text-gray-400">
                              Total Reviews
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-green-400">
                              {summary.positive}
                            </div>
                            <div className="text-sm text-gray-400">
                              Positive
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-red-400">
                              {summary.negative}
                            </div>
                            <div className="text-sm text-gray-400">
                              Negative
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-purple-400">
                              {summary.neutral}
                            </div>
                            <div className="text-sm text-gray-400">Neutral</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-blue-400">
                              {Math.round(summary.avgConfidence)}%
                            </div>
                            <div className="text-sm text-gray-400">
                              Avg Confidence
                            </div>
                          </div>
                        </div>

                        {/* Charts */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                          <SentimentPieChart summary={summary} />
                          <ConfidenceBarChart results={results} />
                        </div>
                      </div>
                    )}

                    {/* Individual Results */}
                    <div className="space-y-6">
                      <h2 className="text-xl font-semibold text-white text-shadow mb-4">
                        Individual Analysis Results
                      </h2>
                      <div className="grid gap-6">
                        {results.map((result, index) => (
                          <ResultCard
                            key={result.id || index}
                            result={result}
                            index={index}
                          />
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}
          </>
        )}

        {activeTab === "history" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <History className="w-5 h-5 text-purple-400" />
                <h2 className="text-xl font-semibold text-white text-shadow">
                  Analysis History
                </h2>
              </div>

              {history.length > 0 && (
                <button
                  onClick={clearHistory}
                  className="flex items-center gap-2 text-red-400 hover:text-red-300 px-4 py-2 rounded-lg hover:bg-red-500/10 transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                  Clear History
                </button>
              )}
            </div>

            {history.length === 0 ? (
              <div className="text-center py-12">
                <History className="w-16 h-16 mx-auto mb-4 text-purple-400 opacity-50" />
                <p className="text-gray-400">No analysis history yet</p>
                <p className="text-sm text-gray-500 mt-2">
                  Start analyzing some text to see results here
                </p>
              </div>
            ) : (
              <div className="grid gap-6">
                {history.map((result, index) => (
                  <ResultCard key={result.id || index} result={result} />
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-purple-800/30 bg-purple-950/30 mt-12">
        <div className="container mx-auto px-6 py-6 text-center">
          <p className="text-gray-400">
            Powered by Google Gemini AI • Built with Next.js & Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  );
}
