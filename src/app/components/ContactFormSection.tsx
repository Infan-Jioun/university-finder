"use client";

import { useForm } from "react-hook-form";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

type FormValues = {
    name: string;
    email: string;
    message: string;
};

export default function ContactFormSection() {
    const { register, handleSubmit, reset } = useForm<FormValues>();

    const onSubmit = (data: FormValues) => {
        console.log("Contact Form Data:", data);
        reset();
    };

    return (
        <section id="contact" className="py-20 bg-gray-50 px-6">
            <div className="max-w-3xl mx-auto">
                <Card className="shadow-lg">
                    <CardHeader>
                        <CardTitle className="text-3xl text-center">
                            Contact Us

                        </CardTitle>
                  <p className="text-center italic text-gray-700">Up Comming</p>
                    </CardHeader>

                    <CardContent>
                        <form
                            onSubmit={handleSubmit(onSubmit)}
                            className="space-y-6"
                        >
                            {/* Name */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium">
                                    Full Name
                                </label>
                                <Input
                                    placeholder="Enter your name"
                                    {...register("name", { required: true })}
                                />
                            </div>

                            {/* Email */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium">
                                    Email Address
                                </label>
                                <Input
                                    type="email"
                                    placeholder="Enter your email"
                                    {...register("email", { required: true })}
                                />
                            </div>

                            {/* Message */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium">
                                    Message
                                </label>
                                <Textarea
                                    placeholder="Write your message..."
                                    rows={5}
                                    {...register("message", { required: true })}
                                />
                            </div>

                            <Button
                                type="submit"
                                className="w-full bg-green-600 hover:bg-green-700"
                            >
                                Send Message
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </section>
    );
}
