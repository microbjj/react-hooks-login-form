import { User } from '@/types/types'

export async function fetchUser(email: string | null = null): Promise<User | null> {
    if (!email) {
        return null
    }

    const response = await fetch('https://jsonplaceholder.typicode.com/users/1')

    if (!response.ok) {
        throw new Error('Ошибка при загрузке пользователя')
    }

    return response.json()
}
