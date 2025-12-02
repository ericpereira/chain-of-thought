'use client';

import { useState } from 'react';

interface PromptResultCardProps {
  title: string;
  badge: string;
  answer: string;
  prompt: string;
  isChainOfThought?: boolean;
}

export default function PromptResultCard({
  title,
  badge,
  answer,
  prompt,
  isChainOfThought = false,
}: PromptResultCardProps) {
  const [showPrompt, setShowPrompt] = useState(false);

  // Extrai o raciocínio e a resposta final do chain-of-thought
  const extractReasoningAndAnswer = (text: string) => {
    const reasoningMatch = text.match(/Raciocínio:\s*([\s\S]*?)(?=Resposta:|$)/i);
    const answerMatch = text.match(/Resposta:\s*(.+?)(?:\n|$)/i);
    
    return {
      reasoning: reasoningMatch ? reasoningMatch[1].trim() : null,
      finalAnswer: answerMatch ? answerMatch[1].trim() : text.trim(),
    };
  };

  const { reasoning, finalAnswer } = isChainOfThought
    ? extractReasoningAndAnswer(answer)
    : { reasoning: null, finalAnswer: answer };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 p-6 border border-gray-200 dark:border-gray-700">
      {/* Badge e Título */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
          {title}
        </h3>
        <span className="px-3 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
          {badge}
        </span>
      </div>

      {/* Conteúdo da Resposta */}
      <div className="space-y-4">
        {isChainOfThought && reasoning && (
          <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
            <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Raciocínio passo a passo:
            </h4>
            <p className="text-gray-800 dark:text-gray-200 whitespace-pre-wrap font-mono text-sm leading-relaxed">
              {reasoning}
            </p>
          </div>
        )}

        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-2 border-blue-200 dark:border-blue-800">
          <h4 className="text-sm font-semibold text-blue-900 dark:text-blue-200 mb-2">
            Resposta Final:
          </h4>
          <p className="text-lg font-bold text-blue-900 dark:text-blue-100">
            {finalAnswer}
          </p>
        </div>
      </div>

      {/* Botão para ver o prompt */}
      <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <button
          onClick={() => setShowPrompt(!showPrompt)}
          className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 font-medium transition-colors duration-200"
        >
          {showPrompt ? 'Ocultar prompt' : 'Ver prompt enviado ao modelo'}
        </button>

        {showPrompt && (
          <div className="mt-3 bg-gray-50 dark:bg-gray-900 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
            <pre className="text-xs text-gray-700 dark:text-gray-300 whitespace-pre-wrap font-mono overflow-x-auto">
              {prompt}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}


