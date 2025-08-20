/**
 * Represents a validation error with location information.
 */
export interface ValidationError {
    /** Line number where the error ocurred (1-based) */
    line: number;
    /** Column number where the error ocurred (1-based) */
    column: number;
    /** Human-readable error message */
    message: string;
    /** Optional path to the property that caused the error */
    path?: string;
}

/**
 * Result of a configuration validation operation
 */
export interface ValidationResult {
    /** Whether the configuration is valid */
    valid: boolean;
    /** Array of validation errors found, if any */
    errors: ValidationError[];
    /** Optional array of validation warnings */
    warnings?: ValidationError[];
}

/**
 * Schema definition for validating configuration files.
 */
export interface ValidationSchema {
    /** The expected data type */
    type: 'object' | 'array' | 'string' | 'number' | 'boolean';
    /** Required property names (for object types) */
    required?: string[];
    /** Property schemas (for object types) */
    properties?: Record<string, ValidationSchema>;
    /** Item schema (for array types) */
    items?: ValidationSchema;
    /** Regular expression pattern (for string types) */
    pattern?: string;
    /** Minimum value (for number types) */
    minimum?: number;
    /** Maximum value (for number types) */
    maximum?: number;
    /** Minimum length (for string types) */
    minLength?: number;
    /** Maximum length (for string types) */
    maxLength?: number;
    /** Allowed values (for any type) */
    enum?: (string | number | boolean)[];
}

/**
 * Parsed configuration file with metadata.
 */
export interface ParsedConfig {
    /** Parsed configuration data */
    data: any;
    /** Detected file format */
    format: 'json' | 'yaml' | 'toml' | 'ini';
    /** Original source content */
    source: string;
}

/**
 * Command-line interface options
 */
export interface CLIOptions {
    /** Path to configuration file to validate */
    file?: string;
    /** Configuration type for built-in schema */
    type?: string;
    /** Path to custom schema file */
    schema?: string;
    /** Whether to list available built-in types */
    listTypes?: boolean;
    /** Whether to show help information */
    help?: boolean;
    /** Whether to show version information */
    version?: boolean;
}