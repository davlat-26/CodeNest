export const POST = async (request: Request) => {
  try {
    const data = await request.json()
    const { name, email, message } = data

    if (!name || !email || !message) {
      return Response.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Store in localStorage (for demo - in production use a database)
    const messages = JSON.parse(
      typeof window !== 'undefined' 
        ? localStorage.getItem('portfolioMessages') || '[]'
        : '[]'
    )

    const newMessage = {
      id: Date.now(),
      name,
      email,
      message,
      timestamp: new Date().toISOString(),
      read: false,
    }

    // For now, return success - in production connect to database
    return Response.json({ success: true, message: newMessage })
  } catch (error) {
    return Response.json(
      { error: 'Failed to save message' },
      { status: 500 }
    )
  }
}

export const GET = async () => {
  try {
    // Return stored messages
    const messages = typeof window !== 'undefined'
      ? JSON.parse(localStorage.getItem('portfolioMessages') || '[]')
      : []

    return Response.json({ messages })
  } catch (error) {
    return Response.json({ messages: [] })
  }
}
