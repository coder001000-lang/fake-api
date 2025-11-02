"use client";
import { useState } from "react";

const Home = () => {
  const [keyName, setKeyName] = useState("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [generatedKey, setGeneratedKey] = useState("");
  const generateKey = async () => {
    setIsLoading(true);

    try {
      const response = await fetch("/api/generate-key", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({name: keyName || undefined})

      })
      const result = await response.json()
      setGeneratedKey(result.data.apiKey)
      console.log(result)
      setIsLoading(false);
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div className="min-h=screen bg-gray-150 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Free Fake API Service
          </h1>
          <p className="text-gray-600">
            Generate API Keys and test fake user endpoints for prototyping
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow mb-6">
          <h2 className="text-xl font-semibold mb-4">Generate API key</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              placeholder="key name(optional)"
              value={keyName}
              onChange={(e) => setKeyName(e.target.value)}
              className="border rounded px-3 py-2"
            />
            <button
              onClick={generateKey}
              disabled={isLoading}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50"
            >
              {isLoading ? "Generating..." : "Generate Key"}
            </button>
          </div>
          {generatedKey && (
            <div className="bg-green-50 p-2 rounded border">
              <p className="text-sm text-green-800 mb-2">
                Your API Key(Unlimited Requests)
              </p>
              <code className="text-green-700 break-all">{generatedKey}</code>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
