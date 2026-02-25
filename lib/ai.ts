export type Message = {
    role: 'user' | 'assistant' | 'system'
    content: string
}

export async function chatCompletion(messages: Message[], options: { stream?: boolean } = {}) {
    const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            messages,
            stream: options.stream,
        }),
    })

    if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || 'Failed to fetch AI response')
    }

    if (options.stream) {
        return response.body
    }

    return response.json()
}
