# AstraForge

A production-ready multi-agent orchestration framework with native Model Context Protocol (MCP) integration. Built for developers who need reliable, scalable agent systems.

## Features

- **Multi-Agent Orchestration**: Coordinate multiple AI agents with shared context and tool access
- **MCP-Native**: Built-in support for Model Context Protocol servers and tools
- **Type-Safe**: Full TypeScript support with comprehensive type definitions
- **Modular Architecture**: Factorized monorepo structure for maintainability
- **Web Dashboard**: Next.js-based UI for monitoring and managing agents
- **Queue Workers**: Background job processing for long-running tasks

## Architecture

```
apps/
  web/          # Next.js dashboard UI
  worker/       # Queue workers for async tasks

packages/
  core/         # Agent runtime and orchestration engine
  connectors/   # MCP and external tool connectors
  sdk/          # TypeScript SDK for building agents
```

## Quick Start

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Run workers
pnpm worker:dev
```

## Tech Stack

- **TypeScript** (Node.js, Next.js)
- **Python** (Worker processes)
- **MCP** (Model Context Protocol)

## License

MIT

