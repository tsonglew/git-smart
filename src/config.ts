import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';
import { GitSmartConfig } from './types';

const CONFIG_FILE_NAME = '.gitsmartrc.json';

export class ConfigManager {
  private configPath: string;

  constructor() {
    this.configPath = path.join(os.homedir(), CONFIG_FILE_NAME);
  }

  public loadConfig(): GitSmartConfig {
    try {
      if (fs.existsSync(this.configPath)) {
        const content = fs.readFileSync(this.configPath, 'utf-8');
        return JSON.parse(content);
      }
    } catch (error) {
      console.error(`Error loading config: ${error}`);
    }

    return { accounts: {} };
  }

  public saveConfig(config: GitSmartConfig): void {
    try {
      fs.writeFileSync(this.configPath, JSON.stringify(config, null, 2), 'utf-8');
    } catch (error) {
      console.error(`Error saving config: ${error}`);
      throw error;
    }
  }

  public getConfigPath(): string {
    return this.configPath;
  }

  public createDefaultConfig(): void {
    const defaultConfig: GitSmartConfig = {
      accounts: {
        'github.com': {
          name: 'Your Name',
          email: 'your-email@example.com'
        },
        'gitlab.com': {
          name: 'Your Name',
          email: 'your-email@example.com'
        }
      },
      defaultAccount: {
        name: 'Default Name',
        email: 'default@example.com'
      }
    };

    this.saveConfig(defaultConfig);
    console.log(`Created default config at: ${this.configPath}`);
    console.log('Please edit this file to configure your git accounts.');
  }
}
