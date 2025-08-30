// Import the same history array reference
let analysisHistory = [];

// Function to get history (shared reference)
export function getHistory() {
  return analysisHistory;
}

// Function to add to history (shared reference)
export function addToHistory(result) {
  analysisHistory.push(result);
  if (analysisHistory.length > 100) {
    analysisHistory = analysisHistory.slice(-100);
  }
}

export default function handler(req, res) {
  if (req.method === "GET") {
    // Return analysis history
    const sortedHistory = [...analysisHistory].sort(
      (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
    );

    res.status(200).json({
      history: sortedHistory,
      total: sortedHistory.length,
    });
  } else if (req.method === "DELETE") {
    // Clear history
    analysisHistory = [];
    res.status(200).json({ message: "History cleared" });
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
