# AstraForge Architecture

## Overview

AstraForge is a multi-agent orchestration framework built with a modular monorepo structure.

## Components

### Core Package
- AgentOrchestrator: Manages agent lifecycle and coordination
- ToolRegistry: Manages available tools
- EventBus: Handles inter-agent communication
- Logger: Centralized logging

### Connectors Package
- MCPClient: Model Context Protocol client
- GitHubConnector: GitHub API integration
- FilesystemConnector: File system operations
- PostgresConnector: Database operations

### SDK Package
- TypeScript SDK for building custom agents

### Web App
- Next.js dashboard for monitoring and management

### Worker App
- Background task processing

