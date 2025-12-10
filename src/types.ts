export interface GitAccount {
  name: string;
  email: string;
}

export interface GitSmartConfig {
  accounts: {
    [host: string]: GitAccount;
  };
  defaultAccount?: GitAccount;
}
