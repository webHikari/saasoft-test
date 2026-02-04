import { defineStore} from 'pinia';
import { type Account } from '../types';

const STORAGE_KEY = 'accounts';

export const useAccountsStore = defineStore('accounts', {
  state: () => ({
    accounts: ((): Account[] => {
      try {
        if (typeof window === 'undefined') return [] as Account[];
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return [] as Account[];
        return JSON.parse(raw) as Account[];
      } catch (e) {
        console.warn('Failed to read accounts from localStorage', e);
        return [] as Account[];
      }
    })(),
  }),

  getters: {
    getAccounts(state): Account[] {
      return state.accounts;
    }
  },

  actions: {
    // persist current accounts to localStorage
    saveToStorage() {
      try {
        if (typeof window === 'undefined') return;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.accounts || []));
      } catch (e) {
        console.warn('Failed to save accounts to localStorage', e);
      }
    },

    // clear storage (optional utility, not required for this app)
    clearStorage() {
      try {
        if (typeof window === 'undefined') return;
        localStorage.removeItem(STORAGE_KEY);
      } catch (e) {
        console.warn('Failed to clear accounts from localStorage', e);
      }
    },
    addAccount(account: Account) {
      this.accounts.push(account);
      this.saveToStorage();
    },
    updateAccount(account: Account) {
      const idx = this.accounts.findIndex(a => a.id === account.id);
      if (idx !== -1) {
        this.accounts[idx] = account;
      } else {
        this.accounts.push(account);
      }
      this.saveToStorage();
    },
    removeAccount(accountId: number) {
      this.accounts = this.accounts.filter(account => account.id !== accountId);
      this.saveToStorage();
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
      this.saveToStorage();
    }
  },

});