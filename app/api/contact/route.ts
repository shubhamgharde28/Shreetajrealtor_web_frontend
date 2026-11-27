import { NextRequest, NextResponse } from 'next/server'

// Use local Django backend for contact inquiries
const CONTACT_API_URL = process.env.NEXT_PUBLIC_API_URL ? `${process.env.NEXT_PUBLIC_API_URL}/inquiries/` : 'https://shubhamgharde28.pythonanywhere.com/api/inquiries/'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const response = await fetch(CONTACT_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    })

    const data = await response.json().catch(() => ({}))

    if (!response.ok) {
      return NextResponse.json(
        { error: 'Failed to submit contact form', details: data },
        { status: response.status }
      )
    }

    return NextResponse.json({ success: true, data })
  } catch (error) {
    console.error('Contact API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
