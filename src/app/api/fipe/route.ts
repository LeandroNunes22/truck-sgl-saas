import { NextRequest, NextResponse } from "next/server";

// Base URL oficial da FIPE (conforme documentação)
const FIPE_BASE_URL = "http://veiculos.fipe.org.br/api/veiculos";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { endpoint, ...params } = body;

    if (!endpoint) {
      return NextResponse.json({ error: "Endpoint obrigatório" }, { status: 400 });
    }

    // A API da FIPE exige estes headers específicos
    const headers = {
      "Content-Type": "application/json",
      "Referer": "http://veiculos.fipe.org.br",
      "Host": "veiculos.fipe.org.br"
    };

    const response = await fetch(`${FIPE_BASE_URL}/${endpoint}`, {
      method: "POST",
      headers: headers,
      body: JSON.stringify(params),
    });

    if (!response.ok) {
      throw new Error(`FIPE API Error: ${response.status}`);
    }

    const data = await response.json();
    return NextResponse.json(data);

  } catch (error: any) {
    console.error("Erro no Proxy FIPE:", error);
    return NextResponse.json({ error: "Erro ao consultar FIPE" }, { status: 500 });
  }
}
