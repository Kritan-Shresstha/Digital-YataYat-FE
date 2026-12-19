import { Link } from "react-router-dom"
import { Mail } from "lucide-react"
import StatusScreen from "../../../components/ui/StatusScreen"

const UnverifiedPage = () => {
    return (
        <StatusScreen
            icon={<Mail size={22} />}
            title="Check your email"
            action={<Link to="/login" className="text-sm font-semibold text-primary hover:underline">Back to log in</Link>}
        >
            <p>We have sent a confirmation link to your email address. Open it to activate your account.</p>
            <p className="mt-4 text-sm">Nothing in your inbox? Look in the spam folder, and check that the address was typed correctly.</p>
        </StatusScreen>
    )
}

export default UnverifiedPage
