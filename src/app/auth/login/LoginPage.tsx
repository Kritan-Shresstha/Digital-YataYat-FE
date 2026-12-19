/* eslint-disable @typescript-eslint/no-explicit-any */
import Input from "../../../components/forms/Input"
import Button from "../../../components/ui/Button"
import AuthShell from "../../../components/layout/auth/AuthShell"
import { Link, useNavigate, useSearchParams } from "react-router-dom"
import { useForm } from "react-hook-form"
import { loginFormSchema } from "../../../schemas/auth"
import type { LoginFormData } from "../../../schemas/auth"
import { zodResolver } from "@hookform/resolvers/zod"
import { useLogin } from "../../../hook/api/useAuth"




const LoginPage = () => {
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()

    // where to go after login, e.g. back to the coach the person was looking at
    const next = searchParams.get('next')
    const safeNext = next && next.startsWith('/') && !next.startsWith('//') ? next : null

    const { mutateAsync, isPending } = useLogin()

    const { register, handleSubmit, formState: { errors } } = useForm<LoginFormData>({
        resolver: zodResolver(loginFormSchema)
    });



    const onSubmit = async (data: any) => {
        const response = await mutateAsync(data)
        const user = response?.user
        if (!user?.isVerified) {
            navigate('/unverified')
            return
        }
        if (user?.role === 'ADMIN') {
            navigate('/dashboard')
        } else {
            navigate(safeNext ?? '/')
        }
    }



    return (
        <AuthShell
            title="Welcome back"
            subtitle="Log in to see your tickets and reserve seats."
            footer={
                <p>
                    New to Digital Yatayat?{" "}
                    <Link className="font-semibold text-primary hover:underline" to={'/register'}>Create an account</Link>
                </p>
            }
        >
            <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
                <Input error={errors?.email?.message} {...register('email')} type="email" label="Email" placeholder="you@example.com" name="email" />
                <Input error={errors?.password?.message} {...register('password')} type="password" label="Password" placeholder="Your password" name="password" />
                <div className="text-right -mt-2">
                    <Link className="text-sm font-semibold text-primary hover:underline" to={'/forgot-password'}>Forgot password?</Link>
                </div>
                <Button loading={isPending} type="submit" className="w-full" size="lg">Log in</Button>
            </form>
        </AuthShell>
    )
}

export default LoginPage
