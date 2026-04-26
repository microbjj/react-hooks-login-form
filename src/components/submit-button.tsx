import { useFormStatus } from 'react-dom'

export function SubmitButton() {
    const { pending } = useFormStatus()
    return (
        <button disabled={pending} className="px-4 py-1 bg-gray-600 hover:bg-gray-700 rounded-md">
            {pending ? 'Logging in..' : ' Login'}
        </button>
    )
}
