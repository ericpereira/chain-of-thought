'use client';

import { useState } from 'react';
import PromptResultCard from '@/components/PromptResultCard';

interface SolveResponse {
  standardPrompt: string;
  standardAnswer: string;
  cotPrompt: string;
  cotAnswer: string;
}

const EXAMPLE_QUESTIONS = [
  'Pedro tinha 12 figurinhas, ganhou mais 7 e perdeu 5. Com quantas ficou?',
  'Uma loja tinha 45 camisetas. Vendeu 18 pela manhã e 12 à tarde. Quantas camisetas sobraram?',
  'Maria comprou 3 pacotes de biscoitos. Cada pacote tem 8 biscoitos. Ela comeu 5. Quantos biscoitos sobraram?',
  'Em uma sala há 30 alunos. Se 12 são meninas, quantos são meninos?',
];

export default function Home() {
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<SolveResponse | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!question.trim()) {
      setError('Por favor, digite uma pergunta antes de continuar.');
      return;
    }

    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const response = await fetch('/api/solve', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question: question.trim() }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Erro ao processar a solicitação');
      }

      setResults(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Erro desconhecido ao processar a solicitação'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleExampleClick = (example: string) => {
    setQuestion(example);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Cabeçalho */}
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Chain-of-Thought Playground
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Compare respostas diretas e respostas com raciocínio passo a passo usando o mesmo problema.
          </p>
        </header>

        {/* Formulário */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 mb-8 border border-gray-200 dark:border-gray-700">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="question"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                Digite sua pergunta:
              </label>
              <textarea
                id="question"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ex: Pedro tinha 12 figurinhas, ganhou mais 7 e perdeu 5. Com quantas ficou?"
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white resize-none"
                rows={4}
                disabled={loading}
              />
            </div>

            {/* Exemplos rápidos */}
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Exemplos rápidos:
              </p>
              <div className="flex flex-wrap gap-2">
                {EXAMPLE_QUESTIONS.map((example, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => handleExampleClick(example)}
                    disabled={loading}
                    className="px-3 py-1.5 text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {example.substring(0, 40)}...
                  </button>
                ))}
              </div>
            </div>

            {/* Mensagem de erro */}
            {error && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
                <p className="text-sm text-red-800 dark:text-red-200">{error}</p>
              </div>
            )}

            {/* Botão de submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  <span>Gerando respostas...</span>
                </>
              ) : (
                'Rodar comparação'
              )}
            </button>
          </form>
        </div>

        {/* Resultados */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 border border-gray-200 dark:border-gray-700 animate-pulse"
              >
                <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mb-4"></div>
                <div className="space-y-3">
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-4/6"></div>
                </div>
              </div>
            ))}
          </div>
        )}

        {results && !loading && (
          <div className="space-y-6">
            {/* Pergunta usada */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
              <h2 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">
                Pergunta:
              </h2>
              <p className="text-gray-900 dark:text-white">{question}</p>
            </div>

            {/* Cards de comparação */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <PromptResultCard
                title="Standard Prompting"
                badge="Standard prompting"
                answer={results.standardAnswer}
                prompt={results.standardPrompt}
                isChainOfThought={false}
              />
              <PromptResultCard
                title="Chain-of-Thought"
                badge="Chain-of-thought prompting"
                answer={results.cotAnswer}
                prompt={results.cotPrompt}
                isChainOfThought={true}
              />
            </div>

            {/* Nota informativa */}
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <p className="text-sm text-blue-800 dark:text-blue-200">
                <strong>Nota:</strong> O raciocínio passo a passo é gerado automaticamente pelo modelo a partir do prompt de chain-of-thought.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}


