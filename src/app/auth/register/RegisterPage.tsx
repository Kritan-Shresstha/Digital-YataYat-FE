import Input from "../../../components/forms/Input"
import Button from "../../../components/ui/Button"
import AuthShell from "../../../components/layout/auth/AuthShell"
import { Link, useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import { registerFormSchema } from "../../../schemas/auth"
import type { RegisterFormData } from "../../../schemas/auth"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRegister } from "../../../hook/api/useAuth"

const RegisterPage = () => {
    const navigate = useNavigate()
    const { mutateAsync, isPending } = useRegister()

    const { register, handleSubmit, formState: { errors } } = useForm<RegisterFormData>({
        resolver: zodResolver(registerFormSchema)
    })

    const onSubmit = async (data: RegisterFormData) => {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { confirmPassword: _confirm, ...payload } = data
        const user = await mutateAsync(payload)
        if (!user?.isVerified) {
            navigate('/unverified')
        } else {
            navigate('/login')
        }
    }

    return (
        <AuthShell
            title="Create your account"
            subtitle="We will email you a link to confirm your address."
            footer={
                <p>
                    Already registered?{" "}
                    <Link className="font-semibold text-primary hover:underline" to={'/login'}>Log in</Link>
                </p>
            }
        >
            <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
                <Input error={errors?.name?.message} {...register('name')} type="text" label="Full name" placeholder="As it appears on your ID" name="name" />
                <Input error={errors?.email?.message} {...register('email')} type="email" label="Email" placeholder="you@example.com" name="email" />
                <Input error={errors?.password?.message} {...register('password')} type="password" label="Password" placeholder="At least 8 characters" name="password" />
                <Input error={errors?.confirmPassword?.message} {...register('confirmPassword')} type="password" label="Confirm password" placeholder="Type it again" name="confirmPassword" />
                <Button loading={isPending} type="submit" className="w-full" size="lg">Create account</Button>
            </form>
        </AuthShell>
    )
}

export default RegisterPage
