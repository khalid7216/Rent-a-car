'use client'
import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { LuImage, LuCheck, LuPencil, LuX } from 'react-icons/lu'

const categories = ['Luxury', 'SUV', 'Sedan', 'Economy', 'Supercar']
const transmissions = ['Automatic', 'Manual']
const fuelTypes = ['Petrol', 'Diesel', 'Electric', 'Hybrid']

export default function EditCar() {
  const router = useRouter()
  const params = useParams()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [previewUrl, setPreviewUrl] = useState('')
  const [urlError, setUrlError] = useState('')
  const [form, setForm] = useState({
    brand: '', name: '', category: 'Luxury', pricePerDay: '',
    seats: '', transmission: 'Automatic', fuelType: 'Petrol',
    year: '2024', image: '', available: true,
    rating: '4.8', reviews: '0', features: '',
  })

  useEffect(() => {
    fetch(`/api/cars/${params.id}`)
      .then(r => r.json())
      .then(car => {
        setForm({
          brand: car.brand,
          name: car.name,
          category: car.category,
          pricePerDay: String(car.pricePerDay),
          seats: String(car.seats),
          transmission: car.transmission,
          fuelType: car.fuelType,
          year: String(car.year),
          image: car.image,
          available: car.available,
          rating: String(car.rating),
          reviews: String(car.reviews),
          features: car.features.join(', '),
        })
        setPreviewUrl(car.image)
        setLoading(false)
      })
  }, [params.id])

  const handleImageUrl = (url: string) => {
    setForm(prev => ({ ...prev, image: url }))
    setUrlError('')
    if (url && !url.startsWith('http')) {
      setUrlError('Please enter a valid URL starting with http')
    }
    if (url && url.startsWith('http')) {
      setPreviewUrl(url)
    } else {
      setPreviewUrl('')
    }
  }

  const handleSubmit = async () => {
    if (!form.image) return alert('Please add an image URL first')
    setSaving(true)

    await fetch(`/api/cars/${params.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        pricePerDay: Number(form.pricePerDay),
        seats: Number(form.seats),
        year: Number(form.year),
        rating: Number(form.rating),
        reviews: Number(form.reviews),
        features: form.features.split(',').map((f: string) => f.trim()).filter(Boolean),
      }),
    })

    setSaving(false)
    router.push('/admin/cars')
  }

  const Field = ({ label, field, type = 'text', placeholder = '' }: any) => (
    <div>
      <label className="text-xs tracking-widest text-gray-400 block mb-2">{label.toUpperCase()}</label>
      <input
        type={type}
        placeholder={placeholder}
        value={(form as any)[field]}
        onChange={e => setForm(prev => ({ ...prev, [field]: e.target.value }))}
        className="w-full border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:border-[#2563EB] transition-colors rounded-lg"
      />
    </div>
  )

  if (loading) return <p className="text-gray-400">Loading car data...</p>

  return (
    <div className="max-w-3xl mt-2">
      <div className="mb-8">
        <p className="text-xs tracking-widest text-gray-400 mb-1">EDIT CAR</p>
        <h2 className="text-3xl font-black text-[#1A1A1A]">{form.brand} {form.name}</h2>
      </div>

      <div className="bg-white border border-black/8 rounded-lg p-8 space-y-6">
        {/* CAR IMAGE URL */}
        <div className="mb-6">
          <label className="text-xs tracking-widest text-gray-400 block mb-3">
            CAR IMAGE URL
          </label>

          <div className="flex gap-3 mb-4">
            <div className="relative flex-1">
              <input
                type="url"
                placeholder="https://res.cloudinary.com/your-cloud/image/upload/..."
                value={form.image}
                onChange={e => handleImageUrl(e.target.value)}
                className="w-full border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:border-[#2563EB] transition-colors rounded-lg pr-10"
              />
              {form.image && !urlError && (
                <LuCheck size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500" />
              )}
            </div>
          </div>

          {urlError && (
            <p className="text-xs text-red-500 mb-3 flex items-center gap-1">
              <LuX size={12} /> {urlError}
            </p>
          )}

          {previewUrl && !urlError ? (
            <div className="relative w-full h-56 rounded-lg overflow-hidden border border-black/8">
              <img
                src={previewUrl}
                alt="Car preview"
                className="w-full h-full object-cover object-center"
                onError={() => {
                  setUrlError('Could not load image — check the URL')
                  setPreviewUrl('')
                }}
              />
              <div className="absolute top-3 right-3 bg-green-500 text-white text-xs px-3 py-1.5 rounded-full flex items-center gap-1.5">
                <LuCheck size={12} />
                Image loaded
              </div>
            </div>
          ) : (
            <div className="w-full h-40 rounded-lg border-2 border-dashed border-black/10 bg-[#F5F0E8] flex flex-col items-center justify-center gap-2">
              <LuImage size={28} className="text-gray-300" />
              <p className="text-xs text-gray-400">Paste Cloudinary URL above to preview</p>
            </div>
          )}

          <p className="text-xs text-gray-400 mt-2 flex items-center gap-1.5">
            <LuImage size={12} />
            Go to Cloudinary Dashboard → Assets → copy image URL → paste above
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Brand" field="brand" placeholder="e.g. BMW" />
          <Field label="Model Name" field="name" placeholder="e.g. X5 M Competition" />
          <Field label="Price Per Day ($)" field="pricePerDay" type="number" placeholder="189" />
          <Field label="Seats" field="seats" type="number" placeholder="5" />
          <Field label="Year" field="year" type="number" placeholder="2024" />
          <Field label="Rating" field="rating" type="number" placeholder="4.8" />
        </div>

        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Category', field: 'category', options: categories },
            { label: 'Transmission', field: 'transmission', options: transmissions },
            { label: 'Fuel Type', field: 'fuelType', options: fuelTypes },
          ].map(({ label, field, options }) => (
            <div key={field}>
              <label className="text-xs tracking-widest text-gray-400 block mb-2">{label.toUpperCase()}</label>
              <select
                value={(form as any)[field]}
                onChange={e => setForm(prev => ({ ...prev, [field]: e.target.value }))}
                className="w-full border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:border-[#2563EB] rounded-lg"
              >
                {options.map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
          ))}
        </div>

        <div>
          <label className="text-xs tracking-widest text-gray-400 block mb-2">FEATURES (comma separated)</label>
          <textarea
            placeholder="Panoramic Roof, Leather Seats, Apple CarPlay, Heated Seats"
            value={form.features}
            onChange={e => setForm(prev => ({ ...prev, features: e.target.value }))}
            rows={3}
            className="w-full border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:border-[#2563EB] rounded-lg resize-none"
          />
        </div>

        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="available"
            checked={form.available}
            onChange={e => setForm(prev => ({ ...prev, available: e.target.checked }))}
            className="w-4 h-4 accent-[#2563EB]"
          />
          <label htmlFor="available" className="text-sm text-gray-600">Available for rent</label>
        </div>

        <button
          onClick={handleSubmit}
          disabled={saving}
          className="w-full bg-[#1A1A1A] text-white py-4 text-sm tracking-widest font-medium hover:bg-[#2563EB] transition-colors disabled:opacity-50"
        >
          {saving ? 'SAVING...' : <span className="flex items-center justify-center gap-2"><LuPencil size={16} /> UPDATE CAR</span>}
        </button>
      </div>
    </div>
  )
}
