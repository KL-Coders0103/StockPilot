import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorHelper';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export default function AiAssistantPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages((m) => [...m, { role: 'user', content: userMsg }]);
    setInput('');
    setSending(true);
    try {
      const res = await api.post('/ai/chat', { message: userMsg });
      const reply = res.data?.data?.reply ?? res.data?.reply ?? 'No response';
      setMessages((m) => [...m, { role: 'assistant', content: reply }]);
    } catch (err: unknown) {
      setMessages((m) => [
        ...m,
        { role: 'assistant', content: getErrorMessage(err, 'Assistant unavailable') },
      ]);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="sp-page">
      <PageHeader
        title="AI Assistant"
        subtitle="Tenant-scoped business Q&A (US-AI-01)"
      />
      <Card padding="lg" className="max-w-3xl">
        <CardHeader title="Chat" />
        <CardBody className="space-y-3">
          {messages.length === 0 ? (
            <p className="text-sm text-gray-500">
              Ask about stock levels, sales, reorder suggestions, or business metrics.
            </p>
          ) : (
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`p-2 rounded-lg text-sm ${
                    m.role === 'user' ? 'bg-orange-50 self-end' : 'bg-gray-100'
                  }`}
                >
                  <strong>{m.role === 'user' ? 'You' : 'Assistant'}:</strong> {m.content}
                </div>
              ))}
            </div>
          )}
          <form onSubmit={send} className="flex gap-2 pt-2">
            <div className="flex-1">
              <Input
                label=""
                placeholder="Ask a business question..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
            </div>
            <Button type="submit" loading={sending}>
              Send
            </Button>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}