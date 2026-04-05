interface User {
    id: number
    name: string
    username: string
    email: string
}

interface State {
    user: User | null
    error: string | null
}
