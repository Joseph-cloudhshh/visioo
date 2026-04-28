import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

type RouteContext = { params: Promise<{ id: string }> }

export async function DELETE(_: NextRequest, { params }: RouteContext) {
  const { id } = await params
  try {
    await prisma.savedPrompt.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }
}

export async function PATCH(req: NextRequest, { params }: RouteContext) {
  const { id } = await params
  try {
    const body = await req.json()
    const updated = await prisma.savedPrompt.update({
      where: { id },
      data: body,
    })
    return NextResponse.json({ prompt: updated })
  } catch {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }
}
