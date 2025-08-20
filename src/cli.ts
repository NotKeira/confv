#!/usr/bin/env node

import { readFile } from "fs/promises";
import { CLIOptions } from "./types.js";
import { validateConfig } from "./validator.js";
import { listBuiltinTypes } from "./schemas/index.js";

/**
 * Parse command-line arguments into structured options
 * @param args - Array of command-line arguments
 * @returns Parsed CLI options
 */
function parseArgs(args: string[]): CLIOptions {
    const options: CLIOptions = {};

    for (let i = 0; i < args.length; i++) {
        const arg = args[i];

        switch (arg) {
            case '--type':
            case '-t':
                options.type = args[++i];
                break;
            case '--schema':
            case '-s':
                options.schema = args[++i];
                break;
            case '--list-types':
            case '-l':
                options.listTypes = true;
                break;
            case '--help':
            case '-h':
                options.help = true;
                break;
            case '--version':
            case '-v':
                options.version = true;
                break;
            default:
                if (!arg.startsWith('-')) {
                    options.file = arg;
                } else {
                    console.error(`Unknown option: ${arg}`);
                    process.exit(1);
                }
        }
    }

    return options;
}

/**
 * Displays help information for the CLI tool.
 */
function showHelp(): void {
    console.log(`confv - Configuration file validator

USAGE:
  confv [OPTIONS] <file>

OPTIONS:
  -t, --type <type>      Specify configuration type
  -s, --schema <file>    Use custom schema file
  -l, --list-types       List available built-in types
  -h, --help             Show this help message
  -v, --version          Show version information

EXAMPLES:
  confv config.json
  confv --type nginx /etc/nginx/nginx.conf
  confv --schema custom.json app.yml
  confv --list-types`);
}

// Cache package.json content to avoid repeated file reads
let packageJsonCache: { version: string } | null = null;

/**
 * Displays version information from package.json.
 * Uses caching to avoid repeated file system access.
 * @async
 */
async function showVersion(): Promise<void> {
    if (!packageJsonCache) {
        const content = await readFile(new URL('../package.json', import.meta.url), 'utf-8');
        packageJsonCache = JSON.parse(content);
    }
    console.log(`confv version ${packageJsonCache!.version}`);
}

/**
 * Main entry point for the CLI application.
 * @async
 */
async function main(): Promise<void> {
    const args = process.argv.slice(2);
    const options = parseArgs(args);

    // Handle synchronous operations first (fastest exit paths)
    if (options.help) {
        showHelp();
        return;
    }

    if (options.listTypes) {
        console.log('Available built-in types:');
        listBuiltinTypes().forEach((type: any) => console.log(`  ${type}`));
        return;
    }

    if (!options.file && !options.version) {
        console.error('Error: No configuration file specified');
        console.error('Run "confv --help" for usage information');
        process.exit(1);
    }

    // Handle async operations
    if (options.version) {
        await showVersion();
        return;
    }

    try {
        const result = await validateConfig(options.file!, {
            type: options.type,
            schemaFile: options.schema
        });

        if (result.valid) {
            console.log('✓ Configuration is valid');
        } else {
            console.log('✗ Configuration validation failed:');
            // Use for...of for better performance with large error arrays
            for (const error of result.errors) {
                console.log(`  ${error.line}:${error.column} ${error.message}`);
            }
            process.exit(1);
        }
    } catch (error) {
        console.error(`Error: ${error instanceof Error ? error.message : String(error)}`);
        process.exit(1);
    }
}

// Execute main function if this file is ran directly
if (import.meta.url === `file://${process.argv[1]}`) {
    main().catch(error => {
        console.error(`Fatal error: ${error instanceof Error ? error.message : String(error)}`);
        process.exit(1);
    });
}