import Input from "../../../components/forms/Input"
import Button from "../../../components/ui/Button"
import AuthShell from "../../../components/layout/auth/AuthShell"
import { Link, useNavigate, useSearchParams } from "react-router-dom"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { resetPasswordFormSchema } from "../../../schemas/auth"
import type { ResetPasswordFormData } from "../../../schemas/auth"
import { useResetPassword } from "../../../hook/api/useAuth"

const ResetPasswordPage = () => {
    const [searchParams] = useSearchParams()
    const token = searchParams.get('token') ?? ''
    const navigate = useNavigate()
    const { mutateAsync, isPending } = useResetPassword()

    const { register, handleSubmit, formState: { errors } } = useForm<ResetPasswordFormData>({
        resolver: zodResolver(resetPasswordFormSchema)
    })

    const onSubmit = async (data: ResetPasswordFormData) => {
        await mutateAsync({ token, password: data.password })
        navigate('/login')
    }

    return (
        <AuthShell
            title="Choose a new password"
            subtitle="Pick something you have not used here before."
            footer={
                <p>
                    <Link className="font-semibold text-primary hover:underline" to={'/login'}>Back to log in</Link>
                </p>
            }
        >
            {!token ? (
                <div className="rounded-lg border border-line p-4 text-sm text-mute">
                    This link is incomplete. Please open the link from your email again, or{" "}
                    <Link className="font-semibold text-primary hover:underline" to={'/forgot-password'}>request a new one</Link>.
                </div>
            ) : (
                <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
                    <Input error={errors?.password?.message} {...register('password')} type="password" label="New password" placeholder="New password" name="password" />
                    <Input error={errors?.confirmPassword?.message} {...register('confirmPassword')} type="password" label="Confirm password" placeholder="Repeat the password" name="confirmPassword" />
                    <Button loading={isPending} type="submit" className="w-full" size="lg">Update password</Button>
                </form>
            )}
        </AuthShell>
    )
}

export default ResetPasswordPage
