"use client";

import {
    Card,
    CardContent,
    CardHeader,
} from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const testimonials = [
    {
        name: "Ayesha Rahman",
        university: "University of Toronto",
        review:
            "The filtering system saved me hours of research. I was able to compare tuition and ranking easily and shortlist universities confidently.",
    },
    {
        name: "Fahim Ahmed",
        university: "University of Oxford",
        review:
            "I liked how simple and clean the interface is. It helped me quickly find universities within my budget range.",
    },
    {
        name: "Nusrat Jahan",
        university: "Harvard University",
        review:
            "The data felt structured and reliable. I could focus on making decisions instead of jumping between multiple websites.",
    },
];

export default function TestimonialsSection() {
    return (
        <section id="testimonials" className="py-20 px-6 bg-white">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold">
                        What Students Say
                    </h2>
                    <p className="text-gray-600 mt-4">
                        Real experiences from students who used our platform.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid gap-6 md:grid-cols-3">
                    {testimonials.map((item, index) => (
                        <Card
                            key={index}
                            className="hover:shadow-lg transition duration-300 border"
                        >
                            <CardHeader className="flex items-center gap-4">
                                <Avatar>
                                    <AvatarFallback>
                                        {item.name
                                            .split(" ")
                                            .map((word) => word[0])
                                            .join("")}
                                    </AvatarFallback>
                                </Avatar>

                                <div>
                                    <p className="font-semibold">{item.name}</p>
                                    <p className="text-sm text-gray-500">
                                        {item.university}
                                    </p>
                                </div>
                            </CardHeader>

                            <CardContent>
                                <p className="text-sm text-gray-700 leading-relaxed">
                                    "{item.review}"
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
