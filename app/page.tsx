"use client";

import { useState } from "react";

export default function Home() {
  const [catalog, setCatalog] = useState("");
  const [setLength, setSetLength] = useState("");
  const [audience, setAudience] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult("");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ catalog, setLength, audience }),
      });
      const data = await res.json();
      setResult(data.result || data.error);
    } catch (err) {
      setResult("Error generating response.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <header className="border-b border-gray-800 px-6 py-4">
        <h1 className="text-2xl font-bold" style={{ color: "hsl(210, 70%, 55%)" }}>
          AI Setlist Builder
        </h1>
        <p className="text-gray-400 text-sm">Generate optimized setlists with energy mapping</p>
      </header>

      <main className="flex-1 px-6 py-8 max-w-4xl mx-auto w-full">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Song Catalog (multiline with titles/tempos)</label>
            <textarea
              value={catalog}
              onChange={(e) => setCatalog(e.target.value)}
              placeholder="e.g.,&#10;Bohemian Rhapsody - 72 BPM&#10;Stairway to Heaven - 82 BPM&#10;Hotel California - 75 BPM"
              rows={6}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
              required
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Set Length</label>
              <input
                type="text"
                value={setLength}
                onChange={(e) => setSetLength(e.target.value)}
                placeholder="e.g., 90 minutes"
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Audience Type</label>
              <input
                type="text"
                value={audience}
                onChange={(e) => setAudience(e.target.value)}
                placeholder="e.g., College students, Corporate"
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-6 rounded-lg font-semibold text-white transition-all hover:opacity-90 disabled:opacity-50"
            style={{ backgroundColor: "hsl(210, 70%, 55%)" }}
          >
            {loading ? "Generating..." : "Generate"}
          </button>
        </form>

        {result && (
          <div className="mt-8 p-6 bg-gray-800 border border-gray-700 rounded-lg">
            <pre className="whitespace-pre-wrap text-gray-300 font-mono text-sm">{result}</pre>
          </div>
        )}
      </main>
    </div>
  );
}
