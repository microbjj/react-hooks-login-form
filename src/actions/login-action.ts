import { fetchUser } from '@/api/fetch-user'
import { State } from '@/types/types'

export async function loginAction(_: State, formData: FormData) {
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

    const user = await fetchUser(email)

    return { user, error: null }
}
