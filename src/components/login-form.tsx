'use client'

import { useActionState } from 'react'
import { SubmitButton } from '@/components/submit-button'
import { loginAction } from '@/actions/login-action'

export function LoginForm({ initUser }: { initUser: User }) {
    const [state, action, isPending] = useActionState(loginAction, {
        user: initUser,
        error: null,
    })

    const auth = state.user ? state.user : null

    return auth ? (
        <div className="flex justify-between items-center w-full">
            <div>Welcome back, {state.user?.username}!</div>
            <form action={action}>
                <button
                    type="submit"
                    name="logout"
                    value="true"
                    className="px-4 py-1 bg-gray-600 hover:bg-gray-700 rounded-md"
                >
                    Logout
                </button>
            </form>
        </div>
    ) : (
        <form action={action} className="flex flex-col gap-y-4">
            <input
                name="email"
                type="email"
                placeholder="Email"
                required
                disabled={isPending}
                className="px-2 py-1 rounded-md"
            />
            <input
                name="password"
                type="password"
                placeholder="Password"
                required
                disabled={isPending}
                className="px-2 py-1 rounded-md"
            />
            <SubmitButton />
            {state.error && <p>{state.error}</p>}
        </form>
    )
}
