import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
    Send,
    Sparkles,
    Trash2,
    User,
    Plus,
    MessageSquare,
    Menu,
    X,
    Bot,
    LoaderCircle,
} from "lucide-react";
import API from "../services/api";

const suggestions = [
    "Plan a 3-day trip to Manali under ₹8,000.",
    "Suggest tourist attractions in Jaipur.",
    "What should I pack for a winter trip?",
    "Estimate expenses for a trip to Rishikesh.",
];

const welcomeMessage = {
    role: "assistant",
    text: "Hello! I'm your TravelMate AI Assistant. Ask me about destinations, itineraries, travel budgets, routes or travel tips.",
};

const STORAGE_KEY = "travelmate_ai_chats";

const createChat = () => ({
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    title: "New Conversation",
    messages: [{ ...welcomeMessage }],
    updatedAt: new Date().toISOString(),
});

const loadChats = () => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        const parsed = saved ? JSON.parse(saved) : [];

        if (
            Array.isArray(parsed) &&
            parsed.length > 0 &&
            parsed.every(
                (chat) => chat.id && Array.isArray(chat.messages)
            )
        ) {
            return parsed;
        }
    } catch (error) {
        console.error("Could not load chat history:", error);
    }

    return [createChat()];
};

// Markdown renderer for AI responses
function AssistantMessage({ text }) {
    return (
        <div className="travel-markdown min-w-0 text-sm leading-7 text-slate-700">
            <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                    h1: ({ children }) => (
                        <h1 className="mb-4 mt-2 text-2xl font-bold text-slate-900">
                            {children}
                        </h1>
                    ),

                    h2: ({ children }) => (
                        <h2 className="mb-3 mt-7 border-b border-indigo-100 pb-2 text-xl font-bold text-indigo-900">
                            {children}
                        </h2>
                    ),

                    h3: ({ children }) => (
                        <h3 className="mb-3 mt-5 text-base font-bold text-indigo-800">
                            {children}
                        </h3>
                    ),

                    p: ({ children }) => (
                        <p className="mb-4 leading-7 text-slate-700">
                            {children}
                        </p>
                    ),

                    strong: ({ children }) => (
                        <strong className="font-bold text-slate-900">
                            {children}
                        </strong>
                    ),

                    ul: ({ children }) => (
                        <ul className="mb-5 ml-1 space-y-2">
                            {children}
                        </ul>
                    ),

                    ol: ({ children }) => (
                        <ol className="mb-5 ml-6 list-decimal space-y-2 marker:font-bold marker:text-indigo-600">
                            {children}
                        </ol>
                    ),

                    li: ({ children, ordered, index }) => (
                        <li className="flex items-start gap-2 leading-7">
                            {!ordered && (
                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-indigo-500" />
                            )}
                            <span className="min-w-0 flex-1">
                                {children}
                            </span>
                        </li>
                    ),

                    blockquote: ({ children }) => (
                        <blockquote className="my-5 rounded-r-xl border-l-4 border-indigo-500 bg-indigo-50 p-4">
                            {children}
                        </blockquote>
                    ),

                    table: ({ children }) => (
                        <div className="my-5 w-full overflow-x-auto rounded-xl border border-slate-200">
                            <table className="w-full min-w-[400px] border-collapse text-left text-sm">
                                {children}
                            </table>
                        </div>
                    ),

                    thead: ({ children }) => (
                        <thead className="bg-indigo-50 text-indigo-950">
                            {children}
                        </thead>
                    ),

                    tbody: ({ children }) => (
                        <tbody className="divide-y divide-slate-100">
                            {children}
                        </tbody>
                    ),

                    tr: ({ children }) => (
                        <tr className="even:bg-slate-50">
                            {children}
                        </tr>
                    ),

                    th: ({ children }) => (
                        <th className="whitespace-nowrap px-4 py-3 font-bold">
                            {children}
                        </th>
                    ),

                    td: ({ children }) => (
                        <td className="px-4 py-3 align-top text-slate-700">
                            {children}
                        </td>
                    ),

                    hr: () => (
                        <hr className="my-6 border-slate-200" />
                    ),

                    a: ({ href, children }) => (
                        <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-indigo-600 underline underline-offset-2 hover:text-indigo-800"
                        >
                            {children}
                        </a>
                    ),

                    code: ({ children }) => (
                        <code className="rounded bg-slate-100 px-1.5 py-1 font-mono text-xs text-indigo-700">
                            {children}
                        </code>
                    ),
                }}
            >
                {text || ""}
            </ReactMarkdown>
        </div>
    );
}

export default function AITravelAssistant() {
    const [initialState] = useState(() => {
        const loadedChats = loadChats();

        return {
            chats: loadedChats,
            activeChatId: loadedChats[0]?.id,
        };
    });

    const [chats, setChats] = useState(initialState.chats);
    const [activeChatId, setActiveChatId] = useState(
        initialState.activeChatId
    );

    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [mobileHistoryOpen, setMobileHistoryOpen] = useState(false);

    const messagesEndRef = useRef(null);

    const activeChat =
        chats.find((chat) => chat.id === activeChatId) || chats[0];

    const messages = activeChat?.messages || [welcomeMessage];

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(chats));
        } catch (error) {
            console.error("Could not save chat history:", error);
        }
    }, [chats]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth",
        });
    }, [messages, loading]);

    const updateChatMessages = (chatId, newMessages) => {
        setChats((previous) =>
            previous.map((chat) =>
                chat.id === chatId
                    ? {
                          ...chat,
                          messages:
                              typeof newMessages === "function"
                                  ? newMessages(chat.messages)
                                  : newMessages,
                          updatedAt: new Date().toISOString(),
                      }
                    : chat
            )
        );
    };

    const handleNewChat = () => {
        if (loading) return;

        const newChat = createChat();

        setChats((previous) => [newChat, ...previous]);
        setActiveChatId(newChat.id);
        setInput("");
        setMobileHistoryOpen(false);
    };

    const handleSelectChat = (chatId) => {
        if (loading) return;

        setActiveChatId(chatId);
        setInput("");
        setMobileHistoryOpen(false);
    };

    const handleDeleteChat = (chatId) => {
        if (loading) return;

        const remainingChats = chats.filter(
            (chat) => chat.id !== chatId
        );

        if (remainingChats.length === 0) {
            const newChat = createChat();

            setChats([newChat]);
            setActiveChatId(newChat.id);
            return;
        }

        setChats(remainingChats);

        if (activeChatId === chatId) {
            setActiveChatId(remainingChats[0].id);
        }
    };

    const clearChat = () => {
        if (loading || !activeChat) return;

        updateChatMessages(activeChatId, [{ ...welcomeMessage }]);

        setChats((previous) =>
            previous.map((chat) =>
                chat.id === activeChatId
                    ? {
                          ...chat,
                          title: "New Conversation",
                      }
                    : chat
            )
        );
    };

    const handleSend = async (text = input) => {
        const question = text.trim();

        if (!question || loading || !activeChat) return;

        const chatId = activeChat.id;

        const conversationHistory = activeChat.messages
            .filter(
                (item) =>
                    ["user", "assistant"].includes(item.role) &&
                    typeof item.text === "string" &&
                    item.text.trim() &&
                    item.text !== welcomeMessage.text
            )
            .slice(-20)
            .map((item) => ({
                role: item.role,
                text: item.text,
            }));

        updateChatMessages(chatId, (previous) => [
            ...previous,
            {
                role: "user",
                text: question,
            },
        ]);

        setChats((previous) =>
            previous.map((chat) =>
                chat.id === chatId
                    ? {
                          ...chat,
                          title:
                              chat.title === "New Conversation"
                                  ? question.length > 35
                                      ? question.slice(0, 35) + "..."
                                      : question
                                  : chat.title,
                      }
                    : chat
            )
        );

        setInput("");
        setLoading(true);

        try {
            const response = await API.post("/ai/chat", {
                message: question,
                history: conversationHistory,
            });

            const answer = response.data.reply;

            updateChatMessages(chatId, (previous) => [
                ...previous,
                {
                    role: "assistant",
                    text:
                        answer ||
                        "Sorry, I couldn't generate an answer. Please try again.",
                },
            ]);
        } catch (error) {
            console.error("TravelMate AI Error:", error);

            const errorMessage =
                error.response?.data?.message ||
                "Unable to connect to TravelMate AI. Please try again.";

            updateChatMessages(chatId, (previous) => [
                ...previous,
                {
                    role: "assistant",
                    text: errorMessage,
                },
            ]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 px-3 py-6 sm:px-5 sm:py-10">
            <div className="mx-auto max-w-7xl">

                {/* Page Header */}
                <div className="mb-8 text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-700">
                        <Sparkles size={32} />
                    </div>

                    <h1 className="text-3xl font-bold text-slate-900">
                        AI Travel Assistant
                    </h1>

                    <p className="mt-2 text-slate-600">
                        Your personal AI companion for smarter travel planning.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-[260px_1fr]">

                    {/* Mobile History Button */}
                    <button
                        type="button"
                        onClick={() =>
                            setMobileHistoryOpen(!mobileHistoryOpen)
                        }
                        className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white p-3 text-sm font-semibold text-slate-700 md:hidden"
                    >
                        {mobileHistoryOpen ? (
                            <X size={18} />
                        ) : (
                            <Menu size={18} />
                        )}
                        Chat History
                    </button>

                    {/* Sidebar */}
                    <aside
                        className={`${
                            mobileHistoryOpen ? "block" : "hidden"
                        } rounded-2xl border border-slate-200 bg-white p-4 md:block`}
                    >
                        <button
                            type="button"
                            onClick={handleNewChat}
                            disabled={loading}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
                        >
                            <Plus size={18} />
                            New Chat
                        </button>

                        <div className="mb-3 mt-6 flex items-center justify-between">
                            <h2 className="text-sm font-bold text-slate-800">
                                Recent Conversations
                            </h2>

                            <MessageSquare
                                size={17}
                                className="text-slate-400"
                            />
                        </div>

                        <div className="max-h-[430px] space-y-2 overflow-y-auto">
                            {chats.map((chat) => (
                                <div
                                    key={chat.id}
                                    className={`flex items-center gap-2 rounded-xl border p-2 ${
                                        activeChatId === chat.id
                                            ? "border-indigo-200 bg-indigo-50"
                                            : "border-transparent hover:bg-slate-50"
                                    }`}
                                >
                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleSelectChat(chat.id)
                                        }
                                        disabled={loading}
                                        className="flex min-w-0 flex-1 items-center gap-2 py-1 text-left text-sm disabled:opacity-50"
                                    >
                                        <MessageSquare
                                            size={16}
                                            className="shrink-0 text-indigo-600"
                                        />

                                        <span className="truncate text-slate-700">
                                            {chat.title}
                                        </span>
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleDeleteChat(chat.id)
                                        }
                                        disabled={loading}
                                        aria-label="Delete conversation"
                                        className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                                    >
                                        <Trash2 size={15} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </aside>

                    {/* Chat Window */}
                    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                        {/* Chat Header */}
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 p-4">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
                                    <Bot size={21} />
                                </div>

                                <div>
                                    <h2 className="font-semibold text-slate-900">
                                        TravelMate Assistant
                                    </h2>

                                    <p className="text-sm text-green-600">
                                        {loading
                                            ? "Generating response..."
                                            : "AI Text Assistant"}
                                    </p>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={clearChat}
                                disabled={loading}
                                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50 disabled:opacity-50"
                            >
                                <Trash2 size={16} />
                                Clear Chat
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="h-[550px] space-y-6 overflow-y-auto bg-slate-50 p-4 sm:p-6">

                            {messages.map((message, index) => (
                                <div
                                    key={index}
                                    className={`flex gap-3 ${
                                        message.role === "user"
                                            ? "justify-end"
                                            : "justify-start"
                                    }`}
                                >
                                    {message.role === "assistant" && (
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-700">
                                            <Sparkles size={18} />
                                        </div>
                                    )}

                                    <div
                                        className={`min-w-0 max-w-[95%] break-words rounded-2xl px-4 py-4 sm:max-w-[90%] ${
                                            message.role === "user"
                                                ? "bg-indigo-600 text-white"
                                                : "border border-slate-200 bg-white shadow-sm"
                                        }`}
                                    >
                                        {message.role === "assistant" ? (
                                            <AssistantMessage text={message.text} />
                                        ) : (
                                            <p className="whitespace-pre-wrap text-sm leading-6">
                                                {message.text}
                                            </p>
                                        )}
                                    </div>

                                    {message.role === "user" && (
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-700">
                                            <User size={18} />
                                        </div>
                                    )}
                                </div>
                            ))}

                            {loading && (
                                <div className="flex items-center gap-3">
                                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-indigo-700">
                                        <Sparkles size={18} />
                                    </div>

                                    <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500">
                                        <LoaderCircle
                                            size={17}
                                            className="animate-spin text-indigo-600"
                                        />
                                        TravelMate AI is preparing your travel guide...
                                    </div>
                                </div>
                            )}

                            <div ref={messagesEndRef} />
                        </div>

                        {/* Suggested Questions */}
                        <div className="border-t border-slate-200 p-4">
                            <p className="mb-3 text-sm font-semibold text-slate-700">
                                Try asking:
                            </p>

                            <div className="flex flex-wrap gap-2">
                                {suggestions.map((suggestion, index) => (
                                    <button
                                        key={index}
                                        type="button"
                                        disabled={loading}
                                        onClick={() => handleSend(suggestion)}
                                        className="rounded-full border border-indigo-200 bg-white px-3 py-2 text-left text-xs text-indigo-700 transition hover:bg-indigo-50 disabled:opacity-50"
                                    >
                                        {suggestion}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Input */}
                        <form
                            onSubmit={(event) => {
                                event.preventDefault();
                                handleSend();
                            }}
                            className="flex gap-2 border-t border-slate-200 bg-white p-4"
                        >
                            <input
                                type="text"
                                value={input}
                                onChange={(event) =>
                                    setInput(event.target.value)
                                }
                                disabled={loading}
                                placeholder="Ask anything about your travel..."
                                className="min-w-0 flex-1 rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:bg-slate-100"
                            />

                            <button
                                type="submit"
                                disabled={!input.trim() || loading}
                                className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <Send size={18} />
                                <span className="hidden sm:inline">Send</span>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}