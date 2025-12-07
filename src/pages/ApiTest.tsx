import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';

const ApiTest: React.FC = () => {
  const [testResults, setTestResults] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedModel, setSelectedModel] = useState('gemini-1.5-pro');

  const availableModels = [
    { name: 'gemini-1.5-pro', url: 'https://generativelanguage.googleapis.com/v1/models/gemini-1.5-pro:generateContent' },
    { name: 'gemini-1.5-flash', url: 'https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent' },
    { name: 'gemini-pro', url: 'https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent' },
  ];

  const testGeminiAPI = async () => {
    setLoading(true);
    setError(null);
    setTestResults(null);

    const GOOGLE_API_KEY = 'AIzaSyAaS8H0cdbD4Ncz6gz26pQBuUGhHs1PPiM';
    const selectedModelObj = availableModels.find(m => m.name === selectedModel);
    const GEMINI_API_URL = selectedModelObj?.url || availableModels[0].url;

    try {
      console.log('Testing Gemini API...');
      console.log('API Key:', GOOGLE_API_KEY.substring(0, 10) + '...');
      console.log('API URL:', GEMINI_API_URL);

      const response = await fetch(`${GEMINI_API_URL}?key=${GOOGLE_API_KEY}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: "Hello, what is a common medication for high blood pressure? Please answer in simple terms."
                }
              ]
            }
          ]
        })
      });

      console.log('Response Status:', response.status);
      console.log('Response OK:', response.ok);

      const data = await response.json();
      
      console.log('Full API Response:', data);

      if (!response.ok) {
        setError(`API Error: ${response.status} - ${data.error?.message || 'Unknown error'}`);
        setTestResults({
          status: 'FAILED',
          statusCode: response.status,
          error: data.error?.message || 'Unknown error',
          fullResponse: data
        });
        return;
      }

      if (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts) {
        const aiResponse = data.candidates[0].content.parts[0].text;
        setTestResults({
          status: 'SUCCESS',
          statusCode: response.status,
          message: 'API Key is working correctly!',
          aiResponse: aiResponse,
          timestamp: new Date().toLocaleString()
        });
      } else {
        setError('Unexpected API response format');
        setTestResults({
          status: 'FAILED',
          error: 'Unexpected response format',
          fullResponse: data
        });
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      console.error('Error testing API:', err);
      setError(errorMessage);
      setTestResults({
        status: 'FAILED',
        error: errorMessage,
        details: err
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Gemini API Testing</h1>
          <p className="text-muted-foreground">Test if the API key is working correctly</p>
        </div>

        <Card className="p-6">
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold mb-4">API Configuration</h2>
              <div className="bg-muted p-4 rounded-lg space-y-3 text-sm">
                <div>
                  <span className="font-semibold">API Key:</span> AIzaSyAaS8H0cdbD4Ncz6gz26pQBuUGhHs1PPiM
                </div>
                <div>
                  <label className="font-semibold block mb-2">Select Model to Test:</label>
                  <select 
                    value={selectedModel}
                    onChange={(e) => setSelectedModel(e.target.value)}
                    className="w-full p-2 border rounded bg-background text-foreground"
                  >
                    {availableModels.map(model => (
                      <option key={model.name} value={model.name}>
                        {model.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="font-mono text-xs bg-background p-2 rounded break-all">
                  {availableModels.find(m => m.name === selectedModel)?.url}
                </div>
              </div>
            </div>

            <Button 
              onClick={testGeminiAPI} 
              disabled={loading}
              className="w-full"
              size="lg"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Testing API...
                </>
              ) : (
                'Test Gemini API'
              )}
            </Button>
          </div>
        </Card>

        {error && (
          <Card className="p-6 border-destructive bg-destructive/10">
            <div>
              <h3 className="text-lg font-semibold text-destructive mb-2">Error</h3>
              <p className="text-sm text-destructive whitespace-pre-wrap">{error}</p>
            </div>
          </Card>
        )}

        {testResults && (
          <Card className={`p-6 ${testResults.status === 'SUCCESS' ? 'border-green-500 bg-green-50 dark:bg-green-950' : 'border-destructive bg-destructive/10'}`}>
            <div className="space-y-4">
              <div>
                <h3 className={`text-lg font-semibold mb-2 ${testResults.status === 'SUCCESS' ? 'text-green-700 dark:text-green-300' : 'text-destructive'}`}>
                  {testResults.status}
                </h3>
                {testResults.message && <p className="text-sm">{testResults.message}</p>}
              </div>

              <div className="space-y-2">
                <div>
                  <span className="font-semibold text-sm">Status Code:</span>
                  <span className="ml-2 text-sm">{testResults.statusCode}</span>
                </div>
                {testResults.timestamp && (
                  <div>
                    <span className="font-semibold text-sm">Timestamp:</span>
                    <span className="ml-2 text-sm">{testResults.timestamp}</span>
                  </div>
                )}
              </div>

              {testResults.aiResponse && (
                <div className="bg-background p-4 rounded-lg border">
                  <h4 className="font-semibold text-sm mb-2">AI Response:</h4>
                  <p className="text-sm whitespace-pre-wrap">{testResults.aiResponse}</p>
                </div>
              )}

              {testResults.error && (
                <div className="bg-background p-4 rounded-lg border border-destructive">
                  <h4 className="font-semibold text-sm mb-2 text-destructive">Error Details:</h4>
                  <p className="text-sm text-destructive">{testResults.error}</p>
                </div>
              )}

              {testResults.fullResponse && (
                <div className="bg-background p-4 rounded-lg border">
                  <h4 className="font-semibold text-sm mb-2">Full Response:</h4>
                  <pre className="text-xs overflow-auto max-h-48 bg-muted p-2 rounded">
                    {JSON.stringify(testResults.fullResponse, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          </Card>
        )}

        <Card className="p-6 bg-blue-50 dark:bg-blue-950 border-blue-200">
          <h3 className="font-semibold mb-2">Testing Process:</h3>
          <ul className="text-sm space-y-1 list-disc list-inside">
            <li>Clicks the "Test Gemini API" button</li>
            <li>Sends a test query to Gemini API</li>
            <li>Checks API key validity</li>
            <li>Displays the AI response if successful</li>
            <li>Shows error details if the API call fails</li>
          </ul>
        </Card>
      </div>
    </div>
  );
};

export default ApiTest;
