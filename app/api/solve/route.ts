import { NextRequest, NextResponse } from 'next/server';

// Modelo a ser usado (pode ser facilmente alterado)
const MODEL = 'openai/gpt-4o-mini';

// Tipos TypeScript
interface SolveRequest {
  question: string;
}

interface OpenRouterMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

interface OpenRouterRequest {
  model: string;
  messages: OpenRouterMessage[];
  temperature: number;
}

interface OpenRouterResponse {
  choices: Array<{
    message: {
      content: string;
    };
  }>;
}

interface SolveResponse {
  standardPrompt: string;
  standardAnswer: string;
  cotPrompt: string;
  cotAnswer: string;
}

/**
 * Monta o prompt para standard prompting (resposta direta)
 */
function buildStandardPrompt(question: string): { system: string; user: string } {
  const system = 'Você é um modelo que resolve problemas de matemática e responde apenas com a resposta final, de forma direta, sem explicar o raciocínio.';
  
  const user = `Pergunta: João tem 5 bolas de tênis. Ele compra 2 tubos com 3 bolas de tênis cada. Quantas bolas ele tem agora?

Resposta: 11

Pergunta: ${question}

Resposta:`;

  return { system, user };
}

/**
 * Monta o prompt para chain-of-thought prompting (com raciocínio passo a passo)
 */
function buildChainOfThoughtPrompt(question: string): { system: string; user: string } {
  const system = 'Você é um modelo que resolve problemas de matemática explicando o raciocínio passo a passo antes de dar a resposta final.';
  
  const user = `Pergunta: João tem 5 bolas de tênis. Ele compra 2 tubos com 3 bolas de tênis cada. Quantas bolas ele tem agora?

Raciocínio: João começou com 5 bolas. Cada tubo tem 3 bolas, então 2 tubos têm 2 * 3 = 6 bolas. Somando: 5 + 6 = 11. Logo, a resposta é 11.

Resposta: 11

Pergunta: Uma cafeteria tinha 23 maçãs. Usou 20 para fazer o almoço e depois comprou mais 6. Com quantas maçãs ficou?

Raciocínio: A cafeteria começou com 23 maçãs e usou 20. Então 23 - 20 = 3. Depois comprou mais 6, então 3 + 6 = 9. Logo, a resposta é 9.

Resposta: 9

Pergunta: ${question}

Raciocínio:`;

  return { system, user };
}

/**
 * Chama a API do OpenRouter
 */
async function callOpenRouter(
  systemMessage: string,
  userMessage: string
): Promise<string> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  
  if (!apiKey) {
    throw new Error('OPENROUTER_API_KEY não está configurada nas variáveis de ambiente');
  }

  const requestBody: OpenRouterRequest = {
    model: MODEL,
    messages: [
      { role: 'system', content: systemMessage },
      { role: 'user', content: userMessage },
    ],
    temperature: 0.3,
  };

  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
      'HTTP-Referer': 'http://localhost:3000',
      'X-Title': 'Chain-of-Thought Playground',
    },
    body: JSON.stringify(requestBody),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Erro na API do OpenRouter: ${response.status} - ${errorText}`);
  }

  const data: OpenRouterResponse = await response.json();
  
  if (!data.choices || data.choices.length === 0 || !data.choices[0].message.content) {
    throw new Error('Resposta inválida da API do OpenRouter');
  }

  return data.choices[0].message.content;
}

/**
 * Endpoint POST /api/solve
 */
export async function POST(request: NextRequest) {
  try {
    const body: SolveRequest = await request.json();

    // Validação
    if (!body.question || typeof body.question !== 'string' || body.question.trim().length === 0) {
      return NextResponse.json(
        { error: 'A pergunta é obrigatória e deve ser uma string não vazia.' },
        { status: 400 }
      );
    }

    const question = body.question.trim();

    // Monta os prompts
    const standardPromptData = buildStandardPrompt(question);
    const cotPromptData = buildChainOfThoughtPrompt(question);

    // Monta as strings completas dos prompts para retornar
    const standardPromptFull = `[System]\n${standardPromptData.system}\n\n[User]\n${standardPromptData.user}`;
    const cotPromptFull = `[System]\n${cotPromptData.system}\n\n[User]\n${cotPromptData.user}`;

    // Chama a API do OpenRouter duas vezes em paralelo
    const [standardAnswer, cotAnswer] = await Promise.all([
      callOpenRouter(standardPromptData.system, standardPromptData.user),
      callOpenRouter(cotPromptData.system, cotPromptData.user),
    ]);

    const response: SolveResponse = {
      standardPrompt: standardPromptFull,
      standardAnswer: standardAnswer.trim(),
      cotPrompt: cotPromptFull,
      cotAnswer: cotAnswer.trim(),
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Erro ao processar solicitação:', error);
    
    const errorMessage = error instanceof Error 
      ? error.message 
      : 'Erro desconhecido ao processar a solicitação';

    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}


