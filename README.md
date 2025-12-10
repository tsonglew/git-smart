# git-smart

A smart git wrapper that automatically switches your git user configuration based on the remote repository host.

## Features

- Automatically detects git remote host (e.g., github.com, gitlab.com)
- Switches git user.name and user.email based on the host
- Transparently passes all commands to git
- Supports default account configuration
- Works with both SSH and HTTPS remote URLs

## Installation

### Local Installation

```bash
pnpm install
pnpm run build
pnpm link --global
```

### Global Installation (from npm)

```bash
pnpm add -g git-smart
```

## Configuration

1. Initialize the configuration file:

```bash
git-smart init
```

This creates a `~/.gitsmartrc.json` file with default configuration.

2. Edit the configuration file to add your accounts:

```json
{
  "accounts": {
    "github.com": {
      "name": "Your Personal Name",
      "email": "personal@example.com"
    },
    "gitlab.company.com": {
      "name": "Your Work Name",
      "email": "work@company.com"
    }
  },
  "defaultAccount": {
    "name": "Default Name",
    "email": "default@example.com"
  }
}
```

3. View your current configuration:

```bash
git-smart config
```

## Usage

Use `git-smart` exactly like you would use `git`:

```bash
# Any git command works
git-smart status
git-smart add .
git-smart commit -m "Your commit message"
git-smart push origin main
git-smart pull
git-smart checkout -b feature-branch
```

The tool will:
1. Detect the remote host of your current repository
2. Automatically switch to the appropriate git account based on your configuration
3. Execute the git command with all arguments passed through

## How It Works

1. When you run a git command through `git-smart`, it first checks if you're in a git repository
2. It reads the remote URL (defaults to `origin`)
3. It extracts the host from the URL (supports both SSH and HTTPS formats)
4. It looks up the host in your `~/.gitsmartrc.json` configuration
5. If found, it sets the local repository's `user.name` and `user.email`
6. If not found, it uses the default account (if configured)
7. Finally, it executes your git command with all arguments

## Example Workflow

```bash
# Work on a personal project
cd ~/personal/my-blog
git-smart commit -m "Add new post"
# Uses github.com account: personal@example.com

# Switch to work project
cd ~/work/company-api
git-smart commit -m "Fix authentication bug"
# Uses gitlab.company.com account: work@company.com
```

## Configuration File Location

- macOS/Linux: `~/.gitsmartrc.json`
- Windows: `C:\Users\YourUsername\.gitsmartrc.json`

## Development

```bash
# Install dependencies
pnpm install

# Build the project
pnpm run build

# Watch mode for development
pnpm run dev

# Test locally
pnpm link --global
git-smart --help
```

## License

MIT
