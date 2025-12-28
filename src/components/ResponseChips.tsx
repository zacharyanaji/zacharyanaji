import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface ResponseChipsProps {
  phrasings: string[];
  approaches: string[];
  onSelect: (text: string) => void;
}

const ResponseChips: React.FC<ResponseChipsProps> = ({ phrasings, approaches, onSelect }) => {
  if (phrasings.length === 0 && approaches.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      {phrasings.length > 0 && (
        <Card className="border-none shadow-none bg-transparent">
          <CardHeader className="p-0 pb-2">
            <CardTitle className="text-md font-semibold text-gray-700 dark:text-gray-200">Different Phrasings</CardTitle>
          </CardHeader>
          <CardContent className="p-0 flex flex-wrap gap-2">
            {phrasings.map((text, index) => (
              <Button
                key={`phrasing-${index}`}
                variant="outline"
                className="flex-grow-0 flex-shrink-0 h-auto px-4 py-2 rounded-full text-sm font-normal text-left whitespace-normal break-words bg-white dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 border-gray-300 dark:border-gray-600"
                onClick={() => onSelect(text)}
              >
                {text}
              </Button>
            ))}
          </CardContent>
        </Card>
      )}

      {approaches.length > 0 && (
        <Card className="border-none shadow-none bg-transparent">
          <CardHeader className="p-0 pb-2">
            <CardTitle className="text-md font-semibold text-gray-700 dark:text-gray-200">Different Approaches</CardTitle>
          </CardHeader>
          <CardContent className="p-0 flex flex-wrap gap-2">
            {approaches.map((text, index) => (
              <Button
                key={`approach-${index}`}
                variant="outline"
                className="flex-grow-0 flex-shrink-0 h-auto px-4 py-2 rounded-full text-sm font-normal text-left whitespace-normal break-words bg-white dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 border-gray-300 dark:border-gray-600"
                onClick={() => onSelect(text)}
              >
                {text}
              </Button>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ResponseChips;