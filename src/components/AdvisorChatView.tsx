import React, { useState, useRef, useEffect } from "react";
import { useApp } from "../context/AppContext";
import Markdown from "react-markdown";
import {
  Bot,
  User,
  Send,
  Sparkles,
  Copy,
  Check,
  RotateCcw,
  ShieldCheck,
  Compass,
  ArrowRight,
  Terminal,
} from "lucide-react";

export const AdvisorChatView: React.FC = () => {
  const { chatMessages, isChatLoading, sendAdvisorMessage, clearChat, userName } = useApp();
  const [inputText, setInputText] = useState("");
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages, isChatLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isChatLoading) return;
    const msg = inputText.trim();
    setInputText("");
    sendAdvisorMessage(msg);
  };

  const handleCopyMessage = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const presetQuestions = [
    "O que devo fazer hoje para me aproximar da minha próxima oportunidade profissional?",
    "Como transformar um projeto do GitHub em ímã de recrutadores?",
    "Devo publicar artigos no LinkedIn ou threads no X?",
    "Avalie meu resumo do LinkedIn e sugira melhorias com foco em vagas sênior.",
  ];

  return (
    <div className="py-8 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-[calc(100vh-8rem)] flex flex-col">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-neutral-800">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-emerald-500 p-0.5">
            <div className="w-full h-full bg-neutral-950 rounded-[10px] flex items-center justify-center">
              <Bot className="w-5 h-5 text-indigo-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-lg font-bold text-white tracking-tight">VG Advisor</h2>
              <span className="inline-flex items-center px-2 py-0.2 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Mentor IA Ativo
              </span>
            </div>
            <p className="text-xs text-neutral-400">
              Estratégia de Carreira, Marca Pessoal e Posicionamento em Tecnologia
            </p>
          </div>
        </div>

        <button
          onClick={clearChat}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-neutral-400 hover:text-white text-xs font-semibold self-start sm:self-auto transition-colors"
          title="Reiniciar histórico de conversa"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Limpar Conversa</span>
        </button>
      </div>

      {/* Guiding Question Persistent Banner */}
      <div className="my-3 p-3 rounded-xl bg-neutral-900/90 border border-neutral-800 flex items-center justify-between text-xs backdrop-blur-sm">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
          <span className="text-neutral-300">
            <strong>Diretriz Central:</strong> "O que devo fazer hoje para me aproximar da minha próxima oportunidade profissional?"
          </span>
        </div>
        <span className="text-[11px] text-indigo-400 font-mono hidden md:inline">
          Foco em Ação Prática
        </span>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-1 py-3 text-sm">
        {chatMessages.map((msg, index) => {
          const isUser = msg.role === "user";

          return (
            <div
              key={msg.id}
              className={`flex items-start space-x-3 ${isUser ? "flex-row-reverse space-x-reverse" : "flex-row"}`}
            >
              {/* Avatar */}
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-1 font-bold text-xs ${
                  isUser
                    ? "bg-gradient-to-tr from-indigo-500 to-purple-600 text-white"
                    : "bg-neutral-800 text-indigo-400 border border-neutral-700"
                }`}
              >
                {isUser ? userName.slice(0, 1).toUpperCase() : <Bot className="w-4 h-4" />}
              </div>

              {/* Message Bubble */}
              <div
                className={`group relative max-w-[85%] sm:max-w-[78%] rounded-2xl p-4 transition-all shadow-sm ${
                  isUser
                    ? "bg-indigo-600 text-white rounded-tr-none"
                    : "bg-neutral-900 border border-neutral-800 text-neutral-200 rounded-tl-none"
                }`}
              >
                {!isUser && (
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-neutral-800 text-[11px] text-neutral-400">
                    <span className="font-semibold text-indigo-400">VG Advisor</span>
                    <button
                      onClick={() => handleCopyMessage(msg.content, index)}
                      className="opacity-0 group-hover:opacity-100 p-1 hover:text-white transition-opacity"
                      title="Copiar resposta"
                    >
                      {copiedIndex === index ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                )}

                <div className="leading-relaxed text-xs sm:text-sm prose prose-invert max-w-none">
                  <Markdown>{msg.content}</Markdown>
                </div>

                <div
                  className={`text-[10px] mt-2 text-right ${
                    isUser ? "text-indigo-200" : "text-neutral-500"
                  }`}
                >
                  {msg.timestamp}
                </div>
              </div>
            </div>
          );
        })}

        {isChatLoading && (
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 rounded-lg bg-neutral-800 text-indigo-400 border border-neutral-700 flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4 animate-spin" />
            </div>
            <div className="p-4 rounded-2xl rounded-tl-none bg-neutral-900 border border-neutral-800 text-neutral-400 text-xs flex items-center space-x-2">
              <div className="flex space-x-1">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce" />
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce delay-100" />
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce delay-200" />
              </div>
              <span>VG Advisor está estruturando o melhor plano de ação...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Preset Questions Bar */}
      <div className="py-2">
        <div className="flex items-center space-x-2 overflow-x-auto pb-1.5 scrollbar-none">
          {presetQuestions.map((q, i) => (
            <button
              key={i}
              onClick={() => sendAdvisorMessage(q)}
              className="px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-neutral-300 hover:text-white text-[11px] font-medium shrink-0 transition-colors flex items-center space-x-1.5"
            >
              <Sparkles className="w-3 h-3 text-indigo-400" />
              <span>{q}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Input Box Form */}
      <form onSubmit={handleSubmit} className="pt-2">
        <div className="relative flex items-center">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Pergunte ao VG Advisor sobre carreira, posts, LinkedIn, GitHub..."
            disabled={isChatLoading}
            className="w-full pl-4 pr-12 py-3.5 text-xs sm:text-sm bg-neutral-900 border border-neutral-800 rounded-2xl text-white placeholder-neutral-500 focus:outline-none focus:border-indigo-500 shadow-xl transition-all"
          />
          <button
            type="submit"
            disabled={!inputText.trim() || isChatLoading}
            className="absolute right-2 p-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white disabled:opacity-40 transition-colors cursor-pointer"
            aria-label="Enviar mensagem"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center justify-between text-[11px] text-neutral-500 mt-2 px-1">
          <span>Persona: Estratégico, profissional, baseado em evidências</span>
          <span>Pressione Enter para enviar</span>
        </div>
      </form>
    </div>
  );
};
