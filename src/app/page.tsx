import { LoginForm } from '@/components/login-form'
import { fetchUser } from '@/api/fetch-user'
import { use } from 'react'

export default function Home() {
    const initUser = use(fetchUser())
    return (
        <div className="flex flex-col flex-1 items-center justify-center bg-black font-sans text-white">
            <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 sm:items-start">
                <LoginForm initUser={initUser} />
            </main>
        </div>
    )
}
