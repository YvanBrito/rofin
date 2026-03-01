import { auth } from '@/auth'
import { NextRequest, NextResponse } from 'next/server'

export async function GET() {
  const session = await auth()
  const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/paymentmode`

  if (!session || !session.user) {
    return NextResponse.json({ message: 'Não autenticado' }, { status: 401 })
  }

  const userToken = session.accessToken

  if (!userToken) {
    return NextResponse.json(
      { error: 'Token de autorização não fornecido' },
      { status: 401 },
    )
  }

  try {
    const response = await fetch(API_URL, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + userToken,
      },
    })

    if (!response.ok) {
      return response
    }

    const data = await response.json()

    return NextResponse.json(data)
  } catch (error) {
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 },
    )
  }
}

export async function POST(req: NextRequest) {
  const session = await auth()
  const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/category`

  if (!session || !session.user) {
    return NextResponse.json({ message: 'Não autenticado' }, { status: 401 })
  }

  const userToken = session.accessToken

  if (!userToken) {
    return NextResponse.json(
      { error: 'Token de autorização não fornecido' },
      { status: 401 },
    )
  }

  try {
    const body = await req.json()
    const response = await fetch(API_URL, {
      method: 'POST',
      body: JSON.stringify({ name: body.newCategory, type: body.type }),
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + userToken,
      },
    })

    if (!response.ok) {
      return response
    }

    const data = await response.json()

    return NextResponse.json(data)
  } catch (error) {
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 },
    )
  }
}
