/**
 * SDK configuration
 */

export interface SDKConfig {
  mcpServerUrl?: string;
  apiKey?: string;
  timeout?: number;
}

export const defaultConfig: SDKConfig = {
  timeout: 30000,
};

