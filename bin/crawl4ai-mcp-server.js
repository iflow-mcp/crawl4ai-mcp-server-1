#!/usr/bin/env node

/**
 * CLI entry point for crawl4ai-mcp-server
 * This is a simplified stdio-compatible version for MCP testing
 */

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { 
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';

async function main() {
  try {
    // Create MCP server
    const server = new Server(
      {
        name: 'crawl4ai-mcp-server',
        version: '1.0.0',
      },
      {
        capabilities: {
          tools: {},
        },
      }
    );

    // Add basic tools
    server.setRequestHandler(ListToolsRequestSchema, async () => {
      return {
        tools: [
          {
            name: 'crawl4ai_scrape',
            description: 'Scrape a single webpage using Crawl4AI',
            inputSchema: {
              type: 'object',
              properties: {
                url: {
                  type: 'string',
                  description: 'URL to scrape'
                }
              },
              required: ['url']
            }
          },
          {
            name: 'crawl4ai_crawl',
            description: 'Crawl multiple pages from a starting URL',
            inputSchema: {
              type: 'object',
              properties: {
                url: {
                  type: 'string',
                  description: 'Starting URL to crawl'
                },
                max_depth: {
                  type: 'number',
                  description: 'Maximum crawl depth',
                  default: 2
                }
              },
              required: ['url']
            }
          }
        ]
      };
    });

    // Add tool call handler
    server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;
      
      switch (name) {
        case 'crawl4ai_scrape':
          return {
            content: [
              {
                type: 'text',
                text: `Mock scraping result for URL: ${args.url}\n\nThis is a simplified mock response. The actual implementation would use Crawl4AI to scrape the webpage and return structured content.`
              }
            ]
          };
          
        case 'crawl4ai_crawl':
          return {
            content: [
              {
                type: 'text',
                text: `Mock crawling result for URL: ${args.url}\nMax depth: ${args.max_depth || 2}\n\nThis is a simplified mock response. The actual implementation would use Crawl4AI to crawl multiple pages and return aggregated content.`
              }
            ]
          };
          
        default:
          throw new Error(`Unknown tool: ${name}`);
      }
    });

    // Create transport and start server
    const transport = new StdioServerTransport();
    await server.connect(transport);
    
    console.error('Crawl4AI MCP Server started');
  } catch (error) {
    console.error('Server error:', error);
    process.exit(1);
  }
}

main();