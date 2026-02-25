import { supabase } from '@/lib/supabase';

export interface User {
    id: string;
    name: string;
    email: string;
    passwordHash: string;
}

export async function getUsers(): Promise<User[]> {
    const { data, error } = await supabase.from('users').select('*');
    if (error) {
        console.error('Error fetching users:', error);
        return [];
    }
    // Map fields if necessary, assuming DB columns match interface or are snake_case
    return data.map((u: any) => ({
        id: u.id,
        name: u.name,
        email: u.email,
        passwordHash: u.password_hash // Mapping snake_case from DB to camelCase for app
    }));
}

export async function getUserByEmail(email: string): Promise<User | undefined> {
    const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('email', email)
        .single();

    if (error || !data) {
        return undefined;
    }

    return {
        id: data.id,
        name: data.name,
        email: data.email,
        passwordHash: data.password_hash // Mapping
    };
}

export async function createUser(user: User): Promise<void> {
    const { error } = await supabase.from('users').insert({
        id: user.id,
        name: user.name,
        email: user.email,
        password_hash: user.passwordHash // Mapping
    });

    if (error) {
        console.error('Error creating user:', error);
        throw new Error('Failed to create user in database');
    }
}
