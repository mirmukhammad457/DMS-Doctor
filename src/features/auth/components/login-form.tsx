import { useForm, Controller } from "react-hook-form";
import {
    Card,
    CardTitle,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
} from "../../../components/ui/card";
import { zodResolver } from "@hookform/resolvers/zod";
import { type LoginType, loginSchema } from "../login.schema";
import { Label } from "../../../components/ui/label";
import { Input } from "../../../components/ui/input";
import { Button } from "../../../components/ui/button";
import { useLogin } from "@/features/auth/hooks/use-login";

export function LoginForm() {
    const { mutate, isPending, error } = useLogin();
    const {
        handleSubmit,
        control,
        reset,
        formState: { errors },
    } = useForm<LoginType>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const onSubmit = (data: LoginType) => {
        mutate(data);
        reset({
            email: "",
            password: "",
        });
    };

    return (
        <main className="flex items-center justify-center h-screen bg-secondary">
            <Card className="w-full max-w-sm border-border shadow-sm">
                <CardHeader>
                    <CardTitle>Login to your account</CardTitle>
                    <CardDescription>
                        Enter your email below to login to your account
                    </CardDescription>
                </CardHeader>
                {error?.response?.data?.message && (
                    <p className="bg-destructive/10 text-destructive p-2 text-sm mb-5">
                        {error.response.data.message}
                    </p>
                )}
                <CardContent>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="flex flex-col gap-6 w-full max-w-xs md:max-w-sm">
                            <div className="flex flex-col gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Controller
                                        name="email"
                                        control={control}
                                        render={({ field }) => (
                                            <Input
                                                className="focus:border-ring placeholder:text-muted-foreground"
                                                {...field}
                                                autoFocus
                                                id="email"
                                                type="email"
                                                placeholder="john@example.com"
                                            />
                                        )}
                                    />
                                    {errors.email && (
                                        <span className="text-sm text-destructive">
                                            {errors.email.message}
                                        </span>
                                    )}
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="password">Password</Label>
                                    <Controller
                                        name="password"
                                        control={control}
                                        render={({ field }) => (
                                            <Input
                                                className="focus:border-ring placeholder:text-muted-foreground"
                                                {...field}
                                                id="password"
                                                type="password"
                                                placeholder="Enter your password"
                                            />
                                        )}
                                    />
                                    {errors.password && (
                                        <span className="text-sm text-destructive">
                                            {errors.password.message}
                                        </span>
                                    )}
                                </div>
                            </div>
                            <CardFooter className="flex justify-end">
                                <Button type="submit" disabled={isPending}>
                                    {isPending ? "Loading..." : "Log In"}
                                </Button>
                            </CardFooter>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </main>
    );
}
