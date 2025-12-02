# Chain-of-Thought Playground

Um projeto Next.js que demonstra a diferença entre **standard prompting** e **chain-of-thought prompting** usando a API do OpenRouter. Compare respostas diretas com respostas que incluem raciocínio passo a passo para problemas de matemática e raciocínio lógico.

## 🚀 Tecnologias

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **OpenRouter API**

## 📋 Pré-requisitos

- Node.js 18+ instalado
- Uma chave de API do OpenRouter ([obtenha aqui](https://openrouter.ai/))

## 🛠️ Instalação

1. Clone o repositório ou navegue até o diretório do projeto:

```bash
cd chain-of-thought
```

2. Instale as dependências:

```bash
npm install
```

3. Configure a variável de ambiente:

Crie um arquivo `.env.local` na raiz do projeto:

```bash
OPENROUTER_API_KEY=sua_chave_aqui
```

**Importante:** Substitua `sua_chave_aqui` pela sua chave de API do OpenRouter.

4. Execute o servidor de desenvolvimento:

```bash
npm run dev
```

5. Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

## 📖 Como usar

1. Digite uma pergunta de matemática ou raciocínio lógico no campo de texto.
2. Ou clique em um dos exemplos rápidos para preencher automaticamente.
3. Clique em **"Rodar comparação"**.
4. Aguarde enquanto o sistema gera as duas respostas em paralelo.
5. Compare os resultados lado a lado:
   - **Standard Prompting**: Resposta direta, sem explicação
   - **Chain-of-Thought Prompting**: Resposta com raciocínio passo a passo

## 🎨 Funcionalidades

- ✅ Comparação lado a lado de dois métodos de prompting
- ✅ Interface moderna e responsiva
- ✅ Exemplos rápidos para testar
- ✅ Visualização dos prompts enviados ao modelo
- ✅ Tratamento de erros amigável
- ✅ Suporte a modo escuro (dark mode)

## 🔧 Configuração

### Alterar o modelo

Para usar um modelo diferente do OpenRouter, edite o arquivo `app/api/solve/route.ts` e altere a constante `MODEL`:

```typescript
const MODEL = 'openai/gpt-4o-mini'; // Altere para o modelo desejado
```

Exemplos de modelos disponíveis:
- `openai/gpt-4o-mini`
- `openai/gpt-4.1-mini`
- `anthropic/claude-3-haiku`
- E muitos outros disponíveis no [OpenRouter](https://openrouter.ai/models)

## 📁 Estrutura do Projeto

```
chain-of-thought/
├── app/
│   ├── api/
│   │   └── solve/
│   │       └── route.ts          # API route que integra com OpenRouter
│   ├── globals.css               # Estilos globais com Tailwind
│   ├── layout.tsx                # Layout raiz da aplicação
│   └── page.tsx                  # Página principal
├── components/
│   └── PromptResultCard.tsx      # Componente para exibir resultados
├── .env.example                  # Exemplo de variáveis de ambiente
├── next.config.js                # Configuração do Next.js
├── package.json                  # Dependências do projeto
├── tailwind.config.ts            # Configuração do Tailwind CSS
└── tsconfig.json                 # Configuração do TypeScript
```

## 🧪 Exemplos de Perguntas

- "Pedro tinha 12 figurinhas, ganhou mais 7 e perdeu 5. Com quantas ficou?"
- "Uma loja tinha 45 camisetas. Vendeu 18 pela manhã e 12 à tarde. Quantas camisetas sobraram?"
- "Maria comprou 3 pacotes de biscoitos. Cada pacote tem 8 biscoitos. Ela comeu 5. Quantos biscoitos sobraram?"

## 📝 Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Cria a build de produção
- `npm start` - Inicia o servidor de produção
- `npm run lint` - Executa o linter

## 🔒 Segurança

- **Nunca** commite o arquivo `.env.local` com sua chave de API
- A chave de API é usada apenas no servidor (API route), nunca exposta ao cliente
- O arquivo `.env.local` já está incluído no `.gitignore`

## 📄 Licença

Este projeto é de código aberto e está disponível para uso educacional e de pesquisa.

## 🤝 Contribuindo

Sinta-se à vontade para abrir issues ou pull requests com melhorias!


