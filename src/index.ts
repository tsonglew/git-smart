import { ConfigManager } from './config';
import { GitHelper } from './git';
import { GitAccount } from './types';

export class GitSmart {
  private configManager: ConfigManager;

  constructor() {
    this.configManager = new ConfigManager();
  }

  public switchAccount(): boolean {
    if (!GitHelper.isGitRepository()) {
      return false;
    }

    const config = this.configManager.loadConfig();
    const remoteUrl = GitHelper.getRemoteUrl();

    if (!remoteUrl) {
      console.log('No remote URL found, using default account if available');
      if (config.defaultAccount) {
        this.applyAccount(config.defaultAccount);
        return true;
      }
      return false;
    }

    const host = GitHelper.extractHost(remoteUrl);
    if (!host) {
      console.log('Could not extract host from remote URL');
      return false;
    }

    const account = config.accounts[host];
    if (account) {
      this.applyAccount(account, host);
      return true;
    } else if (config.defaultAccount) {
      console.log(`No account configured for ${host}, using default account`);
      this.applyAccount(config.defaultAccount);
      return true;
    } else {
      console.log(`No account configured for ${host} and no default account set`);
      return false;
    }
  }

  private applyAccount(account: GitAccount, host?: string): void {
    const current = GitHelper.getLocalConfig();

    if (current.name === account.name && current.email === account.email) {
      return;
    }

    GitHelper.setLocalConfig(account.name, account.email);
    const hostInfo = host ? ` for ${host}` : '';
    console.log(`Switched git account${hostInfo}: ${account.name} <${account.email}>`);
  }

  public initConfig(): void {
    this.configManager.createDefaultConfig();
  }

  public showConfig(): void {
    const config = this.configManager.loadConfig();
    console.log('Current git-smart configuration:');
    console.log(JSON.stringify(config, null, 2));
    console.log(`\nConfig file location: ${this.configManager.getConfigPath()}`);
  }

  public run(args: string[]): void {
    this.switchAccount();
    GitHelper.executeGitCommand(args);
  }
}
