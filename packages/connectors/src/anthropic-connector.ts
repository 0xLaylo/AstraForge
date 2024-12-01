/**
 * Anthropic Claude API connector
 */

export class AnthropicConnector {
  private apiKey: string | null = null;

  setApiKey(key: string): void {
    this.apiKey = key;
  }

  async message(content: string): Promise<string> {
    // Anthropic API integration
    return '';
  }
}

