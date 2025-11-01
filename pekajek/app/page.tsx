"use client";

import { useState } from "react";

type ServiceType = "ride" | "car" | "mobil" | "bis" | null;

export default function Home() {
  const [selectedService, setSelectedService] = useState<ServiceType>(null);
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [showBooking, setShowBooking] = useState(false);

  const services = [
    {
      id: "ride" as ServiceType,
      name: "Go Ride",
      description: "Ojek motor untuk perjalanan cepat",
      price: "Mulai dari Rp 5.000",
      capacity: "1 penumpang",
      emoji: "🏍️",
    },
    {
      id: "car" as ServiceType,
      name: "Go Car",
      description: "Mobil pribadi untuk kenyamanan",
      price: "Mulai dari Rp 15.000",
      capacity: "1-4 penumpang",
      emoji: "🚗",
    },
    {
      id: "mobil" as ServiceType,
      name: "Go Mobil",
      description: "Mobil keluarga untuk grup",
      price: "Mulai dari Rp 25.000",
      capacity: "1-6 penumpang",
      emoji: "🚙",
    },
    {
      id: "bis" as ServiceType,
      name: "Go Bis",
      description: "Bus untuk rombongan besar",
      price: "Mulai dari Rp 100.000",
      capacity: "10-30 penumpang",
      emoji: "🚌",
    },
  ];

  const handleServiceSelect = (serviceId: ServiceType) => {
    setSelectedService(serviceId);
    setShowBooking(true);
  };

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (pickup && destination && selectedService) {
      const service = services.find((s) => s.id === selectedService);
      alert(
        `Pemesanan berhasil!\n\nLayanan: ${service?.name}\nLokasi Jemput: ${pickup}\nTujuan: ${destination}\n\nDriver akan segera menghubungi Anda!`
      );
      setPickup("");
      setDestination("");
      setSelectedService(null);
      setShowBooking(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="text-3xl">🛵</div>
              <h1 className="text-2xl font-bold text-green-600">Pekajek</h1>
            </div>
            <nav className="hidden md:flex space-x-6">
              <a href="#layanan" className="text-gray-700 hover:text-green-600 transition-colors">
                Layanan
              </a>
              <a href="#tentang" className="text-gray-700 hover:text-green-600 transition-colors">
                Tentang
              </a>
              <a href="#kontak" className="text-gray-700 hover:text-green-600 transition-colors">
                Kontak
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Transportasi Online Terpercaya
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Nikmati perjalanan nyaman dengan berbagai pilihan kendaraan sesuai kebutuhan Anda
          </p>
        </div>

        {/* Services Grid */}
        <div id="layanan" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {services.map((service) => (
            <div
              key={service.id}
              className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1 ${
                selectedService === service.id ? "ring-4 ring-green-500" : ""
              }`}
              onClick={() => handleServiceSelect(service.id)}
            >
              <div className="text-5xl mb-4">{service.emoji}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{service.name}</h3>
              <p className="text-gray-600 mb-3 text-sm">{service.description}</p>
              <div className="space-y-1">
                <p className="text-green-600 font-semibold">{service.price}</p>
                <p className="text-gray-500 text-sm">{service.capacity}</p>
              </div>
              <button
                className="mt-4 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors font-medium"
                onClick={(e) => {
                  e.stopPropagation();
                  handleServiceSelect(service.id);
                }}
              >
                Pesan Sekarang
              </button>
            </div>
          ))}
        </div>

        {/* Booking Form */}
        {showBooking && selectedService && (
          <div className="bg-white rounded-2xl p-8 shadow-xl max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Pesan {services.find((s) => s.id === selectedService)?.name}
            </h3>
            <form onSubmit={handleBooking} className="space-y-4">
              <div>
                <label htmlFor="pickup" className="block text-sm font-medium text-gray-700 mb-2">
                  Lokasi Jemput
                </label>
                <input
                  type="text"
                  id="pickup"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  placeholder="Masukkan lokasi penjemputan"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                  required
                />
              </div>
              <div>
                <label htmlFor="destination" className="block text-sm font-medium text-gray-700 mb-2">
                  Tujuan
                </label>
                <input
                  type="text"
                  id="destination"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Masukkan lokasi tujuan"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                  required
                />
              </div>
              <div className="flex space-x-4">
                <button
                  type="submit"
                  className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors font-medium"
                >
                  Konfirmasi Pesanan
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowBooking(false);
                    setSelectedService(null);
                    setPickup("");
                    setDestination("");
                  }}
                  className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-300 transition-colors font-medium"
                >
                  Batal
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Features Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-4xl mb-3">⚡</div>
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Cepat & Aman</h4>
            <p className="text-gray-600">Driver profesional dan berpengalaman</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-3">💰</div>
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Harga Terjangkau</h4>
            <p className="text-gray-600">Tarif transparan tanpa biaya tersembunyi</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-3">📱</div>
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Mudah Digunakan</h4>
            <p className="text-gray-600">Pesan dengan mudah kapan saja, dimana saja</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="text-2xl">🛵</div>
                <h3 className="text-xl font-bold">Pekajek</h3>
              </div>
              <p className="text-gray-400">
                Layanan transportasi online terpercaya untuk perjalanan Anda
              </p>
            </div>
            <div id="tentang">
              <h4 className="text-lg font-semibold mb-4">Tentang Kami</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Tentang Pekajek</li>
                <li>Karir</li>
                <li>Blog</li>
              </ul>
            </div>
            <div id="kontak">
              <h4 className="text-lg font-semibold mb-4">Kontak</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Email: info@pekajek.com</li>
                <li>Telepon: 0800-123-4567</li>
                <li>WhatsApp: 0812-3456-7890</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Pekajek. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
