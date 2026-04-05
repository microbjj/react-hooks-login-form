import { fetchUser } from '@/api/fetch-user'

export async function loginAction(prevState: State, formData: FormData) {
    const logout = formData.get('logout')
    if (logout === 'true') {
        return {
            user: null,
            error: null,
        }
    }

    const email = formData.get('email') as string

    if (!/\S+@\S+\.\S+/.test(email)) {
        return { user: null, error: 'Неверный email' }
    }

    const user = await fetchUser()

    return { user, error: null }
}
