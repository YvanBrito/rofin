import { auth } from '@/auth'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const session = await auth()
  const { searchParams } = new URL(request.url)
  const tipo = searchParams.get('tipo')

  const today: Date = new Date()
  const month: number = today.getMonth() + 1

  const API_URL = `${
    process.env.NEXT_PUBLIC_API_URL
  }/dashboard/category-pie-chart?tipo=${tipo}&dataInicio=${today.getFullYear()}-${
    month > 9 ? month : '0' + month
  }-01T00:00&dataFim=${today.getFullYear()}-${
    month > 9 ? month : '0' + month
  }-${today.getDate()}T23:59`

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
