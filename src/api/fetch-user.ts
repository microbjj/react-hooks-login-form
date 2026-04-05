export async function fetchUser(): Promise<User> {
    const response = await fetch('https://jsonplaceholder.typicode.com/users/1')

    if (!response.ok) {
        throw new Error('Ошибка при загрузке пользователя')
    }

    return response.json()
}
