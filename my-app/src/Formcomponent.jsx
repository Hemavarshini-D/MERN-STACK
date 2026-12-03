import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

// Zod validation schema
const schema = z.object({
    name: z.string()
        .min(3, "Name must be at least 3 characters"),

    email: z.string()
        .email("Enter a valid email address"),

    age: z.coerce.number()
        .min(1, "Age must be a valid number"),

    password: z.string()
        .min(8, "Password must be at least 8 characters")
});

function FormComponent() {

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(schema)
    });

    const onSubmit = (data) => {
        console.log("Registration Successful:", data);
        alert("Student Registered Successfully!");
    };

    return (
        <div className="form-container">

            <h2>Student Registration Form</h2>

            <form onSubmit={handleSubmit(onSubmit)}>

                <label>Name</label>
                <input
                    type="text"
                    placeholder="Enter your name"
                    {...register("name")}
                />
                <p className="error">{errors.name?.message}</p>

                <label>Email</label>
                <input
                    type="email"
                    placeholder="Enter your email"
                    {...register("email")}
                />
                <p className="error">{errors.email?.message}</p>

                <label>Age</label>
                <input
                    type="number"
                    placeholder="Enter your age"
                    {...register("age")}
                />
                <p className="error">{errors.age?.message}</p>

                <label>Password</label>
                <input
                    type="password"
                    placeholder="Enter your password"
                    {...register("password")}
                />
                <p className="error">{errors.password?.message}</p>

                <button type="submit">
                    Register
                </button>

            </form>
        </div>
    );
}

export default FormComponent;