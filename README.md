# confv

Zero-dependency configuration file validator with built-in schemas for common formats.

## Features

- **Zero dependencies** - Built from scratch with custom parsers
- **Multiple formats** - JSON, YAML, TOML, INI support
- **Built-in schemas** - Common configurations (nginx, systemd, docker, etc.)
- **Custom schemas** - Define your own validation rules
- **Precise errors** - Line and column error reporting
- **Fast** - Minimal overhead, direct parsing

## Installation

```bash
# NPM
npm install -g confv

# PNPM
pnpm add -g confv

# YARN
yarn add -g confv

# Debian (coming soon)
apt install confv
```

## Usage

```bash
# Auto-detect file type
confv config.json
confv docker-compose.yml

# Explicit type
confv --type nginx /etc/nginx/nginx.conf
confv --type systemd ~/.config/systemd/user/myservice.service

# Custom schema
confv --schema ./my-schema.json config.yaml

# List available types
confv --list-types

# Help
confv --help
```

## Supported Formats

- **JSON** - Standard JSON with enhanced error reporting
- **YAML** - Subset implementation (scalars, sequences, mappings)
- **TOML** - Full TOML v1.0.0 specification
- **INI** - Section-based key-value format

## Built-in Schemas

- `docker` - docker-compose.yml validation
- `nginx` - nginx.conf structure validation
- `systemd` - systemd unit file validation
- `ssh` - SSH configuration files
- `git` - .gitconfig validation
- `package` - package.json validation

## Custom Schemas

Define validation rules in JSON:

```json
{
  "type": "object",
  "required": ["name", "version"],
  "properties": {
    "name": { "type": "string", "pattern": "^[a-z0-9-]+$" },
    "version": { "type": "string", "pattern": "^\\d+\\.\\d+\\.\\d+$" },
    "port": { "type": "number", "minimum": 1, "maximum": 65535 }
  }
}
```

## Development

```bash
git clone https://github.com/NotKeira/confv
cd confv
pnpm install
pnpm run build
```

## License

This repository is licensed under the MIT license. Read [LICENSE](/LICENSE) for more information.