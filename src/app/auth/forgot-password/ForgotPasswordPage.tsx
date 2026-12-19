import Input from "../../../components/forms/Input"
import Button from "../../../components/ui/Button"
import AuthShell from "../../../components/layout/auth/AuthShell"
import { Link } from "react-router-dom"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { forgotPasswordFormSchema } from "../../../schemas/auth"
import type { ForgotPasswordFormData } from "../../../schemas/auth"
import { useForgotPassword } from "../../../hook/api/useAuth"

const ForgotPasswordPage = () => {
    const { mutateAsync, isPending, isSuccess } = useForgotPassword()

    const { register, handleSubmit, getValues, formState: { errors } } = useForm<ForgotPasswordFormData>({
        resolver: zodResolver(forgotPasswordFormSchema)
    })

    const onSubmit = async (data: ForgotPasswordFormData) => {
        await mutateAsync(data.email)
    }

    return (
        <AuthShell
            title="Forgot your password?"
            subtitle="Enter your email and we will send you a link to choose a new one."
            footer={
                <p>
                    Remembered it?{" "}
                    <Link className="font-semibold text-primary hover:underline" to={'/login'}>Back to log in</Link>
                </p>
            }
        >
            {isSuccess ? (
                <div className="rounded-lg border border-line p-4 text-sm text-mute">
                    If <span className="font-semibold text-ink">{getValues('email')}</span> has an account, a reset link is on its way.
                    The link works for 1 hour. Check your spam folder if it does not arrive.
                </div>
            ) : (
                <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
                    <Input error={errors?.email?.message} {...register('email')} type="email" label="Email" placeholder="you@example.com" name="email" />
                    <Button loading={isPending} type="submit" className="w-full" size="lg">Send reset link</Button>
                </form>
            )}
        </AuthShell>
    )
}

export default ForgotPasswordPage
