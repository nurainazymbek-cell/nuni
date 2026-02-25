import { NextResponse } from 'next/server'

export async function POST(req: Request) {
    try {
        const { messages, stream } = await req.json()

        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
                'HTTP-Referer': 'https://nateya.ai', // Optional, for OpenRouter analytics
                'X-Title': 'Nateya Academy', // Optional
            },
            body: JSON.stringify({
                model: 'google/gemini-2.0-flash-001',
                messages,
                stream,
            }),
        })

        if (!response.ok) {
            const error = await response.json()
            return NextResponse.json({ message: error.error?.message || 'OpenRouter API error' }, { status: response.status })
        }

        if (stream) {
            // Handle streaming response
            return new Response(response.body, {
                headers: {
                    'Content-Type': 'text/event-stream',
                    'Cache-Control': 'no-cache',
                    'Connection': 'keep-alive',
                },
            })
        }

        const data = await response.json()
        return NextResponse.json(data)
    } catch (error: any) {
        console.error('AI Route Error:', error)
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 })
    }
}
