export interface User {
    id: number
    name: string
    username: string
    email: string
}

export interface State {
    user: User | null
    error: string | null
}
