import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/validations";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = enquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    // Ready for Supabase PostgreSQL & Resend integration when env vars are configured.
    // Returns 201 Created with the validated enquiry payload summary.
    return NextResponse.json(
      {
        success: true,
        message: "Enquiry received. Our team will reach out shortly.",
        enquiry: {
          ...parsed.data,
          status: "new",
          created_at: new Date().toISOString(),
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload" },
      { status: 400 }
    );
  }
}
