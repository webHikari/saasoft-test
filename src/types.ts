export interface Account {
    id: number;
    type: 'LDAP' | 'Local';
    login: string;
    password: string | null;
    tags: string[];
}