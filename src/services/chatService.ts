import { apiClient } from './apiClient';

interface ChatResponse {
  message: string;
  sessionId: string;
  context?: any;
}

export const chatService = {
  sendMessage: async (
    content: string,
    sessionId?: string
  ): Promise<ChatResponse> => {
    const response = await apiClient.post('/chat/message', {
      message: content,
      sessionId,
    });
    return response.data;
  },

  getSessions: async (): Promise<any[]> => {
    const response = await apiClient.get('/chat/sessions');
    return response.data;
  },

  getSession: async (sessionId: string): Promise<any> => {
    const response = await apiClient.get(`/chat/sessions/${sessionId}`);
    return response.data;
  },

  deleteSession: async (sessionId: string): Promise<void> => {
    await apiClient.delete(`/chat/sessions/${sessionId}`);
  },

  streamMessage: (
    content: string,
    sessionId: string | undefined,
    onChunk: (chunk: string) => void,
    onComplete: () => void
  ) => {
    // WebSocket or SSE implementation for streaming
    // This is a placeholder for the actual streaming implementation
    const ws = new WebSocket('ws://localhost:8000/api/v1/chat/stream');
    
    ws.onopen = () => {
      ws.send(JSON.stringify({ message: content, sessionId }));
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.chunk) {
        onChunk(data.chunk);
      }
      if (data.done) {
        onComplete();
        ws.close();
      }
    };

    return () => ws.close();
  },
};
