import { defineStore} from 'pinia';
import { type Account } from '../types';

export const useAccountsStore = defineStore('accounts', {
  state: () => ({
    accounts: [] as Account[],
  }),

  getters: {
    getAccounts(state): Account[] {
      return state.accounts;
    }
  },

  actions: {
    addAccount(account: Account) {
      this.accounts.push(account);
    },
    updateAccount(account: Account) {
      const idx = this.accounts.findIndex(a => a.id === account.id);
      if (idx !== -1) {
        // replace existing account
        this.accounts[idx] = account;
      } else {
        // fallback to add if not present
        this.accounts.push(account);
      }
    },
    removeAccount(accountId: number) {
      this.accounts = this.accounts.filter(account => account.id !== accountId);
    },
    addEmptyAccount() {
      const newAccount: Account = {
        id: Date.now(),
        type: 'Local',
        login: '',
        password: null,
        tags: [],
      };
      this.accounts.push(newAccount);
    }
  },

});