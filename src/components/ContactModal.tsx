import React, { useState } from 'react';
import { ContactFormData } from '../types';
import { X, Send, CheckCircle2, Sprout } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: 'Kolaborasi Kebun Sekolah',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1000);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      email: '',
      subject: 'Kolaborasi Kebun Sekolah',
      message: ''
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-[#061b0e]/60 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#e3e3de] relative animate-scaleUp">
        {/* Close Button */}
        <button
          onClick={resetAndClose}
          className="absolute top-4 right-4 text-[#737973] hover:text-[#061b0e] p-1.5 rounded-full hover:bg-[#f5f4ef] transition-colors cursor-pointer"
        >
          <X size={20} />
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 bg-[#b5f47c]/40 text-[#396a00] rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 size={36} />
            </div>
            <h3 className="font-headline-md text-2xl text-[#061b0e]">
              Pesan Terkirim!
            </h3>
            <p className="text-[#434843] text-sm max-w-xs mx-auto">
              Terima kasih, <strong className="text-[#061b0e]">{formData.name}</strong>. Zalifa telah menerima pesan Anda dan akan merespon secepatnya.
            </p>
            <button
              onClick={resetAndClose}
              className="bg-[#061b0e] text-white px-6 py-2.5 rounded-full font-label-md text-xs hover:opacity-90 transition-opacity cursor-pointer mt-4"
            >
              Kembali ke Portfolio
            </button>
          </div>
        ) : (
          <div>
            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-[#b5f47c]/30 flex items-center justify-center text-[#3b6f00]">
                <Sprout size={20} />
              </div>
              <div>
                <h3 className="font-headline-md text-2xl text-[#061b0e]">Hubungi Zalifa</h3>
                <p className="text-xs text-[#737973]">Kirim pesan untuk diskusi agritech, riset, atau kolaborasi.</p>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-label-md text-[#061b0e] uppercase mb-1">
                  Nama Lengkap *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Masukkan nama Anda"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#faf9f4] border border-[#e3e3de] rounded-xl px-4 py-2.5 text-sm text-[#061b0e] focus:outline-none focus:border-[#396a00] focus:ring-1 focus:ring-[#396a00] transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-label-md text-[#061b0e] uppercase mb-1">
                  Alamat Email *
                </label>
                <input
                  type="email"
                  required
                  placeholder="contoh@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[#faf9f4] border border-[#e3e3de] rounded-xl px-4 py-2.5 text-sm text-[#061b0e] focus:outline-none focus:border-[#396a00] focus:ring-1 focus:ring-[#396a00] transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-label-md text-[#061b0e] uppercase mb-1">
                  Topik Perbincangan
                </label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full bg-[#faf9f4] border border-[#e3e3de] rounded-xl px-4 py-2.5 text-sm text-[#061b0e] focus:outline-none focus:border-[#396a00] transition-colors"
                >
                  <option value="Kolaborasi Kebun Sekolah">Kolaborasi Kebun Sekolah</option>
                  <option value="Diskusi Hidroponik & IoT">Diskusi Hidroponik & IoT</option>
                  <option value="Eksperimen Pupuk Organik">Eksperimen Pupuk Organik</option>
                  <option value="Pertanyaan Umum">Pertanyaan Umum</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-label-md text-[#061b0e] uppercase mb-1">
                  Pesan Anda *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tuliskan gagasan, pertanyaan, atau tanggapan Anda..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-[#faf9f4] border border-[#e3e3de] rounded-xl px-4 py-2.5 text-sm text-[#061b0e] focus:outline-none focus:border-[#396a00] focus:ring-1 focus:ring-[#396a00] transition-colors resize-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-5 py-2.5 rounded-full text-xs font-label-md text-[#737973] hover:bg-[#faf9f4] transition-colors cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 bg-[#061b0e] hover:bg-[#396a00] text-white px-6 py-2.5 rounded-full text-xs font-label-md transition-all cursor-pointer disabled:opacity-50"
                >
                  <Send size={14} />
                  {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
