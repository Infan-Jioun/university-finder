"use client";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { GraduationCap, Globe, ShieldCheck } from "lucide-react";

const features = [
    {
        title: "Verified University Data",
        description:
            "We provide accurate and up-to-date university information so you can make confident decisions.",
        icon: GraduationCap,
    },
    {
        title: "Global Coverage",
        description:
            "Explore universities from multiple countries with detailed insights on tuition and rankings.",
        icon: Globe,
    },
    {
        title: "Smart Filtering",
        description:
            "Filter universities by country, tuition range, and program to find your best match instantly.",
        icon: ShieldCheck,
    },
];

export default function FeaturesSection() {
    return (
        <section id="features" className="py-20 bg-gray-50 px-6">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold">
                        Why Choose Us
                    </h2>
                    <p className="text-gray-600 mt-4">
                        We simplify the university search process with reliable data and smart tools.
                    </p>
                </div>

                {/* Feature Grid */}
                <div className="grid gap-6 md:grid-cols-3">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <Card
                                key={index}
                                className="text-center hover:shadow-lg transition duration-300"
                            >
                                <CardHeader>
                                    <div className="flex justify-center mb-4">
                                        <Icon className="h-10 w-10 text-green-600" />
                                    </div>
                                    <CardTitle>{feature.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-gray-600 text-sm">
                                        {feature.description}
                                    </p>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
