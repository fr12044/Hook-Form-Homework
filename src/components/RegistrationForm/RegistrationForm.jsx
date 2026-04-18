import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import './RegistrationForm.css'

function RegistrationForm({ setSubmittedData }) {
    const { register, handleSubmit, watch, reset, formState: { errors } } = useForm()

    const passwordValue = watch("password")

    const onSubmit = (data) => {
        setSubmittedData({
            name: data.name,
            email: data.email,
            password: data.password
        })

        toast.success("Регистрация прошла успешно")
        reset()
    }

    return (
        <form className="register-form" onSubmit={handleSubmit(onSubmit)}>
            <div className="register-form__group">
                <label className="register-form__label">Имя</label>
                <input className="register-form__input" type="text" {...register("name", {required: "Введите имя"})}/>
                {errors.name && <p className="register-form__error">{errors.name.message}</p>}
            </div>

            <div className="register-form__group">
                <label className="register-form__label">Email</label>
                <input className="register-form__input" type="text" {...register("email", {required: "Введите email", pattern: {value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Введите корректный email"}})}/>
                {errors.email && <p className="register-form__error">{errors.email.message}</p>}
            </div>

            <div className="register-form__group">
                <label className="register-form__label">Пароль</label>
                <input className="register-form__input" type="password" {...register("password", {required: "Введите пароль", minLength: {value: 6, message: "Пароль должен содержать минимум 6 символов"}})}/>
                {errors.password && <p className="register-form__error">{errors.password.message}</p>}
            </div>

            <div className="register-form__group">
                <label className="register-form__label">Подтверждение пароля</label>
                <input className="register-form__input" type="password" {...register('confirmPassword', {required: "Подтвердите пароль", validate: (value) => value === passwordValue || "Пароли должны совпадать"})}/>
                {errors.confirmPassword && <p className="register-form__error">{errors.confirmPassword.message}</p>}
            </div>

            <button className="register-form__button" type="submit">
                Зарегистрироваться
            </button>
        </form>
    )
}

export default RegistrationForm