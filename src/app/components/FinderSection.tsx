"use client";

import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Loader2 } from "lucide-react";

type FormValues = {
    search?: string;
    country?: string;
    location?: string;
    minTuition?: string;
    maxTuition?: string;
    minRanking?: string;
    maxRanking?: string;
    established?: string;
};

type University = {
    id: string;
    name: string;
    country: string;
    location: string;
    tuitionFee: number;
    ranking: number;
    established: number;
};

export default function FinderSection() {
    const { handleSubmit, register, setValue, reset } = useForm<FormValues>();

    const [universities, setUniversities] = useState<University[]>([]);
    const [countries, setCountries] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);

    useEffect(() => {
        const fetchInitialData = async () => {
            try {
                setLoading(true);

                const uniRes = await fetch("/api/universities");
                const uniData: University[] = await uniRes.json();
                setUniversities(uniData);

                const countryRes = await fetch("/api/universities?countries=true");
                const countryData: string[] = await countryRes.json();
                setCountries(countryData.sort());

            } catch (error) {
                console.error("Failed to load initial data", error);
            } finally {
                setLoading(false);
            }
        };

        fetchInitialData();
    }, []);

    const fetchUniversities = async (params?: URLSearchParams) => {
        try {
            setLoading(true);
            const query = params ? `?${params.toString()}` : "";
            const res = await fetch(`/api/universities${query}`);
            const data: University[] = await res.json();

            setUniversities(data);
            setSearched(true);
        } catch (error) {
            console.error("Failed to fetch universities", error);
        } finally {
            setLoading(false);
        }
    };

    const onSubmit = async (data: FormValues) => {
        const params = new URLSearchParams();

        Object.entries(data).forEach(([key, value]) => {
            if (!value) return;

            if (key === "minTuition") params.append("minFee", value);
            else if (key === "maxTuition") params.append("maxFee", value);
            else params.append(key, value);
        });

        fetchUniversities(params);
    };

    const handleReset = async () => {
        reset();
        setSearched(false);
        fetchUniversities();
    };

    return (
        <section id="finder" className="py-20 bg-gray-50 px-6">
            <div className="max-w-6xl mx-auto">
                {/* Search Form */}
                <Card className="shadow-md">
                    <CardHeader>
                        <CardTitle className="text-3xl text-center">
                            Find Universities
                        </CardTitle>
                    </CardHeader>

                    <CardContent>
                        <form
                            onSubmit={handleSubmit(onSubmit)}
                            className="grid grid-cols-1 md:grid-cols-4 gap-4"
                        >
                            <Input placeholder="Search by name" {...register("search")} />

                            <Select onValueChange={(val) => setValue("country", val)}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select Country" />
                                </SelectTrigger>
                                <SelectContent className="w-80">
                                    {countries.map((country) => (
                                        <SelectItem key={country} value={country}>
                                            {country}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            <Input placeholder="City / Location" {...register("location")} />
                            <Input type="number" placeholder="Min Tuition" {...register("minTuition")} />
                            <Input type="number" placeholder="Max Tuition" {...register("maxTuition")} />
                            <Input type="number" placeholder="Min Ranking" {...register("minRanking")} />
                            <Input type="number" placeholder="Max Ranking" {...register("maxRanking")} />
                            <Input type="number" placeholder="Established Year" {...register("established")} />

                            <Button
                                type="submit"
                                className="bg-green-500 hover:bg-green-700 md:col-span-2"
                            >
                                Search
                            </Button>

                            <Button
                                type="button"
                                variant="outline"
                                onClick={handleReset}
                                className="md:col-span-2"
                            >
                                Reset
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                <div className="mt-10">
                    {loading && (
                        <p className="text-center text-green-500 text-2xl ">
                            Loading University....
                        </p>
                    )}

                    {!loading && searched && universities.length === 0 && (
                        <p className="text-center text-white bg-red-500 p-2 w-50  mx-auto rounded-full ">
                            No universities found.
                        </p>
                    )}

                    {!loading && universities.length > 0 && (
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {universities.map((uni) => (
                                <Card
                                    key={uni.id}
                                    className="hover:shadow-lg transition"
                                >
                                    <CardHeader>
                                        <CardTitle>{uni.name}</CardTitle>
                                        <p className="text-sm text-gray-500">
                                            {uni.country} | {uni.location}
                                        </p>
                                    </CardHeader>

                                    <CardContent className="space-y-2 text-sm">
                                        <p>Tuition: ${uni.tuitionFee}</p>
                                        <p>Ranking: {uni.ranking}</p>
                                        <p>Established: {uni.established}</p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
