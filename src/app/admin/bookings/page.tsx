import { LuCalendar } from 'react-icons/lu'

export default function AdminBookings() {
  return (
    <div>
      <div className="mb-8">
        <p className="text-xs tracking-widest text-gray-400 mb-1">MANAGE</p>
        <h2 className="text-3xl font-black text-[#1A1A1A]">Bookings</h2>
      </div>
      <div className="bg-white border border-black/8 rounded-lg p-12 text-center">
        <LuCalendar size={48} className="mx-auto mb-4 text-gray-300" />
        <p className="text-gray-400 text-sm">Bookings will appear here once backend is connected.</p>
      </div>
    </div>
  )
}
