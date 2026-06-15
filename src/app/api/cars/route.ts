import { NextRequest, NextResponse } from 'next/server'
import { cars } from '@/lib/data/cars'

let carsStore = [...cars]

export async function GET() {
  return NextResponse.json(carsStore)
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const newCar = {
    ...body,
    id: Date.now().toString(),
  }
  carsStore.push(newCar)
  return NextResponse.json(newCar, { status: 201 })
}
