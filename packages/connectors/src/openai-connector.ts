/**
 * OpenAI API connector
 */

export class OpenAIConnector {
  private apiKey: string | null = null;

  setApiKey(key: string): void {
    this.apiKey = key;
  }

  async chat(messages: Array<{role: string; content: string}>): Promise<string> {
    // OpenAI API integration
    return '';
  }
}

