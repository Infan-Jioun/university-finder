import mongoose, { Schema, Document, Model } from "mongoose";

export interface IUniversity extends Document {
    name: string;
    country: string;
    location: string;
    tuitionFee: number;
    ranking: number;
    established: number;
}

const UniversitySchema: Schema<IUniversity> = new Schema({
     name: { type: String, required: true },
    country: { type: String, required: true },
    location: { type: String, required: true },
    tuitionFee: { type: Number, required: true },
    ranking: { type: Number, required: true },
    established: { type: Number, required: true },
});

export const University: Model<IUniversity> = mongoose.models.University || mongoose.model<IUniversity>("University", UniversitySchema);
