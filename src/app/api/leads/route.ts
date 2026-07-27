import { NextResponse } from "next/server";
import { quoteFormSchema } from "@/lib/validation/quoteSchema";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Server-side Zod validation
    const parsedData = quoteFormSchema.parse(body);

    // Logging parsed lead on server side
    console.log("[Taxi Green API Lead Received]:", {
      timestamp: new Date().toISOString(),
      lead: parsedData,
    });

    return NextResponse.json({
      success: true,
      message: "Lead registrado exitosamente en servidor.",
      leadId: `lead_${Date.now()}`,
      data: parsedData,
    });
  } catch (error: unknown) {
    console.error("[Taxi Green API Lead Error]:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Error de validación en datos recibidos.",
        details: error instanceof Error ? error.message : "Error desconocido",
      },
      { status: 400 }
    );
  }
}
