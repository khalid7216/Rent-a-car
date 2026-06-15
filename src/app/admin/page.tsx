import { cars } from '@/lib/data/cars'

export default function AdminDashboard() {
  const total = cars.length
  const available = cars.filter(c => c.available).length
  const categories = Array.from(new Set(cars.map(c => c.category))).length
  const avgPrice = Math.round(cars.reduce((a, c) => a + c.pricePerDay, 0) / total)

  const stats = [
    { label: 'Total Cars', value: total, color: 'bg-[#2563EB]' },
    { label: 'Available Now', value: available, color: 'bg-green-600' },
    { label: 'Categories', value: categories, color: 'bg-purple-600' },
    { label: 'Avg Price/Day', value: `$${avgPrice}`, color: 'bg-amber-600' },
  ]

  return (
    <div>
      <div className="mb-8">
        <p className="text-xs tracking-widest text-gray-400 mb-1">OVERVIEW</p>
        <h2 className="text-3xl font-black text-[#1A1A1A]">Dashboard</h2>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-10">
        {stats.map(stat => (
          <div key={stat.label} className="bg-white border border-black/8 p-6 rounded-lg">
            <p className="text-xs tracking-widest text-gray-400 mb-2">{stat.label.toUpperCase()}</p>
            <p className="text-4xl font-black text-[#1A1A1A]">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white border border-black/8 rounded-lg overflow-hidden">
        <div className="p-6 border-b border-black/5">
          <h3 className="font-bold text-[#1A1A1A]">Recent Cars</h3>
        </div>
        <table className="w-full">
          <thead className="bg-[#F5F0E8]">
            <tr>
              {['Car', 'Category', 'Price/Day', 'Status'].map(h => (
                <th key={h} className="text-left text-xs tracking-widest text-gray-400 px-6 py-3">{h.toUpperCase()}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {cars.slice(0, 6).map(car => (
              <tr key={car.id} className="border-t border-black/5 hover:bg-[#F5F0E8]/50">
                <td className="px-6 py-4">
                  <p className="font-medium text-sm">{car.brand} {car.name}</p>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">{car.category}</td>
                <td className="px-6 py-4 text-sm font-bold">${car.pricePerDay}</td>
                <td className="px-6 py-4">
                  <span className={`text-xs px-3 py-1 rounded-full font-medium
                    ${car.available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {car.available ? 'Available' : 'Unavailable'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
