import { getOrderById } from "@/lib/data/order";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        // Lightweight query
        await getOrderById("1");

        return NextResponse.json({
            status: "ok",
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
        return NextResponse.json(
            {
                status: "error",
                error: String(error),
            },
            { status: 500 }
        );
    }
}