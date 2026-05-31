import { NextRequest, NextResponse } from 'next/server';

const OLLAMA_API_URL = process.env.OLLAMA_API_URL || 'http://localhost:11434';
const MODEL = process.env.OLLAMA_MODEL || 'mistral';
let color = '';
let text = '';

export async function POST(request: NextRequest) {
  try {
    let { prompt } = await request.json();

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json(
        { error: 'Prompt is required and must be a string' },
        { status: 400 }
      );
    }
    prompt = prompt.trim() + `\n\n Respond with only a valid JSON object in this exact format, no explanation, no markdown:
    {"color": "#hexcode", "text": "vibe description here"}`;


    const response = await fetch(`${OLLAMA_API_URL}/api/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: MODEL,
        prompt,
        stream: false,
      }),
    });

    if (!response.ok) {
      throw new Error(`Ollama API error: ${response.statusText}`);
    }

    const data = await response.json();
    const parsed_response = JSON.parse(data.response);
    color = parsed_response.color;
    text = parsed_response.text;


    return NextResponse.json({
      success: true,
      color: color,
      text: text,
      model: data.model,
    });
  } catch (error) {
    console.error('Error calling Ollama API:', error);
    return NextResponse.json(
      { error: 'Failed to generate text from Ollama' },
      { status: 500 }
    );
  }
}
