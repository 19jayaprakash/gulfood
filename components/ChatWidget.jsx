

 
"use client"
import { useState, useEffect, useRef } from 'react';
import { X, Send, Sparkles, Download } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Image from 'next/image';
import chatbotimg from '../public/chatbot.png'
 
export default function ChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [conversationUuid, setConversationUuid] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isStreaming, setIsStreaming] = useState(false);
    const [suggestions, setSuggestions] = useState([]);
    const [jsPDFLoaded, setJsPDFLoaded] = useState(false);
    const messagesEndRef = useRef(null);
    const wsRef = useRef(null);
    const messageBufferRef = useRef('');
    const streamIntervalRef = useRef(null);
 
    // Load jsPDF on component mount
    useEffect(() => {
        if (typeof window !== 'undefined' && !window.jspdf) {
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
            script.async = true;
            script.onload = () => setJsPDFLoaded(true);
            document.head.appendChild(script);
        } else if (window.jspdf) {
            setJsPDFLoaded(true);
        }
    }, []);
 
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    };
 
    useEffect(() => {
        scrollToBottom();
    }, [messages]);
 
    useEffect(() => {
        if (isStreaming) {
            const interval = setInterval(() => {
                scrollToBottom();
            }, 50);
            return () => clearInterval(interval);
        }
    }, [isStreaming]);
 
 
    const downloadChatAsPDF = () => {
        if (!window.jspdf) {
            alert('PDF library is still loading. Please try again in a moment.');
            return;
        }
 
        try {
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF();
            const pageWidth = doc.internal.pageSize.getWidth();
            const pageHeight = doc.internal.pageSize.getHeight();
            const margin = 20;
            const maxWidth = pageWidth - 2 * margin;
            let yPosition = 20;
 
            // Helper function to extract URLs from text
            const extractUrls = (text) => {
                const urlRegex = /(https?:\/\/[^\s]+)/g;
                return text.match(urlRegex) || [];
            };
 
            // Helper function to split text with URLs preserved
            const splitTextWithUrls = (text) => {
                const urlRegex = /(https?:\/\/[^\s]+)/g;
                const parts = [];
                let lastIndex = 0;
                let match;
 
                while ((match = urlRegex.exec(text)) !== null) {
                    if (match.index > lastIndex) {
                        parts.push({ type: 'text', content: text.substring(lastIndex, match.index) });
                    }
                    parts.push({ type: 'url', content: match[0] });
                    lastIndex = match.index + match[0].length;
                }
 
                if (lastIndex < text.length) {
                    parts.push({ type: 'text', content: text.substring(lastIndex) });
                }
 
                return parts;
            };
 
            // Header
            doc.setFontSize(20);
            doc.setTextColor(239, 68, 68); // Red color
            doc.text('Gulfood 2026', margin, yPosition);
            yPosition += 10;
 
            doc.setFontSize(16);
            doc.text('Chat History', margin, yPosition);
            yPosition += 8;
 
            // Info section
            doc.setFontSize(10);
            doc.setTextColor(0, 0, 0);
            doc.text(`Downloaded: ${new Date().toLocaleString()}`, margin, yPosition);
            yPosition += 6;
 
 
            // Draw line
            doc.setDrawColor(239, 68, 68);
            doc.setLineWidth(0.5);
            doc.line(margin, yPosition, pageWidth - margin, yPosition);
            yPosition += 10;
 
            // Messages
            const filteredMessages = messages.filter(msg => msg.text && msg.text.trim());
 
            filteredMessages.forEach((msg, index) => {
                const role = msg.sender === 'user' ? 'User' : 'Assistant';
                const timestamp = new Date(msg.timestamp).toLocaleString();
 
                // Check if we need a new page
                if (yPosition > pageHeight - 40) {
                    doc.addPage();
                    yPosition = 20;
                }
 
                // Role and timestamp
                doc.setFontSize(11);
                doc.setFont(undefined, 'bold');
                if (msg.sender === 'user') {
                    doc.setTextColor(239, 68, 68); // Red for user
                } else {
                    doc.setTextColor(107, 114, 128); // Gray for bot
                }
                doc.text(`${role}`, margin, yPosition);
 
                doc.setFont(undefined, 'normal');
                doc.setFontSize(8);
                doc.setTextColor(150, 150, 150);
                // doc.text(timestamp, margin + 30, yPosition);
                yPosition += 7; 
                // Message content with URL detection
                doc.setFontSize(10);
                doc.setFont(undefined, 'normal');
 
                // Split message into lines
                const lines = msg.text.split('\n');
 
                lines.forEach(line => {
                    const parts = splitTextWithUrls(line);
 
                    if (parts.length === 0) {
                        // No URLs, handle as regular text
                        const textLines = doc.splitTextToSize(line, maxWidth);
                        textLines.forEach(textLine => {
                            if (yPosition > pageHeight - 20) {
                                doc.addPage();
                                yPosition = 20;
                            }
                            doc.setTextColor(0, 0, 0);
                            doc.text(textLine, margin + 5, yPosition);
                            yPosition += 5;
                        });
                    } else {
                        // Has URLs, process each part
                        parts.forEach(part => {
                            if (part.type === 'url') {
                                // Check if we need a new page
                                if (yPosition > pageHeight - 20) {
                                    doc.addPage();
                                    yPosition = 20;
                                }
 
                                // Display URL in blue with underline
                                doc.setTextColor(0, 0, 255); // Blue color
                                doc.textWithLink(part.content, margin + 5, yPosition, { url: part.content });
                                yPosition += 5;
                            } else {
                                // Regular text
                                const textLines = doc.splitTextToSize(part.content, maxWidth);
                                textLines.forEach(textLine => {
                                    if (yPosition > pageHeight - 20) {
                                        doc.addPage();
                                        yPosition = 20;
                                    }
                                    doc.setTextColor(0, 0, 0);
                                    doc.text(textLine, margin + 5, yPosition);
                                    yPosition += 5;
                                });
                            }
                        });
                    }
                });
 
                yPosition += 5; // Space between messages
 
                // Draw separator line
                if (index < filteredMessages.length - 1) {
                    doc.setDrawColor(230, 230, 230);
                    doc.setLineWidth(0.2);
                    doc.line(margin, yPosition, pageWidth - margin, yPosition);
                    yPosition += 8;
                }
            });
 
            // Footer on last page
            if (yPosition > pageHeight - 30) {
                doc.addPage();
                yPosition = 20;
            }
            yPosition = pageHeight - 20;
            doc.setFontSize(9);
            doc.setTextColor(150, 150, 150);
            doc.text('Gulfood 2026 Chat Support', pageWidth / 2, yPosition, { align: 'center' });
 
            // Save the PDF
            doc.save(`Gulfood_2026_${new Date().toISOString().split('T')[0]}.pdf`);
        } catch (error) {
            console.error('Error generating PDF:', error);
            alert('Failed to generate PDF. Please try again.');
        }
    };
 
    const createConversation = async () => {
        try {
            setIsLoading(true);
            const response = await fetch(
                'https://stu.globalknowledgetech.com:8000/conversations/createnull?user_uuid=user123&bot_id=DWTC',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                    },
                    mode: 'cors',
                }
            );
 
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
 
            const data = await response.json();
            setConversationUuid(data.conversation_uuid);
 
            setMessages([
                {
                    id: Date.now(),
                    text: "Hello! I'm here to help you. How can I assist you today?",
                    sender: 'bot',
                    timestamp: new Date(),
                },
            ]);
        } catch (error) {
            console.error('Error creating conversation:', error);
            setMessages([
                {
                    id: Date.now(),
                    text: "Sorry, I'm having trouble connecting. Please try again.",
                    sender: 'bot',
                    timestamp: new Date(),
                },
            ]);
        } finally {
            setIsLoading(false);
        }
    };
 
    const handleOpen = () => {
        setIsOpen(true);
        if (!conversationUuid) {
            createConversation();
        }
    };
 
    const handleClose = () => {
        setIsOpen(false);
        if (wsRef.current) {
            wsRef.current.close();
            wsRef.current = null;
        }
        if (streamIntervalRef.current) {
            clearInterval(streamIntervalRef.current);
            streamIntervalRef.current = null;
        }
    };
 
    const sendMessage = (messageText = null) => {
        const textToSend = messageText || input.trim();
        if (!textToSend || isStreaming || !conversationUuid) return;
 
        const userMessage = {
            id: Date.now(),
            text: textToSend,
            sender: 'user',
            timestamp: new Date(),
        };
 
        setMessages((prev) => [...prev, userMessage]);
        setInput('');
        setSuggestions([]);
        setIsStreaming(true);
 
        const botMessageId = Date.now() + 1;
        setMessages((prev) => [
            ...prev,
            {
                id: botMessageId,
                text: '',
                sender: 'bot',
                timestamp: new Date(),
                isGenerating: true,
            },
        ]);
 
        messageBufferRef.current = '';
        let displayedLength = 0;
 
        streamIntervalRef.current = setInterval(() => {
            const buffer = messageBufferRef.current;
            if (displayedLength < buffer.length) {
                const chunkSize = Math.min(3, buffer.length - displayedLength);
                displayedLength += chunkSize;
 
                setMessages((prev) =>
                    prev.map((msg) =>
                        msg.id === botMessageId
                            ? { ...msg, text: buffer.substring(0, displayedLength), isGenerating: true }
                            : msg
                    )
                );
            }
        }, 10);
 
        const ws = new WebSocket('wss://stu.globalknowledgetech.com:8000/generate/response/stream');
        wsRef.current = ws;
 
        ws.onopen = () => {
            const payload = {
                input: userMessage.text,
                user_id: 'user123',
                language: 'en',
                bot_details: {
                    collection: 'gulfood_docs',
                    system_prompt: '',
                    top_k: 5,
                },
                convo_id: conversationUuid,
                temperature: 0.7,
                max_tokens: 1024,
            };
            ws.send(JSON.stringify(payload));
        };
 
        let fullResponse = '';
 
        ws.onmessage = (event) => {
            const data = event.data;
            fullResponse += data;
 
            if (fullResponse.includes('<EOT>')) {
                const eotIndex = fullResponse.indexOf('<EOT>');
                const textPart = fullResponse.substring(0, eotIndex);
                const suggestionPart = fullResponse.substring(eotIndex + 5);
 
                messageBufferRef.current = textPart;
 
                if (suggestionPart.trim()) {
                    try {
                        const cleanedJson = suggestionPart.trim();
                        const suggestionData = JSON.parse(cleanedJson);
 
                        if (suggestionData.suggestions && Array.isArray(suggestionData.suggestions)) {
                            setSuggestions(suggestionData.suggestions);
                        }
                    } catch (e) {
                        console.error('Error parsing suggestions:', e);
                    }
                }
                return;
            }
 
            if (data.includes('--EOT--||') || data.includes('--EOL--||')) {
                return;
            }
 
            if (data.trim().startsWith('{"suggestions":') || data.trim().startsWith('"suggestions":')) {
                return;
            }
 
            messageBufferRef.current += data;
        };
 
        ws.onerror = (error) => {
            console.error('WebSocket error:', error);
            if (streamIntervalRef.current) {
                clearInterval(streamIntervalRef.current);
                streamIntervalRef.current = null;
            }
            setMessages((prev) =>
                prev.map((msg) =>
                    msg.id === botMessageId
                        ? { ...msg, text: 'Sorry, an error occurred. Please try again.', isGenerating: false }
                        : msg
                )
            );
            setIsStreaming(false);
        };
 
        ws.onclose = () => {
            const checkCompletion = setInterval(() => {
                const buffer = messageBufferRef.current;
 
                setMessages((prev) => {
                    const currentMsg = prev.find(msg => msg.id === botMessageId);
                    if (currentMsg && currentMsg.text.length >= buffer.length) {
                        clearInterval(checkCompletion);
                        if (streamIntervalRef.current) {
                            clearInterval(streamIntervalRef.current);
                            streamIntervalRef.current = null;
                        }
                        setIsStreaming(false);
                        wsRef.current = null;
 
                        const updatedMessages = prev.map((msg) =>
                            msg.id === botMessageId
                                ? { ...msg, isGenerating: false }
                                : msg
                        );
 
                        setTimeout(() => {
                            const inputElement = document.querySelector('textarea');
                            if (inputElement) {
                                inputElement.focus();
                            }
                        }, 100);
 
                        return updatedMessages;
                    }
                    return prev;
                });
            }, 100);
        };
    };
 
    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };
 
    return (
        <div className="fixed bottom-6 right-6 z-50">
            {/* Chat Button with Image */}
            {!isOpen && (
                <button
                    onClick={handleOpen}
                    className=" cursor-pointer animate-float1 p-2  transition-all duration-300 transform hover:scale-110"
                >
              <Image
  src={chatbotimg}
  alt="Chat"
  width={80}
  height={80}
/>
                    <style jsx>{`
                        @keyframes float1 {
                            0%, 100% {
                                transform: translateY(0px);
                            }
                            50% {
                                transform: translateY(-10px);
                            }
                        }
                        .animate-float1 {
                            animation: float1 2s ease-in-out infinite;
                        }
                    `}</style>
                </button>
            )}
 
            {/* Chat Window */}
            {isOpen && (
                <div className="bg-white rounded-2xl shadow-2xl w-96 h-[530px] flex flex-col overflow-hidden border border-gray-200">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-red-500 to-red-600 text-white p-1 flex items-center justify-between">
                        <div className="flex items-center gap-1">
                            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center overflow-hidden">
                                <img
                                    src="/chat-icon.png"
                                    alt="Chat"
                                    className="w-6 h-6 object-contain"
                                    onError={(e) => {
                                        e.target.style.display = 'none';
                                        e.target.parentElement.innerHTML = '<span class="text-xl">💬</span>';
                                    }}
                                />
                            </div>
                            <div>
                                <h3 className="text-xs">Chat Support</h3>
                            </div>
                        </div>
                        <div className="flex items-center gap-1">
                            <button
                                onClick={downloadChatAsPDF}
                                disabled={messages.length <= 1}
                                className="hover:bg-white/20 cursor-pointer rounded-full p-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                title="Download chat history"
                            >
                                <Download className="w-4 h-4" />
                            </button>
                            <button
                                onClick={handleClose}
                                className="hover:bg-white/20 cursor-pointer rounded-full p-2 transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
 
                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                        {isLoading && (
                            <div className="flex justify-center">
                                <div className="animate-pulse text-gray-400 text-xs">
                                    Connecting...
                                </div>
                            </div>
                        )}
                        {messages.map((message) => (
                            <div
                                key={message.id}
                                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div
                                    className={`max-w-[80%] rounded-2xl px-4 py-2 ${message.sender === 'user'
                                            ? 'bg-red-500 text-white rounded-br-sm'
                                            : 'bg-white text-gray-800 rounded-bl-sm shadow-sm border border-gray-100'
                                        }`}
                                >
                                    {message.isGenerating && !message.text && (
                                        <div className="flex items-center gap-2 py-1">
                                            <Sparkles className="w-4 h-4 text-red-500 animate-pulse" />
                                            <span className="text-xs text-gray-500 animate-pulse">
                                                Crafting your response...
                                            </span>
                                        </div>
                                    )}
 
                                    {message.text && (
                                        <div className="text-xs prose prose-sm max-w-none">
                                            <ReactMarkdown
                                                remarkPlugins={[remarkGfm]}
                                                components={{
                                                    p: ({ node, ...props }) => <p className="mb-2 last:mb-0" {...props} />,
                                                    ul: ({ node, ...props }) => <ul className="list-disc ml-4 mb-2" {...props} />,
                                                    ol: ({ node, ...props }) => <ol className="list-decimal ml-4 mb-2" {...props} />,
                                                    li: ({ node, ...props }) => <li className="mb-1" {...props} />,
                                                    code: ({ node, inline, ...props }) =>
                                                        inline ? (
                                                            <code className="bg-gray-200 text-red-600 px-1 rounded text-xs" {...props} />
                                                        ) : (
                                                            <code className="block bg-gray-800 text-green-400 p-2 rounded my-2 overflow-x-auto text-xs" {...props} />
                                                        ),
                                                    pre: ({ node, ...props }) => <pre className="overflow-x-auto" {...props} />,
                                                    a: ({ node, ...props }) => <a className="text-blue-500 underline hover:text-blue-700" target="_blank" rel="noopener noreferrer" {...props} />,
                                                    h1: ({ node, ...props }) => <h1 className="text-base font-bold mt-2 mb-1" {...props} />,
                                                    h2: ({ node, ...props }) => <h2 className="text-sm font-bold mt-2 mb-1" {...props} />,
                                                    h3: ({ node, ...props }) => <h3 className="text-xs font-bold mt-2 mb-1" {...props} />,
                                                    strong: ({ node, ...props }) => <strong className="font-bold" {...props} />,
                                                    em: ({ node, ...props }) => <em className="italic" {...props} />,
                                                }}
                                            >
                                                {message.text}
                                            </ReactMarkdown>
                                            {message.isGenerating && (
                                                <span className="inline-block w-1 h-4 bg-red-500 animate-pulse ml-1" />
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>
 
                    {/* Suggestions */}
                    {suggestions.length > 0 && !isStreaming && (
                        <div className="px-4 py-3 bg-gray-50 border-t border-gray-200 max-h-32 overflow-y-auto">
                            <p className="text-[10px] text-gray-600 mb-2 font-medium">Suggested questions:</p>
                            <div className="grid grid-cols-3 gap-2">
                                {suggestions.map((suggestion, index) => (
                                    <button
                                        key={index}
                                        onClick={() => sendMessage(suggestion)}
                                        className="text-[10px] bg-white hover:bg-red-50 text-gray-700 text-left px-3 py-2 rounded-lg border border-gray-200 hover:border-red-300 transition-all duration-200 cursor-pointer shadow-sm hover:shadow"
                                    >
                                        {suggestion}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
 
                    {/* Input */}
                    <div className="p-4 bg-white border-t border-gray-200">
                        <div className="flex gap-2 items-end">
                            <textarea
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="Type your message..."
                                disabled={isStreaming || !conversationUuid}
                                className="flex-1 resize-none rounded-xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed text-xs text-black"
                                rows="1"
                                style={{ maxHeight: '100px' }}
                            />
                            <button
                                onClick={() => sendMessage()}
                                disabled={!input.trim() || isStreaming || !conversationUuid}
                                className="bg-red-500 hover:bg-red-600 cursor-pointer text-white rounded-xl p-3 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors duration-200"
                            >
                                <Send className="w-5 h-5" />
                            </button>
                        </div>
                        {isStreaming && (
                            <div className="flex items-center gap-2 mt-2">
                                <div className="flex gap-1">
                                    <div className="w-2 h-2 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                                    <div className="w-2 h-2 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                                    <div className="w-2 h-2 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                                </div>
                                <p className="text-xs text-gray-500">Generating response...</p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
 