import { fetchUser } from '@/api/fetch-user'
import { Suspense } from 'react'
import { LoginForm } from '@/components/login-form'

export default async function Home() {
    const userPromise = fetchUser()

    return (
        <div className="flex flex-col flex-1 items-center justify-center bg-black font-sans text-white">
            <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 sm:items-start">
                <Suspense fallback={<div>Loading..</div>}>
                    <LoginForm userPromise={userPromise} />
                </Suspense>
            </main>
        </div>
    )
}
