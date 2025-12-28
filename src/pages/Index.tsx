import { MadeWithDyad } from "@/components/made-with-dyad";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mic, StopCircle } from "lucide-react";
import useSpeechRecognition from "@/hooks/use-speech-recognition";
import { cn } from "@/lib/utils";

const Index = () => {
  const { isListening, transcript, error, startListening, stopListening, resetTranscript } = useSpeechRecognition();

  const handleMicButtonClick = () => {
    if (isListening) {
      stopListening();
    } else {
      resetTranscript(); // Clear transcript before starting new recording
      startListening();
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 p-4">
      <Card className="w-full max-w-md mx-auto shadow-lg rounded-xl">
        <CardHeader className="flex flex-row items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <CardTitle className="text-lg font-semibold text-gray-800 dark:text-gray-100">Messaging App</CardTitle> {/* Placeholder for current application name */}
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
            disabled={!transcript || isListening}
          >
            Generate Responses
          </Button>

          {/* Response Chips Area (Placeholder) */}
          <div className="min-h-[150px] bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 text-gray-500 dark:text-gray-400 flex items-center justify-center text-center text-sm">
            Generated responses will appear here.
          </div>
        </CardContent>
      </Card>
      <MadeWithDyad />
    </div>
  );
};

export default Index;