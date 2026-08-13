import React, { useState } from 'react';
import { Sprout, Droplets, Sun, Activity, Calculator, Check } from 'lucide-react';

interface CropProfile {
  id: string;
  name: string;
  phTarget: string;
  ppmTarget: number;
  harvestDays: number;
  abMixPerLiter: number; // ml per liter of water
  waterFrequency: string;
}

const CROPS: CropProfile[] = [
  {
    id: 'selada',
    name: 'Selada Hidroponik (Lettuce)',
    phTarget: '5.8 - 6.4',
    ppmTarget: 700,
    harvestDays: 35,
    abMixPerLiter: 5,
    waterFrequency: 'Sirkulasi NFT Kontinu'
  },
  {
    id: 'cabai',
    name: 'Cabai Rawit Organik',
    phTarget: '6.0 - 6.8',
    ppmTarget: 1200,
    harvestDays: 75,
    abMixPerLiter: 7.5,
    waterFrequency: 'Penyiraman 2x Sehari'
  },
  {
    id: 'pakcoy',
    name: 'Pakcoy (Bok Choy)',
    phTarget: '6.0 - 7.0',
    ppmTarget: 1050,
    harvestDays: 30,
    abMixPerLiter: 6,
    waterFrequency: 'Sirkulasi DFT Kontinu'
  },
  {
    id: 'bayam',
    name: 'Bayam Merah/Hijau',
    phTarget: '6.0 - 6.5',
    ppmTarget: 800,
    harvestDays: 25,
    abMixPerLiter: 5.5,
    waterFrequency: 'Penyiraman Pagi & Sore'
  }
];

export const InteractiveWidget: React.FC = () => {
  const [selectedCrop, setSelectedCrop] = useState<CropProfile>(CROPS[0]);
  const [waterVolume, setWaterVolume] = useState<number>(10); // Liters
  const [moistureValue, setMoistureValue] = useState<number>(68); // %
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  const calculatedStockA = (selectedCrop.abMixPerLiter * waterVolume).toFixed(1);
  const calculatedStockB = (selectedCrop.abMixPerLiter * waterVolume).toFixed(1);

  const simulateIrrigation = () => {
    setIsSimulating(true);
    let count = 0;
    const interval = setInterval(() => {
      count++;
      setMoistureValue((prev) => Math.min(prev + 3, 88));
      if (count >= 7) {
        clearInterval(interval);
        setIsSimulating(false);
      }
    }, 200);
  };

  return (
    <section className="flex flex-col gap-8 pt-8" id="tools">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="material-symbols-outlined text-[#396a00]">sensors</span>
          <span className="text-xs font-label-md text-[#396a00] uppercase tracking-wider">Interaktif Agritech</span>
        </div>
        <h2 className="font-headline-lg text-[32px] md:text-[40px] text-[#061b0e]">
          Simulasi Nutrisi & IoT Kebun
        </h2>
        <p className="text-[#434843] text-sm md:text-base mt-1 max-w-2xl">
          Eksperimen mini buatan Zalifa untuk menghitung formulasi pupuk AB Mix dan memantau status sensor kelembaban tanaman secara real-time.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white rounded-2xl p-6 md:p-8 border border-[#e3e3de]/80 shadow-[0_4px_20px_rgba(6,27,14,0.05)]">
        {/* Left: Crop Selector */}
        <div className="lg:col-span-5 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#e3e3de] pb-6 lg:pb-0 lg:pr-8">
          <div>
            <h3 className="text-sm font-label-md text-[#061b0e] uppercase tracking-wider mb-4 flex items-center gap-2">
              <Sprout size={18} className="text-[#396a00]" /> 1. Pilih Jenis Tanaman:
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {CROPS.map((crop) => {
                const isSelected = crop.id === selectedCrop.id;
                return (
                  <button
                    key={crop.id}
                    onClick={() => setSelectedCrop(crop)}
                    className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'bg-[#b5f47c]/20 border-[#396a00] text-[#061b0e] shadow-sm'
                        : 'bg-[#faf9f4] border-[#e3e3de] text-[#434843] hover:border-[#396a00]/40'
                    }`}
                  >
                    <div className="font-semibold text-sm flex items-center justify-between">
                      <span>{crop.name}</span>
                      {isSelected && <Check size={16} className="text-[#396a00]" />}
                    </div>
                    <div className="text-xs text-[#737973] mt-2">
                      Target PPM: <span className="font-semibold text-[#061b0e]">{crop.ppmTarget}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Target Parameters summary */}
          <div className="bg-[#faf9f4] p-4 rounded-xl border border-[#e3e3de]">
            <h4 className="text-xs font-label-md text-[#061b0e] mb-3 uppercase tracking-wider">
              Parameter Optimal ({selectedCrop.name.split(' ')[0]}):
            </h4>
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="bg-white p-2.5 rounded-lg border border-[#e3e3de]">
                <span className="text-[#737973] block text-[10px]">pH Ideal</span>
                <span className="font-semibold text-[#061b0e] text-sm">{selectedCrop.phTarget}</span>
              </div>
              <div className="bg-white p-2.5 rounded-lg border border-[#e3e3de]">
                <span className="text-[#737973] block text-[10px]">PPM Nutrisi</span>
                <span className="font-semibold text-[#396a00] text-sm">{selectedCrop.ppmTarget}</span>
              </div>
              <div className="bg-white p-2.5 rounded-lg border border-[#e3e3de]">
                <span className="text-[#737973] block text-[10px]">Estimasi Panen</span>
                <span className="font-semibold text-[#061b0e] text-sm">{selectedCrop.harvestDays} Hari</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: AB Mix Calculator & IoT Status */}
        <div className="lg:col-span-7 flex flex-col justify-between lg:pl-2">
          {/* AB Mix Calculator */}
          <div className="mb-6">
            <h3 className="text-sm font-label-md text-[#061b0e] uppercase tracking-wider mb-4 flex items-center gap-2">
              <Calculator size={18} className="text-[#396a00]" /> 2. Kalkulator Takaran Nutrisi AB Mix:
            </h3>

            {/* Slider */}
            <div className="mb-4 bg-[#faf9f4] p-4 rounded-xl border border-[#e3e3de]">
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-label-md text-[#061b0e]">
                  Volume Air Tandon:
                </label>
                <span className="text-sm font-bold text-[#396a00] bg-[#b5f47c]/30 px-3 py-0.5 rounded-full border border-[#b5f47c]">
                  {waterVolume} Liter
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="50"
                value={waterVolume}
                onChange={(e) => setWaterVolume(Number(e.target.value))}
                className="w-full accent-[#396a00] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-[#737973] mt-1">
                <span>1 Liter (Sistem Kecil)</span>
                <span>25 Liter</span>
                <span>50 Liter (Sistem Kebun)</span>
              </div>
            </div>

            {/* Output dose cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#061b0e] text-white p-4 rounded-xl flex flex-col justify-between">
                <span className="text-xs text-[#819986] font-label-md uppercase">Pekatan Pekat A</span>
                <div className="text-2xl font-bold font-headline-md my-1 text-[#b5f47c]">
                  {calculatedStockA} <span className="text-xs font-normal text-white">ml</span>
                </div>
                <span className="text-[10px] text-[#819986]">Dilarutkan ke {waterVolume}L air</span>
              </div>

              <div className="bg-[#061b0e] text-white p-4 rounded-xl flex flex-col justify-between">
                <span className="text-xs text-[#819986] font-label-md uppercase">Pekatan Pekat B</span>
                <div className="text-2xl font-bold font-headline-md my-1 text-[#b5f47c]">
                  {calculatedStockB} <span className="text-xs font-normal text-white">ml</span>
                </div>
                <span className="text-[10px] text-[#819986]">Dilarutkan setelah Pekat A rata</span>
              </div>
            </div>
          </div>

          {/* IoT Sensor Monitor */}
          <div className="pt-4 border-t border-[#e3e3de]">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-label-md text-[#061b0e] uppercase tracking-wider flex items-center gap-2">
                <Activity size={18} className="text-[#396a00]" /> 3. Telemetri Sensor IoT (ESP32 Live):
              </h3>
              <button
                onClick={simulateIrrigation}
                disabled={isSimulating}
                className="inline-flex items-center gap-1.5 bg-[#396a00] hover:bg-[#061b0e] text-white px-3 py-1.5 rounded-full text-xs font-label-md transition-all cursor-pointer disabled:opacity-50"
              >
                <Droplets size={12} />
                {isSimulating ? 'Menyiram...' : 'Simulasi Penyiraman'}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="bg-[#faf9f4] p-3 rounded-xl border border-[#e3e3de] flex items-center gap-3">
                <div className="p-2 rounded-lg bg-[#b5f47c]/30 text-[#3b6f00]">
                  <Droplets size={20} />
                </div>
                <div>
                  <div className="text-[10px] text-[#737973] font-medium">Kelembaban</div>
                  <div className="text-sm font-bold text-[#061b0e]">{moistureValue}%</div>
                </div>
              </div>

              <div className="bg-[#faf9f4] p-3 rounded-xl border border-[#e3e3de] flex items-center gap-3">
                <div className="p-2 rounded-lg bg-[#b5f47c]/30 text-[#3b6f00]">
                  <Sun size={20} />
                </div>
                <div>
                  <div className="text-[10px] text-[#737973] font-medium">Suhu Kebun</div>
                  <div className="text-sm font-bold text-[#061b0e]">27.4°C</div>
                </div>
              </div>

              <div className="bg-[#faf9f4] p-3 rounded-xl border border-[#e3e3de] flex items-center gap-3">
                <div className="p-2 rounded-lg bg-[#b5f47c]/30 text-[#3b6f00]">
                  <Activity size={20} />
                </div>
                <div>
                  <div className="text-[10px] text-[#737973] font-medium">Status Pompa</div>
                  <div className="text-xs font-bold text-[#396a00] flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#396a00] animate-ping"></span>
                    Aktif
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
