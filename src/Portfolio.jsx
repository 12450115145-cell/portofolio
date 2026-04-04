export default function App() {
  const educationData = [
    { level: "Perguruan Tinggi", school: "UIN Suska Riau" },
    { level: "SMK", school: "SMK Negeri 2 Pekanbaru" },
    { level: "SMP", school: "SMP Negeri 1 Siak Hulu" },
    { level: "SD", school: "SDN 018 Kubang Jaya" },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-5xl mx-auto">
        {/* Profile Section */}
        <div className="mb-16">
          <h1 className="text-4xl font-bold mb-12">Profil Saya</h1>
          
          <div className="flex gap-8 mb-12">
            {/* Profile Photo */}
            <div className="flex-shrink-0">
              <div className="w-40 h-40 rounded-full bg-gray-700 border-4 border-cyan-400 overflow-hidden">
                <img 
                  src="/foto2.jpeg" 
                  alt="Profile" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Profile Info */}
            <div className="flex-1 flex items-center">
              <div className="grid grid-cols-2 gap-8 w-full">
                <div>
                  <p className="text-lg text-gray-300">
                    <span className="font-bold text-white">Nama:</span> Mahendra Syafitra
                  </p>
                  <p className="text-lg text-gray-300 mt-4">
                    <span className="font-bold text-white">NIM:</span> 12450115145
                  </p>
                  <p className="text-lg text-gray-300 mt-4">
                    <span className="font-bold text-white">Status:</span> Mahasiswa UIN Suska Riau
                  </p>
                </div>

                {/* Contact Info */}
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl">📧</span>
                    <div>
                      <p className="text-sm text-gray-400">Email:</p>
                      <a 
                        href="mailto:dra041111@gmail.com"
                        className="text-cyan-400 font-semibold hover:text-cyan-300 transition-colors"
                      >
                        dra041111@gmail.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl">📷</span>
                    <div>
                      <p className="text-sm text-gray-400">Instagram:</p>
                      <a 
                        href="https://www.instagram.com/mahendrasyafitraa?igsh=NmpvODFsNzRqeHls" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-cyan-400 font-semibold hover:text-cyan-300 transition-colors"
                      >
                        @mahendrasyafitra
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">💬</span>
                    <div>
                      <p className="text-sm text-gray-400">WhatsApp:</p>
                      <a 
                        href="https://wa.me/6289541408384" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-cyan-400 font-semibold hover:text-cyan-300 transition-colors"
                      >
                        0895414080384
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Education Section */}
        <div>
          <h2 className="text-3xl font-bold mb-8">Riwayat Pendidikan</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-cyan-400 text-gray-900">
                  <th className="px-8 py-4 text-left font-bold text-lg">Jenjang</th>
                  <th className="px-8 py-4 text-left font-bold text-lg">Nama Sekolah/Instansi</th>
                </tr>
              </thead>
              <tbody>
                {educationData.map((item, index) => (
                  <tr 
                    key={index}
                    className={index % 2 === 0 ? "bg-gray-800" : "bg-gray-750"}
                  >
                    <td className="px-8 py-4 text-gray-300">{item.level}</td>
                    <td className="px-8 py-4 text-gray-300">{item.school}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}