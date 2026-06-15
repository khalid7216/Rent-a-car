import { NextRequest, NextResponse } from 'next/server'
import { cars } from '@/lib/data/cars'

let carsStore = [...cars]

export async function GET(_: NextRequest, { params }: { params: { id: string } }) {
  const car = carsStore.find(c => c.id === params.id)
  if (!car) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(car)
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const body = await req.json()
  carsStore = carsStore.map(c => c.id === params.id ? { ...c, ...body } : c)
  return NextResponse.json(carsStore.find(c => c.id === params.id))
}

export async function DELETE(_: NextRequest, { params }: { params: { id: string } }) {
  carsStore = carsStore.filter(c => c.id !== params.id)
  return NextResponse.json({ success: true })
}
