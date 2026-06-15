'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { LuPlus, LuPencil, LuTrash2 } from 'react-icons/lu'

export default function AdminCars() {
  const [cars, setCars] = useState<any[]>([])

  useEffect(() => {
    fetch('/api/cars').then(r => r.json()).then(setCars)
  }, [])

  const deleteCar = async (id: string) => {
    if (!confirm('Delete this car?')) return
    await fetch(`/api/cars/${id}`, { method: 'DELETE' })
    setCars(cars.filter((c: any) => c.id !== id))
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-[10px] tracking-widest text-gray-400 mb-1">MANAGE</p>
          <h2 className="text-3xl font-black text-[#1A1A1A]">All Cars</h2>
        </div>
        <Link
          href="/admin/cars/add"
          className="flex items-center gap-2 bg-[#1A1A1A] text-white text-sm px-5 py-2.5 rounded hover:bg-[#2563EB] transition-colors"
        >
          <LuPlus size={16} />
          Add New Car
        </Link>
      </div>

      <div className="bg-white border border-black/8 rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-[#F5F0E8]">
            <tr>
              {['Image', 'Car', 'Category', 'Price/Day', 'Status', 'Actions'].map(h => (
                <th key={h} className="text-left text-xs tracking-widest text-gray-400 px-6 py-3">{h.toUpperCase()}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {cars.map((car: any) => (
              <tr key={car.id} className="border-t border-black/5 hover:bg-[#F5F0E8]/30">
                <td className="px-6 py-3">
                  <div className="relative w-20 h-12 rounded overflow-hidden bg-gray-100">
                    <Image src={car.image} alt={car.name} fill className="object-cover object-center" />
                  </div>
                </td>
                <td className="px-6 py-3">
                  <p className="font-medium text-sm">{car.brand}</p>
                  <p className="text-xs text-gray-400">{car.name}</p>
                </td>
                <td className="px-6 py-3 text-sm text-gray-500">{car.category}</td>
                <td className="px-6 py-3 text-sm font-bold">${car.pricePerDay}</td>
                <td className="px-6 py-3">
                  <span className={`text-xs px-3 py-1 rounded-full
                    ${car.available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {car.available ? 'Available' : 'Unavailable'}
                  </span>
                </td>
                <td className="px-6 py-3">
                    <div className="flex items-center gap-3">
                    <Link href={`/admin/cars/${car.id}/edit`} className="text-xs text-[#2563EB] hover:underline flex items-center gap-1">
                      <LuPencil size={15} /> Edit
                    </Link>
                    <button onClick={() => deleteCar(car.id)} className="text-xs text-red-500 hover:underline flex items-center gap-1">
                      <LuTrash2 size={15} /> Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
