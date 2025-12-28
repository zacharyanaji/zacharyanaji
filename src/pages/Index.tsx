import { MadeWithDyad } from "@/components/made-with-dyad";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mic, StopCircle, Loader2 } from "lucide-react";
import useSpeechRecognition from "@/hooks/use-speech-recognition";
import { cn } from "@/lib/utils";
import ResponseChips from "@/components/ResponseChips";
import React, { useState } from "react";
import { showSuccess } from "@/utils/toast";

interface GeneratedResponses {
  phrasings: string[];
  approaches: string[];
}

const Index = () => {
  const { isListening, transcript, error, startListening, stopListening, resetTranscript } = useSpeechRecognition();
  const [generatedResponses, setGeneratedResponses] = useState<GeneratedResponses | null>(null);
  const [isLoadingResponses, setIsLoadingResponses] = useState(false);

  const handleMicButtonClick = () => {
    if (isListening) {
      stopListening();
    } else {
      resetTranscript(); // Clear previous transcript before starting new recording
      setGeneratedResponses(null); // Clear previous responses
      startListening();
    }
  };

  const handleGenerateResponses = () => {
    if (!transcript || isListening) return;

    setIsLoadingResponses(true);
    setGeneratedResponses(null); // Clear previous responses

    // Simulate AI processing
    setTimeout(() => {
      const mockResponses: GeneratedResponses = {
        phrasings: [
          "I sincerely apologize for my absence from yesterday's meeting. I understand the inconvenience this may have caused.",
          "Please accept my apologies for not attending the meeting yesterday. I regret any disruption to the agenda.",
          "I want to express my sincere regret for missing yesterday's scheduled meeting.",
        ],
        approaches: [
          "I apologize for my inability to attend yesterday's meeting. Due to unforeseen circumstances, I was unable to be present. I would appreciate the opportunity to review the meeting notes and discuss any action items at your earliest convenience.",
          "Apologies for missing yesterday's meeting. Please let me know what I missed.",
        ],
      };
      setGeneratedResponses(mockResponses);
      setIsLoadingResponses(false);
    }, 2000); // Simulate a 2-second AI processing time
  };

  const handleResponseSelect = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showSuccess("Response copied to clipboard!");
      // Clear the interface after selection and copy, returning to ready state
      resetTranscript();
      setGeneratedResponses(null);
    } catch (err) {
      console.error("Failed to copy text: ", err);
      // Optionally show an error toast here
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 p-4">
      <Card className="w-full max-w-md mx-auto shadow-lg rounded-xl">
        <CardHeader className="flex flex-row items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <CardTitle className="text-lg font-semibold text-gray-800 dark:text-gray-100">AI Keyboard</CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          {/* Voice Transcription Display Area */}
          <div className={cn(
            "min-h-[80px] bg-gray-50 dark:bg-gray-800 border rounded-lg p-4 flex items-center justify-center text-gray-700 dark:text-gray-300 text-center text-lg font-medium",
            isListening ? "border-blue-500 dark:border-blue-400 animate-pulse" : "border-gray-200 dark:border-gray-700"
          )}>
            {transcript || (isListening ? "Listening..." : "Tap the microphone and speak your intent...")}
          </div>
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          {/* Microphone Button */}
          <div className="flex justify-center">
            <Button
              variant="default"
              size="icon"
              className={cn(
                "w-20 h-20 rounded-full shadow-lg flex items-center justify-center transition-all duration-200 ease-in-out active:scale-95",
                isListening ? "bg-red-600 hover:bg-red-700" : "bg-blue-600 hover:bg-blue-700"
              )}
              aria-label={isListening ? "Stop voice input" : "Start voice input"}
              onClick={handleMicButtonClick}
            >
              {isListening ? <StopCircle className="h-10 w-10 text-white" /> : <Mic className="h-10 w-10 text-white" />}
            </Button>
          </div>

          {/* Generate Responses Button */}
          <Button
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 text-base font-semibold rounded-lg transition-colors duration-200 ease-in-out"
            onClick={handleGenerateResponses}
            disabled={!transcript || isListening || isLoadingResponses}
          >
            {isLoadingResponses ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              "Generate Responses"
            )}
          </Button>

          {/* Response Chips Area */}
          <div className={cn(
            "min-h-[150px] bg-gray-50 dark:bg-gray-800 border rounded-lg p-4 flex items-center justify-center text-gray-500 dark:text-gray-400 text-center text-sm",
            (generatedResponses && (generatedResponses.phrasings.length > 0 || generatedResponses.approaches.length > 0)) ? "border-transparent bg-transparent p-0" : "border-gray-200 dark:border-gray-700"
          )}>
            {isLoadingResponses ? (
              <div className="flex flex-col items-center">
                <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
                <p className="mt-2 text-blue-500">Generating responses...</p>
              </div>
            ) : generatedResponses && (generatedResponses.phrasings.length > 0 || generatedResponses.approaches.length > 0) ? (
              <ResponseChips
                phrasings={generatedResponses.phrasings}
                approaches={generatedResponses.approaches}
                onSelect={handleResponseSelect}
              />
            ) : (
              "Generated responses will appear here."
            )}
          </div>
        </CardContent>
      </Card>
      <MadeWithDyad />
    </div>
  );
};

export default Index;