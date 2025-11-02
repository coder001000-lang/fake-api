import { generateApiKey } from "@/lib/utils";
import { ApiKeyResponse } from "@/types/api";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name } = body;
    let apiKey: string;
    let keyExists = true;
    console.log('Generating API key with name:', name);
    do {
      apiKey = generateApiKey();
      const existing = await prisma.apiKey.findUnique({
        where: { key: apiKey },
      });
      keyExists = !!existing;
    } while (keyExists);
    console.log('Generated unique API key:', apiKey);
    const newApiKey = await prisma.apiKey.create({
      data: {
        key: apiKey,
        name: name || null,
      },
    });
    return NextResponse.json<ApiKeyResponse>({
      success: true,
      data: {
        apiKey: newApiKey.key,
        createdAt: newApiKey.createdAt.toISOString(),
      },
    });
  } catch (error) {
    return Response.json(
      {
        success: false,
        error: "failed to generate key",
      },
      { status: 500 }
    );
  }
}
