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
        this.accounts[idx] = account;
      } else {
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