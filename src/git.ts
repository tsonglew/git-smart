import { execSync } from 'child_process';
import * as path from 'path';
import * as fs from 'fs';

export class GitHelper {
  public static getRemoteUrl(remoteName: string = 'origin'): string | null {
    try {
      const url = execSync(`git remote get-url ${remoteName}`, { encoding: 'utf-8' }).trim();
      return url;
    } catch (error) {
      return null;
    }
  }

  public static extractHost(remoteUrl: string): string | null {
    try {
      // Handle SSH format: git@github.com:user/repo.git
      const sshMatch = remoteUrl.match(/^git@([^:]+):/);
      if (sshMatch) {
        return sshMatch[1];
      }

      // Handle HTTPS format: https://github.com/user/repo.git
      const httpsMatch = remoteUrl.match(/^https?:\/\/([^\/]+)/);
      if (httpsMatch) {
        return httpsMatch[1];
      }

      return null;
    } catch (error) {
      return null;
    }
  }

  public static setLocalConfig(name: string, email: string): void {
    try {
      execSync(`git config user.name "${name}"`, { stdio: 'inherit' });
      execSync(`git config user.email "${email}"`, { stdio: 'inherit' });
    } catch (error) {
      throw new Error(`Failed to set git config: ${error}`);
    }
  }

  public static getLocalConfig(): { name: string | null; email: string | null } {
    try {
      const name = execSync('git config user.name', { encoding: 'utf-8' }).trim();
      const email = execSync('git config user.email', { encoding: 'utf-8' }).trim();
      return { name, email };
    } catch (error) {
      return { name: null, email: null };
    }
  }

  public static isGitRepository(): boolean {
    try {
      execSync('git rev-parse --git-dir', { stdio: 'ignore' });
      return true;
    } catch (error) {
      return false;
    }
  }

  public static executeGitCommand(args: string[]): void {
    try {
      const command = `git ${args.join(' ')}`;
      execSync(command, { stdio: 'inherit' });
    } catch (error: any) {
      process.exit(error.status || 1);
    }
  }
}
