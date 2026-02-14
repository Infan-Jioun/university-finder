import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { University } from "@/app/models/University";

export async function GET(req: NextRequest) {
    try {
        await connectToDatabase();

        const { searchParams } = new URL(req.url);

        if (searchParams.has("countries")) {
            const countries = await University.distinct("country");
            return NextResponse.json(countries);
        }

        const filters: any = {};

        // Search by name or location
        if (searchParams.has("search")) {
            const search = searchParams.get("search")!;
            filters.$or = [
                { name: { $regex: search, $options: "i" } },
                { location: { $regex: search, $options: "i" } },
            ];
        }

        // Country filter
        if (searchParams.has("country")) {
            filters.country = searchParams.get("country");
        }

        // Location filter (city/state)
        if (searchParams.has("location")) {
            filters.location = { $regex: searchParams.get("location")!, $options: "i" };
        }

        // Tuition fee filters
        if (searchParams.has("minFee") || searchParams.has("maxFee")) {
            filters.tuitionFee = {};
            if (searchParams.has("minFee")) filters.tuitionFee.$gte = Number(searchParams.get("minFee"));
            if (searchParams.has("maxFee")) filters.tuitionFee.$lte = Number(searchParams.get("maxFee"));
        }

        // Ranking filters
        if (searchParams.has("minRanking") || searchParams.has("maxRanking")) {
            filters.ranking = {};
            if (searchParams.has("minRanking")) filters.ranking.$gte = Number(searchParams.get("minRanking"));
            if (searchParams.has("maxRanking")) filters.ranking.$lte = Number(searchParams.get("maxRanking"));
        }

        // Established year
        if (searchParams.has("established")) {
            filters.established = Number(searchParams.get("established"));
        }

        const universities = await University.find(filters).sort({ ranking: 1 }).lean();
        return NextResponse.json(universities);
    } catch (error) {
        console.error("Error fetching universities:", error);
        return NextResponse.json({ error: "Failed to fetch universities" }, { status: 500 });
    }
}