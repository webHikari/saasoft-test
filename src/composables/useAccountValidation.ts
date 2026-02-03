type AccountErrors = {
    login?: string;
    password?: string;
};

// account validation composable
export const useAccountValidation = () => {
    // final validation right before create account
    const validateAccount = (account: {
        id: number;
        type: 'LDAP' | 'Local';
        login: string;
        password: string | null;
        tags: string[];
    }): AccountErrors | null => {
        if (!account.login || account.login.trim() === '') { 
            return { login: 'Поле логин обязательно для заполнения' };
        }
        
        if (account.type === 'Local' && (!account.password || account.password.trim() === '')) {
            return { password: 'Поле пароль обязательно для заполнения' };
        }

        return null;
    };

    // validate login field
    const validateLogin = (login: string): string | null => {
        if (!login || login.trim() === '') {
            return 'Поле логин обязательно для заполнения';
        }
        return null;
    }

    // validate password field
    const validatePassword = (password: string | null): string | null => {
        if (!password || password.trim() === '') {
            return 'Поле пароль обязательно для заполнения';
        }
        return null;
    }

    return {
        validateAccount,
        validateLogin,
        validatePassword,
    };
}
