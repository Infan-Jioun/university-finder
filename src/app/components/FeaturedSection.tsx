"use client";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const featuredUniversities = [
    {
        id: 1,
        name: "Harvard University",
        location: "USA",
        ranking: "#1 Global Ranking",
        tuition: "$52,000 / year",
    },
    {
        id: 2,
        name: "University of Oxford",
        location: "UK",
        ranking: "#2 Global Ranking",
        tuition: "$45,000 / year",
    },
    {
        id: 3,
        name: "University of Toronto",
        location: "Canada",
        ranking: "#18 Global Ranking",
        tuition: "$30,000 / year",
    },
];

export default function FeaturedSection() {
    return (
        <section id="featured" className="py-20 px-6 bg-white">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold">
                        Featured Universities
                    </h2>
                    <p className="text-gray-600 mt-4">
                        Explore top ranked universities from around the world.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {featuredUniversities.map((uni) => (
                        <Card
                            key={uni.id}
                            className="hover:shadow-xl transition duration-300 border"
                        >
                            <CardHeader>
                                <CardTitle>{uni.name}</CardTitle>
                                <CardDescription>{uni.location}</CardDescription>
                            </CardHeader>

                            <CardContent className="space-y-3">
                                <p className="text-sm text-gray-700">
                                    Ranking: <span className="font-medium">{uni.ranking}</span>
                                </p>
                                <p className="text-sm text-gray-700">
                                    Tuition: <span className="font-medium">{uni.tuition}</span>
                                </p>

                                <Button
                                    variant="outline"
                                    className="w-full mt-4 border-green-600 text-green-600 hover:bg-green-50"
                                >
                                    View Details
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
