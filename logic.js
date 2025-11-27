const db = {
  cameras: [
    { "id": "CAM-001", "name": "Canon EOS 1500D", "price_class": "Murah", "mount": "Canon EF-S", "tethering_status": "Sangat Stabil (Support Native)", "detailed_specs": "Sensor: APS-C CMOS 24.1MP | Processor: DIGIC 4+", "harga": "6.500.000 - 7.500.000", "toko": "Tokopedia (Canon Official), Doss, JPC Kemang" },
    { "id": "CAM-002", "name": "Canon EOS M50 Mark II", "price_class": "Murah", "mount": "Canon EF-M", "tethering_status": "Sangat Stabil", "detailed_specs": "Sensor: APS-C CMOS 24.1MP | Processor: DIGIC 8", "harga": "9.500.000 - 10.500.000", "toko": "Tokopedia (Focus Nusantara), Shopee (Galaxy Camera)" },
    { "id": "CAM-003", "name": "Sony A6000", "price_class": "Murah", "mount": "Sony E-Mount", "tethering_status": "Stabil (Wajib Setting: PC Remote)", "detailed_specs": "Sensor: APS-C Exmor APS HD CMOS 24.3MP | Processor: BIONZ X", "harga": "6.000.000 - 7.500.000", "toko": "Tokopedia (Power Merchant), Shopee (Second Hand Trusted)" },
    { "id": "CAM-004", "name": "Canon EOS 200D", "price_class": "Murah", "mount": "Canon EF-S", "tethering_status": "Sangat Stabil", "detailed_specs": "Sensor: APS-C CMOS 24.2MP | Processor: DIGIC 7", "harga": "8.000.000 - 9.500.000", "toko": "Tokopedia (Canon Image Square)" },
    { "id": "CAM-005", "name": "Canon EOS 800D", "price_class": "Murah", "mount": "Canon EF-S", "tethering_status": "Sangat Stabil (Baterai Awet)", "detailed_specs": "Sensor: APS-C CMOS 24.2MP | Processor: DIGIC 7", "harga": "6.500.000 - 8.000.000", "toko": "Tokopedia (Used Camera Store)" },
    { "id": "CAM-006", "name": "Nikon D3500", "price_class": "Murah", "mount": "Nikon F (DX)", "tethering_status": "Stabil", "detailed_specs": "Sensor: DX-Format CMOS 24.2MP | Processor: EXPEED 4", "harga": "5.500.000 - 7.000.000", "toko": "Tokopedia (Nikon Official/Dealer)" },
    { "id": "CAM-007", "name": "Canon EOS R100", "price_class": "Sedang", "mount": "Canon RF-S", "tethering_status": "Stabil (Mirrorless Entry)", "detailed_specs": "Sensor: APS-C CMOS 24.1MP | Processor: DIGIC 8", "harga": "6.500.000 - 7.500.000", "toko": "Tokopedia (Doss, Focus Nusantara)" },
    { "id": "CAM-008", "name": "Sony ZV-E10", "price_class": "Sedang", "mount": "Sony E-Mount", "tethering_status": "Sangat Bagus (USB-C Cepat)", "detailed_specs": "Sensor: APS-C Exmor CMOS 24.2MP | Port: USB 3.2 Gen 1 (Type-C)", "harga": "9.500.000 - 10.500.000", "toko": "Tokopedia (Sony Official), Shopee" },
    { "id": "CAM-009", "name": "Nikon D5600", "price_class": "Sedang", "mount": "Nikon F (DX)", "tethering_status": "Stabil", "detailed_specs": "Sensor: DX-Format CMOS 24.2MP | Processor: EXPEED 4", "harga": "6.000.000 - 7.500.000", "toko": "Tokopedia/Shopee (Used Market)" },
    { "id": "CAM-010", "name": "Fujifilm X-T200", "price_class": "Sedang", "mount": "Fuji X-Mount", "tethering_status": "Cukup (Perlu Setting USB Auto)", "detailed_specs": "Sensor: APS-C CMOS 24.2MP | Port: USB Type-C", "harga": "9.000.000 - 11.000.000", "toko": "Tokopedia (Stok Lama/Bekas)" },
    { "id": "CAM-011", "name": "Fujifilm X-S10", "price_class": "Menengah", "mount": "Fuji X-Mount", "tethering_status": "Bagus (Stabilizer IBIS)", "detailed_specs": "Sensor: X-Trans CMOS 4 26.1MP | IBIS: 5-Axis", "harga": "14.500.000 - 16.000.000", "toko": "Tokopedia (Fujifilm Official), Blibli" },
    { "id": "CAM-012", "name": "Sony A6400", "price_class": "Menengah", "mount": "Sony E-Mount", "tethering_status": "Autofokus Tercepat (Real-time)", "detailed_specs": "Sensor: APS-C Exmor CMOS 24.2MP | Focus: 0.02s Real-time Eye AF", "harga": "11.500.000 - 12.500.000", "toko": "Tokopedia (Sony Center)" },
    { "id": "CAM-013", "name": "Nikon Z50", "price_class": "Menengah", "mount": "Nikon Z (DX)", "tethering_status": "Stabil", "detailed_specs": "Sensor: DX-Format CMOS 20.9MP | Mount: Z-Mount", "harga": "12.000.000 - 14.000.000", "toko": "Tokopedia (Alta Nikindo Dealer)" },
    { "id": "CAM-014", "name": "Canon EOS RP", "price_class": "Menengah", "mount": "Canon RF (Full)", "tethering_status": "Full Frame Termurah", "detailed_specs": "Sensor: Full-Frame CMOS 26.2MP | Processor: DIGIC 8", "harga": "13.500.000 - 15.000.000", "toko": "Tokopedia (Canon Official)" },
    { "id": "CAM-015", "name": "Canon EOS R8", "price_class": "Atas", "mount": "Canon RF (Full)", "tethering_status": "Fitur Pro, Body Ringan", "detailed_specs": "Sensor: Full-Frame CMOS 24.2MP | Processor: DIGIC X", "harga": "21.000.000 - 23.000.000", "toko": "Tokopedia (Doss ID)" },
    { "id": "CAM-016", "name": "Fujifilm X-H2", "price_class": "Atas", "mount": "Fuji X-Mount", "tethering_status": "Resolusi Tinggi (40MP)", "detailed_specs": "Sensor: X-Trans CMOS 5 HR 40.2MP | Processor: X-Processor 5", "harga": "28.000.000 - 30.000.000", "toko": "Tokopedia (Fujifilm Official)" },
    { "id": "CAM-017", "name": "Sony A7 III", "price_class": "Atas", "mount": "Sony E-Mount", "tethering_status": "Standar Industri Pro", "detailed_specs": "Sensor: Full-Frame Exmor R CMOS 24.2MP | IBIS: 5-Axis", "harga": "21.000.000 - 23.000.000", "toko": "Tokopedia (Sony Official)" },
    { "id": "CAM-018", "name": "Canon EOS 90D", "price_class": "Atas", "mount": "Canon EF-S", "tethering_status": "Workhorse (Tahan Panas)", "detailed_specs": "Sensor: APS-C CMOS 32.5MP | Optical Viewfinder", "harga": "16.000.000 - 18.000.000", "toko": "Tokopedia (Canon Official)" }
  ],
  lenses: [
    { "id": "LENS-001", "name": "Canon EF-S 18-55mm IS II", "mount_compat": "Canon EF-S", "type": "Kit Zoom", "detailed_specs": "Focal Length: 18-55mm | Aperture: f/3.5-5.6", "harga": "750.000 - 1.200.000", "toko": "Shopee/Tokopedia (Aksesoris Kamera)" },
    { "id": "LENS-002", "name": "Nikon AF-P DX 18-55mm VR", "mount_compat": "Nikon F (DX)", "type": "Kit Zoom", "detailed_specs": "Focal Length: 18-55mm | Aperture: f/3.5-5.6", "harga": "800.000 - 1.500.000", "toko": "Shopee/Tokopedia" },
    { "id": "LENS-003", "name": "Canon RF-S 18-45mm IS STM", "mount_compat": "Canon RF-S", "type": "Kit Zoom", "detailed_specs": "Focal Length: 18-45mm | Aperture: f/4.5-6.3", "harga": "2.000.000 - 2.500.000", "toko": "Tokopedia (Doss)" },
    { "id": "LENS-004", "name": "Sony E 16-50mm PZ OSS", "mount_compat": "Sony E-Mount", "type": "Kit Zoom", "detailed_specs": "Focal Length: 16-50mm | Aperture: f/3.5-5.6", "harga": "1.500.000 - 2.000.000", "toko": "Tokopedia/Shopee" },
    { "id": "LENS-005", "name": "Fuji XC 15-45mm OIS PZ", "mount_compat": "Fuji X-Mount", "type": "Kit Zoom", "detailed_specs": "Focal Length: 15-45mm (eqv 23-69mm)", "harga": "1.800.000 - 2.300.000", "toko": "Tokopedia" },
    { "id": "LENS-006", "name": "Nikon Z DX 16-50mm VR", "mount_compat": "Nikon Z (DX)", "type": "Kit Zoom", "detailed_specs": "Focal Length: 16-50mm | Aperture: f/3.5-6.3", "harga": "2.500.000 - 3.500.000", "toko": "Tokopedia" },
    { "id": "LENS-007", "name": "Tokina AT-X 11-16mm f/2.8", "mount_compat": "Canon EF-S/Nikon F", "type": "Ultra Wide", "detailed_specs": "Aperture: Constant f/2.8 | Low Distortion", "harga": "4.500.000 - 6.000.000", "toko": "Tokopedia (Focus Nusantara)" },
    { "id": "LENS-008", "name": "Canon EF-M 11-22mm IS STM", "mount_compat": "Canon EF-M", "type": "Ultra Wide", "detailed_specs": "Focal Length: 11-22mm | Aperture: f/4-5.6", "harga": "5.000.000 - 5.500.000", "toko": "Tokopedia" },
    { "id": "LENS-009", "name": "Canon EF-S 10-18mm IS STM", "mount_compat": "Canon EF-S", "type": "Ultra Wide", "detailed_specs": "Focal Length: 10-18mm | Aperture: f/4.5-5.6", "harga": "3.500.000 - 4.500.000", "toko": "Tokopedia/Shopee" },
    { "id": "LENS-010", "name": "Canon RF-S 10-18mm IS STM", "mount_compat": "Canon RF-S", "type": "Ultra Wide", "detailed_specs": "Focal Length: 10-18mm | Aperture: f/4.5-6.3", "harga": "5.500.000 - 6.000.000", "toko": "Tokopedia (Canon Official)" },
    { "id": "LENS-011", "name": "Canon EF-S 10-22mm USM", "mount_compat": "Canon EF-S", "type": "Ultra Wide", "detailed_specs": "Motor: Ring USM (Cepat & Akurat)", "harga": "2.500.000 - 4.000.000", "toko": "Tokopedia (Second Market)" },
    { "id": "LENS-012", "name": "Canon EF-S 24mm f/2.8 STM", "mount_compat": "Canon EF-S", "type": "Prime (Fix)", "detailed_specs": "Focal Length: 24mm (Pancake) | Aperture: f/2.8", "harga": "2.000.000 - 2.500.000", "toko": "Tokopedia" },
    { "id": "LENS-013", "name": "Sigma 18-35mm f/1.8 Art", "mount_compat": "Canon EF/Nikon F", "type": "Zoom Pro", "detailed_specs": "Aperture: Constant f/1.8 (Terang)", "harga": "10.500.000 - 12.000.000", "toko": "Tokopedia (Sigma Official/Doss)" },
    { "id": "LENS-014", "name": "Canon RF 16mm f/2.8 STM", "mount_compat": "Canon RF (Full)", "type": "Prime (Fix)", "detailed_specs": "Focal Length: 16mm | Aperture: f/2.8", "harga": "4.000.000 - 4.500.000", "toko": "Tokopedia" },
    { "id": "LENS-015", "name": "Sigma 16mm f/1.4 DC DN", "mount_compat": "Sony E / Fuji X", "type": "Prime (Fix)", "detailed_specs": "Aperture: f/1.4 (Sangat Terang) | Weather Sealing", "harga": "5.500.000 - 6.000.000", "toko": "Tokopedia" },
    { "id": "LENS-016", "name": "Sony E 10-18mm f/4 OSS", "mount_compat": "Sony E-Mount", "type": "Ultra Wide", "detailed_specs": "Aperture: Constant f/4 | Stabilization: OSS", "harga": "9.000.000 - 10.500.000", "toko": "Tokopedia (Sony Official)" },
    { "id": "LENS-017", "name": "Sigma 10-18mm f/2.8 DC DN", "mount_compat": "Sony E / Fuji X", "type": "Ultra Wide", "detailed_specs": "Aperture: Constant f/2.8", "harga": "10.000.000 - 11.000.000", "toko": "Tokopedia" },
    { "id": "LENS-018", "name": "Samyang 12mm f/2.0 NCS", "mount_compat": "Sony E / Fuji X", "type": "Prime (Fix)", "detailed_specs": "Aperture: f/2.0 | Focus: Manual Only", "harga": "4.500.000 - 5.500.000", "toko": "Tokopedia" },
    { "id": "LENS-019", "name": "Sony E 20mm f/2.8", "mount_compat": "Sony E-Mount", "type": "Prime (Fix)", "detailed_specs": "Thickness: 20mm (Pancake)", "harga": "4.500.000 - 5.000.000", "toko": "Tokopedia" },
    { "id": "LENS-020", "name": "Tamron 11-20mm f/2.8", "mount_compat": "Sony E / Fuji X", "type": "Ultra Wide", "detailed_specs": "Aperture: Constant f/2.8", "harga": "10.000.000 - 11.500.000", "toko": "Tokopedia (Tamron Official)" },
    { "id": "LENS-021", "name": "Viltrox 13mm f/1.4", "mount_compat": "Fuji X / Nikon Z", "type": "Prime (Fix)", "detailed_specs": "Aperture: f/1.4 | STM Autofocus", "harga": "6.000.000 - 6.500.000", "toko": "Tokopedia (Viltrox Official)" },
    { "id": "LENS-022", "name": "Fuji XF 10-24mm f/4 R OIS", "mount_compat": "Fuji X-Mount", "type": "Ultra Wide", "detailed_specs": "Aperture: Constant f/4 | OIS Enhanced", "harga": "14.000.000 - 15.000.000", "toko": "Tokopedia (Fujifilm Official)" },
    { "id": "LENS-023", "name": "Fuji XF 8-16mm f/2.8 LM WR", "mount_compat": "Fuji X-Mount", "type": "Ultra Wide", "detailed_specs": "Aperture: Constant f/2.8 | Motor: Linear Motor", "harga": "26.000.000 - 28.000.000", "toko": "Tokopedia" },
    { "id": "LENS-024", "name": "TTArtisan 10mm f/2", "mount_compat": "Universal (Manual)", "type": "Ultra Wide", "detailed_specs": "Aperture: f/2.0 | Focus: Manual Only", "harga": "2.500.000 - 3.000.000", "toko": "Shopee/Tokopedia" },
    { "id": "LENS-025", "name": "7Artisans 12mm f/2.8", "mount_compat": "Universal (Manual)", "type": "Ultra Wide", "detailed_specs": "Aperture: f/2.8 | Focus: Manual Only", "harga": "2.000.000 - 2.500.000", "toko": "Shopee/Tokopedia" }
  ],
  controllers: [
    { "id": "CTRL-001", "name": "iPad Gen 9", "os": "iOS", "price_class": "Murah", "detailed_specs": "Chip: A13 Bionic | Port: Lightning", "harga": "4.700.000 - 5.200.000", "toko": "iBox / Digimap / Tokopedia" },
    { "id": "CTRL-002", "name": "Samsung Galaxy Tab A9+", "os": "Android", "price_class": "Murah", "detailed_specs": "Chip: Snapdragon 695 | Port: USB Type-C 2.0", "harga": "3.000.000 - 4.000.000", "toko": "Samsung Official Store" },
    { "id": "CTRL-003", "name": "Xiaomi Pad 6", "os": "Android", "price_class": "Murah", "detailed_specs": "Chip: Snapdragon 870 | Port: USB Type-C 3.2", "harga": "4.800.000 - 5.200.000", "toko": "Xiaomi Official Store" },
    { "id": "CTRL-004", "name": "iPad Gen 10", "os": "iOS", "price_class": "Sedang", "detailed_specs": "Chip: A14 Bionic | Port: USB Type-C", "harga": "6.000.000 - 6.800.000", "toko": "iBox / Digimap" },
    { "id": "CTRL-005", "name": "Samsung Tab S9 FE", "os": "Android", "price_class": "Sedang", "detailed_specs": "Chip: Exynos 1380 | IP68 | S Pen Included", "harga": "6.000.000 - 7.000.000", "toko": "Samsung Official Store" },
    { "id": "CTRL-006", "name": "Intel NUC 11 (i3/i5)", "os": "Windows", "price_class": "Sedang", "detailed_specs": "CPU: Intel Core i3/i5 | Ports: Thunderbolt 3", "harga": "4.500.000 - 7.500.000", "toko": "Tokopedia (Komputer Store)" },
    { "id": "CTRL-007", "name": "Beelink Mini S12", "os": "Windows", "price_class": "Murah", "detailed_specs": "CPU: Intel N95/N100 (12th Gen)", "harga": "2.000.000 - 2.800.000", "toko": "Tokopedia/Shopee (Importir)" },
    { "id": "CTRL-008", "name": "iPad Air M1/M2", "os": "iOS", "price_class": "Menengah", "detailed_specs": "Chip: Apple M1/M2 | Port: USB Type-C (10Gbps)", "harga": "9.500.000 - 12.000.000", "toko": "iBox / Digimap" },
    { "id": "CTRL-009", "name": "iPad Pro 12.9 M2", "os": "iOS", "price_class": "Atas", "detailed_specs": "Chip: Apple M2 | Port: Thunderbolt / USB 4", "harga": "19.000.000 - 25.000.000", "toko": "iBox / Digimap" },
    { "id": "CTRL-010", "name": "Samsung Tab S9/S9+", "os": "Android", "price_class": "Atas", "detailed_specs": "Chip: Snapdragon 8 Gen 2 | Dynamic AMOLED 2X", "harga": "11.000.000 - 16.000.000", "toko": "Samsung Official Store" }
  ],
  software: [
    { "id": "SOFT-001", "name": "LumaBooth", "platform": "iOS/Android (Beta)", "detailed_specs": "Min OS: iOS 12+ / Android 11+", "harga": "± 320.000 / bulan", "toko": "App Store" },
    { "id": "SOFT-002", "name": "SLRBooth Pro", "platform": "Android", "detailed_specs": "Support Camera: Canon & Nikon DSLR via USB", "harga": "± 320.000 / bulan", "toko": "Play Store" },
    { "id": "SOFT-003", "name": "DSLRBooth Pro", "platform": "Windows", "detailed_specs": "Min OS: Windows 10/11 | Camera Support: Canon, Nikon, Sony", "harga": "± 320.000 / bulan", "toko": "Website Resmi dslrbooth" },
    { "id": "SOFT-004", "name": "FunEvent", "platform": "Android", "detailed_specs": "Integration: WhatsApp Sharing (Direct)", "harga": "3.500.000 - 5.000.000", "toko": "Reseller Software / Website Resmi" },
    { "id": "SOFT-005", "name": "Touchpix", "platform": "iOS / Android", "detailed_specs": "Specialty: 360 Photo Booth Spinner", "harga": "± 2.200.000 / bulan", "toko": "Website Resmi Touchpix" },
    { "id": "SOFT-006", "name": "Snappic", "platform": "iOS", "detailed_specs": "System: Cloud-based Management", "harga": "300.000 - 1.500.000", "toko": "Website Resmi Snappic" },
    { "id": "SOFT-007", "name": "Fotillo", "platform": "Android", "detailed_specs": "Target: DIY/Low Cost | Camera: Internal Device Camera", "harga": "Gratis / Murah", "toko": "Play Store" },
    { "id": "SOFT-008", "name": "Capture One", "platform": "Windows/Mac", "detailed_specs": "Usage: Professional Tethering Only (Bukan App Booth)", "harga": "± 4.500.000 (Lifetime)", "toko": "Website Resmi Capture One" }
  ],
  lighting: [
    { "id": "LGT-001", "name": "Ring Light 18 inch", "type": "Continuous (LED)", "detailed_specs": "Color Temp: 3200K-5600K (Bi-Color)", "harga": "300.000 - 1.200.000", "toko": "Shopee/Tokopedia (Toko Aksesoris)" },
    { "id": "LGT-002", "name": "Neewer 660 LED Kit", "type": "Continuous (LED)", "detailed_specs": "LEDs: 330 White + 330 Yellow | CRI: 96+", "harga": "1.500.000 - 2.500.000", "toko": "Tokopedia (Importir)" },
    { "id": "LGT-003", "name": "Godox SL60W", "type": "Continuous (LED)", "detailed_specs": "Power: 60W | Mount: Bowens S-Type", "harga": "1.800.000 - 2.100.000", "toko": "Tokopedia (Godox Official)" },
    { "id": "LGT-004", "name": "Godox SK400II-V", "type": "Flash Strobe", "detailed_specs": "Power: 400Ws | Receiver: Built-in Godox X System", "harga": "1.900.000 - 2.200.000", "toko": "Tokopedia (Godox Official)" },
    { "id": "LGT-005", "name": "Godox DP400III", "type": "Flash Strobe", "detailed_specs": "Power: 400Ws | Recycle Time: 1.0s", "harga": "2.800.000 - 3.200.000", "toko": "Tokopedia (Godox Official)" },
    { "id": "LGT-006", "name": "Golden Eagle C-300", "type": "Flash Strobe", "detailed_specs": "Power: 300Ws | Control: Analog Knob", "harga": "1.000.000 - 1.500.000", "toko": "Tokopedia (Golden Eagle Official)" },
    { "id": "LGT-007", "name": "Godox MS300-V", "type": "Flash Strobe", "detailed_specs": "Power: 300Ws | Body: Compact/Lightweight", "harga": "1.300.000 - 1.600.000", "toko": "Tokopedia (Godox Official)" },
    { "id": "LGT-008", "name": "Godox TT520 II", "type": "Speedlight", "detailed_specs": "Guide Number: 33 (ISO 100) | Trigger: Built-in 433MHz", "harga": "450.000 - 600.000", "toko": "Shopee/Tokopedia" },
    { "id": "LGT-009", "name": "Aputure 120d II", "type": "Continuous (LED)", "detailed_specs": "Power: 120W | CRI: 96+ | TLCI: 97+", "harga": "10.000.000 - 12.000.000", "toko": "Tokopedia (Focus Nusantara)" },
    { "id": "LGT-010", "name": "Godox LA150D", "type": "Continuous (LED)", "detailed_specs": "Power: 190W Max | Control: Bluetooth App", "harga": "3.000.000 - 3.500.000", "toko": "Tokopedia (Godox Official)" }
  ],
  printers: [
    { "id": "PRT-001", "name": "Canon iP2770 (Modif)", "tech": "Inkjet Cartridge", "detailed_specs": "Resolution: 4800x1200 dpi | Modifikasi: Infus Tabung", "harga": "700.000 - 900.000", "toko": "Shopee (Toko Printer Modif)" },
    { "id": "PRT-002", "name": "Canon Selphy CP1300", "tech": "Dye-Sublimation", "detailed_specs": "Resolution: 300x300 dpi | Ink: Film Ribbon (RP-108)", "harga": "1.800.000 - 2.200.000", "toko": "Tokopedia/Shopee" },
    { "id": "PRT-003", "name": "Canon Selphy CP1500", "tech": "Dye-Sublimation", "detailed_specs": "Protection: Anti-fingerprint coating | Port: USB-C", "harga": "2.300.000 - 2.600.000", "toko": "Tokopedia/Shopee" },
    { "id": "PRT-004", "name": "Epson EcoTank L1250", "tech": "Inkjet (4 Warna)", "detailed_specs": "Resolution: 5760x1440 dpi | Ink: Bottle 003 (Dye)", "harga": "1.900.000 - 2.200.000", "toko": "Tokopedia (Epson Official)" },
    { "id": "PRT-005", "name": "Canon PIXMA G3010", "tech": "Ink Tank (4 Warna)", "detailed_specs": "Resolution: 4800x1200 dpi | Ink: Bottle GI-790", "harga": "2.200.000 - 2.500.000", "toko": "Tokopedia (Canon Official)" },
    { "id": "PRT-006", "name": "HP Smart Tank 580", "tech": "Ink Tank (4 Warna)", "detailed_specs": "Print Head: Thermal Inkjet (User Replaceable)", "harga": "2.100.000 - 2.400.000", "toko": "Tokopedia (HP Official)" },
    { "id": "PRT-007", "name": "Epson PM-520", "tech": "Inkjet Photo", "detailed_specs": "Resolution: 5760x1440 dpi | Max Paper: 5R", "harga": "3.500.000 - 4.500.000", "toko": "Tokopedia (Stok Lama)" },
    { "id": "PRT-008", "name": "Canon PIXMA G570", "tech": "Ink Tank (6 Warna)", "detailed_specs": "Ink: Bottle GI-73 (ChromaLife100)", "harga": "4.000.000 - 4.500.000", "toko": "Tokopedia (Canon Official)" },
    { "id": "PRT-009", "name": "Canon PIXMA G670", "tech": "Ink Tank (6 Warna)", "detailed_specs": "Same as G570 but All-in-One (Scan/Copy)", "harga": "4.800.000 - 5.200.000", "toko": "Tokopedia (Canon Official)" },
    { "id": "PRT-010", "name": "Epson L8050", "tech": "Ink Tank (6 Warna)", "detailed_specs": "Ink: Bottle 057 (Claria Dye) | PVC Card Printing", "harga": "5.200.000 - 5.800.000", "toko": "Tokopedia (Epson Official)" }
  ]
};

const equipmentConfig = {
    cameras: { title: '📸 Kamera', props: ['mount', 'price_class'] },
    lenses: { title: '🔭 Lensa', props: ['mount_compat', 'type'] },
    controllers: { title: '💻 Kontroler', props: ['os', 'price_class'] },
    software: { title: '📲 Software', props: ['platform'] },
    lighting: { title: '💡 Lighting', props: ['type'] },
    printers: { title: '🖨️ Printer', props: ['tech'] },
    conclusion: { title: '📝 Kesimpulan' }
};

let selections = {
    cameras: null, lenses: null, controllers: null,
    software: null, lighting: null, printers: null
};

let activeCategory = 'cameras';

function renderSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.innerHTML = '';
    for (const category in equipmentConfig) {
        const config = equipmentConfig[category];
        const link = document.createElement('a');
        link.href = '#';
        link.textContent = config.title;
        link.className = `block text-left p-3 rounded-md hover:bg-slate-700 nav-link ${activeCategory === category ? 'bg-blue-600 text-white' : ''}`;
        link.onclick = (e) => {
            e.preventDefault();
            activeCategory = category;
            renderAll();
        };
        sidebar.appendChild(link);
    }
}

function renderEquipment() {
    const grid = document.getElementById('equipment-grid');
    grid.innerHTML = '';
    
    if (activeCategory === 'conclusion') return;

    const header = document.getElementById('main-header');
    const compatibility = checkCompatibility();
    const config = equipmentConfig[activeCategory];
    
    header.textContent = config.title;

    db[activeCategory].forEach(item => {
        const card = document.createElement('div');
        const isSelected = selections[activeCategory]?.id === item.id;
        const isCompatible = compatibility[activeCategory].get(item.id);

        card.className = `p-3 bg-slate-800 rounded-md hover:bg-slate-700 transition-all duration-200 equipment-card ${isSelected ? 'ring-2 ring-blue-500' : ''} ${!isCompatible ? 'disabled' : 'cursor-pointer'}`;
        
        let propsHtml = config.props.map(prop => item[prop] || '').join(' &middot; ');

        card.innerHTML = `
            <h3 class="font-bold text-white">${item.name}</h3>
            <p class="text-xs text-slate-400">${propsHtml}</p>
            <p class="text-xs text-slate-500 mt-1">${item.detailed_specs}</p>
        `;

        if (isCompatible) {
            card.onclick = () => handleSelection(activeCategory, item);
        }
        
        grid.appendChild(card);
    });
}

function renderConclusion() {
    const conclusionContent = document.getElementById('conclusion-content');
    conclusionContent.innerHTML = '<h3>Ringkasan Produk yang Dipilih</h3>';
    let totalHarga = 0;

    const table = document.createElement('table');
    table.className = 'w-full text-left border-collapse mt-4';
    table.innerHTML = `
        <thead>
            <tr class="bg-slate-700">
                <th class="p-2 border border-slate-600">Kategori</th>
                <th class="p-2 border border-slate-600">Produk</th>
                <th class="p-2 border border-slate-600">Estimasi Harga (IDR)</th>
                <th class="p-2 border border-slate-600">Rekomendasi Toko</th>
            </tr>
        </thead>
        <tbody>
        </tbody>
    `;

    const tbody = table.querySelector('tbody');
    for (const category in selections) {
        const item = selections[category];
        if (item) {
            const row = tbody.insertRow();
            row.innerHTML = `
                <td class="p-2 border border-slate-600">${equipmentConfig[category].title}</td>
                <td class="p-2 border border-slate-600">${item.name}</td>
                <td class="p-2 border border-slate-600">${item.harga || '-'}</td>
                <td class="p-2 border border-slate-600">${item.toko || '-'}</td>
            `;
            
            if (item.harga && !item.harga.toLowerCase().includes('bulan') && !item.harga.toLowerCase().includes('gratis')) {
                const priceRange = item.harga.replace(/[^0-9-]/g, '').split('-');
                totalHarga += parseInt(priceRange[0], 10) || 0;
            }
        }
    }

    conclusionContent.appendChild(table);

    const totalElement = document.createElement('div');
    totalElement.className = 'text-right font-bold text-xl mt-4';
    totalElement.textContent = `Total Estimasi Harga: Rp ${totalHarga.toLocaleString('id-ID')}`;
    conclusionContent.appendChild(totalElement);
}

function handleSelection(category, item) {
    if (selections[category]?.id === item.id) {
        selections[category] = null; // Deselect
    } else {
        selections[category] = item;
    }
    renderAll();
}

function checkCompatibility() {
    const { cameras, lenses, controllers, software, printers } = selections;
    
    const status = {
        cameras: new Map(db.cameras.map(i => [i.id, true])),
        lenses: new Map(db.lenses.map(i => [i.id, true])),
        controllers: new Map(db.controllers.map(i => [i.id, true])),
        software: new Map(db.software.map(i => [i.id, true])),
        lighting: new Map(db.lighting.map(i => [i.id, true])),
        printers: new Map(db.printers.map(i => [i.id, true])),
    };

    if (cameras) {
        db.lenses.forEach(l => {
            if (l.mount_compat.toLowerCase().includes('universal')) return;
            const compatibleMounts = l.mount_compat.toLowerCase().split('/').map(m => m.trim());
            const cameraMount = cameras.mount.toLowerCase();
            const isCompatible = compatibleMounts.some(mount => cameraMount.includes(mount) || mount.includes(cameraMount));
            if (!isCompatible) status.lenses.set(l.id, false);
        });
    }
    if (lenses) {
        if (!lenses.mount_compat.toLowerCase().includes('universal')) {
            const compatibleMounts = lenses.mount_compat.toLowerCase().split('/').map(m => m.trim());
            db.cameras.forEach(c => {
                const cameraMount = c.mount.toLowerCase();
                const isCompatible = compatibleMounts.some(mount => cameraMount.includes(mount) || mount.includes(cameraMount));
                if (!isCompatible) status.cameras.set(c.id, false);
            });
        }
    }

    if (software) db.controllers.forEach(c => !software.platform.toLowerCase().includes(c.os.toLowerCase()) && status.controllers.set(c.id, false));
    if (controllers) db.software.forEach(s => !s.platform.toLowerCase().includes(controllers.os.toLowerCase()) && status.software.set(s.id, false));

    if (controllers?.os === 'iOS') db.printers.forEach(p => !p.name.toLowerCase().includes('selphy') && status.printers.set(p.id, false));
    if (printers && !printers.name.toLowerCase().includes('selphy')) db.controllers.forEach(c => c.os === 'iOS' && status.controllers.set(c.id, false));

    // All lighting is considered external and universally compatible.

    return status;
}

function resetSelections() {
    for (const category in selections) {
        selections[category] = null;
    }
    activeCategory = 'cameras';
    renderAll();
}

function renderAll() {
    renderSidebar();
    
    const equipmentGrid = document.getElementById('equipment-grid');
    const conclusionContent = document.getElementById('conclusion-content');
    const analysisSection = document.getElementById('analysis-section');
    const mainHeader = document.getElementById('main-header');

    if (activeCategory === 'conclusion') {
        equipmentGrid.classList.add('hidden');
        analysisSection.classList.add('hidden');
        conclusionContent.classList.remove('hidden');
        mainHeader.textContent = '📝 Kesimpulan';
        renderConclusion();
    } else {
        equipmentGrid.classList.remove('hidden');
        analysisSection.classList.remove('hidden');
        conclusionContent.classList.add('hidden');
        renderEquipment();
        renderAnalysisReport();
    }
}

function renderAnalysisReport() {
    const { cameras, lenses, controllers, software } = selections;
    const reportArea = document.getElementById('analysis-report');
    
    if (!cameras || !lenses || !controllers || !software) {
        reportArea.innerHTML = `<p>Mohon pilih setidaknya Kamera, Lensa, Kontroler, dan Software untuk melihat analisa.</p>`;
        reportArea.className = 'bg-slate-800 border-l-4 border-slate-500 text-slate-300 p-4 rounded-r-lg';
        return;
    }

    const report = { status: 'aman', messages: [] };

    // Rule 1: Camera vs Lens Mount
    const compatibleMounts = lenses.mount_compat.toLowerCase().split('/').map(m => m.trim());
    const cameraMount = cameras.mount.toLowerCase();
    if (!lenses.mount_compat.toLowerCase().includes('universal') && !compatibleMounts.some(mount => cameraMount.includes(mount) || mount.includes(cameraMount))) {
        if (cameraMount.includes('canon rf') && lenses.mount_compat.toLowerCase().includes('canon ef')) {
            report.status = 'warning';
            report.messages.push(`⚠️ Mount Berbeda: Lensa DSLR Canon (EF) di body Mirrorless (RF) memerlukan Adapter Canon EF-EOS R.`);
        } else {
            report.status = 'error';
            report.messages.push(`⛔ Mount Tidak Cocok: Kamera [${cameras.mount}] tidak bisa dipasang ke Lensa [${lenses.mount_compat}].`);
        }
    }

    // Rule 2: Controller vs Software OS
    if (!software.platform.toLowerCase().includes(controllers.os.toLowerCase())) {
        report.status = 'error';
        report.messages.push(`⛔ OS Tidak Kompatibel: Software "${software.name}" [${software.platform}] tidak bisa berjalan di [${controllers.os}].`);
    }

    // Rule 3: Physical Connection (Port) Warning
    if (controllers.name.includes("Gen 9") && cameras.detailed_specs.toLowerCase().includes("usb type-c")) {
        report.status = (report.status === 'error') ? 'error' : 'warning';
        report.messages.push(`⚠️ Perhatian Kabel: iPad Gen 9 (Lightning) ke kamera (USB-C) memerlukan dongle Apple Lightning to USB Camera Adapter.`);
    }

    if(report.status === 'aman' && report.messages.length === 0) {
        report.messages.push('Konfigurasi perangkat ini terlihat cocok dan kompatibel secara teknis.');
    }

    let html = '';
    let headerClass = '';
    let headerText = '';

    switch(report.status) {
        case 'aman':
            headerClass = 'bg-green-900/50 border-green-500 text-green-300';
            headerText = '✅ KOMPATIBEL / AMAN';
            break;
        case 'warning':
            headerClass = 'bg-yellow-900/50 border-yellow-400 text-yellow-300';
            headerText = '⚠️ BISA, TAPI PERHATIKAN';
            break;
        case 'error':
            headerClass = 'bg-red-900/50 border-red-500 text-red-300';
            headerText = '❌ TIDAK KOMPATIBEL';
            break;
    }
    
    reportArea.className = `p-4 rounded-r-lg border-l-4 ${headerClass}`;
    html += `<h3 class="font-bold">${headerText}</h3>`;
    html += '<ul class="list-disc ml-5 mt-2 space-y-1">';
    report.messages.forEach(msg => {
        html += `<li>${msg}</li>`;
    });
    html += '</ul>';
    
    reportArea.innerHTML = html;
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('reset-button').onclick = resetSelections;
    renderAll();
});
