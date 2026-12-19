import { useSearchParams, Link, useNavigate } from "react-router-dom"
import { useEffect } from "react"
import { Check, Mail, X } from "lucide-react"
import { useVerifyEmail } from "../../../hook/api/useAuth"
import StatusScreen from "../../../components/ui/StatusScreen"

const VerifyEmailPage = () => {
    const [searchParams] = useSearchParams()
    const token = searchParams.get('token') ?? ''
    const navigate = useNavigate()

    const { isLoading, isSuccess, isError } = useVerifyEmail(token)

    useEffect(() => {
        if (isSuccess) {
            const timer = setTimeout(() => navigate('/login'), 2500)
            return () => clearTimeout(timer)
        }
    }, [isSuccess, navigate])

    const backToLogin = (
        <Link to="/login" className="text-sm font-semibold text-primary hover:underline">Go to log in</Link>
    )

    if (!token) {
        return (
            <StatusScreen icon={<X size={22} />} title="This link is incomplete" action={backToLogin}>
                <p>The confirmation link is missing its code. Please open the link from your email again.</p>
            </StatusScreen>
        )
    }

    if (isLoading) {
        return (
            <StatusScreen icon={<Mail size={22} className="animate-pulse" />} title="Confirming your email">
                <p>One moment.</p>
            </StatusScreen>
        )
    }

    if (isError) {
        return (
            <StatusScreen icon={<X size={22} />} title="We could not confirm your email" action={backToLogin}>
                <p>The link may have expired or already been used. If you can log in, you are already confirmed.</p>
            </StatusScreen>
        )
    }

    if (isSuccess) {
        return (
            <StatusScreen icon={<Check size={22} />} title="Email confirmed" action={backToLogin}>
                <p>Your account is ready. Taking you to the log in page.</p>
            </StatusScreen>
        )
    }

    return null
}

export default VerifyEmailPage
