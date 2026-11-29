import { PhoneSpec, BrandInfo } from '../types';

const BRAND_DEFINITIONS: Array<Omit<BrandInfo, 'count'>> = [
  {
    "name": "Apple",
    "logoText": "APPLE",
    "slug": "apple"
  },
  {
    "name": "Samsung",
    "logoText": "SAMSUNG",
    "slug": "samsung"
  },
  {
    "name": "Xiaomi",
    "logoText": "XIAOMI",
    "slug": "xiaomi"
  },
  {
    "name": "Tecno",
    "logoText": "TECNO",
    "slug": "tecno"
  },
  {
    "name": "Vivo",
    "logoText": "VIVO",
    "slug": "vivo"
  },
  {
    "name": "Infinix",
    "logoText": "INFINIX",
    "slug": "infinix"
  },
  {
    "name": "Realme",
    "logoText": "REALME",
    "slug": "realme"
  },
  {
    "name": "Google",
    "logoText": "GOOGLE",
    "slug": "google"
  },
  {
    "name": "OnePlus",
    "logoText": "ONEPLUS",
    "slug": "oneplus"
  },
  {
    "name": "Motorola",
    "logoText": "MOTOROLA",
    "slug": "motorola"
  },
  {
    "name": "Honor",
    "logoText": "HONOR",
    "slug": "honor"
  },
  {
    "name": "Oppo",
    "logoText": "OPPO",
    "slug": "oppo"
  },
  {
    "name": "nubia",
    "logoText": "NUBIA",
    "slug": "nubia"
  }
];

// Manufacturer corrections checked 2026-09-15: https://support.apple.com/en-my/125091 and https://www.samsung.com/pk/smartphones/galaxy-s26-ultra/
export const PHONES_DATA: PhoneSpec[] = [
  {
    "id": "apple-iphone-17-pro-max",
    "name": "Apple iPhone 17 Pro Max",
    "brand": "Apple",
    "model": "iPhone 17 Pro Max (256GB, 512GB, 1TB, 2TB)",
    "pricePKR": 469999,
    "officialPricePKR": 535600,
    "marketPriceRangePKR": {
      "min": 455000,
      "max": 470000
    },
    "variants": [
      {
        "id": "iphone17pm-256",
        "name": "256GB",
        "ram": "12 GB Unified High-Bandwidth Memory",
        "storage": "256 GB NVMe high-speed flash storage",
        "pricePKR": 469999,
        "officialPricePKR": 535600,
        "marketPriceRangePKR": {
          "min": 455000,
          "max": 470000
        }
      },
      {
        "id": "iphone17pm-512",
        "name": "512GB",
        "ram": "12 GB Unified High-Bandwidth Memory",
        "storage": "512 GB NVMe high-speed flash storage",
        "pricePKR": 544999,
        "officialPricePKR": 619100,
        "marketPriceRangePKR": {
          "min": 535000,
          "max": 555000
        }
      },
      {
        "id": "iphone17pm-1tb",
        "name": "1TB",
        "ram": "12 GB Unified High-Bandwidth Memory",
        "storage": "1 TB (1024 GB) NVMe flash storage with ProRes Log 4K120 direct recording",
        "pricePKR": 732000,
        "officialPricePKR": 732000,
        "marketPriceRangePKR": {
          "min": 720000,
          "max": 745000
        }
      },
      {
        "id": "iphone17pm-2tb",
        "name": "2TB",
        "ram": "12 GB Unified High-Bandwidth Memory",
        "storage": "2 TB (2048 GB) Ultra NVMe flash storage with ProRes Log 4K120 direct recording",
        "pricePKR": 898500,
        "officialPricePKR": 898500,
        "marketPriceRangePKR": {
          "min": 880000,
          "max": 910000
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 142500,
      "cnicTaxPKR": 174000,
      "status": "Official PTA Approved",
      "isLocallyAssembled": false
    },
    "ptaPassportTax": 142500,
    "ptaCnicTax": 174000,
    "isLocallyAssembled": false,
    "releaseDate": "September 2025",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/apple-iphone-17-pro-max-white-titanium.webp",
    "tags": [
      "trending",
      "flagship",
      "camera"
    ],
    "specs": {
      "display": "6.9\" Super Retina XDR OLED, 120Hz ProMotion Adaptive Refresh Rate, 2868 x 1320 pixels at 460 ppi, Dynamic Island, Always-On Display, Ceramic Shield 2 front, 3000 nits Peak Outdoor Brightness, Anti-reflective coating",
      "refreshRate": "120Hz ProMotion Super Retina XDR",
      "processor": "Apple A19 Pro (3nm TSMC N3P) Hexa-Core (2 Performance Cores + 4 Efficiency Cores) with 6-Core Next-Gen Ray Tracing GPU, Vapor Chamber Liquid Thermal Cooling & 16-Core Neural Engine",
      "ram": "12 GB Unified High-Bandwidth Memory (Apple Intelligence GenAI optimized)",
      "storage": "256 GB / 512 GB / 1 TB / 2 TB Ultra NVMe Flash Storage",
      "mainCamera": "48MP Fusion main (24mm, f/1.78, second-generation sensor-shift OIS) + 48MP ultrawide (13mm, f/2.2, 120-degree view, Hybrid Focus Pixels) + 48MP telephoto (100mm, 4x, f/2.8, tetraprism, 3D sensor-shift OIS/AF); 12MP optical-quality 8x crop; up to 40x digital zoom",
      "selfieCamera": "18MP Center Stage front camera, f/1.9, autofocus with Focus Pixels; 4K Dolby Vision up to 60fps",
      "battery": "Rechargeable lithium-ion; up to 37 hours video playback (physical-SIM regional model)",
      "charging": "Up to 50% in 20 minutes with a 40W-or-higher USB-C adapter; adapter sold separately",
      "os": "iOS 26 at launch; update availability varies",
      "network": "5G Dual SIM (Nano-SIM + eSIM / Dual eSIM), Aluminium unibody with Ceramic Shield back, Action Button + Dedicated Camera Control Button, USB-C (USB 3; up to 10Gb/s; DisplayPort), IP68 Dust/Water Resistant (6m for 30 mins), Stereo Dual Speakers with Spatial Audio",
      "resolution": "Super Retina XDR (2868 x 1320 pixels), 19.5:9 ratio (~460 ppi)",
      "peakBrightness": "3000 nits peak outdoor brightness, 1000 nits typical",
      "hdrSupport": "Dolby Vision, HDR10, HLG, Always-On ProMotion 1-120Hz",
      "dimensions": "163.4 x 78.0 x 8.75 mm; 231 g (physical-SIM regional model)",
      "buildMaterials": "Aluminium unibody; Ceramic Shield 2 front; Ceramic Shield back",
      "simSlot": "Dual SIM (Nano-SIM and eSIM, or Dual eSIM)",
      "waterResistance": "IP68 water & dust resistance (up to 6m for 30 mins)",
      "stabilization": "Second-generation sensor-shift optical image stabilization (OIS)",
      "videoRecording": "4K @ 24/25/30/60/120fps Dolby Vision HDR, 4K ProRes Log, Spatial Video recording",
      "opticsFeatures": "Photonic Engine, Deep Fusion, Smart HDR 5, LiDAR Scanner, Action Mode",
      "frontVideoRecording": "4K @ 24/25/30/60fps Dolby Vision HDR with Cinematic mode",
      "wirelessCharging": "MagSafe and Qi2 wireless charging up to 25W",
      "wifiBluetooth": "Wi-Fi 7 (2x2 MIMO), Bluetooth 6, Thread; Apple N1 wireless chip",
      "specialHardware": "Dynamic Island, Customizable Action Button, Camera Control capacitive sensor",
      "biometricsAudio": "Face ID TrueDepth facial recognition, Spatial Audio with Dolby Atmos stereo speakers"
    },
    "colors": [
      "Silver Titanium",
      "Dark Titanium",
      "Cosmic Orange"
    ],
    "colorImages": {
      "Silver Titanium": "/images/apple-iphone-17-pro-max-white-titanium.webp",
      "Dark Titanium": "/images/apple-iphone-17-pro-max-dark-titanium.webp",
      "Cosmic Orange": "/images/apple-iphone-17-pro-max-copper-titanium.webp"
    },
    "colorHexes": {
      "Silver Titanium": "#e5e7eb",
      "Dark Titanium": "#2b2f38",
      "Cosmic Orange": "#d97736"
    },
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Islamabad",
      "Rawalpindi",
      "Peshawar",
      "Faisalabad",
      "Multan",
      "Quetta"
    ],
    "images": [
      "/images/apple-iphone-17-pro-max-white-titanium.webp",
      "/images/apple-iphone-17-pro-max-dark-titanium.webp",
      "/images/apple-iphone-17-pro-max-copper-titanium.webp"
    ],
    "price": 469999,
    "metaTitle": "Apple iPhone 17 Pro Max Price in Pakistan & Specs",
    "metaDescription": "Official Apple iPhone 17 Pro Max price in Pakistan starts at Rs. 462,499. Check full specifications (12 GB Unified High-Bandwidth Memory, 256 GB, 48MP Fusion main, Rechargeable lithium-ion; up to 37 hours video playback), Official PTA Approved rates (Passport Tax: Rs. 142,500 / CNIC Tax: Rs. 174,000), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "apple-iphone-15-pro-max",
    "name": "Apple iPhone 15 Pro Max",
    "brand": "Apple",
    "model": "iPhone 15 Pro Max (256GB)",
    "pricePKR": 392000,
    "officialPricePKR": 481500,
    "marketPriceRangePKR": {
      "min": 385000,
      "max": 400000
    },
    "variants": [
      {
        "id": "iphone15pm-256",
        "name": "256GB",
        "storage": "256 GB NVMe high-speed flash storage",
        "pricePKR": 392000,
        "officialPricePKR": 481500,
        "marketPriceRangePKR": {
          "min": 385000,
          "max": 400000
        }
      },
      {
        "id": "iphone15pm-512",
        "name": "512GB",
        "storage": "512 GB NVMe high-speed flash storage",
        "pricePKR": 575499,
        "officialPricePKR": 575499,
        "marketPriceRangePKR": {
          "min": 565000,
          "max": 585000
        }
      },
      {
        "id": "iphone15pm-1tb",
        "name": "1TB",
        "storage": "1 TB (1024 GB) NVMe flash storage with ProRes Log 4K60 direct recording",
        "pricePKR": 472000,
        "officialPricePKR": 625799,
        "marketPriceRangePKR": {
          "min": 465000,
          "max": 485000
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 138500,
      "cnicTaxPKR": 168000,
      "status": "Official PTA Approved",
      "isLocallyAssembled": false
    },
    "ptaPassportTax": 138500,
    "ptaCnicTax": 168000,
    "isLocallyAssembled": false,
    "releaseDate": "September 2023",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/phones/apple-iphone-15-pro-max-pakistan-priceoye-1inne-500x500.webp",
    "tags": [
      "trending",
      "flagship",
      "camera",
      "gaming"
    ],
    "specs": {
      "display": "6.7\" Super Retina XDR OLED, 120Hz ProMotion Adaptive Refresh Rate, 2796 x 1290 pixels at 460 ppi, Dynamic Island, Always-On Display, HDR10, Dolby Vision, 2000 nits Peak Outdoor Brightness, Ceramic Shield front glass",
      "refreshRate": "120Hz ProMotion Super Retina XDR",
      "processor": "Apple A17 Pro (3nm) Hexa-Core (2x3.78 GHz Performance Cores + 4x2.11 GHz Efficiency Cores) with Hardware-Accelerated Ray Tracing 6-Core Apple GPU & 16-Core Neural Engine",
      "ram": "8 GB Unified Memory",
      "storage": "256 GB / 512 GB / 1 TB NVMe Flash Storage",
      "mainCamera": "Pro 48MP Main (f/1.78, 24mm, 2nd-gen Sensor-Shift OIS, 100% Focus Pixels, 24MP & 48MP Super-high-res) + 12MP Ultra-Wide (f/2.2, 13mm, 120° FOV, 100% Focus Pixels) + 12MP 5x Telephoto (f/2.8, 120mm Tetraprism design, 3D Sensor-Shift OIS, 25x Digital Zoom, LiDAR Scanner)",
      "selfieCamera": "12MP TrueDepth Front Camera (f/1.9, Autofocus with Focus Pixels, Photonic Engine, 4K Dolby Vision HDR up to 60fps, Cinematic Mode 4K30fps)",
      "battery": "4422 mAh Li-Ion High-Efficiency All-Day Battery (Up to 29 hours video playback)",
      "charging": "20W Fast Charging (50% in 30 mins) + 15W MagSafe Wireless + 15W Qi2 Wireless + 4.5W Reverse Wired Charging via USB-C",
      "os": "iOS 17 (Upgradable to iOS 18 with Apple Intelligence Suite & Siri 2.0)",
      "network": "5G Dual SIM (Nano-SIM + eSIM / Dual eSIM), Aerospace-grade Grade 5 Titanium Frame with Textured Matte Glass Back, Action Button, USB-C 3.0 (up to 10Gbps transfer speed with DisplayPort output), IP68 Dust/Water Resistant (6m for 30 mins), Stereo Dual Speakers with Spatial Audio",
      "resolution": "Super Retina XDR (2796 x 1290 pixels), 19.5:9 ratio (~460 ppi)",
      "peakBrightness": "2000 nits peak outdoor brightness, 1000 nits typical, 1600 nits HDR",
      "hdrSupport": "Dolby Vision, HDR10, HLG, 120Hz ProMotion adaptive refresh",
      "dimensions": "159.9 x 76.7 x 8.25 mm, 221g",
      "buildMaterials": "Grade 5 Titanium frame, Ceramic Shield front, Corning textured matte glass back",
      "simSlot": "Nano-SIM + eSIM (Dual eSIM support)",
      "waterResistance": "IP68 water & dust resistance (up to 6m for 30 mins)",
      "stabilization": "3D Sensor-shift OIS (optical image stabilization) and autofocus (sensor-shift)",
      "videoRecording": "4K @ 24/25/30/60fps, 1080p @ 25/30/60/120/240fps, 10-bit ProRes Log, Dolby Vision HDR",
      "opticsFeatures": "Photonic Engine, Deep Fusion, LiDAR scanner, Smart HDR 5, Night Mode portraits",
      "frontVideoRecording": "4K @ 24/25/30/60fps, 1080p @ 25/30/60/120fps with gyro-EIS",
      "wirelessCharging": "15W MagSafe wireless, 15W Qi2 wireless charging, 4.5W reverse wired",
      "wifiBluetooth": "Wi-Fi 6E (802.11ax) with 2x2 MIMO, Bluetooth 5.3, Second-gen Ultra Wideband (UWB)",
      "specialHardware": "Dynamic Island, Action Button, USB Type-C 3.2 Gen 2 (up to 10Gbps transfer speed)",
      "biometricsAudio": "Face ID 3D facial scanner, stereo speakers with Spatial Audio playback"
    },
    "colors": [
      "Natural Titanium",
      "White Titanium",
      "Blue Titanium",
      "Black Titanium"
    ],
    "colorImages": {
      "Natural Titanium": "/images/phones/apple-iphone-15-pro-max-pakistan-priceoye-1inne-500x500.webp",
      "White Titanium": "/images/phones/apple-iphone-15-pro-max-pakistan-priceoye-4a9o4-500x500.webp",
      "Blue Titanium": "/images/phones/apple-iphone-15-pro-max-pakistan-priceoye-v3uz5-500x500.webp",
      "Black Titanium": "/images/phones/apple-iphone-15-pro-max-pakistan-priceoye-w67mx-500x500.webp"
    },
    "colorHexes": {
      "Natural Titanium": "#9a9893",
      "White Titanium": "#e3e4e6",
      "Blue Titanium": "#39424e",
      "Black Titanium": "#363538"
    },
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Islamabad",
      "Rawalpindi",
      "Peshawar",
      "Faisalabad",
      "Multan",
      "Quetta"
    ],
    "images": [
      "/images/phones/apple-iphone-15-pro-max-pakistan-priceoye-1inne-500x500.webp",
      "/images/phones/apple-iphone-15-pro-max-pakistan-priceoye-4a9o4-500x500.webp",
      "/images/phones/apple-iphone-15-pro-max-pakistan-priceoye-v3uz5-500x500.webp",
      "/images/phones/apple-iphone-15-pro-max-pakistan-priceoye-w67mx-500x500.webp"
    ],
    "price": 392000,
    "metaTitle": "Apple iPhone 15 Pro Max Price in Pakistan & Specs",
    "metaDescription": "Official Apple iPhone 15 Pro Max price in Pakistan starts at Rs. 392,000. Check full specifications (8 GB Unified Memory, 256 GB, Pro 48MP Main, 4422 mAh Li-Ion High-Efficiency All-Day Battery), Official PTA Approved rates (Passport Tax: Rs. 138,500 / CNIC Tax: Rs. 168,000), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "samsung-galaxy-s26-ultra",
    "name": "Samsung Galaxy S26 Ultra",
    "brand": "Samsung",
    "model": "Galaxy S26 Ultra (256GB, 512GB, 1TB)",
    "pricePKR": 389999,
    "officialPricePKR": 459999,
    "marketPriceRangePKR": {
      "min": 345000,
      "max": 365000
    },
    "variants": [
      {
        "id": "s26u-12-256",
        "name": "12GB / 256GB",
        "ram": "12 GB LPDDR5X (+ 12 GB RAM Plus virtual memory = 24GB)",
        "storage": "256 GB UFS 4.0 ultra-fast internal storage",
        "pricePKR": 389999,
        "officialPricePKR": 459999,
        "marketPriceRangePKR": {
          "min": 345000,
          "max": 365000
        }
      },
      {
        "id": "s26u-12-512",
        "name": "12GB / 512GB",
        "ram": "12 GB LPDDR5X (+ 12 GB RAM Plus virtual memory = 24GB)",
        "storage": "512 GB UFS 4.0 ultra-fast internal storage",
        "pricePKR": 409999,
        "officialPricePKR": 519999,
        "marketPriceRangePKR": {
          "min": 398000,
          "max": 420000
        }
      },
      {
        "id": "s26u-16-1tb",
        "name": "16GB / 1TB",
        "ram": "16 GB LPDDR5X (+ 16 GB RAM Plus virtual memory = 32GB)",
        "storage": "1 TB (1024 GB) UFS 4.0 high-speed storage with 8K ProRes video recording support",
        "pricePKR": 489999,
        "officialPricePKR": 609999,
        "marketPriceRangePKR": {
          "min": 475000,
          "max": 500000
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 145000,
      "cnicTaxPKR": 175000,
      "status": "Official PTA Approved",
      "isLocallyAssembled": false
    },
    "ptaPassportTax": 145000,
    "ptaCnicTax": 175000,
    "isLocallyAssembled": false,
    "releaseDate": "March 2026",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/samsung-galaxy-s26-ultra-black.webp",
    "tags": [
      "trending",
      "flagship",
      "camera",
      "gaming"
    ],
    "specs": {
      "display": "6.9\" QHD+ Dynamic LTPO AMOLED 2X, 1-120Hz Adaptive Refresh Rate, 3120 x 1440 pixels (505 ppi), 3000 nits Peak Brightness, Corning Gorilla Glass Armor 2 with Anti-Reflective Coating & Hardware-Level Privacy Display Angle Protection",
      "refreshRate": "120Hz Dynamic LTPO AMOLED 2X",
      "processor": "Qualcomm Snapdragon 8 Elite Gen 5 for Galaxy",
      "ram": "12 GB / 16 GB LPDDR5X (+ RAM Plus virtual memory support)",
      "storage": "256 GB / 512 GB / 1 TB UFS 4.0 Ultra-High-Speed Storage",
      "mainCamera": "200MP ISOCELL HP2+ Ultra Main OIS (f/1.4, Multi-directional PDAF, Laser AF) + 50MP Periscope Telephoto (5x Optical / 10x Optical Quality / 100x Space Zoom, OIS, f/2.9) + 50MP Ultra-Wide (120˚ FOV, Super Steady, Dual Pixel PDAF, Macro) + 10MP Telephoto (3x Optical, OIS) with 8K@30fps UHD HDR Video",
      "selfieCamera": "12MP Dual Pixel Front Camera (f/2.2, 26mm, Dual Pixel PDAF, 4K@60fps UHD with Auto HDR)",
      "battery": "5000 mAh Li-Ion Intelligent All-Day Battery with 2.2x larger vapor chamber liquid cooling",
      "charging": "60W Super Fast Charging 2.0 (75% in 30 mins) + 25W Fast Wireless 2.0 + 4.5W Wireless PowerShare",
      "os": "Android 16 with One UI 8.5 (Guaranteed 7 Major Android OS Upgrades & 7 Years Security Updates, Full Galaxy AI Suite 2.0)",
      "network": "5G Dual SIM (Nano-SIM + eSIM / Dual eSIM), Built-in S Pen stylus without Bluetooth or remote Air Actions, IP68 Dust/Water Resistant (1.5m for 30 mins), Armor Aluminum frame, Stereo Dual Speakers tuned by AKG with Dolby Atmos, Ultrasonic In-Display Fingerprint 3D Sonic Gen 2",
      "resolution": "Dynamic LTPO AMOLED 2X QHD+ (3120 x 1440 pixels), 19.5:9 ratio (~500 ppi)",
      "peakBrightness": "3000 nits peak brightness, Vision Booster 2.0",
      "hdrSupport": "HDR10+, 1-120Hz dynamic LTPO adaptive refresh rate",
      "dimensions": "163.6 x 78.1 x 7.9 mm; 214 g",
      "buildMaterials": "Armor Aluminum frame with Corning Gorilla Glass protection",
      "simSlot": "Dual SIM (2 Nano-SIMs + eSIM, dual stand-by)",
      "waterResistance": "IP68 water & dust resistance (up to 1.5m for 30 mins)",
      "stabilization": "Enhanced OIS with wider correction angle + Super Steady video gyro-EIS",
      "videoRecording": "8K @ 30fps, 4K @ 30/60/120fps, 1080p @ 30/60/240fps, HDR10+, stereo sound rec.",
      "opticsFeatures": "200MP ISOCELL HP2+, Laser Autofocus, 100x Space Zoom, Quad Tele System, Galaxy AI ProVisual",
      "frontVideoRecording": "4K @ 30/60fps, 1080p @ 30fps with Dual Pixel PDAF",
      "wirelessCharging": "15W Fast Wireless Charging 2.0 + 4.5W Wireless PowerShare reverse charging",
      "wifiBluetooth": "Wi-Fi 7 (802.11be tri-band), Bluetooth 5.4, Ultra Wideband (UWB)",
      "specialHardware": "Integrated S Pen (no Bluetooth pairing or remote Air Actions); Samsung DeX",
      "biometricsAudio": "Qualcomm 3D Sonic Gen 2 ultrasonic in-display fingerprint, stereo speakers by AKG Dolby Atmos"
    },
    "colors": [
      "Titanium Black",
      "Titanium Gray",
      "Titanium Silver",
      "Titanium Blue"
    ],
    "colorImages": {
      "Titanium Black": "/images/samsung-galaxy-s26-ultra-black.webp",
      "Titanium Gray": "/images/samsung-galaxy-s26-ultra-gray.webp",
      "Titanium Silver": "/images/samsung-galaxy-s26-ultra-silver.webp",
      "Titanium Blue": "/images/samsung-galaxy-s26-ultra-blue.webp"
    },
    "colorHexes": {
      "Titanium Black": "#2b2b2b",
      "Titanium Gray": "#635a77",
      "Titanium Silver": "#eceff1",
      "Titanium Blue": "#c2d7e5"
    },
    "popularInCities": [
      "Lahore",
      "Karachi",
      "Islamabad",
      "Rawalpindi",
      "Peshawar",
      "Faisalabad",
      "Multan",
      "Quetta"
    ],
    "images": [
      "/images/samsung-galaxy-s26-ultra-black.webp",
      "/images/samsung-galaxy-s26-ultra-gray.webp",
      "/images/samsung-galaxy-s26-ultra-silver.webp",
      "/images/samsung-galaxy-s26-ultra-blue.webp"
    ],
    "price": 389999,
    "metaTitle": "Samsung Galaxy S26 Ultra Price in Pakistan & Specs",
    "metaDescription": "Official Samsung Galaxy S26 Ultra price in Pakistan starts at Rs. 354,999. Check full specifications (12 GB, 256 GB, 200MP ISOCELL HP2, 5000 mAh Li-Ion Intelligent All-Day Battery with 2.2x larger vapor chamber liquid cooling), Official PTA Approved rates (Passport Tax: Rs. 145,000 / CNIC Tax: Rs. 175,000), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "samsung-galaxy-s24-ultra",
    "name": "Samsung Galaxy S24 Ultra",
    "brand": "Samsung",
    "model": "Galaxy S24 Ultra (12GB/256GB)",
    "pricePKR": 316999,
    "officialPricePKR": 469999,
    "marketPriceRangePKR": {
      "min": 312000,
      "max": 325000
    },
    "variants": [
      {
        "id": "s24u-12-256",
        "name": "12GB / 256GB",
        "ram": "12 GB LPDDR5X (+ 8 GB RAM Plus virtual memory)",
        "storage": "256 GB UFS 4.0 ultra-high-speed storage",
        "pricePKR": 316999,
        "officialPricePKR": 434999,
        "marketPriceRangePKR": {
          "min": 312000,
          "max": 325000
        }
      },
      {
        "id": "s24u-12-512",
        "name": "12GB / 512GB",
        "ram": "12 GB LPDDR5X (+ 8 GB RAM Plus virtual memory)",
        "storage": "512 GB UFS 4.0 ultra-high-speed storage",
        "pricePKR": 334999,
        "officialPricePKR": 469999,
        "marketPriceRangePKR": {
          "min": 330000,
          "max": 345000
        }
      },
      {
        "id": "s24u-12-1tb",
        "name": "12GB / 1TB",
        "ram": "12 GB LPDDR5X (+ 8 GB RAM Plus virtual memory)",
        "storage": "1 TB (1024 GB) UFS 4.0 enterprise-grade storage",
        "pricePKR": 389999,
        "officialPricePKR": 529999,
        "marketPriceRangePKR": {
          "min": 380000,
          "max": 400000
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 138500,
      "cnicTaxPKR": 168000,
      "status": "Official PTA Approved",
      "isLocallyAssembled": false
    },
    "ptaPassportTax": 138500,
    "ptaCnicTax": 168000,
    "isLocallyAssembled": false,
    "releaseDate": "January 2024",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/phones/samsung-galaxy-s24-ultra-pakistan-priceoye-d4s6b-500x500.webp",
    "tags": [
      "trending",
      "flagship",
      "camera",
      "gaming"
    ],
    "specs": {
      "display": "6.8\" QHD+ Dynamic LTPO AMOLED 2X, 1-120Hz Adaptive Refresh Rate, 3120 x 1440 pixels, HDR10+, 2600 nits Peak Brightness, Corning Gorilla Armor (75% reflection reduction)",
      "refreshRate": "120Hz Dynamic LTPO AMOLED 2X",
      "processor": "Qualcomm Snapdragon 8 Gen 3 for Galaxy (4nm) Octa-Core (1x3.39 GHz Cortex-X4 & 3x3.1 GHz Cortex-A720 & 2x2.9 GHz Cortex-A720 & 2x2.2 GHz Cortex-A520) with Adreno 750 (1 GHz) GPU",
      "ram": "12 GB LPDDR5X (+ 8 GB RAM Plus virtual memory = 20GB)",
      "storage": "256 GB / 512 GB / 1 TB UFS 4.0 High-Speed Internal Storage",
      "mainCamera": "200MP Wide OIS (f/1.7, Super Quad Pixel AF) + 50MP Periscope Telephoto (5x Optical / 10x Optical Quality / 100x Space Zoom, OIS, f/3.4) + 10MP Telephoto (3x Optical, OIS, f/2.4) + 12MP Ultra-Wide (120˚ FOV, Super Steady, f/2.2)",
      "selfieCamera": "12MP Dual Pixel Front Camera (f/2.2, 26mm, Dual Pixel PDAF, 4K@60fps UHD with Auto HDR)",
      "battery": "5000 mAh Li-Ion Intelligent All-Day Battery with 1.9x larger vapor chamber cooling",
      "charging": "45W Super Fast Charging 2.0 (65% in 30 mins) + 15W Fast Wireless 2.0 + 4.5W Wireless PowerShare",
      "os": "Android 14 with One UI 6.1 (Guaranteed 7 Major Android OS Upgrades & 7 Years Security Updates, Galaxy AI Suite)",
      "network": "5G Dual SIM (Nano-SIM + eSIM / Dual eSIM), Built-in Bluetooth S-Pen Stylus, IP68 Dust/Water Resistant (1.5m for 30 mins), Grade 2 Titanium Frame, Stereo Dual Speakers tuned by AKG with Dolby Atmos, Ultrasonic In-Display Fingerprint",
      "resolution": "Dynamic LTPO AMOLED 2X QHD+ (3120 x 1440 pixels), 19.5:9 ratio (~505 ppi)",
      "peakBrightness": "2600 nits peak brightness, Vision Booster",
      "hdrSupport": "HDR10+, 1-120Hz LTPO adaptive refresh rate",
      "dimensions": "162.3 x 79.0 x 8.6 mm, 232g",
      "buildMaterials": "Titanium frame; Corning Gorilla Armor front; Gorilla Glass Victus 2 back",
      "simSlot": "Dual SIM (2 Nano-SIMs and eSIM, dual stand-by)",
      "waterResistance": "IP68 water & dust resistant (up to 1.5m for 30 mins)",
      "stabilization": "OIS (Optical Image Stabilization) on main and both telephoto lenses + Super Steady gyro-EIS",
      "videoRecording": "8K @ 24/30fps, 4K @ 30/60/120fps, 1080p @ 30/60/240fps, HDR10+, stereo audio rec.",
      "opticsFeatures": "200MP sensor, Laser AF, 5x optical periscope, 3x optical telephoto, 100x Space Zoom, ProVisual Engine",
      "frontVideoRecording": "4K @ 30/60fps, 1080p @ 30fps with Dual Pixel AF",
      "wirelessCharging": "15W Fast Wireless Charging 2.0, 4.5W reverse Wireless PowerShare",
      "wifiBluetooth": "Wi-Fi 7 (802.11be tri-band), Bluetooth 5.3, Ultra Wideband (UWB)",
      "specialHardware": "Built-in S-Pen stylus with Bluetooth remote control, Samsung DeX desktop mode support",
      "biometricsAudio": "Ultrasonic under-display fingerprint sensor, stereo speakers tuned by AKG with Dolby Atmos"
    },
    "colors": [
      "Titanium Gray",
      "Titanium Black",
      "Titanium Violet",
      "Titanium Yellow",
      "Titanium Blue",
      "Titanium Green"
    ],
    "colorImages": {
      "Titanium Gray": "/images/phones/samsung-galaxy-s24-ultra-pakistan-priceoye-d4s6b-500x500.webp",
      "Titanium Black": "/images/phones/samsung-galaxy-s24-ultra-pakistan-priceoye-0kp8e-500x500.webp",
      "Titanium Violet": "/images/phones/samsung-galaxy-s24-ultra-pakistan-priceoye-k3tm5-500x500.webp",
      "Titanium Yellow": "/images/phones/samsung-galaxy-s24-ultra-pakistan-priceoye-8hwmu-500x500.webp",
      "Titanium Blue": "/images/phones/samsung-galaxy-s24-ultra-pakistan-priceoye-clkkr-500x500.webp",
      "Titanium Green": "/images/phones/samsung-galaxy-s24-ultra-pakistan-priceoye-tiebw-500x500.webp"
    },
    "colorHexes": {
      "Titanium Gray": "#8a867e",
      "Titanium Black": "#2b2b2b",
      "Titanium Violet": "#524b59",
      "Titanium Yellow": "#d8cfb3",
      "Titanium Blue": "#a6b6c2",
      "Titanium Green": "#b8c5b3"
    },
    "popularInCities": [
      "Lahore",
      "Karachi",
      "Islamabad",
      "Rawalpindi",
      "Peshawar",
      "Faisalabad",
      "Multan",
      "Quetta"
    ],
    "images": [
      "/images/phones/samsung-galaxy-s24-ultra-pakistan-priceoye-d4s6b-500x500.webp",
      "/images/phones/samsung-galaxy-s24-ultra-pakistan-priceoye-0kp8e-500x500.webp",
      "/images/phones/samsung-galaxy-s24-ultra-pakistan-priceoye-k3tm5-500x500.webp",
      "/images/phones/samsung-galaxy-s24-ultra-pakistan-priceoye-8hwmu-500x500.webp",
      "/images/phones/samsung-galaxy-s24-ultra-pakistan-priceoye-clkkr-500x500.webp",
      "/images/phones/samsung-galaxy-s24-ultra-pakistan-priceoye-tiebw-500x500.webp"
    ],
    "price": 316999,
    "metaTitle": "Samsung Galaxy S24 Ultra Price in Pakistan & Specs",
    "metaDescription": "Official Samsung Galaxy S24 Ultra price in Pakistan starts at Rs. 316,999. Check full specifications (12 GB LPDDR5X, 256 GB, 200MP Wide OIS, 5000 mAh Li-Ion Intelligent All-Day Battery with 1.9x larger vapor chamber cooling), Official PTA Approved rates (Passport Tax: Rs. 138,500 / CNIC Tax: Rs. 168,000), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "samsung-galaxy-a55-5g",
    "name": "Samsung Galaxy A55 5G",
    "brand": "Samsung",
    "model": "Galaxy A55 5G (8GB/256GB)",
    "pricePKR": 99999,
    "officialPricePKR": 139999,
    "marketPriceRangePKR": {
      "min": 98000,
      "max": 104000
    },
    "variants": [
      {
        "id": "a55-8-256",
        "name": "8GB / 256GB",
        "ram": "8 GB (+ 8 GB RAM Plus virtual memory = 16GB)",
        "storage": "256 GB built-in (microSD Card Slot supported up to 1TB via shared SIM slot)",
        "pricePKR": 99999,
        "officialPricePKR": 139999,
        "marketPriceRangePKR": {
          "min": 98000,
          "max": 104000
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 68900,
      "cnicTaxPKR": 84200,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 68900,
    "ptaCnicTax": 84200,
    "isLocallyAssembled": true,
    "releaseDate": "March 2024",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/phones/samsung-galaxy-a55-5g-pakistan-priceoye-otyr1-500x500.webp",
    "tags": [
      "trending",
      "camera",
      "gaming"
    ],
    "specs": {
      "display": "6.6\" FHD+ Super AMOLED, 120Hz Refresh Rate, 1080 x 2340 pixels, HDR10+, 1000 nits (HBM) Peak Brightness, Corning Gorilla Glass Victus+ with Vision Booster",
      "refreshRate": "120Hz Super AMOLED",
      "processor": "Samsung Exynos 1480 (4nm) Octa-Core (4x2.75 GHz Cortex-A78 & 4x2.0 GHz Cortex-A55) with AMD Xclipse 530 GPU (RDNA 2 Architecture)",
      "ram": "8 GB (+ 8 GB RAM Plus virtual memory = 16GB)",
      "storage": "256 GB built-in (microSD Card Slot supported up to 1TB via shared SIM slot)",
      "mainCamera": "50MP Main OIS (f/1.8, 1/1.56\", 1.0µm, PDAF, OIS) + 12MP Ultra-Wide (f/2.2, 123° FOV) + 5MP Macro (f/2.4) with Super HDR Video & 4-in-1 Pixel Binning",
      "selfieCamera": "32MP Ultra-Clear Wide Front Camera (f/2.2, 26mm, 4K@30fps UHD Video Recording with Dual Video Bokeh)",
      "battery": "5000 mAh Li-Ion Long-Lasting 2-Day Battery with 70% larger vapor chamber cooling",
      "charging": "25W Super Fast Charging Protocol (50% in ~30 mins)",
      "os": "Android 14 with One UI 6.1 (4 Major Android OS Upgrades & 5 Years Security Updates, Samsung Knox Vault)",
      "network": "5G Dual SIM (Nano-SIM, dual stand-by / MicroSD), Flat Brushed Aluminum Frame with Key Island design, IP67 Dust & Water Resistance (1m for 30 mins), Stereo Dual Speakers with Dolby Atmos, Optical In-Display Fingerprint",
      "resolution": "FHD+ Super AMOLED (2340 x 1080 pixels), 19.5:9 ratio (~390 ppi)",
      "peakBrightness": "1000 nits HBM (High Brightness Mode), Vision Booster",
      "hdrSupport": "HDR10+, 120Hz refresh rate",
      "dimensions": "161.1 x 77.4 x 8.2 mm, 213g",
      "buildMaterials": "Aluminum metal frame with Corning Gorilla Glass Victus+ front and back",
      "simSlot": "Hybrid Dual SIM (Nano-SIM, dual stand-by, shares slot with microSD)",
      "waterResistance": "IP67 dust/water resistant (up to 1m for 30 mins)",
      "stabilization": "OIS (Optical Image Stabilization) on 50MP main sensor + VDIS gyro-EIS",
      "videoRecording": "4K @ 30fps, 1080p @ 30/60fps with gyro-EIS",
      "opticsFeatures": "50MP 1/1.56\" sensor, 12MP Ultra-wide 123° FOV, 5MP Macro, Nightography",
      "frontVideoRecording": "4K @ 30fps, 1080p @ 30/60fps",
      "wirelessCharging": "Not supported (25W wired fast charging)",
      "wifiBluetooth": "Wi-Fi 6 (802.11ax dual-band), Bluetooth 5.3, NFC",
      "specialHardware": "Samsung Knox Vault hardware security, Key Island button design",
      "biometricsAudio": "Optical under-display fingerprint scanner, stereo speakers with Dolby Atmos"
    },
    "colors": [
      "Awesome Navy",
      "Awesome Iceblue",
      "Awesome Lilac",
      "Awesome Lemon"
    ],
    "colorImages": {
      "Awesome Navy": "/images/phones/samsung-galaxy-a55-5g-pakistan-priceoye-otyr1-500x500.webp",
      "Awesome Iceblue": "/images/phones/samsung-galaxy-a55-5g-pakistan-priceoye-y8qkp-500x500.webp",
      "Awesome Lilac": "/images/phones/samsung-galaxy-a55-5g-pakistan-priceoye-5ybpv-500x500.webp",
      "Awesome Lemon": "/images/phones/samsung-galaxy-a55-5g-pakistan-priceoye-22hvw-500x500.webp"
    },
    "colorHexes": {
      "Awesome Navy": "#2b303c",
      "Awesome Iceblue": "#e1e9f0",
      "Awesome Lilac": "#e2d4e7",
      "Awesome Lemon": "#f2ebad"
    },
    "popularInCities": [
      "Lahore",
      "Karachi",
      "Islamabad",
      "Rawalpindi",
      "Faisalabad",
      "Multan",
      "Peshawar"
    ],
    "images": [
      "/images/phones/samsung-galaxy-a55-5g-pakistan-priceoye-otyr1-500x500.webp",
      "/images/phones/samsung-galaxy-a55-5g-pakistan-priceoye-y8qkp-500x500.webp",
      "/images/phones/samsung-galaxy-a55-5g-pakistan-priceoye-5ybpv-500x500.webp",
      "/images/phones/samsung-galaxy-a55-5g-pakistan-priceoye-22hvw-500x500.webp"
    ],
    "price": 99999,
    "metaTitle": "Samsung Galaxy A55 5G Price in Pakistan & Specs",
    "metaDescription": "Official Samsung Galaxy A55 5G price in Pakistan starts at Rs. 99,999. Check full specifications (8 GB, 256 GB built-in, 50MP Main OIS, 5000 mAh Li-Ion Long-Lasting 2-Day Battery with 70% larger vapor chamber cooling), Official PTA Approved rates (Passport Tax: Rs. 68,900 / CNIC Tax: Rs. 84,200), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "samsung-galaxy-a35-5g",
    "name": "Samsung Galaxy A35 5G",
    "brand": "Samsung",
    "model": "Galaxy A35 5G (8GB/256GB)",
    "pricePKR": 83499,
    "officialPricePKR": 119999,
    "marketPriceRangePKR": {
      "min": 82000,
      "max": 86000
    },
    "variants": [
      {
        "id": "a35-8-256",
        "name": "8GB / 256GB",
        "ram": "8 GB (+ 8 GB RAM Plus virtual memory = 16GB)",
        "storage": "256 GB built-in (microSD Card Slot supported up to 1TB via shared SIM slot)",
        "pricePKR": 83499,
        "officialPricePKR": 119999,
        "marketPriceRangePKR": {
          "min": 82000,
          "max": 86000
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 40500,
      "cnicTaxPKR": 50400,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 40500,
    "ptaCnicTax": 50400,
    "isLocallyAssembled": true,
    "releaseDate": "March 2024",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/samsung-galaxy-a35-5g-navy.webp",
    "tags": [
      "trending",
      "camera",
      "battery"
    ],
    "specs": {
      "display": "6.6\" FHD+ Super AMOLED, 120Hz Refresh Rate, 1080 x 2340 pixels, 1000 nits (HBM) Peak Brightness, Corning Gorilla Glass Victus+ with Vision Booster",
      "refreshRate": "120Hz Super AMOLED",
      "processor": "Samsung Exynos 1380 (5nm) Octa-Core (4x2.4 GHz Cortex-A78 & 4x2.0 GHz Cortex-A55) with Mali-G68 MP5 GPU",
      "ram": "8 GB (+ 8 GB RAM Plus virtual memory = 16GB)",
      "storage": "256 GB built-in (microSD Card Slot supported up to 1TB via shared SIM slot)",
      "mainCamera": "50MP Main OIS (f/1.8, 1/1.96\", PDAF, OIS) + 8MP Ultra-Wide (f/2.2, 123° FOV) + 5MP Macro (f/2.4) with 4K Video Recording & Super HDR",
      "selfieCamera": "13MP Clear Wide Front Camera (f/2.2, 4K@30fps UHD Video Recording)",
      "battery": "5000 mAh Li-Ion Long-Lasting 2-Day Battery with intelligent power management",
      "charging": "25W Super Fast Charging Protocol",
      "os": "Android 14 with One UI 6.1 (4 Major Android OS Upgrades & 5 Years Security Updates, Samsung Knox Vault)",
      "network": "5G Dual SIM (Nano-SIM, dual stand-by / MicroSD), Key Island Design with Premium Glass Back, IP67 Dust & Water Resistance (1m for 30 mins), Stereo Dual Speakers with Dolby Atmos, Optical In-Display Fingerprint",
      "resolution": "FHD+ Super AMOLED (2340 x 1080 pixels), 19.5:9 ratio (~390 ppi)",
      "peakBrightness": "1000 nits HBM, Vision Booster",
      "hdrSupport": "120Hz refresh rate, HDR support",
      "dimensions": "161.7 x 78.0 x 8.2 mm, 209g",
      "buildMaterials": "Corning Gorilla Glass Victus+ front, glass back, reinforced plastic frame",
      "simSlot": "Hybrid Dual SIM (Nano-SIM, dual stand-by, microSD slot)",
      "waterResistance": "IP67 dust/water resistant (up to 1m for 30 mins)",
      "stabilization": "OIS (Optical Image Stabilization) on 50MP main sensor + VDIS",
      "videoRecording": "4K @ 30fps, 1080p @ 30/60fps with gyro-EIS",
      "opticsFeatures": "50MP main, 8MP ultra-wide, 5MP macro, Auto Night Mode",
      "frontVideoRecording": "4K @ 30fps, 1080p @ 30fps",
      "wirelessCharging": "Not supported (25W wired fast charging)",
      "wifiBluetooth": "Wi-Fi 6 (802.11ax dual-band), Bluetooth 5.3, NFC",
      "specialHardware": "Samsung Knox Vault hardware enclave, Key Island design",
      "biometricsAudio": "Optical under-display fingerprint scanner, stereo speakers with Dolby Atmos"
    },
    "colors": [
      "Awesome Navy",
      "Awesome Iceblue",
      "Awesome Lilac",
      "Awesome Lemon"
    ],
    "colorImages": {
      "Awesome Navy": "/images/samsung-galaxy-a35-5g-navy.webp",
      "Awesome Iceblue": "/images/samsung-galaxy-a35-5g-iceblue.webp",
      "Awesome Lilac": "/images/samsung-galaxy-a35-5g-lilac.webp",
      "Awesome Lemon": "/images/samsung-galaxy-a35-5g-lemon.webp"
    },
    "colorHexes": {
      "Awesome Navy": "#2b303c",
      "Awesome Iceblue": "#e1e9f0",
      "Awesome Lilac": "#e2d4e7",
      "Awesome Lemon": "#f2ebad"
    },
    "popularInCities": [
      "Lahore",
      "Karachi",
      "Islamabad",
      "Rawalpindi",
      "Faisalabad",
      "Multan",
      "Peshawar",
      "Gujranwala"
    ],
    "images": [
      "/images/samsung-galaxy-a35-5g-navy.webp",
      "/images/samsung-galaxy-a35-5g-iceblue.webp",
      "/images/samsung-galaxy-a35-5g-lilac.webp",
      "/images/samsung-galaxy-a35-5g-lemon.webp"
    ],
    "price": 83499,
    "metaTitle": "Samsung Galaxy A35 5G Price in Pakistan & Specs",
    "metaDescription": "Official Samsung Galaxy A35 5G price in Pakistan starts at Rs. 83,499. Check full specifications (8 GB, 256 GB built-in, 50MP Main OIS, 5000 mAh Li-Ion Long-Lasting 2-Day Battery with intelligent power management), Official PTA Approved rates (Passport Tax: Rs. 40,500 / CNIC Tax: Rs. 50,400), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "samsung-galaxy-a54-5g",
    "name": "Samsung Galaxy A54 5G",
    "brand": "Samsung",
    "model": "Galaxy A54 5G (8GB/256GB)",
    "pricePKR": 80499,
    "officialPricePKR": 140999,
    "marketPriceRangePKR": {
      "min": 79000,
      "max": 83000
    },
    "variants": [
      {
        "id": "a54-8-128",
        "name": "8GB / 128GB",
        "ram": "8 GB (+ 8 GB RAM Plus virtual memory = 16GB)",
        "storage": "128 GB built-in (microSD Card Slot supported up to 1TB via shared SIM slot)",
        "pricePKR": 80499,
        "officialPricePKR": 110000,
        "marketPriceRangePKR": {
          "min": 79000,
          "max": 83000
        }
      },
      {
        "id": "a54-8-256",
        "name": "8GB / 256GB",
        "ram": "8 GB (+ 8 GB RAM Plus virtual memory = 16GB)",
        "storage": "256 GB built-in (microSD Card Slot supported up to 1TB via shared SIM slot)",
        "pricePKR": 84999,
        "officialPricePKR": 140999,
        "marketPriceRangePKR": {
          "min": 83000,
          "max": 88000
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 40500,
      "cnicTaxPKR": 50400,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 40500,
    "ptaCnicTax": 50400,
    "isLocallyAssembled": true,
    "releaseDate": "March 2023",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/phones/samsung-galaxy-a54-5g-pakistan-priceoye-41gvz-500x500.webp",
    "tags": [
      "camera",
      "gaming"
    ],
    "specs": {
      "display": "6.4\" FHD+ Super AMOLED, 120Hz Refresh Rate, 1080 x 2340 pixels, HDR10+, 1000 nits (HBM) Peak Brightness, Corning Gorilla Glass 5",
      "refreshRate": "120Hz Super AMOLED",
      "processor": "Samsung Exynos 1380 (5nm) Octa-Core (4x2.4 GHz Cortex-A78 & 4x2.0 GHz Cortex-A55) with Mali-G68 MP5 GPU",
      "ram": "8 GB (+ 8 GB RAM Plus virtual memory = 16GB)",
      "storage": "256 GB built-in (microSD Card Slot supported up to 1TB via shared SIM slot)",
      "mainCamera": "50MP Main OIS (f/1.8, All-Pixel Autofocus, VDIS) + 12MP Ultra-Wide (f/2.2, 123° FOV) + 5MP Macro (f/2.4) with LED Flash",
      "selfieCamera": "32MP Ultra-Clear Wide Front Camera (f/2.2, 26mm, 4K@30fps UHD Video Recording)",
      "battery": "5000 mAh Li-Po Long-Lasting 2-Day Battery",
      "charging": "25W Super Fast Charging (50% in 30 mins)",
      "os": "Android 13 with One UI 5.1 at launch; up to four Android generation upgrades and five years of security updates",
      "network": "5G Dual SIM (Nano-SIM, dual stand-by / MicroSD), IP67 Dust & Water Resistance (1m for 30 mins), Stereo Dual Speakers with Dolby Atmos, Optical In-Display Fingerprint",
      "resolution": "FHD+ Super AMOLED (2340 x 1080 pixels), 19.5:9 ratio (~403 ppi)",
      "peakBrightness": "1000 nits HBM, Vision Booster",
      "hdrSupport": "HDR10+, 120Hz adaptive refresh rate",
      "dimensions": "158.2 x 76.7 x 8.2 mm, 202g",
      "buildMaterials": "Corning Gorilla Glass 5 front and back, plastic frame",
      "simSlot": "Hybrid Dual SIM (Nano-SIM, dual stand-by, microSD expandable)",
      "waterResistance": "IP67 dust/water resistant (up to 1m for 30 mins)",
      "stabilization": "OIS (Optical Image Stabilization) + VDIS (Video Digital Image Stabilization)",
      "videoRecording": "4K @ 30fps, 1080p @ 30/60fps, 720p @ 480fps slow-mo",
      "opticsFeatures": "50MP All-Pixel AF sensor, 12MP Ultra-wide 123° FOV, 5MP Macro",
      "frontVideoRecording": "4K @ 30fps, 1080p @ 30/60fps",
      "wirelessCharging": "Not supported (25W wired fast charging)",
      "wifiBluetooth": "Wi-Fi 6 (802.11ax dual-band), Bluetooth 5.3, NFC",
      "specialHardware": "Samsung Knox security, linear haptic feedback motor",
      "biometricsAudio": "Optical under-display fingerprint scanner, stereo speakers with Dolby Atmos"
    },
    "colors": [
      "Awesome Violet",
      "Awesome Graphite",
      "Awesome White",
      "Awesome Lime"
    ],
    "colorImages": {
      "Awesome Violet": "/images/phones/samsung-galaxy-a54-5g-pakistan-priceoye-41gvz-500x500.webp",
      "Awesome Graphite": "/images/phones/samsung-galaxy-a54-5g-pakistan-priceoye-sem0b-500x500.webp",
      "Awesome White": "/images/phones/samsung-galaxy-a54-5g-pakistan-priceoye-nwjoh-500x500.webp",
      "Awesome Lime": "/images/phones/samsung-galaxy-a54-5g-pakistan-priceoye-wmmpy-500x500.webp"
    },
    "colorHexes": {
      "Awesome Violet": "#a794db",
      "Awesome Graphite": "#2e3239",
      "Awesome White": "#f1f3f6",
      "Awesome Lime": "#d7e372"
    },
    "popularInCities": [
      "Lahore",
      "Karachi",
      "Islamabad",
      "Rawalpindi",
      "Multan",
      "Peshawar"
    ],
    "images": [
      "/images/phones/samsung-galaxy-a54-5g-pakistan-priceoye-41gvz-500x500.webp",
      "/images/phones/samsung-galaxy-a54-5g-pakistan-priceoye-sem0b-500x500.webp",
      "/images/phones/samsung-galaxy-a54-5g-pakistan-priceoye-nwjoh-500x500.webp",
      "/images/phones/samsung-galaxy-a54-5g-pakistan-priceoye-wmmpy-500x500.webp"
    ],
    "price": 80499,
    "metaTitle": "Samsung Galaxy A54 5G Price in Pakistan & Specs",
    "metaDescription": "Official Samsung Galaxy A54 5G price in Pakistan starts at Rs. 80,499. Check full specifications (8 GB, 256 GB built-in, 50MP Main OIS, 5000 mAh Li-Po Long-Lasting 2-Day Battery), Official PTA Approved rates (Passport Tax: Rs. 40,500 / CNIC Tax: Rs. 50,400), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "tecno-camon-30-pro-5g",
    "name": "Tecno Camon 30 Pro 5G",
    "brand": "Tecno",
    "model": "Camon 30 Pro 5G (12GB/512GB)",
    "pricePKR": 93499,
    "officialPricePKR": 99999,
    "marketPriceRangePKR": {
      "min": 92000,
      "max": 95000
    },
    "variants": [
      {
        "id": "camon30p-12-512",
        "name": "12GB / 512GB",
        "ram": "12 GB (+ 12 GB Extended Virtual RAM = 24GB)",
        "storage": "512 GB UFS 3.1 ultra-fast internal storage",
        "pricePKR": 93499,
        "officialPricePKR": 99999,
        "marketPriceRangePKR": {
          "min": 92000,
          "max": 95000
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 40500,
      "cnicTaxPKR": 50400,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 40500,
    "ptaCnicTax": 50400,
    "isLocallyAssembled": true,
    "releaseDate": "May 2024",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/tecno-camon-30-pro-basaltic-dark.webp",
    "tags": [
      "trending",
      "camera",
      "gaming"
    ],
    "specs": {
      "display": "6.78\" FHD+ 144Hz AMOLED Display, 1080 x 2436 pixels, 1.07 Billion Colors, 2160Hz PWM High-Frequency Dimming, Wet Finger Touch, Corning Gorilla Glass 5",
      "refreshRate": "144Hz 1.07B Ultra AMOLED",
      "processor": "MediaTek Dimensity 8200 Ultimate 5G (4nm) Octa-Core (1x3.1 GHz Cortex-A78 & 3x3.0 GHz Cortex-A78 & 4x2.0 GHz Cortex-A55) with Mali-G610 MC6 GPU",
      "ram": "12 GB LPDDR5X (+ 12 GB Extended Virtual RAM = 24GB total)",
      "storage": "512 GB UFS 3.1 high-speed storage",
      "mainCamera": "50MP Sony IMX890 Flagship OIS (1/1.56\", f/1.88, OIS, 1.0µm pixel size) + 50MP Ultra-Wide & 2.5cm Macro (114° FOV, Autofocus) + 2MP Depth with Dual Color Temperature Flash & 4K@60fps HDR Video Recording",
      "selfieCamera": "50MP Eye-Tracking Autofocus Front Camera (f/2.45, 4K@60fps UHD Video Recording, Dual LED Flash)",
      "battery": "5000 mAh Li-Po Long-Lasting Battery",
      "charging": "70W Ultra Charge Protocol (0 to 100% in ~45 mins)",
      "os": "Android 14 with HiOS 14 (Smart Breathing Action Light indicator, Ella AI Assistant, 3 Years Android Security Updates)",
      "network": "5G Dual SIM (Nano-SIM, dual stand-by), Classic Camera Side-Axis Design, Dual Stereo Speakers with Dolby Atmos & Hi-Res Audio, In-Display Optical Fingerprint, IR Blaster",
      "resolution": "FHD+ AMOLED (2436 x 1080 pixels), 20:9 ratio (~393 ppi)",
      "peakBrightness": "1000 nits peak brightness, 2160Hz high-frequency PWM dimming",
      "hdrSupport": "144Hz high refresh rate, 10-bit color depth (1.07 billion colors)",
      "dimensions": "164.0 x 74.5 x 7.7 mm, 189g",
      "buildMaterials": "Corning Gorilla Glass 5 front, glass back / eco-leather back, composite frame",
      "simSlot": "Dual SIM (Nano-SIM, dual stand-by)",
      "waterResistance": "IP54 splash and dust resistance",
      "stabilization": "OIS (Optical Image Stabilization) on 50MP Sony IMX890 main camera + EIS",
      "videoRecording": "4K @ 60fps, 4K @ 30fps HDR, 1080p @ 30/60fps with gyro-EIS",
      "opticsFeatures": "50MP Sony IMX890 (1/1.56\"), 50MP Ultra-Wide with macro AF, dual-color LED flash",
      "frontVideoRecording": "4K @ 60fps, 1080p @ 30/60fps with Eye-tracking AF",
      "wirelessCharging": "Not supported (70W Ultra Charge wired)",
      "wifiBluetooth": "Wi-Fi 6 (802.11ax dual-band), Bluetooth 5.3, NFC, IR Blaster",
      "specialHardware": "Classic rangefinder camera dial design, Smart Breathing Light indicator",
      "biometricsAudio": "In-display optical fingerprint scanner, dual stereo speakers with Dolby Atmos & Hi-Res"
    },
    "colors": [
      "Iceland Basaltic Dark",
      "Alps Snowy Silver",
      "Emerald Green"
    ],
    "colorImages": {
      "Iceland Basaltic Dark": "/images/tecno-camon-30-pro-basaltic-dark.webp",
      "Alps Snowy Silver": "/images/tecno-camon-30-pro-alps-silver.webp",
      "Emerald Green": "/images/tecno-camon-30-pro-emerald-green.webp"
    },
    "colorHexes": {
      "Iceland Basaltic Dark": "#25272a",
      "Alps Snowy Silver": "#d8dcde",
      "Emerald Green": "#6e9b81"
    },
    "popularInCities": [
      "Lahore",
      "Karachi",
      "Islamabad",
      "Rawalpindi",
      "Multan",
      "Faisalabad",
      "Peshawar",
      "Gujranwala"
    ],
    "images": [
      "/images/tecno-camon-30-pro-basaltic-dark.webp",
      "/images/tecno-camon-30-pro-alps-silver.webp",
      "/images/tecno-camon-30-pro-emerald-green.webp"
    ],
    "price": 93499,
    "metaTitle": "Tecno Camon 30 Pro 5G Price in Pakistan & Specs",
    "metaDescription": "Official Tecno Camon 30 Pro 5G price in Pakistan starts at Rs. 93,499. Check full specifications (12 GB LPDDR5X, 512 GB UFS 3.1 high-speed storage, 50MP Sony IMX890 Flagship OIS, 5000 mAh Li-Po Long-Lasting Battery), Official PTA Approved rates (Passport Tax: Rs. 40,500 / CNIC Tax: Rs. 50,400), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "tecno-spark-40-pro-plus",
    "name": "Tecno Spark 40 Pro Plus",
    "brand": "Tecno",
    "model": "Spark 40 Pro+ (8GB/256GB)",
    "pricePKR": 72999,
    "officialPricePKR": 79999,
    "marketPriceRangePKR": {
      "min": 68500,
      "max": 71500
    },
    "variants": [
      {
        "id": "spark40pp-8-256",
        "name": "8GB / 256GB",
        "ram": "8 GB (+ 8 GB Extended Virtual RAM = 16GB)",
        "storage": "256 GB UFS 2.2 built-in (microSD Card Slot supported up to 1TB)",
        "pricePKR": 72999,
        "officialPricePKR": 79999,
        "marketPriceRangePKR": {
          "min": 68500,
          "max": 71500
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 9580,
      "cnicTaxPKR": 11560,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 9580,
    "ptaCnicTax": 11560,
    "isLocallyAssembled": true,
    "releaseDate": "January 2025",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/phones/tecno-spark-40-pro-plus-pakistan-priceoye-dbjm9-500x500.webp",
    "tags": [
      "trending",
      "budget",
      "gaming"
    ],
    "specs": {
      "display": "6.78\" 1.5K 3D Curved AMOLED, 144Hz Refresh Rate, 1224 x 2720 pixels, 2160Hz PWM Dimming, 1500 nits Peak Brightness, Corning Gorilla Glass 5",
      "refreshRate": "144Hz 3D Curved AMOLED",
      "processor": "MediaTek Helio G200 (6nm) Octa-Core (2x2.2 GHz Cortex-A76 & 6x2.0 GHz Cortex-A55)",
      "ram": "8 GB (+ 8 GB Extended Virtual RAM = 16GB)",
      "storage": "256 GB UFS 2.2 built-in (microSD Card Slot supported up to 1TB)",
      "mainCamera": "50MP main with EIS and rear dual flash",
      "selfieCamera": "13MP Ultra-Clear Dual Flash Front Camera with AI Portrait & Eye-Tracking (f/2.2, 1080p@30fps)",
      "battery": "5200 mAh High-Density Long-Life Battery",
      "charging": "45W Super Charge Wired + 30W Magnetic Wireless Charging support",
      "os": "Android 15 with HiOS 15 (AI Call Noise Cancellation, AI Eraser 2.0, Ask Ella AI Assistant)",
      "network": "4G LTE Dual SIM (Nano-SIM, dual stand-by), IP64 Dust & Water Resistance, 1.5m Drop Resistance, Dual Stereo Speakers with Dolby Atmos & DTS, In-Display Optical Fingerprint",
      "resolution": "2720 x 1224 pixels (1.5K)",
      "peakBrightness": "1000 nits peak brightness",
      "hdrSupport": "144Hz refresh rate",
      "dimensions": "163.9 x 75.8 x 6.49 mm; 160 g",
      "buildMaterials": "Slim 6.49mm body with metal camera-module decoration",
      "simSlot": "Dual SIM (Nano-SIM, dual stand-by)",
      "waterResistance": "IP64 dust and water resistance",
      "stabilization": "Electronic Image Stabilization (EIS) with PDAF",
      "videoRecording": "2K (1440p) @ 30fps, 1080p @ 30/60fps with EIS",
      "opticsFeatures": "50MP imaging with electronic stabilization",
      "frontVideoRecording": "1080p @ 30fps with Dual micro-slit LED flash",
      "wirelessCharging": "30W wireless charging; 5W reverse wireless charging",
      "wifiBluetooth": "Wi-Fi 5 (802.11ac dual-band), Bluetooth 5.2, NFC",
      "specialHardware": "6.49mm body; infrared remote control; FreeLink",
      "biometricsAudio": "In-display fingerprint sensor; dual speakers with Dolby Atmos"
    },
    "colors": [
      "Nebula Black",
      "Aurora White",
      "Moon Titanium",
      "Tundra Green"
    ],
    "colorImages": {
      "Nebula Black": "/images/phones/tecno-spark-40-pro-plus-pakistan-priceoye-dbjm9-500x500.webp",
      "Aurora White": "/images/phones/tecno-spark-40-pro-plus-pakistan-priceoye-pb3tm-500x500.webp",
      "Moon Titanium": "/images/phones/tecno-spark-40-pro-plus-pakistan-priceoye-oa58m-500x500.webp",
      "Tundra Green": "/images/phones/tecno-spark-40-pro-plus-pakistan-priceoye-ahqfm-500x500.webp"
    },
    "colorHexes": {
      "Nebula Black": "#1f242d",
      "Aurora White": "#f0f3f6",
      "Moon Titanium": "#c4c7cc",
      "Tundra Green": "#4d685a"
    },
    "popularInCities": [
      "Lahore",
      "Karachi",
      "Multan",
      "Faisalabad",
      "Rawalpindi",
      "Peshawar"
    ],
    "images": [
      "/images/phones/tecno-spark-40-pro-plus-pakistan-priceoye-dbjm9-500x500.webp",
      "/images/phones/tecno-spark-40-pro-plus-pakistan-priceoye-pb3tm-500x500.webp",
      "/images/phones/tecno-spark-40-pro-plus-pakistan-priceoye-oa58m-500x500.webp",
      "/images/phones/tecno-spark-40-pro-plus-pakistan-priceoye-ahqfm-500x500.webp"
    ],
    "price": 72999,
    "metaTitle": "Tecno Spark 40 Pro Plus Price in Pakistan & Specs",
    "metaDescription": "Official Tecno Spark 40 Pro Plus price in Pakistan starts at Rs. 69,999. Check full specifications (8 GB, 256 GB UFS 2.2 built-in, 50MP main with EIS and rear dual flash, 5200 mAh High-Density Long-Life Battery), Official PTA Approved rates (Passport Tax: Rs. 9,580 / CNIC Tax: Rs. 11,560), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "infinix-note-40-pro",
    "name": "Infinix Note 40 Pro",
    "brand": "Infinix",
    "model": "Note 40 Pro (8GB/256GB)",
    "pricePKR": 63899,
    "officialPricePKR": 79999,
    "marketPriceRangePKR": {
      "min": 62500,
      "max": 65000
    },
    "variants": [
      {
        "id": "inf-n40p-8-256",
        "name": "8GB / 256GB",
        "ram": "8 GB (+ 8 GB Extended RAM = 16GB)",
        "storage": "256 GB UFS 2.2 storage",
        "pricePKR": 63899,
        "officialPricePKR": 79999,
        "marketPriceRangePKR": {
          "min": 62500,
          "max": 65000
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 40500,
      "cnicTaxPKR": 50400,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 40500,
    "ptaCnicTax": 50400,
    "isLocallyAssembled": true,
    "releaseDate": "April 2024",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/phones/infinix-note-40-pro-pakistan-priceoye-r52ud-500x500.webp",
    "tags": [
      "trending",
      "budget",
      "gaming"
    ],
    "specs": {
      "display": "6.78\" 3D Curved AMOLED, 120Hz Refresh Rate, 1080 x 2436 pixels, 1300 nits Peak Brightness, Corning Gorilla Glass",
      "refreshRate": "120Hz 3D Curved AMOLED",
      "processor": "MediaTek Helio G99 Ultimate (6nm) Octa-Core (2x2.2 GHz Cortex-A76 & 6x2.0 GHz Cortex-A55) with Cheetah X1 power chip",
      "ram": "8 GB (+ 8 GB Extended RAM = 16GB)",
      "storage": "256 GB Internal Storage",
      "mainCamera": "108MP OIS Main Camera (f/1.75, Superzoom 3x Lossless OIS) + 2MP Macro + 2MP Depth with Halo Light LED",
      "selfieCamera": "32MP Front Camera (f/2.2, Dual Flash, 1080p@30fps Video)",
      "battery": "5000 mAh All-Round FastCharge 2.0 Battery",
      "charging": "70W Multi-Speed FastCharge + 20W Wireless MagCharge + Reverse Wired & Wireless Charging",
      "os": "Android 14 with XOS 14 (Active Halo AI Lighting & Folax AI)",
      "network": "4G LTE Dual SIM, IP54 Splash Resistant, JBL Tuned Dual Stereo Speakers, In-Display Fingerprint",
      "resolution": "FHD+ 3D Curved AMOLED (2436 x 1080 pixels), 20:9 ratio (~393 ppi)",
      "peakBrightness": "1300 nits peak brightness, 2160Hz PWM dimming",
      "hdrSupport": "120Hz refresh rate, 10-bit color, TÜV Rheinland Low Blue Light",
      "dimensions": "164.3 x 74.5 x 8.09 mm, 190g",
      "buildMaterials": "Corning Gorilla Glass 5 front, eco-leather / glass back",
      "simSlot": "Dual SIM (Nano-SIM, dual stand-by)",
      "waterResistance": "IP54 dust and splash resistant",
      "stabilization": "OIS (Optical Image Stabilization) on 108MP main camera + EIS",
      "videoRecording": "2K (1440p) @ 30fps, 1080p @ 30/60fps with gyro-EIS",
      "opticsFeatures": "108MP OIS 3x Superzoom, 2MP Macro, 2MP Depth, Active Halo AI lighting ring",
      "frontVideoRecording": "1080p @ 30/60fps with Dual-LED flash",
      "wirelessCharging": "20W Wireless MagCharge + 70W Multi-Speed FastCharge 2.0 wired",
      "wifiBluetooth": "Wi-Fi 5 (802.11ac dual-band), Bluetooth 5.2, NFC, IR remote control",
      "specialHardware": "Cheetah X1 dedicated power management chip, Active Halo ambient LED lighting",
      "biometricsAudio": "In-display optical fingerprint scanner, dual stereo speakers tuned by JBL with Hi-Res audio"
    },
    "colors": [
      "Vintage Green",
      "Titan Gold",
      "Obsidian Black",
      "Racing Edition"
    ],
    "colorImages": {
      "Vintage Green": "/images/phones/infinix-note-40-pro-pakistan-priceoye-r52ud-500x500.webp",
      "Titan Gold": "/images/phones/infinix-note-40-pro-pakistan-priceoye-n4uwu-500x500.webp",
      "Obsidian Black": "/images/phones/infinix-note-40-pro-pakistan-priceoye-sirm5-500x500.webp",
      "Racing Edition": "/images/phones/infinix-note-40-pro-pakistan-priceoye-xhn8m-500x500.webp"
    },
    "colorHexes": {
      "Vintage Green": "#495a48",
      "Titan Gold": "#d8c29d",
      "Obsidian Black": "#2b2c30",
      "Racing Edition": "#c4c7cc"
    },
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Faisalabad",
      "Rawalpindi",
      "Gujranwala",
      "Peshawar"
    ],
    "images": [
      "/images/phones/infinix-note-40-pro-pakistan-priceoye-r52ud-500x500.webp",
      "/images/phones/infinix-note-40-pro-pakistan-priceoye-n4uwu-500x500.webp",
      "/images/phones/infinix-note-40-pro-pakistan-priceoye-sirm5-500x500.webp",
      "/images/phones/infinix-note-40-pro-pakistan-priceoye-xhn8m-500x500.webp"
    ],
    "price": 63899,
    "metaTitle": "Infinix Note 40 Pro Price in Pakistan & Specs",
    "metaDescription": "Official Infinix Note 40 Pro price in Pakistan starts at Rs. 63,899. Check full specifications (8 GB, 256 GB Internal Storage, 108MP OIS Main Camera, 5000 mAh All-Round FastCharge 2.0 Battery), Official PTA Approved rates (Passport Tax: Rs. 40,500 / CNIC Tax: Rs. 50,400), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "infinix-gt-20-pro-5g",
    "name": "Infinix GT 20 Pro 5G",
    "brand": "Infinix",
    "model": "GT 20 Pro 5G (12GB/256GB)",
    "pricePKR": 87999,
    "officialPricePKR": 99999,
    "marketPriceRangePKR": {
      "min": 86000,
      "max": 89500
    },
    "variants": [
      {
        "id": "gt20pro-12-256",
        "name": "12GB / 256GB",
        "ram": "12 GB (+ 12 GB Extended RAM = 24GB)",
        "storage": "256 GB UFS 3.1 high-speed storage (microSD dedicated slot up to 1TB)",
        "pricePKR": 87999,
        "officialPricePKR": 99999,
        "marketPriceRangePKR": {
          "min": 86000,
          "max": 89500
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 40500,
      "cnicTaxPKR": 50400,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 40500,
    "ptaCnicTax": 50400,
    "isLocallyAssembled": true,
    "releaseDate": "May 2024",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/infinix-gt-20-pro-mecha-silver.webp",
    "tags": [
      "trending",
      "gaming",
      "budget"
    ],
    "specs": {
      "display": "6.78\" FHD+ 144Hz Bezel-less AMOLED, 1080 x 2436 pixels, 1300 nits Peak Brightness, 2160Hz PWM Dimming, Dedicated Pixelworks X5 Turbo Gaming Display Chip",
      "refreshRate": "144Hz Bezel-less Esports AMOLED",
      "processor": "MediaTek Dimensity 8200 Ultimate 5G (4nm) Octa-Core (1x3.1 GHz Cortex-A78 & 3x3.0 GHz Cortex-A78 & 4x2.0 GHz Cortex-A55) with Mali-G610 MC6 GPU & Pixelworks Gaming Chip",
      "ram": "12 GB LPDDR5X (+ 12 GB Extended RAM = 24GB)",
      "storage": "256 GB UFS 3.1 ultra-fast storage (dedicated microSDXC slot up to 1TB)",
      "mainCamera": "108MP OIS Ultra-Clear Gaming Camera (Samsung HM6, f/1.75, OIS, 1/1.67\", Quad Flash) + 2MP Macro + 2MP Depth with 4K@60fps Ultra Video Recording",
      "selfieCamera": "32MP Dual Flash Wide-Angle Front Camera (f/2.2, 2K@30fps Video)",
      "battery": "5000 mAh High-Density Esports Battery with Bypass Charging Mode",
      "charging": "45W Hyper Charge Protocol + Hyper Charge Smart Mode",
      "os": "Android 14 with Clean GT OS / XOS 14 (No bloatware, 2 Major Android Upgrades & 3 Years Security Patches)",
      "network": "5G Dual SIM (Nano-SIM, dual stand-by), Cyber Mecha Design with Customizable RGB Mecha Loop LED Interface, IP54 Dust & Splash Resistance, VC Liquid Cooling, Dual Stereo Speakers Sound by JBL, In-Display Fingerprint",
      "resolution": "FHD+ Bezel-less AMOLED (2436 x 1080 pixels), 20:9 ratio (~393 ppi)",
      "peakBrightness": "1300 nits peak brightness, 2304Hz PWM dimming",
      "hdrSupport": "144Hz esports refresh rate, 360Hz touch sampling (1500Hz instantaneous)",
      "dimensions": "164.3 x 75.4 x 8.15 mm, 194g",
      "buildMaterials": "Glass front, Cyber Mecha design back with Mecha Loop RGB mini-LED interface",
      "simSlot": "Dual SIM (Nano-SIM, dual stand-by)",
      "waterResistance": "IP54 dust and splash resistance",
      "stabilization": "OIS (Optical Image Stabilization) on 108MP Samsung HM6 sensor + EIS",
      "videoRecording": "4K @ 60fps, 4K @ 30fps, 1080p @ 30/60/120fps with gyro-EIS",
      "opticsFeatures": "108MP Samsung HM6 (1/1.67\"), OIS, 2MP Macro, 2MP Depth, Quad-LED flash",
      "frontVideoRecording": "2K (1440p) @ 30fps, 1080p @ 30/60fps with Dual-LED flash",
      "wirelessCharging": "Not supported (45W Hyper Charge wired with bypass charging)",
      "wifiBluetooth": "Wi-Fi 6 (802.11ax dual-band), Bluetooth 5.3, NFC, IR Blaster",
      "specialHardware": "Pixelworks X5 Turbo dedicated gaming display chip (120fps MEMC frame insertion), Mecha Loop RGB LED",
      "biometricsAudio": "In-display optical fingerprint scanner, dual stereo speakers tuned by JBL with DTS"
    },
    "colors": [
      "Mecha Silver",
      "Mecha Blue",
      "Mecha Orange"
    ],
    "colorImages": {
      "Mecha Silver": "/images/infinix-gt-20-pro-mecha-silver.webp",
      "Mecha Blue": "/images/infinix-gt-20-pro-mecha-blue.webp",
      "Mecha Orange": "/images/infinix-gt-20-pro-mecha-orange.webp"
    },
    "colorHexes": {
      "Mecha Silver": "#d2d6dc",
      "Mecha Blue": "#23374d",
      "Mecha Orange": "#373e48"
    },
    "popularInCities": [
      "Lahore",
      "Karachi",
      "Islamabad",
      "Rawalpindi",
      "Multan",
      "Faisalabad",
      "Peshawar",
      "Quetta"
    ],
    "images": [
      "/images/infinix-gt-20-pro-mecha-silver.webp",
      "/images/infinix-gt-20-pro-mecha-blue.webp",
      "/images/infinix-gt-20-pro-mecha-orange.webp"
    ],
    "price": 87999,
    "metaTitle": "Infinix GT 20 Pro 5G Price in Pakistan & Specs",
    "metaDescription": "Official Infinix GT 20 Pro 5G price in Pakistan starts at Rs. 87,999. Check full specifications (12 GB LPDDR5X, 256 GB UFS 3.1 ultra-fast storage, 108MP OIS Ultra-Clear Gaming Camera, 5000 mAh High-Density Esports Battery with Bypass Charging Mode), Official PTA Approved rates (Passport Tax: Rs. 40,500 / CNIC Tax: Rs. 50,400), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "vivo-v40-5g",
    "name": "Vivo V40 5G",
    "brand": "Vivo",
    "model": "V40 5G (12GB/256GB)",
    "pricePKR": 126899,
    "officialPricePKR": 139999,
    "marketPriceRangePKR": {
      "min": 125000,
      "max": 129000
    },
    "variants": [
      {
        "id": "vivo-v40-12-256",
        "name": "12GB / 256GB",
        "ram": "12 GB (+ 12 GB Extended RAM = 24GB)",
        "storage": "256 GB UFS 2.2 storage",
        "pricePKR": 126899,
        "officialPricePKR": 139999,
        "marketPriceRangePKR": {
          "min": 125000,
          "max": 129000
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 68900,
      "cnicTaxPKR": 84200,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 68900,
    "ptaCnicTax": 84200,
    "isLocallyAssembled": true,
    "releaseDate": "August 2024",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/vivo-v40-stellar-silver.webp",
    "tags": [
      "trending",
      "camera"
    ],
    "specs": {
      "display": "6.78\" 1.5K 3D Curved AMOLED, 120Hz Refresh Rate, 2800 x 1260 pixels, 4500 nits Local Peak Brightness, HDR10+, 100% DCI-P3, Schott α Glass",
      "refreshRate": "120Hz 1.5K 3D Curved AMOLED",
      "processor": "Qualcomm Snapdragon 7 Gen 3 (4nm) Octa-Core (1x2.63 GHz & 3x2.4 GHz & 4x1.8 GHz) with Adreno 720 GPU",
      "ram": "12 GB LPDDR4X (+ 12 GB Extended RAM = 24GB total)",
      "storage": "256 GB UFS 2.2 ultra-fast storage",
      "mainCamera": "ZEISS Co-Engineered Optics: 50MP Main OIS (f/1.88, 1/1.56\", OIS, ZEISS T* Coating) + 50MP Ultra Wide-Angle (f/2.0, 119° FOV, Autofocus) with Smart Aura Light Portrait 3.0",
      "selfieCamera": "50MP ZEISS Group Selfie Front Camera (f/2.0, 92° Wide FOV, Autofocus, 4K@30fps UHD Video)",
      "battery": "5500 mAh BlueVolt Silicon-Carbon Battery (ultra-slim 7.58mm body)",
      "charging": "80W FlashCharge Wired Protocol (100% in ~48 mins)",
      "os": "Android 14 with Funtouch OS 14 (50-Month Smooth Experience Certified, AI Eraser & Photo Enhance)",
      "network": "5G Dual SIM (Nano-SIM, dual stand-by / eSIM), IP68 & IP69 Dust and Water Resistance (immersible up to 1.5m for 30 min), Dual Stereo Speakers, In-Display Optical Fingerprint",
      "resolution": "1.5K 3D Curved AMOLED (2800 x 1260 pixels), 20:9 ratio (~453 ppi)",
      "peakBrightness": "4500 nits local peak brightness, 1200 nits HBM",
      "hdrSupport": "HDR10+, 120Hz refresh rate, DCI-P3 100% color gamut",
      "dimensions": "164.2 x 75.0 x 7.58 mm, 190g",
      "buildMaterials": "Corning Gorilla Glass front, AG matte glass back, ultra-slim 7.58mm frame",
      "simSlot": "Dual SIM (Nano-SIM, dual stand-by, eSIM supported)",
      "waterResistance": "IP68 and IP69 water and dust resistance (can withstand high-pressure water jets)",
      "stabilization": "OIS (Optical Image Stabilization) on 50MP ZEISS main camera",
      "videoRecording": "4K @ 30fps, 1080p @ 30/60fps with gyro-EIS and OIS",
      "opticsFeatures": "ZEISS Optics with T* Coating, 50MP Main (1/1.56\"), 50MP Ultra-Wide (119°), ZEISS Multifocal Portrait, Smart Aura Light",
      "frontVideoRecording": "4K @ 30fps, 1080p @ 30/60fps with autofocus (92° wide FOV)",
      "wirelessCharging": "Not supported (80W FlashCharge wired)",
      "wifiBluetooth": "Wi-Fi 6 (802.11ax dual-band), Bluetooth 5.4, NFC",
      "specialHardware": "BlueVolt 5500 mAh silicon-carbon high-density battery in 7.58mm ultra-thin body",
      "biometricsAudio": "In-display optical fingerprint scanner, dual stereo speakers with Hi-Res audio"
    },
    "colors": [
      "Stellar Silver",
      "Nebula Purple"
    ],
    "colorImages": {
      "Stellar Silver": "/images/vivo-v40-stellar-silver.webp",
      "Nebula Purple": "/images/vivo-v40-nebula-purple.webp"
    },
    "colorHexes": {
      "Stellar Silver": "#6b7280",
      "Nebula Purple": "#645374"
    },
    "popularInCities": [
      "Lahore",
      "Karachi",
      "Islamabad",
      "Rawalpindi",
      "Multan",
      "Faisalabad",
      "Peshawar",
      "Sialkot"
    ],
    "images": [
      "/images/vivo-v40-stellar-silver.webp",
      "/images/vivo-v40-nebula-purple.webp"
    ],
    "price": 126899,
    "metaTitle": "Vivo V40 5G Price in Pakistan & Specs",
    "metaDescription": "Official Vivo V40 5G price in Pakistan starts at Rs. 126,899. Check full specifications (12 GB LPDDR4X, 256 GB UFS 2.2 ultra-fast storage, ZEISS Co-Engineered Optics: 50MP Main OIS, 5500 mAh BlueVolt Silicon-Carbon Battery), Official PTA Approved rates (Passport Tax: Rs. 68,900 / CNIC Tax: Rs. 84,200), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "vivo-v30-5g",
    "name": "Vivo V30 5G",
    "brand": "Vivo",
    "model": "V30 5G (12GB/256GB)",
    "pricePKR": 110500,
    "officialPricePKR": 129999,
    "marketPriceRangePKR": {
      "min": 109000,
      "max": 113000
    },
    "variants": [
      {
        "id": "vivo-v30-12-256",
        "name": "12GB / 256GB",
        "ram": "12 GB (+ 12 GB Extended RAM = 24GB)",
        "storage": "256 GB UFS 2.2 internal storage",
        "pricePKR": 110500,
        "officialPricePKR": 129999,
        "marketPriceRangePKR": {
          "min": 109000,
          "max": 113000
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 68900,
      "cnicTaxPKR": 84200,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 68900,
    "ptaCnicTax": 84200,
    "isLocallyAssembled": true,
    "releaseDate": "March 2024",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/phones/vivo-v30-5g-pakistan-priceoye-2ahpt-500x500.webp",
    "tags": [
      "trending",
      "camera",
      "gaming"
    ],
    "specs": {
      "display": "6.78\" 1.5K 3D Curved AMOLED, 120Hz Refresh Rate, 2800 x 1260 pixels, 2800 nits Peak Brightness, HDR10+",
      "refreshRate": "120Hz 1.5K Curved AMOLED",
      "processor": "Qualcomm Snapdragon 7 Gen 3 (4nm) Octa-Core (1x2.63 GHz & 3x2.4 GHz & 4x1.8 GHz) with Adreno 720 GPU",
      "ram": "12 GB (+ 12 GB Extended RAM = 24GB)",
      "storage": "256 GB Internal Storage",
      "mainCamera": "50MP VCS True Color Main (f/1.88, OIS) + 50MP Ultra Wide-Angle (119° FOV, Autofocus) with Studio-Quality Aura Light Portrait 2.0",
      "selfieCamera": "50MP Group Selfie Camera (f/2.0, 92° Wide Angle, Autofocus, 4K Video)",
      "battery": "5000 mAh Ultra-Slim High-Density Battery (7.45mm slim profile)",
      "charging": "80W FlashCharge (100% in 48 mins)",
      "os": "Android 14 with Funtouch OS 14 (50-Month Smooth Experience Certified)",
      "network": "5G Dual SIM, IP54 Dust & Splash Resistance, Hi-Res Audio, In-Display Optical Fingerprint",
      "resolution": "1.5K 3D Curved AMOLED (2800 x 1260 pixels), 20:9 ratio (~453 ppi)",
      "peakBrightness": "2800 nits local peak brightness, 1200 nits HBM",
      "hdrSupport": "HDR10+, 120Hz refresh rate",
      "dimensions": "164.4 x 75.1 x 7.45 mm, 186g",
      "buildMaterials": "Glass front, 3D curved glass back with 3D Petal or Fluorite AG finish",
      "simSlot": "Dual SIM (Nano-SIM, dual stand-by)",
      "waterResistance": "IP54 dust and splash resistance",
      "stabilization": "OIS (Optical Image Stabilization) on 50MP VCS True Color main camera",
      "videoRecording": "4K @ 30fps, 1080p @ 30/60fps with gyro-EIS and OIS",
      "opticsFeatures": "50MP VCS True Color (1/1.55\", OIS), 50MP Ultra-Wide (119° FOV), Studio-quality Aura Light ring",
      "frontVideoRecording": "4K @ 30fps, 1080p @ 30fps with AF (92° wide FOV)",
      "wirelessCharging": "Not supported (80W FlashCharge wired)",
      "wifiBluetooth": "Wi-Fi 6 (802.11ax dual-band), Bluetooth 5.4, NFC",
      "specialHardware": "Studio-Grade Aura Light Portrait system with smart color temperature adjustment",
      "biometricsAudio": "In-display optical fingerprint scanner, Hi-Res audio, single bottom speaker with sound boost"
    },
    "colors": [
      "Peacock Green",
      "Waving Aqua"
    ],
    "colorImages": {
      "Peacock Green": "/images/phones/vivo-v30-5g-pakistan-priceoye-2ahpt-500x500.webp",
      "Waving Aqua": "/images/phones/vivo-v30-5g-pakistan-priceoye-0ij9a-500x500.webp"
    },
    "colorHexes": {
      "Peacock Green": "#3a6b66",
      "Waving Aqua": "#a5d0d8"
    },
    "popularInCities": [
      "Lahore",
      "Karachi",
      "Islamabad",
      "Multan",
      "Faisalabad",
      "Sialkot"
    ],
    "images": [
      "/images/phones/vivo-v30-5g-pakistan-priceoye-2ahpt-500x500.webp",
      "/images/phones/vivo-v30-5g-pakistan-priceoye-0ij9a-500x500.webp"
    ],
    "price": 110500,
    "metaTitle": "Vivo V30 5G Price in Pakistan & Specs",
    "metaDescription": "Official Vivo V30 5G price in Pakistan starts at Rs. 110,500. Check full specifications (12 GB, 256 GB Internal Storage, 50MP VCS True Color Main, 5000 mAh Ultra-Slim High-Density Battery), Official PTA Approved rates (Passport Tax: Rs. 68,900 / CNIC Tax: Rs. 84,200), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "xiaomi-redmi-note-13-pro",
    "name": "Xiaomi Redmi Note 13 Pro",
    "brand": "Xiaomi",
    "model": "Redmi Note 13 Pro (8GB/256GB)",
    "pricePKR": 61500,
    "officialPricePKR": 74999,
    "marketPriceRangePKR": {
      "min": 60500,
      "max": 63500
    },
    "variants": [
      {
        "id": "redmi-n13p-8-256",
        "name": "8GB / 256GB",
        "ram": "8 GB (+ 8 GB Extended RAM = 16GB)",
        "storage": "256 GB UFS 2.2 built-in (microSD Card Slot supported)",
        "pricePKR": 61500,
        "officialPricePKR": 74999,
        "marketPriceRangePKR": {
          "min": 60500,
          "max": 63500
        }
      },
      {
        "id": "redmi-n13p-12-512",
        "name": "12GB / 512GB",
        "ram": "12 GB (+ 12 GB Extended RAM = 24GB)",
        "storage": "512 GB UFS 2.2 built-in (microSD Card Slot supported)",
        "pricePKR": 68999,
        "officialPricePKR": 89999,
        "marketPriceRangePKR": {
          "min": 67500,
          "max": 71000
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 40500,
      "cnicTaxPKR": 50400,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 40500,
    "ptaCnicTax": 50400,
    "isLocallyAssembled": true,
    "releaseDate": "January 2024",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/phones/xiaomi-redmi-note-13-pro-pakistan-priceoye-8zikv-500x500.webp",
    "tags": [
      "trending",
      "budget",
      "camera"
    ],
    "specs": {
      "display": "6.67\" FHD+ AMOLED, 120Hz Refresh Rate, 1080 x 2400 pixels, 1300 nits Peak Brightness, Corning Gorilla Glass 5",
      "refreshRate": "120Hz AMOLED",
      "processor": "MediaTek Helio G99 Ultra (6nm) Octa-Core (2x2.2 GHz Cortex-A76 & 6x2.0 GHz Cortex-A55) with Mali-G57 MC2 GPU",
      "ram": "8 GB / 12 GB LPDDR4X (+ 8 GB Memory Extension)",
      "storage": "256 GB / 512 GB UFS 2.2 built-in (microSD Card Slot supported)",
      "mainCamera": "200MP Main Sensor (f/1.65, 1/1.4\", OIS, 4x In-Sensor Lossless Zoom) + 8MP Ultra-Wide (f/2.2, 118° FOV) + 2MP Macro (f/2.4)",
      "selfieCamera": "16MP Front Camera (f/2.4, 1080p@60fps Video with AI Beautify)",
      "battery": "5000 mAh High-Capacity Battery",
      "charging": "67W Turbo Fast Charging (100% in 45 mins)",
      "os": "Android 13 with MIUI 14 (Upgradable to Xiaomi HyperOS with 3 Major OS Upgrades)",
      "network": "4G LTE Dual SIM, IP54 Splash Resistant, Dual Stereo Speakers with Dolby Atmos, 3.5mm Headphone Jack, In-Screen Fingerprint",
      "resolution": "FHD+ AMOLED (2400 x 1080 pixels), 20:9 ratio (~395 ppi)",
      "peakBrightness": "1300 nits peak brightness, 1920Hz PWM dimming",
      "hdrSupport": "120Hz refresh rate, DCI-P3 100%, Dolby Vision playback support",
      "dimensions": "161.1 x 75.0 x 7.98 mm, 188g",
      "buildMaterials": "Corning Gorilla Glass 5 front, composite back, ultra-slim bottom chin",
      "simSlot": "Hybrid Dual SIM (Nano-SIM, dual stand-by, microSD expandable)",
      "waterResistance": "IP54 splash and dust resistance",
      "stabilization": "OIS (Optical Image Stabilization) + EIS dual stabilization on 200MP sensor",
      "videoRecording": "1080p @ 30/60fps, 720p @ 30fps with EIS (MediaTek Helio G99-Ultra ISP limits to 1080p60)",
      "opticsFeatures": "200MP Samsung ISOCELL HP3 (1/1.4\", f/1.65), 4x In-Sensor Lossless Zoom, 8MP Ultra-wide, 2MP Macro",
      "frontVideoRecording": "1080p @ 30/60fps",
      "wirelessCharging": "Not supported (67W Turbo Charge wired)",
      "wifiBluetooth": "Wi-Fi 5 (802.11ac dual-band), Bluetooth 5.2, NFC, IR Blaster",
      "specialHardware": "Xiaomi Imaging Engine algorithm with 200MP ultra-clear detail capture, IR remote",
      "biometricsAudio": "In-display optical fingerprint scanner with heart-rate detection, dual stereo speakers with Dolby Atmos, 3.5mm jack"
    },
    "colors": [
      "Midnight Black",
      "Lavender Purple",
      "Forest Green"
    ],
    "colorImages": {
      "Midnight Black": "/images/phones/xiaomi-redmi-note-13-pro-pakistan-priceoye-8zikv-500x500.webp",
      "Lavender Purple": "/images/phones/xiaomi-redmi-note-13-pro-pakistan-priceoye-da8y9-500x500.webp",
      "Forest Green": "/images/phones/xiaomi-redmi-note-13-pro-pakistan-priceoye-yunsm-500x500.webp"
    },
    "colorHexes": {
      "Midnight Black": "#222328",
      "Lavender Purple": "#d6c8e3",
      "Forest Green": "#3a5449"
    },
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Islamabad",
      "Rawalpindi",
      "Multan",
      "Faisalabad"
    ],
    "images": [
      "/images/phones/xiaomi-redmi-note-13-pro-pakistan-priceoye-8zikv-500x500.webp",
      "/images/phones/xiaomi-redmi-note-13-pro-pakistan-priceoye-da8y9-500x500.webp",
      "/images/phones/xiaomi-redmi-note-13-pro-pakistan-priceoye-yunsm-500x500.webp"
    ],
    "price": 61500,
    "metaTitle": "Xiaomi Redmi Note 13 Pro Price in Pakistan & Specs",
    "metaDescription": "Official Xiaomi Redmi Note 13 Pro price in Pakistan starts at Rs. 61,500. Check full specifications (8 GB, 256 GB, 200MP Main Sensor, 5000 mAh High-Capacity Battery), Official PTA Approved rates (Passport Tax: Rs. 40,500 / CNIC Tax: Rs. 50,400), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "xiaomi-redmi-13",
    "name": "Xiaomi Redmi 13",
    "brand": "Xiaomi",
    "model": "Redmi 13 (8GB/128GB, 8GB/256GB)",
    "pricePKR": 39999,
    "officialPricePKR": 44999,
    "marketPriceRangePKR": {
      "min": 39000,
      "max": 41500
    },
    "variants": [
      {
        "id": "redmi-13-8-128",
        "name": "8GB / 128GB",
        "ram": "8 GB (+ 8 GB Virtual Memory Extension = 16GB)",
        "storage": "128 GB built-in (microSD Card Slot supported up to 1TB)",
        "pricePKR": 39999,
        "officialPricePKR": 40999,
        "marketPriceRangePKR": {
          "min": 39000,
          "max": 41500
        }
      },
      {
        "id": "redmi-13-8-256",
        "name": "8GB / 256GB",
        "ram": "8 GB (+ 8 GB Virtual Memory Extension = 16GB)",
        "storage": "256 GB built-in (microSD Card Slot supported up to 1TB)",
        "pricePKR": 44999,
        "officialPricePKR": 44999,
        "marketPriceRangePKR": {
          "min": 43500,
          "max": 46000
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 9580,
      "cnicTaxPKR": 11560,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 9580,
    "ptaCnicTax": 11560,
    "isLocallyAssembled": true,
    "releaseDate": "June 2024",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/xiaomi-redmi-13-midnight-black.webp",
    "tags": [
      "trending",
      "budget"
    ],
    "specs": {
      "display": "6.79\" FHD+ (1080 x 2460 pixels) 90Hz AdaptiveSync IPS LCD Display, 550 nits (HBM) Peak Brightness, Corning Gorilla Glass with Wet Touch Technology, TÜV Rheinland Triple Low Blue Light Certification",
      "refreshRate": "90Hz AdaptiveSync FHD+",
      "processor": "MediaTek Helio G91-Ultra (12nm) Octa-Core (2x2.0 GHz Cortex-A75 & 6x1.8 GHz Cortex-A55) with Mali-G52 MC2 GPU",
      "ram": "8 GB LPDDR4X (+ 8 GB Virtual Memory Extension = 16GB total)",
      "storage": "128 GB / 256 GB built-in (microSD Card Slot supported up to 1TB via hybrid slot)",
      "mainCamera": "108MP Ultra-Clear Super Main Sensor (Samsung ISOCELL HM6, 1/1.67\", f/1.75, 9-in-1 Super Pixel, 3x In-Sensor Lossless Zoom) + 2MP Macro (f/2.4) with Soft-Light Ring & 1080p Video",
      "selfieCamera": "13MP Soft-Light Ring Front Camera (f/2.45, 1080p Video Recording, Natural Glow Beautify)",
      "battery": "5030 mAh High-Capacity Long-Lasting Battery (up to 19 days standby)",
      "charging": "33W Fast Charging Protocol (0 to 50% in ~26 minutes via Type-C)",
      "os": "Xiaomi HyperOS based on Android 14 (36-Month Seamless Fluency Certified)",
      "network": "4G LTE Dual SIM (Nano-SIM, dual stand-by), Sleek Premium Glass Back Design (8.3mm thin), IP53 Dust and Splash Resistant, Side Fingerprint Sensor, 3.5mm Headphone Jack, IR Blaster, FM Radio",
      "resolution": "FHD+ IPS LCD (2460 x 1080 pixels), 20.5:9 ratio (~396 ppi)",
      "peakBrightness": "550 nits peak brightness (HBM)",
      "hdrSupport": "90Hz AdaptiveSync refresh rate, TÜV Rheinland certified",
      "dimensions": "168.6 x 76.3 x 8.3 mm, 205g",
      "buildMaterials": "Corning Gorilla Glass front, premium glass back panel, plastic frame",
      "simSlot": "Hybrid Dual SIM (Nano-SIM, dual stand-by, microSD slot)",
      "waterResistance": "IP53 dust and splash protection",
      "stabilization": "Electronic Image Stabilization (EIS) with PDAF",
      "videoRecording": "1080p @ 30fps, 720p @ 30fps (Helio G91-Ultra ISP limits to 1080p30)",
      "opticsFeatures": "108MP Samsung ISOCELL HM6 (1/1.67\", f/1.75), 3x in-sensor lossless zoom, 2MP Macro",
      "frontVideoRecording": "1080p @ 30fps with soft-light ring",
      "wirelessCharging": "Not supported (33W wired fast charging)",
      "wifiBluetooth": "Wi-Fi 5 (802.11ac dual-band), Bluetooth 5.4, FM radio, 3.5mm headphone jack, IR Blaster",
      "specialHardware": "Flash notification ring on back, IR blaster for home appliances control",
      "biometricsAudio": "Side-mounted capacitive fingerprint sensor, single loudspeaker, 3.5mm audio jack"
    },
    "colors": [
      "Midnight Black",
      "Sandy Gold",
      "Pearl Pink",
      "Ocean Blue"
    ],
    "colorImages": {
      "Midnight Black": "/images/xiaomi-redmi-13-midnight-black.webp",
      "Sandy Gold": "/images/xiaomi-redmi-13-sandy-gold.webp",
      "Pearl Pink": "/images/xiaomi-redmi-13-pearl-pink.webp",
      "Ocean Blue": "/images/xiaomi-redmi-13-ocean-blue.webp"
    },
    "colorHexes": {
      "Midnight Black": "#1e1f23",
      "Sandy Gold": "#f3e5c8",
      "Pearl Pink": "#f6d5da",
      "Ocean Blue": "#bad7e5"
    },
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Faisalabad",
      "Rawalpindi",
      "Gujranwala",
      "Multan",
      "Peshawar",
      "Hyderabad",
      "Quetta"
    ],
    "images": [
      "/images/xiaomi-redmi-13-midnight-black.webp",
      "/images/xiaomi-redmi-13-sandy-gold.webp",
      "/images/xiaomi-redmi-13-pearl-pink.webp",
      "/images/xiaomi-redmi-13-ocean-blue.webp"
    ],
    "price": 39999,
    "metaTitle": "Xiaomi Redmi 13 Price in Pakistan & Specs",
    "metaDescription": "Official Xiaomi Redmi 13 price in Pakistan starts at Rs. 39,999. Check full specifications (8 GB LPDDR4X, 128 GB, 108MP Ultra-Clear Super Main Sensor, 5030 mAh High-Capacity Long-Lasting Battery), Official PTA Approved rates (Passport Tax: Rs. 9,580 / CNIC Tax: Rs. 11,560), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "realme-12-pro-plus-5g",
    "name": "Realme 12 Pro Plus 5G",
    "brand": "Realme",
    "model": "Realme 12 Pro+ 5G (12GB/512GB)",
    "pricePKR": 104999,
    "officialPricePKR": 139999,
    "marketPriceRangePKR": {
      "min": 102000,
      "max": 107500
    },
    "variants": [
      {
        "id": "realme12pp-12-512",
        "name": "12GB / 512GB",
        "ram": "12 GB (+ 12 GB Dynamic RAM = 24GB)",
        "storage": "512 GB UFS 3.1 high-speed storage",
        "pricePKR": 104999,
        "officialPricePKR": 139999,
        "marketPriceRangePKR": {
          "min": 102000,
          "max": 107500
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 68900,
      "cnicTaxPKR": 84200,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 68900,
    "ptaCnicTax": 84200,
    "isLocallyAssembled": true,
    "releaseDate": "February 2024",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/realme-12-pro-plus-submarine-blue.webp",
    "tags": [
      "trending",
      "camera",
      "gaming"
    ],
    "specs": {
      "display": "6.7\" FHD+ 3D Curved AMOLED, 120Hz Refresh Rate, 1080 x 2412 pixels, 2160Hz PWM Dimming, 950 nits Peak Brightness",
      "refreshRate": "120Hz Curved AMOLED",
      "processor": "Qualcomm Snapdragon 7s Gen 2 (4nm) Octa-Core (4x2.40 GHz Cortex-A78 & 4x1.95 GHz Cortex-A55) with Adreno 710 GPU",
      "ram": "12 GB (+ 12 GB Dynamic RAM = 24GB)",
      "storage": "512 GB UFS 3.1 high-speed storage",
      "mainCamera": "64MP Periscope Telephoto (f/2.6, 71mm, 3x Optical / 6x Lossless / 120x SuperZoom, OIS, OmniVision OV64B) + 50MP Sony IMX890 Main (f/1.8, 24mm, OIS) + 8MP Ultra-Wide (f/2.2, 112° FOV)",
      "selfieCamera": "32MP Sony Selfie Camera (f/2.4, 90° FOV, 1080p@30fps)",
      "battery": "5000 mAh Massive Battery with 3D Vapor Chamber Cooling",
      "charging": "67W SUPERVOOC Charge (50% in 19 mins)",
      "os": "Android 14 with Realme UI 5.0 (2 Major Android Upgrades & 3 Years Security Patches)",
      "network": "5G Dual SIM, Premium Vegan Leather Design with Luxury Watch Dial, IP65 Water & Dust Resistance, Dual Stereo Speakers with Dolby Atmos & Hi-Res Audio, In-Display Fingerprint",
      "resolution": "FHD+ 3D Curved AMOLED (2412 x 1080 pixels), 20:9 ratio (~394 ppi)",
      "peakBrightness": "950 nits peak brightness, 2160Hz high-frequency PWM dimming",
      "hdrSupport": "120Hz refresh rate, 1.07 billion colors (10-bit), Pro-XDR display",
      "dimensions": "161.5 x 74.0 x 8.75 mm, 196g",
      "buildMaterials": "Submarine-inspired luxury watch dial design, premium vegan leather back, golden fluted bezel",
      "simSlot": "Dual SIM (Nano-SIM, dual stand-by)",
      "waterResistance": "IP65 water and dust resistance",
      "stabilization": "Dual OIS: Optical Image Stabilization on 50MP Sony IMX890 and 64MP Periscope Telephoto",
      "videoRecording": "4K @ 30fps, 1080p @ 30/60/120fps with gyro-EIS & OIS",
      "opticsFeatures": "64MP Periscope Telephoto (f/2.6, 3x optical, 6x in-sensor, 120x SuperZoom, OIS) + 50MP Sony IMX890 OIS + 8MP Ultra-wide",
      "frontVideoRecording": "1080p @ 30fps with Sony IMX615 sensor",
      "wirelessCharging": "Not supported (67W SUPERVOOC wired)",
      "wifiBluetooth": "Wi-Fi 6 (802.11ax dual-band), Bluetooth 5.2, NFC",
      "specialHardware": "Designed in collaboration with luxury watch designer Ollivier Savéo, tactile vegan leather",
      "biometricsAudio": "In-display optical fingerprint scanner, dual stereo speakers with Dolby Atmos & Hi-Res Audio"
    },
    "colors": [
      "Submarine Blue",
      "Navigator Beige"
    ],
    "colorImages": {
      "Submarine Blue": "/images/realme-12-pro-plus-submarine-blue.webp",
      "Navigator Beige": "/images/realme-12-pro-plus-navigator-beige.webp"
    },
    "colorHexes": {
      "Submarine Blue": "#1f3554",
      "Navigator Beige": "#e6dec8"
    },
    "popularInCities": [
      "Lahore",
      "Karachi",
      "Islamabad",
      "Peshawar",
      "Faisalabad",
      "Gujranwala"
    ],
    "images": [
      "/images/realme-12-pro-plus-submarine-blue.webp",
      "/images/realme-12-pro-plus-navigator-beige.webp"
    ],
    "price": 104999,
    "metaTitle": "Realme 12 Pro Plus 5G Price in Pakistan & Specs",
    "metaDescription": "Official Realme 12 Pro Plus 5G price in Pakistan starts at Rs. 104,999. Check full specifications (12 GB, 512 GB UFS 3.1 high-speed storage, 64MP Periscope Telephoto, 5000 mAh Massive Battery with 3D Vapor Chamber Cooling), Official PTA Approved rates (Passport Tax: Rs. 68,900 / CNIC Tax: Rs. 84,200), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "samsung-galaxy-a15",
    "name": "Samsung Galaxy A15",
    "brand": "Samsung",
    "model": "Galaxy A15 (128GB / 256GB)",
    "pricePKR": 44999,
    "officialPricePKR": 52999,
    "marketPriceRangePKR": {
      "min": 43500,
      "max": 46500
    },
    "variants": [
      {
        "id": "a15-6-128",
        "name": "6GB / 128GB",
        "ram": "6 GB LPDDR4X (+ 6 GB RAM Plus)",
        "storage": "128 GB (microSD up to 1TB)",
        "pricePKR": 44999,
        "officialPricePKR": 52999,
        "marketPriceRangePKR": {
          "min": 43500,
          "max": 46500
        }
      },
      {
        "id": "a15-8-256",
        "name": "8GB / 256GB",
        "ram": "8 GB LPDDR4X (+ 8 GB RAM Plus)",
        "storage": "256 GB (microSD up to 1TB)",
        "pricePKR": 51999,
        "officialPricePKR": 59999,
        "marketPriceRangePKR": {
          "min": 50500,
          "max": 53500
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 9580,
      "cnicTaxPKR": 11560,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 9580,
    "ptaCnicTax": 11560,
    "isLocallyAssembled": true,
    "releaseDate": "December 2023",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/samsung-galaxy-a15-brave-black.webp",
    "tags": [
      "trending",
      "budget"
    ],
    "specs": {
      "display": "6.5\" Super AMOLED, 90Hz Refresh Rate, 1080 x 2340 pixels (FHD+), Vision Booster, 800 nits (HBM) Peak Brightness, Eye Comfort Shield",
      "refreshRate": "90Hz Super AMOLED",
      "processor": "MediaTek Helio G99 (6nm) Octa-Core (2x2.2 GHz Cortex-A76 & 6x2.0 GHz Cortex-A55) with Mali-G57 MC2 GPU",
      "ram": "6 GB / 8 GB LPDDR4X (+ up to 8GB RAM Plus virtual memory)",
      "storage": "128 GB / 256 GB internal storage (microSD card slot expandable up to 1TB)",
      "mainCamera": "50MP Main (f/1.8, AF) + 5MP Ultra-Wide (f/2.2) + 2MP Macro (f/2.4) Triple Camera with 1080p@30fps FHD Video",
      "selfieCamera": "13MP Front Camera (f/2.0, 1080p@30fps)",
      "battery": "5000 mAh Long-Lasting Battery",
      "charging": "25W Fast Charging (Super Fast Charging via Type-C)",
      "os": "Android 14 with One UI 6.0 (Up to 4 Major Android OS upgrades & 5 years security patches)",
      "network": "4G LTE Dual SIM, Side Fingerprint Sensor, 3.5mm Headphone Jack, Knox Security Vault, USB Type-C 2.0",
      "resolution": "FHD+ Super AMOLED (2340 x 1080 pixels), 19.5:9 ratio (~396 ppi)",
      "peakBrightness": "800 nits HBM (High Brightness Mode), Vision Booster",
      "hdrSupport": "90Hz refresh rate",
      "dimensions": "160.1 x 76.8 x 8.4 mm, 200g",
      "buildMaterials": "Glass front, glossy plastic back, Key Island frame design",
      "simSlot": "Hybrid Dual SIM (Nano-SIM, dual stand-by, microSD expandable up to 1TB)",
      "waterResistance": "Splash resistant body",
      "stabilization": "Standard digital stabilization with AF",
      "videoRecording": "1080p @ 30fps with electronic video stabilization (NO 4K or 8K)",
      "opticsFeatures": "50MP Main (f/1.8, AF), 5MP Ultra-Wide (f/2.2), 2MP Macro (f/2.4)",
      "frontVideoRecording": "1080p @ 30fps",
      "wirelessCharging": "Not supported (25W wired fast charging)",
      "wifiBluetooth": "Wi-Fi 5 (802.11ac dual-band), Bluetooth 5.3, 3.5mm headphone jack",
      "specialHardware": "Samsung Knox Vault security hardware, Key Island ergonomic button profile",
      "biometricsAudio": "Side-mounted capacitive fingerprint sensor, single loudspeaker, 3.5mm headphone jack"
    },
    "colors": [
      "Blue Black",
      "Light Blue",
      "Yellow"
    ],
    "colorImages": {
      "Blue Black": "/images/samsung-galaxy-a15-brave-black.webp",
      "Light Blue": "/images/samsung-galaxy-a15-optimistic-blue.webp",
      "Yellow": "/images/samsung-galaxy-a15-personality-yellow.webp"
    },
    "colorHexes": {
      "Blue Black": "#1f212d",
      "Light Blue": "#cde4f7",
      "Yellow": "#f6f099"
    },
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Islamabad",
      "Rawalpindi",
      "Multan",
      "Faisalabad",
      "Peshawar",
      "Gujranwala"
    ],
    "images": [
      "/images/samsung-galaxy-a15-brave-black.webp",
      "/images/samsung-galaxy-a15-optimistic-blue.webp",
      "/images/samsung-galaxy-a15-personality-yellow.webp"
    ],
    "price": 44999,
    "metaTitle": "Samsung Galaxy A15 Price in Pakistan & Specs",
    "metaDescription": "Official Samsung Galaxy A15 price in Pakistan starts at Rs. 44,999. Check full specifications (6 GB, 128 GB, 50MP Main, 5000 mAh Long-Lasting Battery), Official PTA Approved rates (Passport Tax: Rs. 9,580 / CNIC Tax: Rs. 11,560), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "vivo-y200-4g",
    "name": "Vivo Y200 4G",
    "brand": "Vivo",
    "model": "Y200 4G (128GB / 256GB)",
    "pricePKR": 52499,
    "officialPricePKR": 65999,
    "marketPriceRangePKR": {
      "min": 51500,
      "max": 54000
    },
    "variants": [
      {
        "id": "y200-8-128",
        "name": "8GB / 128GB",
        "ram": "8 GB LPDDR4X (+ 8 GB Extended RAM = 16GB)",
        "storage": "128 GB UFS 2.2 internal storage",
        "pricePKR": 52499,
        "officialPricePKR": 59999,
        "marketPriceRangePKR": {
          "min": 51500,
          "max": 54000
        }
      },
      {
        "id": "y200-8-256",
        "name": "8GB / 256GB",
        "ram": "8 GB LPDDR4X (+ 8 GB Extended RAM = 16GB)",
        "storage": "256 GB UFS 2.2 internal storage",
        "pricePKR": 56100,
        "officialPricePKR": 65999,
        "marketPriceRangePKR": {
          "min": 55000,
          "max": 57500
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 9580,
      "cnicTaxPKR": 11560,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 9580,
    "ptaCnicTax": 11560,
    "isLocallyAssembled": true,
    "releaseDate": "May 2024",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/vivo-y200-4g-titanium-silver.webp",
    "tags": [
      "trending",
      "budget"
    ],
    "specs": {
      "display": "6.67\" Ultra Vision FHD+ AMOLED, 120Hz Refresh Rate, 2400 x 1080 pixels, 1800 nits Local Peak Brightness, SGS Eye Care Display",
      "refreshRate": "120Hz Ultra Vision AMOLED",
      "processor": "Qualcomm Snapdragon 685 (6nm) Octa-Core (4x2.8 GHz Cortex-A73 & 4x1.9 GHz Cortex-A53) with Adreno 610 GPU",
      "ram": "8 GB LPDDR4X (+ 8 GB Extended RAM 3.0 = 16GB total)",
      "storage": "128 GB / 256 GB UFS 2.2 high-speed storage (microSD expandable up to 1TB)",
      "mainCamera": "50MP Ultra-Sensing Main Camera (f/1.8, PDAF) + 2MP Bokeh Sensor (f/2.4) with Flicker Sensor & Smart Aura Light Portrait",
      "selfieCamera": "32MP front portrait camera",
      "battery": "5000 mAh High-Density Large Battery with 4-Year Battery Health durability",
      "charging": "80W FlashCharge (0 to 80% in ~30 minutes)",
      "os": "Funtouch OS 14 based on Android 14",
      "network": "4G Dual SIM (Nano-SIM, dual stand-by), Dual Stereo Speakers with 300% Audio Booster, In-Display Optical Fingerprint, IP64 Water & Dust Resistance, 7.79mm Ultra-Slim 3D Flat Frame Design",
      "resolution": "FHD+ Ultra Vision AMOLED (2400 x 1080 pixels), 20:9 ratio (~394 ppi)",
      "peakBrightness": "1800 nits peak brightness, 1200 nits HBM",
      "hdrSupport": "120Hz refresh rate, SGS Eye Care certified",
      "dimensions": "Emerald Green: 7.79mm, 188g; Titanium Silver: 7.95mm, 190g",
      "buildMaterials": "Metallic high-gloss composite frame with Fluorite AG glass effect back",
      "simSlot": "Dual SIM (Nano-SIM, dual stand-by, microSD slot up to 1TB)",
      "waterResistance": "IP64 dust and water resistance",
      "stabilization": "Electronic Image Stabilization (EIS) with PDAF",
      "videoRecording": "1080p @ 30fps (Snapdragon 685 ISP limits to 1080p30)",
      "opticsFeatures": "50MP Main (f/1.8, PDAF), 2MP Bokeh, Flicker sensor, Smart Aura Light ring with color temp control",
      "frontVideoRecording": "1080p @ 30fps",
      "wirelessCharging": "Not supported (80W FlashCharge wired)",
      "wifiBluetooth": "Wi-Fi 5 (802.11ac dual-band), Bluetooth 5.0, 3.5mm jack via adapter",
      "specialHardware": "Aura Light portrait flash ring, 300% Audio Booster volume boost",
      "biometricsAudio": "In-display optical fingerprint scanner, dual stereo speakers with 300% Audio Booster"
    },
    "colors": [
      "Titanium Silver",
      "Dynamic Green"
    ],
    "colorImages": {
      "Titanium Silver": "/images/vivo-y200-4g-titanium-silver.webp",
      "Dynamic Green": "/images/vivo-y200-4g-dynamic-green.webp"
    },
    "colorHexes": {
      "Titanium Silver": "#d7d1ce",
      "Dynamic Green": "#158e76"
    },
    "popularInCities": [
      "Lahore",
      "Karachi",
      "Rawalpindi",
      "Islamabad",
      "Faisalabad",
      "Multan",
      "Sialkot"
    ],
    "images": [
      "/images/vivo-y200-4g-titanium-silver.webp",
      "/images/vivo-y200-4g-dynamic-green.webp"
    ],
    "price": 52499,
    "metaTitle": "Vivo Y200 4G Price in Pakistan & Specs",
    "metaDescription": "Official Vivo Y200 4G price in Pakistan starts at Rs. 52,499. Check full specifications (8 GB LPDDR4X, 128 GB, 50MP Ultra-Sensing Main Camera, 5000 mAh High-Density Large Battery with 4-Year Battery Health durability), Official PTA Approved rates (Passport Tax: Rs. 9,580 / CNIC Tax: Rs. 11,560), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "tecno-spark-20-pro-plus",
    "name": "Tecno Spark 20 Pro+",
    "brand": "Tecno",
    "model": "Spark 20 Pro+ (256GB)",
    "pricePKR": 59999,
    "officialPricePKR": 59999,
    "marketPriceRangePKR": {
      "min": 58500,
      "max": 61500
    },
    "variants": [
      {
        "id": "spark20pp-8-256",
        "name": "8GB / 256GB",
        "ram": "8 GB LPDDR4X (+ 8 GB Memory Fusion = 16GB)",
        "storage": "256 GB internal flash storage",
        "pricePKR": 59999,
        "officialPricePKR": 59999,
        "marketPriceRangePKR": {
          "min": 58500,
          "max": 61500
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 9580,
      "cnicTaxPKR": 11560,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 9580,
    "ptaCnicTax": 11560,
    "isLocallyAssembled": true,
    "releaseDate": "February 2024",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/tecno-spark-20-pro-plus-temporal-orbits.webp",
    "tags": [
      "trending",
      "budget",
      "camera"
    ],
    "specs": {
      "display": "6.78\" FHD+ 3D Double-Curved AMOLED, 120Hz Adaptive Refresh Rate, 1080 x 2436 pixels, 1000 nits Peak Brightness, Corning Gorilla Glass 5, 2160Hz PWM Dimming",
      "refreshRate": "120Hz 3D Curved AMOLED",
      "processor": "MediaTek Helio G99 Ultimate (6nm) Octa-Core (2x2.2 GHz Cortex-A76 & 6x2.0 GHz Cortex-A55) with Mali-G57 MC2 GPU",
      "ram": "8 GB LPDDR4X (+ 8 GB Memory Fusion virtual RAM = 16GB total)",
      "storage": "256 GB internal storage (microSD card expansion supported)",
      "mainCamera": "108MP Ultra-Sensing Main Camera (1/1.67\", f/1.75, 3x In-Sensor Lossless Zoom, 0.64µm, PDAF) + 2MP Macro + Auxiliary Light Sensor with Quad-LED Flash & 2K Video Recording",
      "selfieCamera": "32MP Glowing Front Camera (f/2.2, Dual Color Temperature Micro-slit Flash, 1080p@30fps)",
      "battery": "5000 mAh Long-Life Battery",
      "charging": "33W Super Charge (Type-C)",
      "os": "Android 14 with HiOS 14 (Dynamic Port notification pill)",
      "network": "4G Dual SIM, In-Display Optical Fingerprint Scanner, Dual Stereo Speakers tuned by DTS with Hi-Res Audio (400% Volume Boost), IP53 Dust & Splash Resistance, 7.55mm Ultra-Slim Ergonomic Body",
      "resolution": "FHD+ 3D Curved AMOLED (2436 x 1080 pixels), 20:9 ratio (~393 ppi)",
      "peakBrightness": "1000 nits peak brightness, 2160Hz PWM dimming",
      "hdrSupport": "120Hz refresh rate, Always-On Display support",
      "dimensions": "164.6 x 75.0 x 7.55 mm, 179g",
      "buildMaterials": "Corning Gorilla Glass 5 front, Magic Skin 2.0 eco-leather or matte glass back, ultra-slim 7.55mm body",
      "simSlot": "Dual SIM (Nano-SIM, dual stand-by)",
      "waterResistance": "IP53 dust and splash protection",
      "stabilization": "Electronic Image Stabilization (EIS) with PDAF",
      "videoRecording": "2K (1440p) @ 30fps, 1080p @ 30/60fps with gyro-EIS",
      "opticsFeatures": "108MP Ultra-Sensing sensor (1/1.67\", f/1.75), 3x in-sensor lossless zoom, Quad-LED ring flash",
      "frontVideoRecording": "1080p @ 30fps with Dual micro-slit LED flash",
      "wirelessCharging": "Not supported (33W Super Charge wired)",
      "wifiBluetooth": "Wi-Fi 5 (802.11ac dual-band), Bluetooth 5.2, NFC, FM Radio",
      "specialHardware": "Dynamic Port notch notification pill, 56.5° golden curve ergonomic grip",
      "biometricsAudio": "In-display optical fingerprint scanner, dual stereo speakers with DTS & volume boost"
    },
    "colors": [
      "Temporal Orbits",
      "Lunar Frost",
      "Radiant Starstream",
      "Magic Skin 2.0 Green"
    ],
    "colorImages": {
      "Temporal Orbits": "/images/tecno-spark-20-pro-plus-temporal-orbits.webp",
      "Lunar Frost": "/images/tecno-spark-20-pro-plus-lunar-frost.webp",
      "Radiant Starstream": "/images/tecno-spark-20-pro-plus-radiant-starstream.webp",
      "Magic Skin 2.0 Green": "/images/tecno-spark-20-pro-plus-magic-skin-green.webp"
    },
    "colorHexes": {
      "Temporal Orbits": "#2c2e35",
      "Lunar Frost": "#e8edf2",
      "Radiant Starstream": "#ebdac1",
      "Magic Skin 2.0 Green": "#70936e"
    },
    "popularInCities": [
      "Lahore",
      "Karachi",
      "Faisalabad",
      "Rawalpindi",
      "Multan",
      "Peshawar",
      "Gujranwala",
      "Hyderabad"
    ],
    "images": [
      "/images/tecno-spark-20-pro-plus-temporal-orbits.webp",
      "/images/tecno-spark-20-pro-plus-lunar-frost.webp",
      "/images/tecno-spark-20-pro-plus-radiant-starstream.webp",
      "/images/tecno-spark-20-pro-plus-magic-skin-green.webp"
    ],
    "price": 59999,
    "metaTitle": "Tecno Spark 20 Pro+ Price in Pakistan & Specs",
    "metaDescription": "Official Tecno Spark 20 Pro+ price in Pakistan starts at Rs. 59,999. Check full specifications (8 GB LPDDR4X, 256 GB internal storage, 108MP Ultra-Sensing Main Camera, 5000 mAh Long-Life Battery), Official PTA Approved rates (Passport Tax: Rs. 9,580 / CNIC Tax: Rs. 11,560), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "infinix-hot-40-pro",
    "name": "Infinix Hot 40 Pro",
    "brand": "Infinix",
    "model": "Hot 40 Pro (128GB / 256GB)",
    "pricePKR": 36999,
    "officialPricePKR": 41999,
    "marketPriceRangePKR": {
      "min": 36000,
      "max": 38500
    },
    "variants": [
      {
        "id": "hot40p-8-128",
        "name": "8GB / 128GB",
        "ram": "8 GB LPDDR4X (+ 8 GB Extended RAM = 16GB)",
        "storage": "128 GB UFS 2.2 storage",
        "pricePKR": 36999,
        "officialPricePKR": 41999,
        "marketPriceRangePKR": {
          "min": 36000,
          "max": 38500
        }
      },
      {
        "id": "hot40p-8-256",
        "name": "8GB / 256GB",
        "ram": "8 GB LPDDR4X (+ 8 GB Extended RAM = 16GB)",
        "storage": "256 GB UFS 2.2 storage",
        "pricePKR": 38999,
        "officialPricePKR": 44999,
        "marketPriceRangePKR": {
          "min": 38000,
          "max": 40500
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 9580,
      "cnicTaxPKR": 11560,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 9580,
    "ptaCnicTax": 11560,
    "isLocallyAssembled": true,
    "releaseDate": "January 2024",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/infinix-hot-40-pro-starlit-black.webp",
    "tags": [
      "trending",
      "budget",
      "gaming"
    ],
    "specs": {
      "display": "6.78\" FHD+ HyperVision Gaming Display, 120Hz Refresh Rate, 1080 x 2460 pixels, 500 nits Peak Brightness, Magic Ring Interactive Notification Pill, 1200Hz Instant Touch Sampling",
      "refreshRate": "120Hz HyperVision FHD+",
      "processor": "MediaTek Helio G99 (6nm) Octa-Core (2x2.2 GHz Cortex-A76 & 6x2.0 GHz Cortex-A55) with XBOOST Gaming Engine & Mali-G57 MC2 GPU",
      "ram": "8 GB LPDDR4X (+ 8 GB Extended RAM = 16GB total)",
      "storage": "128 GB / 256 GB UFS 2.2 internal storage (dedicated microSD slot up to 1TB)",
      "mainCamera": "108MP Ultra-Clear Triple Camera (f/1.75, 1/1.67\", 0.64µm, PDAF) + 2MP Macro (f/2.4) + AI Lens with Quad-LED Flash & 2K@30fps Video",
      "selfieCamera": "32MP Crystal-Clear Selfie (f/2.2, Dual-LED Flash, 1080p@30fps)",
      "battery": "5000 mAh High-Capacity Battery with Metamaterial Gaming Cooling System",
      "charging": "33W Enduring FastCharge (20% to 75% in 35 mins via Type-C)",
      "os": "Android 13 with XOS 13.5 (Upgradable to Android 14)",
      "network": "4G Dual SIM, Dual Stereo Speakers tuned by DTS with Hi-Res Audio (200% Super Volume), Side-Mounted Fingerprint, Multi-Functional NFC, 3.5mm Headphone Jack",
      "resolution": "FHD+ IPS LCD (2460 x 1080 pixels), 20.5:9 ratio (~396 ppi)",
      "peakBrightness": "500 nits peak brightness",
      "hdrSupport": "120Hz refresh rate, 1200Hz instantaneous touch sampling",
      "dimensions": "168.6 x 76.6 x 8.25 mm, 199g",
      "buildMaterials": "Glass front, dazzling starry glitter composite back panel",
      "simSlot": "Triple SIM tray (2 Nano-SIMs + dedicated microSD slot up to 1TB)",
      "waterResistance": "Splash resistant body",
      "stabilization": "Electronic Image Stabilization (EIS) with PDAF",
      "videoRecording": "2K (1440p) @ 30fps, 1080p @ 30/60fps with EIS",
      "opticsFeatures": "108MP Main (f/1.75, 1/1.67\", PDAF), 2MP Macro, AI auxiliary lens, Quad-LED flash",
      "frontVideoRecording": "1080p @ 30fps with front Dual-LED flash",
      "wirelessCharging": "Not supported (33W Fast Charge wired)",
      "wifiBluetooth": "Wi-Fi 5 (802.11ac dual-band), Bluetooth 5.2, NFC, 3.5mm headphone jack",
      "specialHardware": "Magic Ring interactive notification pill, XBOOST gaming engine",
      "biometricsAudio": "Side-mounted capacitive fingerprint sensor, dual stereo speakers with DTS audio, 3.5mm jack"
    },
    "colors": [
      "Starlit Black",
      "Palm Blue",
      "Horizon Gold",
      "Starfall Green"
    ],
    "colorImages": {
      "Starlit Black": "/images/infinix-hot-40-pro-starlit-black.webp",
      "Palm Blue": "/images/infinix-hot-40-pro-palm-blue.webp",
      "Horizon Gold": "/images/infinix-hot-40-pro-horizon-gold.webp",
      "Starfall Green": "/images/infinix-hot-40-pro-starfall-green.webp"
    },
    "colorHexes": {
      "Starlit Black": "#22242a",
      "Palm Blue": "#b8d8ea",
      "Horizon Gold": "#f3dfb2",
      "Starfall Green": "#a7e5bf"
    },
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Faisalabad",
      "Rawalpindi",
      "Peshawar",
      "Multan",
      "Hyderabad",
      "Quetta"
    ],
    "images": [
      "/images/infinix-hot-40-pro-starlit-black.webp",
      "/images/infinix-hot-40-pro-palm-blue.webp",
      "/images/infinix-hot-40-pro-horizon-gold.webp",
      "/images/infinix-hot-40-pro-starfall-green.webp"
    ],
    "price": 36999,
    "metaTitle": "Infinix Hot 40 Pro Price in Pakistan & Specs",
    "metaDescription": "Official Infinix Hot 40 Pro price in Pakistan starts at Rs. 36,999. Check full specifications (8 GB LPDDR4X, 128 GB, 108MP Ultra-Clear Triple Camera, 5000 mAh High-Capacity Battery with Metamaterial Gaming Cooling System), Official PTA Approved rates (Passport Tax: Rs. 9,580 / CNIC Tax: Rs. 11,560), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "xiaomi-redmi-13c",
    "name": "Xiaomi Redmi 13C",
    "brand": "Xiaomi",
    "model": "Redmi 13C (128GB)",
    "pricePKR": 29499,
    "officialPricePKR": 33999,
    "marketPriceRangePKR": {
      "min": 28500,
      "max": 30500
    },
    "variants": [
      {
        "id": "r13c-4-128",
        "name": "4GB / 128GB",
        "ram": "4 GB LPDDR4X (+ 4 GB Virtual RAM = 8GB)",
        "storage": "128 GB eMMC 5.1 storage",
        "pricePKR": 29499,
        "officialPricePKR": 31999,
        "marketPriceRangePKR": {
          "min": 28500,
          "max": 30500
        }
      },
      {
        "id": "r13c-6-128",
        "name": "6GB / 128GB",
        "ram": "6 GB LPDDR4X (+ 6 GB Virtual RAM = 12GB)",
        "storage": "128 GB eMMC 5.1 storage",
        "pricePKR": 30499,
        "officialPricePKR": 33999,
        "marketPriceRangePKR": {
          "min": 29500,
          "max": 31500
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 3200,
      "cnicTaxPKR": 4030,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 3200,
    "ptaCnicTax": 4030,
    "isLocallyAssembled": true,
    "releaseDate": "November 2023",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/xiaomi-redmi-13c-midnight-black.webp",
    "tags": [
      "trending",
      "budget"
    ],
    "specs": {
      "display": "6.74\" HD+ Dot Drop Display, 90Hz Refresh Rate, 1600 x 720 pixels (260 ppi), 600 nits (HBM) Peak Brightness, Corning Gorilla Glass Protection, TÜV Rheinland Low Blue Light & Flicker-Free Certified",
      "refreshRate": "90Hz Smooth Display",
      "processor": "MediaTek Helio G85 (12nm) Octa-Core (2x2.0 GHz Cortex-A75 & 6x1.8 GHz Cortex-A55) with Arm Mali-G52 MC2 GPU",
      "ram": "4 GB / 6 GB LPDDR4X (+ Memory Extension virtual RAM)",
      "storage": "128 GB internal storage (dedicated microSD slot expandable up to 1TB)",
      "mainCamera": "50MP AI Main Camera (f/1.8, 5P lens) + 2MP Macro (f/2.4) + Auxiliary Lens with FilmCamera vintage filters & 1080p@30fps Video",
      "selfieCamera": "8MP Front Camera (f/2.0, Soft-Light Ring, 1080p@30fps)",
      "battery": "5000 mAh Ultra-Large Battery",
      "charging": "18W Fast Charging via Type-C (10W power adapter in box)",
      "os": "MIUI 14 based on Android 13 (Upgradable to Xiaomi HyperOS)",
      "network": "4G Dual SIM (Nano-SIM, dual stand-by), Side-Mounted Fingerprint Sensor, AI Face Unlock, 3.5mm Headphone Jack, 8.09mm Sleek Flat Frame Design",
      "resolution": "HD+ IPS LCD (1600 x 720 pixels), 20:9 ratio (~260 ppi)",
      "peakBrightness": "600 nits HBM, 450 nits typical",
      "hdrSupport": "90Hz refresh rate, TÜV Rheinland Low Blue Light certified",
      "dimensions": "168.0 x 78.0 x 8.09 mm, 192g",
      "buildMaterials": "Corning Gorilla Glass front, frosted composite back, flat frame",
      "simSlot": "Triple SIM slot (2 Nano-SIMs + dedicated microSD up to 1TB)",
      "waterResistance": "Splash resistant body",
      "stabilization": "Standard digital stabilization with PDAF",
      "videoRecording": "1080p @ 30fps, 720p @ 30fps (Helio G85 limits to 1080p30)",
      "opticsFeatures": "50MP 5P lens (f/1.8, PDAF), 2MP Macro (f/2.4), auxiliary lens with LED flash",
      "frontVideoRecording": "1080p @ 30fps with soft-light ring",
      "wirelessCharging": "Not supported (18W wired fast charging via USB Type-C)",
      "wifiBluetooth": "Wi-Fi 5 (802.11ac dual-band), Bluetooth 5.3, FM Radio, 3.5mm audio jack",
      "specialHardware": "Ultra-slim 8.09mm flat-edge design, dedicated triple-card tray",
      "biometricsAudio": "Side-mounted capacitive fingerprint sensor, single bottom loudspeaker, 3.5mm headphone jack"
    },
    "colors": [
      "Midnight Black",
      "Navy Blue",
      "Glacier White",
      "Clover Green"
    ],
    "colorImages": {
      "Midnight Black": "/images/xiaomi-redmi-13c-midnight-black.webp",
      "Navy Blue": "/images/xiaomi-redmi-13c-navy-blue.webp",
      "Glacier White": "/images/xiaomi-redmi-13c-glacier-white.webp",
      "Clover Green": "/images/xiaomi-redmi-13c-clover-green.webp"
    },
    "colorHexes": {
      "Midnight Black": "#1f2126",
      "Navy Blue": "#2b485d",
      "Glacier White": "#eef2f5",
      "Clover Green": "#d0e3cf"
    },
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Rawalpindi",
      "Islamabad",
      "Faisalabad",
      "Multan",
      "Gujranwala",
      "Peshawar",
      "Quetta"
    ],
    "images": [
      "/images/xiaomi-redmi-13c-midnight-black.webp",
      "/images/xiaomi-redmi-13c-navy-blue.webp",
      "/images/xiaomi-redmi-13c-glacier-white.webp",
      "/images/xiaomi-redmi-13c-clover-green.webp"
    ],
    "price": 29499,
    "metaTitle": "Xiaomi Redmi 13C Price in Pakistan & Specs",
    "metaDescription": "Official Xiaomi Redmi 13C price in Pakistan starts at Rs. 29,499. Check full specifications (4 GB, 128 GB internal storage, 50MP AI Main Camera, 5000 mAh Ultra-Large Battery), Official PTA Approved rates (Passport Tax: Rs. 3,200 / CNIC Tax: Rs. 4,030), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "xiaomi-redmi-note-13-4g",
    "name": "Xiaomi Redmi Note 13",
    "brand": "Xiaomi",
    "model": "Redmi Note 13 (128GB / 256GB)",
    "pricePKR": 46499,
    "officialPricePKR": 52999,
    "marketPriceRangePKR": {
      "min": 45000,
      "max": 47500
    },
    "variants": [
      {
        "id": "rn13-8-128",
        "name": "8GB / 128GB",
        "ram": "8 GB LPDDR4X (+ 8 GB Memory Extension = 16GB)",
        "storage": "128 GB UFS 2.2 internal storage",
        "pricePKR": 46499,
        "officialPricePKR": 52999,
        "marketPriceRangePKR": {
          "min": 45000,
          "max": 47500
        }
      },
      {
        "id": "rn13-8-256",
        "name": "8GB / 256GB",
        "ram": "8 GB LPDDR4X (+ 8 GB Memory Extension = 16GB)",
        "storage": "256 GB UFS 2.2 internal storage",
        "pricePKR": 48999,
        "officialPricePKR": 57999,
        "marketPriceRangePKR": {
          "min": 47500,
          "max": 50500
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 9580,
      "cnicTaxPKR": 11560,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 9580,
    "ptaCnicTax": 11560,
    "isLocallyAssembled": true,
    "releaseDate": "January 2024",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/xiaomi-redmi-note-13-midnight-black.webp",
    "tags": [
      "trending",
      "budget"
    ],
    "specs": {
      "display": "6.67\" FHD+ AMOLED, 120Hz Ultra-Smooth Refresh Rate, 2400 x 1080 pixels, 1800 nits Peak Brightness, Corning Gorilla Glass 3, Ultra-Slim Bezels (1.79mm)",
      "refreshRate": "120Hz Super AMOLED",
      "processor": "Qualcomm Snapdragon 685 (6nm) Octa-Core (4x2.8 GHz Cortex-A73 & 4x1.9 GHz Cortex-A53) with Adreno 610 GPU",
      "ram": "8 GB LPDDR4X (+ up to 8GB Virtual RAM)",
      "storage": "128 GB / 256 GB UFS 2.2 storage (microSD card expandable up to 1TB)",
      "mainCamera": "108MP Ultra-Clear Main Camera (1/1.67\", 3x In-Sensor Lossless Zoom, f/1.75) + 8MP Ultra-Wide (f/2.2) + 2MP Macro (f/2.4) Triple Camera with 1080p@30fps Video",
      "selfieCamera": "16MP Front HD Camera (f/2.4, HDR, 1080p@30fps)",
      "battery": "5000 mAh High-Capacity Battery",
      "charging": "33W Fast Charging (33W in-box power adapter via Type-C)",
      "os": "MIUI 14 based on Android 13 (Eligible for Xiaomi HyperOS)",
      "network": "4G Dual SIM, In-Display Optical Fingerprint Sensor (with Heart Rate Monitoring), Dual Stereo Speakers with Dolby Atmos, IP54 Splash & Dust Proof, 3.5mm Headphone Jack, IR Blaster",
      "resolution": "FHD+ AMOLED (2400 x 1080 pixels), 20:9 ratio (~395 ppi)",
      "peakBrightness": "1800 nits peak brightness, 100% DCI-P3 wide color gamut",
      "hdrSupport": "120Hz refresh rate, TÜV Rheinland Circadian Friendly certified",
      "dimensions": "162.24 x 75.55 x 7.97 mm, 188.5g",
      "buildMaterials": "Corning Gorilla Glass 3 front, matte composite back with ultra-thin bezels",
      "simSlot": "Hybrid Dual SIM (Nano-SIM, dual stand-by, microSD up to 1TB)",
      "waterResistance": "IP54 dust and splash resistant",
      "stabilization": "Electronic Image Stabilization (EIS) with PDAF",
      "videoRecording": "1080p @ 30fps, 720p @ 30fps (Snapdragon 685 ISP limits to 1080p30)",
      "opticsFeatures": "108MP (1/1.67\", f/1.75, 3x in-sensor lossless zoom), 8MP Ultra-wide, 2MP Macro",
      "frontVideoRecording": "1080p @ 30fps",
      "wirelessCharging": "Not supported (33W wired fast charging)",
      "wifiBluetooth": "Wi-Fi 5 (802.11ac dual-band), Bluetooth 5.1, 3.5mm audio jack, IR Blaster",
      "specialHardware": "Xiaomi Imaging Engine algorithm, IR blaster remote control, ultra-narrow 1.8mm chin",
      "biometricsAudio": "In-display optical fingerprint scanner with heart-rate monitoring, dual stereo speakers with Dolby Atmos, 3.5mm jack"
    },
    "colors": [
      "Midnight Black",
      "Mint Green",
      "Ice Blue",
      "Ocean Sunset"
    ],
    "colorImages": {
      "Midnight Black": "/images/xiaomi-redmi-note-13-midnight-black.webp",
      "Mint Green": "/images/xiaomi-redmi-note-13-mint-green.webp",
      "Ice Blue": "/images/xiaomi-redmi-note-13-ice-blue.webp",
      "Ocean Sunset": "/images/xiaomi-redmi-note-13-ocean-sunset.webp"
    },
    "colorHexes": {
      "Midnight Black": "#1b1d22",
      "Mint Green": "#c2dec9",
      "Ice Blue": "#a4c9e4",
      "Ocean Sunset": "#f0d1a8"
    },
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Islamabad",
      "Rawalpindi",
      "Faisalabad",
      "Multan",
      "Peshawar",
      "Gujranwala"
    ],
    "images": [
      "/images/xiaomi-redmi-note-13-midnight-black.webp",
      "/images/xiaomi-redmi-note-13-mint-green.webp",
      "/images/xiaomi-redmi-note-13-ice-blue.webp",
      "/images/xiaomi-redmi-note-13-ocean-sunset.webp"
    ],
    "price": 46499,
    "metaTitle": "Xiaomi Redmi Note 13 Price in Pakistan & Specs",
    "metaDescription": "Official Xiaomi Redmi Note 13 price in Pakistan starts at Rs. 46,499. Check full specifications (8 GB LPDDR4X, 128 GB, 108MP Ultra-Clear Main Camera, 5000 mAh High-Capacity Battery), Official PTA Approved rates (Passport Tax: Rs. 9,580 / CNIC Tax: Rs. 11,560), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "tecno-camon-30",
    "name": "Tecno Camon 30",
    "brand": "Tecno",
    "model": "Camon 30 (256GB)",
    "pricePKR": 49999,
    "officialPricePKR": 62999,
    "marketPriceRangePKR": {
      "min": 48500,
      "max": 51500
    },
    "variants": [
      {
        "id": "camon30-8-256",
        "name": "8GB / 256GB",
        "ram": "8 GB LPDDR4X (+ 8 GB Extended RAM = 16GB)",
        "storage": "256 GB internal flash storage",
        "pricePKR": 49999,
        "officialPricePKR": 54999,
        "marketPriceRangePKR": {
          "min": 48500,
          "max": 51500
        }
      },
      {
        "id": "camon30-12-256",
        "name": "12GB / 256GB",
        "ram": "12 GB LPDDR4X (+ 12 GB Extended RAM = 24GB)",
        "storage": "256 GB internal flash storage",
        "pricePKR": 55999,
        "officialPricePKR": 62999,
        "marketPriceRangePKR": {
          "min": 54500,
          "max": 57500
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 9580,
      "cnicTaxPKR": 11560,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 9580,
    "ptaCnicTax": 11560,
    "isLocallyAssembled": true,
    "releaseDate": "April 2024",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/tecno-camon-30-basaltic-dark.webp",
    "tags": [
      "trending",
      "budget",
      "camera"
    ],
    "specs": {
      "display": "6.78\" FHD+ AMOLED, 120Hz Refresh Rate, 1080 x 2436 pixels, Eye Comfort Certified, Wet Touch Technology, Classic Side-Axis Camera Design",
      "refreshRate": "120Hz AMOLED",
      "processor": "MediaTek Helio G99 Ultimate (6nm) Octa-Core (2x2.2 GHz Cortex-A76 & 6x2.0 GHz Cortex-A55) with 10-Layer Gaming Liquid Cooling",
      "ram": "8 GB / 12 GB LPDDR4X (+ up to 12GB Extended RAM)",
      "storage": "256 GB internal storage (microSD card slot expandable)",
      "mainCamera": "50MP OIS Ultra-Steady Main Camera (1/1.57\", Optical Image Stabilization, f/1.88) + 2MP Depth + Auxiliary Light Sensor with Dual Flash & 2K@30fps Video",
      "selfieCamera": "50MP Eye-Tracking Autofocus Front Camera (f/2.45, Dual Color Temperature Micro-slit Flash, 2K Video)",
      "battery": "5000 mAh Long-Life Battery with 1600-cycle durability",
      "charging": "70W Ultra Charge (0 to 100% in 45 mins via Type-C)",
      "os": "Android 14 with HiOS 14 (Dynamic Port & AI Erase/Smart AI features)",
      "network": "4G Dual SIM, In-Display Optical Fingerprint, Dual Stereo Speakers tuned with Dolby Atmos, Smart Breathing Action Light indicator, Multifunctional NFC, IR Remote Control",
      "resolution": "FHD+ AMOLED (2436 x 1080 pixels), 20:9 ratio (~393 ppi)",
      "peakBrightness": "1000 nits peak brightness, Always-On Display",
      "hdrSupport": "120Hz refresh rate, eye protection certified",
      "dimensions": "165.3 x 75.3 x 7.7 mm, 189g",
      "buildMaterials": "Glass front, marble texture glass / Tech Art eco-leather back, metallic frame",
      "simSlot": "Dual SIM (Nano-SIM, dual stand-by)",
      "waterResistance": "IP54 dust and splash resistance",
      "stabilization": "OIS (Optical Image Stabilization) on 50MP main camera + EIS",
      "videoRecording": "2K (1440p) @ 30fps, 1080p @ 30/60fps with OIS and EIS",
      "opticsFeatures": "50MP 1/1.57\" sensor with OIS, 2MP Depth, auxiliary light sensor, Dual-LED flash",
      "frontVideoRecording": "2K @ 30fps, 1080p @ 30/60fps with Eye-tracking AF",
      "wirelessCharging": "Not supported (70W Ultra Charge wired)",
      "wifiBluetooth": "Wi-Fi 5 (802.11ac dual-band), Bluetooth 5.2, NFC, IR Blaster",
      "specialHardware": "Smart Breathing Light notification indicator on back, rangefinder camera styling",
      "biometricsAudio": "In-display optical fingerprint scanner, dual stereo speakers with Dolby Atmos"
    },
    "colors": [
      "Iceland Basaltic Dark",
      "Uyuni Salt White",
      "Sahara Sand Brown"
    ],
    "colorImages": {
      "Iceland Basaltic Dark": "/images/tecno-camon-30-basaltic-dark.webp",
      "Uyuni Salt White": "/images/tecno-camon-30-uyuni-white.webp",
      "Sahara Sand Brown": "/images/tecno-camon-30-sahara-brown.webp"
    },
    "colorHexes": {
      "Iceland Basaltic Dark": "#25262c",
      "Uyuni Salt White": "#e7edf3",
      "Sahara Sand Brown": "#d69e68"
    },
    "popularInCities": [
      "Lahore",
      "Karachi",
      "Rawalpindi",
      "Islamabad",
      "Faisalabad",
      "Multan",
      "Peshawar",
      "Hyderabad"
    ],
    "images": [
      "/images/tecno-camon-30-basaltic-dark.webp",
      "/images/tecno-camon-30-uyuni-white.webp",
      "/images/tecno-camon-30-sahara-brown.webp"
    ],
    "price": 49999,
    "metaTitle": "Tecno Camon 30 Price in Pakistan & Specs",
    "metaDescription": "Official Tecno Camon 30 price in Pakistan starts at Rs. 49,999. Check full specifications (8 GB, 256 GB internal storage, 50MP OIS Ultra-Steady Main Camera, 5000 mAh Long-Life Battery with 1600-cycle durability), Official PTA Approved rates (Passport Tax: Rs. 9,580 / CNIC Tax: Rs. 11,560), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "realme-c67",
    "name": "Realme C67",
    "brand": "Realme",
    "model": "C67 (128GB)",
    "pricePKR": 38499,
    "officialPricePKR": 39999,
    "marketPriceRangePKR": {
      "min": 37500,
      "max": 39500
    },
    "variants": [
      {
        "id": "c67-8-128",
        "name": "8GB / 128GB",
        "ram": "8 GB LPDDR4X (+ 8 GB Dynamic RAM = 16GB)",
        "storage": "128 GB internal storage",
        "pricePKR": 38499,
        "officialPricePKR": 39999,
        "marketPriceRangePKR": {
          "min": 37500,
          "max": 39500
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 9580,
      "cnicTaxPKR": 11560,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 9580,
    "ptaCnicTax": 11560,
    "isLocallyAssembled": true,
    "releaseDate": "January 2024",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/realme-c67-sunny-oasis.webp",
    "tags": [
      "trending",
      "budget"
    ],
    "specs": {
      "display": "6.72\" FHD+ 90Hz Display, 1080 x 2400 pixels, 950 nits Peak Brightness, 16.7M Colors, Ultra-Slim 7.59mm Sunny Oasis Gradient Body",
      "refreshRate": "90Hz FHD+ Display",
      "processor": "Qualcomm Snapdragon 685 (6nm) Octa-Core (4x2.8 GHz Cortex-A73 & 4x1.9 GHz Cortex-A53) with Adreno 610 GPU",
      "ram": "8 GB LPDDR4X (+ 8 GB Dynamic RAM Expansion = 16GB total)",
      "storage": "128 GB internal storage (dedicated 3-card slot expandable up to 2TB microSD)",
      "mainCamera": "108MP 3x In-Sensor Zoom Camera (f/1.75, 1/1.67\", 0.64µm, EIS) + 2MP Depth Camera (f/2.4) with Cinematic Night Filters & 1080p@30fps Video",
      "selfieCamera": "8MP Front Camera (f/2.05, 1080p@30fps)",
      "battery": "5000 mAh Massive Battery",
      "charging": "33W SUPERVOOC Fast Charge (50% in 31 mins via Type-C)",
      "os": "realme UI based on Android 14",
      "network": "4G Dual SIM, Dual Stereo Speakers (200% UltraBoom Audio), Side Fingerprint Sensor, Mini Capsule 2.0 interactive notification pill, IP54 Water & Dust Resistance, 3.5mm Headphone Jack",
      "resolution": "FHD+ IPS LCD (2400 x 1080 pixels), 20:9 ratio (~392 ppi)",
      "peakBrightness": "950 nits peak brightness (HBM)",
      "hdrSupport": "90Hz refresh rate, 180Hz touch sampling rate",
      "dimensions": "164.6 x 75.4 x 7.59 mm, 185g",
      "buildMaterials": "Glass front, sunny oasis gradient textured back, ultra-slim 7.59mm body",
      "simSlot": "Triple SIM tray (2 Nano-SIMs + dedicated microSD up to 2TB)",
      "waterResistance": "IP54 water and dust resistance",
      "stabilization": "Electronic Image Stabilization (EIS) with PDAF",
      "videoRecording": "1080p @ 30fps with EIS (Snapdragon 685 ISP limits to 1080p30)",
      "opticsFeatures": "108MP Samsung ISOCELL HM6 (1/1.67\", f/1.75), 3x in-sensor lossless zoom, 2MP Depth (f/2.4)",
      "frontVideoRecording": "1080p @ 30fps",
      "wirelessCharging": "Not supported (33W SUPERVOOC wired fast charging)",
      "wifiBluetooth": "Wi-Fi 5 (802.11ac dual-band), Bluetooth 5.0, 3.5mm headphone jack",
      "specialHardware": "Mini Capsule 2.0 dynamic status pill (battery, music, weather notifications)",
      "biometricsAudio": "Side-mounted capacitive fingerprint sensor, dual stereo speakers with 200% UltraBoom, 3.5mm jack"
    },
    "colors": [
      "Sunny Oasis",
      "Black Rock"
    ],
    "colorImages": {
      "Sunny Oasis": "/images/realme-c67-sunny-oasis.webp",
      "Black Rock": "/images/realme-c67-black-rock.webp"
    },
    "colorHexes": {
      "Sunny Oasis": "#9ee2a7",
      "Black Rock": "#272a2e"
    },
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Faisalabad",
      "Rawalpindi",
      "Multan",
      "Gujranwala",
      "Peshawar",
      "Sialkot"
    ],
    "images": [
      "/images/realme-c67-sunny-oasis.webp",
      "/images/realme-c67-black-rock.webp"
    ],
    "price": 38499,
    "metaTitle": "Realme C67 Price in Pakistan & Specs",
    "metaDescription": "Official Realme C67 price in Pakistan starts at Rs. 38,499. Check full specifications (8 GB LPDDR4X, 128 GB internal storage, 108MP 3x In-Sensor Zoom Camera, 5000 mAh Massive Battery), Official PTA Approved rates (Passport Tax: Rs. 9,580 / CNIC Tax: Rs. 11,560), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "infinix-note-40",
    "name": "Infinix Note 40",
    "brand": "Infinix",
    "model": "Note 40 (256GB)",
    "pricePKR": 57999,
    "officialPricePKR": 57999,
    "marketPriceRangePKR": {
      "min": 56500,
      "max": 59000
    },
    "variants": [
      {
        "id": "n40-8-256",
        "name": "8GB / 256GB",
        "ram": "8 GB LPDDR4X (+ 8 GB Extended RAM = 16GB)",
        "storage": "256 GB UFS 2.2 internal storage",
        "pricePKR": 57999,
        "officialPricePKR": 57999,
        "marketPriceRangePKR": {
          "min": 56500,
          "max": 59000
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 9580,
      "cnicTaxPKR": 11560,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 9580,
    "ptaCnicTax": 11560,
    "isLocallyAssembled": true,
    "releaseDate": "March 2024",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/infinix-note-40-titan-gold.webp",
    "tags": [
      "trending",
      "budget"
    ],
    "specs": {
      "display": "6.78\" FHD+ AMOLED, 120Hz Ultra-Smooth Refresh Rate, 1080 x 2436 pixels, 1300 nits Peak Brightness, Corning Gorilla Glass Protection, 2160Hz PWM Dimming",
      "refreshRate": "120Hz Super AMOLED",
      "processor": "MediaTek Helio G99 Ultimate (6nm) Octa-Core (2x2.2 GHz Cortex-A76 & 6x2.0 GHz Cortex-A55) with Cheetah X1 Power Management Chip",
      "ram": "8 GB LPDDR4X (+ 8 GB Extended RAM = 16GB total)",
      "storage": "256 GB UFS 2.2 internal storage (microSD card expandable)",
      "mainCamera": "108MP Super-Zoom Triple Camera (f/1.89, 3x Lossless In-Sensor Zoom, PDAF) + 2MP Macro + 2MP AI Lens with Quad-LED Flash & Active Halo AI Lighting System",
      "selfieCamera": "32MP Crystal-Clear Selfie (f/2.2, Dual-LED Flash, 2K@30fps)",
      "battery": "5000 mAh High-Density Long-Life Battery",
      "charging": "45W All-Round FastCharge 2.0 (50% in 26 mins) + 20W Wireless MagCharge (MagKit wireless magnetic charging)",
      "os": "Android 14 with XOS 14 (2 Major Android Upgrades & 36 Months Fluency Guarantee)",
      "network": "4G Dual SIM, In-Display Optical Fingerprint Scanner, Dual Stereo Speakers Tuned by JBL with 360° Symmetrical Audio, Multi-functional NFC, IP54 Splash-Proof, IR Remote Control",
      "resolution": "FHD+ AMOLED (2436 x 1080 pixels), 20:9 ratio (~393 ppi)",
      "peakBrightness": "1300 nits peak brightness, 2160Hz PWM dimming",
      "hdrSupport": "120Hz refresh rate, TÜV Rheinland Low Blue Light certified",
      "dimensions": "164.1 x 74.5 x 7.75 mm, 190g",
      "buildMaterials": "Corning Gorilla Glass front, frosted glass back with ultra-thin flat bezels",
      "simSlot": "Dual SIM (Nano-SIM, dual stand-by)",
      "waterResistance": "IP54 dust and splash resistant",
      "stabilization": "Electronic Image Stabilization (EIS) with PDAF",
      "videoRecording": "2K (1440p) @ 30fps, 1080p @ 30/60fps with EIS",
      "opticsFeatures": "108MP Super-Zoom camera (f/1.89, 3x lossless zoom), 2MP Macro, Quad-LED flash",
      "frontVideoRecording": "1080p @ 30fps with Dual-LED flash",
      "wirelessCharging": "20W Wireless MagCharge + 45W Multi-Speed FastCharge wired",
      "wifiBluetooth": "Wi-Fi 5 (802.11ac dual-band), Bluetooth 5.2, NFC, IR Blaster",
      "specialHardware": "Cheetah X1 power management chip, Active Halo smart interactive lighting ring",
      "biometricsAudio": "In-display optical fingerprint scanner, dual stereo speakers tuned by JBL with Hi-Res audio"
    },
    "colors": [
      "Titan Gold",
      "Obsidian Black",
      "Racing Edition"
    ],
    "colorImages": {
      "Titan Gold": "/images/infinix-note-40-titan-gold.webp",
      "Obsidian Black": "/images/infinix-note-40-obsidian-black.webp",
      "Racing Edition": "/images/infinix-note-40-racing-edition.webp"
    },
    "colorHexes": {
      "Titan Gold": "#f5dfb8",
      "Obsidian Black": "#222329",
      "Racing Edition": "#dcdde1"
    },
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Islamabad",
      "Rawalpindi",
      "Faisalabad",
      "Multan",
      "Peshawar",
      "Quetta"
    ],
    "images": [
      "/images/infinix-note-40-titan-gold.webp",
      "/images/infinix-note-40-obsidian-black.webp",
      "/images/infinix-note-40-racing-edition.webp"
    ],
    "price": 57999,
    "metaTitle": "Infinix Note 40 Price in Pakistan & Specs",
    "metaDescription": "Official Infinix Note 40 price in Pakistan starts at Rs. 57,999. Check full specifications (8 GB LPDDR4X, 256 GB UFS 2.2 internal storage, 108MP Super-Zoom Triple Camera, 5000 mAh High-Density Long-Life Battery), Official PTA Approved rates (Passport Tax: Rs. 9,580 / CNIC Tax: Rs. 11,560), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "samsung-galaxy-a05s",
    "name": "Samsung Galaxy A05s",
    "brand": "Samsung",
    "model": "Galaxy A05s (128GB)",
    "pricePKR": 29500,
    "officialPricePKR": 38500,
    "marketPriceRangePKR": {
      "min": 28800,
      "max": 30500
    },
    "variants": [
      {
        "id": "a05s-4-128",
        "name": "4GB / 128GB",
        "ram": "4 GB LPDDR4X (+ 4 GB RAM Plus)",
        "storage": "128 GB internal storage",
        "pricePKR": 29500,
        "officialPricePKR": 38500,
        "marketPriceRangePKR": {
          "min": 28800,
          "max": 30500
        }
      },
      {
        "id": "a05s-6-128",
        "name": "6GB / 128GB",
        "ram": "6 GB LPDDR4X (+ 6 GB RAM Plus)",
        "storage": "128 GB internal storage",
        "pricePKR": 34999,
        "officialPricePKR": 44999,
        "marketPriceRangePKR": {
          "min": 34000,
          "max": 36000
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 3200,
      "cnicTaxPKR": 4030,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 3200,
    "ptaCnicTax": 4030,
    "isLocallyAssembled": true,
    "releaseDate": "October 2023",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/samsung-galaxy-a05s-black.webp",
    "tags": [
      "trending",
      "budget"
    ],
    "specs": {
      "display": "6.7\" FHD+ PLS LCD Infinity-U Display, 90Hz Refresh Rate, 1080 x 2400 pixels, 393 ppi, Clean Linear Camera Layout",
      "refreshRate": "90Hz FHD+ Display",
      "processor": "Qualcomm Snapdragon 680 (6nm) Octa-Core (4x2.4 GHz Kryo 265 Gold & 4x1.9 GHz Kryo 265 Silver) with Adreno 610 GPU",
      "ram": "4 GB / 6 GB LPDDR4X (+ up to 6GB RAM Plus)",
      "storage": "128 GB internal storage (dedicated microSD slot up to 1TB)",
      "mainCamera": "50MP Main Camera (f/1.8, AF) + 2MP Macro (f/2.4) + 2MP Depth (f/2.4) Triple Camera with 1080p@60fps FHD Video Recording",
      "selfieCamera": "13MP Front Camera (f/2.0, 1080p@30fps)",
      "battery": "5000 mAh Long-Lasting Battery",
      "charging": "25W Super Fast Charging (Type-C)",
      "os": "Android 13 with One UI Core 5.1 (Upgradable to Android 14 One UI 6)",
      "network": "4G LTE Dual SIM, Side-Mounted Fingerprint Sensor, 3.5mm Earphone Jack, USB Type-C 2.0, Bluetooth 5.1, Wi-Fi 5",
      "resolution": "FHD+ PLS LCD (2400 x 1080 pixels), 20:9 ratio (~393 ppi)",
      "peakBrightness": "500 nits typical brightness",
      "hdrSupport": "90Hz refresh rate, Infinity-U display notch",
      "dimensions": "168.0 x 77.8 x 8.8 mm, 194g",
      "buildMaterials": "Glass front, matte patterned composite back and sides",
      "simSlot": "Triple SIM slot (2 Nano-SIMs + dedicated microSD up to 1TB)",
      "waterResistance": "Splash resistant body",
      "stabilization": "Standard digital image stabilization with autofocus",
      "videoRecording": "1080p @ 30/60fps with digital stabilization (NO 4K or 8K)",
      "opticsFeatures": "50MP Main (f/1.8, AF), 2MP Macro (f/2.4), 2MP Depth (f/2.4), LED flash",
      "frontVideoRecording": "1080p @ 30fps",
      "wirelessCharging": "Not supported (25W wired fast charging via USB Type-C)",
      "wifiBluetooth": "Wi-Fi 5 (802.11ac dual-band), Bluetooth 5.1, 3.5mm headphone jack",
      "specialHardware": "Dedicated triple-card slot, Samsung One UI Core experience",
      "biometricsAudio": "Side-mounted capacitive fingerprint sensor, single loudspeaker, 3.5mm headphone jack"
    },
    "colors": [
      "Black",
      "Silver",
      "Light Green"
    ],
    "colorImages": {
      "Black": "/images/samsung-galaxy-a05s-black.webp",
      "Silver": "/images/samsung-galaxy-a05s-silver.webp",
      "Light Green": "/images/samsung-galaxy-a05s-light-violet.webp"
    },
    "colorHexes": {
      "Black": "#1a1c20",
      "Silver": "#dedfe4",
      "Light Green": "#cbd9cc"
    },
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Rawalpindi",
      "Islamabad",
      "Faisalabad",
      "Multan",
      "Gujranwala",
      "Peshawar",
      "Sargodha"
    ],
    "images": [
      "/images/samsung-galaxy-a05s-black.webp",
      "/images/samsung-galaxy-a05s-silver.webp",
      "/images/samsung-galaxy-a05s-light-violet.webp"
    ],
    "price": 29500,
    "metaTitle": "Samsung Galaxy A05s Price in Pakistan & Specs",
    "metaDescription": "Official Samsung Galaxy A05s price in Pakistan starts at Rs. 29,500. Check full specifications (4 GB, 128 GB internal storage, 50MP Main Camera, 5000 mAh Long-Lasting Battery), Official PTA Approved rates (Passport Tax: Rs. 3,200 / CNIC Tax: Rs. 4,030), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "infinix-hot-50-pro-plus",
    "name": "Infinix Hot 50 Pro+",
    "brand": "Infinix",
    "model": "Hot 50 Pro+ (256GB)",
    "pricePKR": 54500,
    "officialPricePKR": 58999,
    "marketPriceRangePKR": {
      "min": 53500,
      "max": 55500
    },
    "variants": [
      {
        "id": "h50pp-8-256",
        "name": "8GB / 256GB",
        "ram": "8 GB LPDDR4X (+ 8 GB Extended RAM = 16GB)",
        "storage": "256 GB UFS internal storage",
        "pricePKR": 54500,
        "officialPricePKR": 58999,
        "marketPriceRangePKR": {
          "min": 53500,
          "max": 55500
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 9580,
      "cnicTaxPKR": 11560,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 9580,
    "ptaCnicTax": 11560,
    "isLocallyAssembled": true,
    "releaseDate": "October 2024",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/infinix-hot-50-pro-plus-sleek-black.webp",
    "tags": [
      "trending",
      "budget"
    ],
    "specs": {
      "display": "6.78\" 3D Curved FHD+ AMOLED, 120Hz Ultra-Smooth Refresh Rate, 1080 x 2436 pixels, 1300 nits Peak Brightness, Corning Gorilla Glass Protection, Ultra-Slim 6.8mm Feather-Light Titanium Body",
      "refreshRate": "120Hz 3D Curved AMOLED",
      "processor": "MediaTek Helio G100 (6nm) Octa-Core (2x2.2 GHz Cortex-A76 & 6x2.0 GHz Cortex-A55) with 60-Month Fluency TUV Certification",
      "ram": "8 GB LPDDR4X (+ 8 GB Extended RAM = 16GB total)",
      "storage": "256 GB UFS internal storage (dedicated microSD expandable up to 2TB)",
      "mainCamera": "50MP Ultra-Clear Main Camera (f/1.6, 1/2.8\", AF) + 2MP Depth + Auxiliary AI lens with Quad-LED Flash & 2K@30fps Video",
      "selfieCamera": "13MP Front Camera (f/2.2, Dual-LED Flash, 2K Video)",
      "battery": "5000 mAh High-Density Long-Life Battery",
      "charging": "33W Fast Charging (0-50% in 26 mins) + 10W Reverse Wired Charging via Type-C",
      "os": "Android 14 with XOS 14.5 (Folax AI Assistant & Dynamic Bar)",
      "network": "4G Dual SIM, In-Display Optical Fingerprint Scanner, Dual Stereo Speakers Tuned by JBL, Multi-functional NFC, IP54 Splash Resistance",
      "resolution": "FHD+ 3D Curved AMOLED (2436 x 1080 pixels), 20:9 ratio (~393 ppi)",
      "peakBrightness": "1300 nits peak brightness, 2160Hz PWM dimming",
      "hdrSupport": "120Hz refresh rate, Always-On Display, DCI-P3 color gamut",
      "dimensions": "164.1 x 74.4 x 6.8 mm, 162g (World's slimmest 3D-curved smartphone in its class)",
      "buildMaterials": "Corning Gorilla Glass front, ultra-thin 6.8mm featherweight titanium-inspired chassis",
      "simSlot": "Dual SIM (Nano-SIM, dual stand-by)",
      "waterResistance": "IP54 splash and dust resistance with Wet Touch control",
      "stabilization": "Electronic Image Stabilization (EIS) with PDAF",
      "videoRecording": "2K (1440p) @ 30fps, 1080p @ 30/60fps with gyro-EIS",
      "opticsFeatures": "50MP Ultra-Clear Main (f/1.6, 1/2.8\", AF), 2MP Depth, auxiliary light sensor, Quad-LED flash",
      "frontVideoRecording": "1080p @ 30fps with front LED flash",
      "wirelessCharging": "Not supported (33W Advanced FastCharge wired with bypass charging)",
      "wifiBluetooth": "Wi-Fi 5 (802.11ac dual-band), Bluetooth 5.3, NFC, FM radio",
      "specialHardware": "Ultra-slim 6.8mm body, TÜV Rheinland 5-Year Fluency A-Grade certification, Dynamic Bar notifications",
      "biometricsAudio": "In-display optical fingerprint scanner, dual stereo speakers tuned by JBL with Hi-Res audio"
    },
    "colors": [
      "Sleek Black",
      "Titanium Grey",
      "Dreamy Purple"
    ],
    "colorImages": {
      "Sleek Black": "/images/infinix-hot-50-pro-plus-sleek-black.webp",
      "Titanium Grey": "/images/infinix-hot-50-pro-plus-titanium-grey.webp",
      "Dreamy Purple": "/images/infinix-hot-50-pro-plus-dreamy-purple.webp"
    },
    "colorHexes": {
      "Sleek Black": "#23252a",
      "Titanium Grey": "#cfcfd4",
      "Dreamy Purple": "#c2b5e2"
    },
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Islamabad",
      "Rawalpindi",
      "Faisalabad",
      "Multan",
      "Peshawar",
      "Gujranwala"
    ],
    "images": [
      "/images/infinix-hot-50-pro-plus-sleek-black.webp",
      "/images/infinix-hot-50-pro-plus-titanium-grey.webp",
      "/images/infinix-hot-50-pro-plus-dreamy-purple.webp"
    ],
    "price": 54500,
    "metaTitle": "Infinix Hot 50 Pro+ Price in Pakistan & Specs",
    "metaDescription": "Official Infinix Hot 50 Pro+ price in Pakistan starts at Rs. 54,500. Check full specifications (8 GB LPDDR4X, 256 GB UFS internal storage, 50MP Ultra-Clear Main Camera, 5000 mAh High-Density Long-Life Battery), Official PTA Approved rates (Passport Tax: Rs. 9,580 / CNIC Tax: Rs. 11,560), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "infinix-hot-50-pro",
    "name": "Infinix Hot 50 Pro",
    "brand": "Infinix",
    "model": "Hot 50 Pro (128GB / 256GB)",
    "pricePKR": 39499,
    "officialPricePKR": 41999,
    "marketPriceRangePKR": {
      "min": 38800,
      "max": 40500
    },
    "variants": [
      {
        "id": "h50p-8-128",
        "name": "8GB / 128GB",
        "ram": "8 GB LPDDR4X (+ 8 GB Extended RAM = 16GB)",
        "storage": "128 GB internal flash storage",
        "pricePKR": 39499,
        "officialPricePKR": 41999,
        "marketPriceRangePKR": {
          "min": 38800,
          "max": 40500
        }
      },
      {
        "id": "h50p-8-256",
        "name": "8GB / 256GB",
        "ram": "8 GB LPDDR4X (+ 8 GB Extended RAM = 16GB)",
        "storage": "256 GB internal flash storage",
        "pricePKR": 43999,
        "officialPricePKR": 46999,
        "marketPriceRangePKR": {
          "min": 43000,
          "max": 45000
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 9580,
      "cnicTaxPKR": 11560,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 9580,
    "ptaCnicTax": 11560,
    "isLocallyAssembled": true,
    "releaseDate": "October 2024",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/infinix-hot-50-pro-sleek-black.webp",
    "tags": [
      "trending",
      "budget"
    ],
    "specs": {
      "display": "6.78\" Flat FHD+ AMOLED, 120Hz Refresh Rate, 1080 x 2436 pixels, 1800 nits Peak Brightness, Always-On Display, 2160Hz High-Frequency PWM Dimming",
      "refreshRate": "120Hz FHD+ AMOLED",
      "processor": "MediaTek Helio G100 (6nm) Octa-Core (2x2.2 GHz Cortex-A76 & 6x2.0 GHz Cortex-A55) with Mali-G57 MC2 GPU",
      "ram": "8 GB LPDDR4X (+ 8 GB Extended RAM = 16GB total)",
      "storage": "128 GB / 256 GB internal flash storage (microSD expandable)",
      "mainCamera": "50MP Ultra-Clear Main Camera (f/1.6, 1/2.8\", AF) + 2MP Macro/Depth + AI lens with Quad-LED Flash",
      "selfieCamera": "8MP Front Camera with Dual-LED Flash",
      "battery": "5000 mAh Long-Lasting Battery",
      "charging": "33W Fast Charge (Type-C)",
      "os": "Android 14 with XOS 14.5",
      "network": "4G Dual SIM, In-Display Optical Fingerprint, Dual Stereo Speakers Tuned by JBL, Multi-functional NFC, IP54 Splash-Proof",
      "resolution": "FHD+ AMOLED (2460 x 1080 pixels), 20:9 ratio (~396 ppi)",
      "peakBrightness": "1800 nits peak brightness, 1200 nits HBM",
      "hdrSupport": "120Hz refresh rate, Always-On Display, TÜV Rheinland Low Blue Light",
      "dimensions": "167.0 x 75.6 x 7.4 mm, 188g",
      "buildMaterials": "Glass front, sleek matte composite back with flat metallic-styled edges",
      "simSlot": "Triple SIM tray (2 Nano-SIMs + dedicated microSD slot up to 1TB)",
      "waterResistance": "IP54 splash and dust resistance with Wet Touch technology",
      "stabilization": "Electronic Image Stabilization (EIS) with PDAF",
      "videoRecording": "2K (1440p) @ 30fps, 1080p @ 30/60fps with gyro-EIS",
      "opticsFeatures": "50MP Main (f/1.6, 1/2.8\", AF), 2MP Depth, auxiliary sensor, Quad-LED flash",
      "frontVideoRecording": "1080p @ 30fps with front LED flash",
      "wirelessCharging": "Not supported (33W FastCharge wired)",
      "wifiBluetooth": "Wi-Fi 5 (802.11ac dual-band), Bluetooth 5.3, NFC, 3.5mm audio jack",
      "specialHardware": "TÜV Rheinland 5-Year Fluency certification, Dynamic Bar interactive notifications",
      "biometricsAudio": "In-display optical fingerprint scanner, dual stereo speakers tuned by JBL with Hi-Res audio, 3.5mm jack"
    },
    "colors": [
      "Sleek Black",
      "Glacier Blue",
      "Titanium Grey"
    ],
    "colorImages": {
      "Sleek Black": "/images/infinix-hot-50-pro-sleek-black.webp",
      "Glacier Blue": "/images/infinix-hot-50-pro-glacier-blue.webp",
      "Titanium Grey": "/images/infinix-hot-50-pro-titanium-grey.webp"
    },
    "colorHexes": {
      "Sleek Black": "#24262d",
      "Glacier Blue": "#bfdce5",
      "Titanium Grey": "#d2d3d8"
    },
    "popularInCities": [
      "Lahore",
      "Karachi",
      "Rawalpindi",
      "Islamabad",
      "Faisalabad",
      "Multan",
      "Peshawar",
      "Quetta"
    ],
    "images": [
      "/images/infinix-hot-50-pro-sleek-black.webp",
      "/images/infinix-hot-50-pro-glacier-blue.webp",
      "/images/infinix-hot-50-pro-titanium-grey.webp"
    ],
    "price": 39499,
    "metaTitle": "Infinix Hot 50 Pro Price in Pakistan & Specs",
    "metaDescription": "Official Infinix Hot 50 Pro price in Pakistan starts at Rs. 39,499. Check full specifications (8 GB LPDDR4X, 128 GB, 50MP Ultra-Clear Main Camera, 5000 mAh Long-Lasting Battery), Official PTA Approved rates (Passport Tax: Rs. 9,580 / CNIC Tax: Rs. 11,560), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "tecno-spark-30-pro",
    "name": "Tecno Spark 30 Pro",
    "brand": "Tecno",
    "model": "Spark 30 Pro (128GB / 256GB)",
    "pricePKR": 41499,
    "officialPricePKR": 41499,
    "marketPriceRangePKR": {
      "min": 40500,
      "max": 42500
    },
    "variants": [
      {
        "id": "s30p-8-128",
        "name": "8GB / 128GB",
        "ram": "8 GB LPDDR4X (+ 8 GB Memory Fusion = 16GB)",
        "storage": "128 GB internal storage",
        "pricePKR": 41499,
        "officialPricePKR": 41499,
        "marketPriceRangePKR": {
          "min": 40500,
          "max": 42500
        }
      },
      {
        "id": "s30p-8-256",
        "name": "8GB / 256GB",
        "ram": "8 GB LPDDR4X (+ 8 GB Memory Fusion = 16GB)",
        "storage": "256 GB internal storage",
        "pricePKR": 46999,
        "officialPricePKR": 49999,
        "marketPriceRangePKR": {
          "min": 46000,
          "max": 48000
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 9580,
      "cnicTaxPKR": 11560,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 9580,
    "ptaCnicTax": 11560,
    "isLocallyAssembled": true,
    "releaseDate": "September 2024",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/tecno-spark-30-pro-obsidian-edge.webp",
    "tags": [
      "trending",
      "budget"
    ],
    "specs": {
      "display": "6.78\" FHD+ AMOLED, 120Hz Ultra-Fluid Refresh Rate, 1080 x 2436 pixels, 1000 nits Peak Brightness, Eye Care Certification, Wet Hand Touch",
      "refreshRate": "120Hz AMOLED",
      "processor": "MediaTek Helio G100 (6nm) Octa-Core (2x2.2 GHz Cortex-A76 & 6x2.0 GHz Cortex-A55) with 5-Year Lag-Free TUV Certification",
      "ram": "8 GB LPDDR4X (+ 8 GB Memory Fusion = 16GB total)",
      "storage": "128 GB / 256 GB internal storage (microSD card expandable up to 1TB)",
      "mainCamera": "108MP Ultra-Clear Main Camera (f/1.89, 1/1.52\", 3x Lossless In-Sensor Zoom, PDAF) + Auxiliary Depth Lens with Quad-LED Flash & 2K Video",
      "selfieCamera": "13MP Front Camera (f/2.2, Dual Color Flash)",
      "battery": "5000 mAh High-Capacity Battery (Over 4 Years Battery Health)",
      "charging": "33W Fast Charge via Type-C",
      "os": "Android 14 with HiOS 14 (Ella AI & Dynamic Port)",
      "network": "4G Dual SIM, In-Display Optical Fingerprint Sensor, Dual Symmetrical Stereo Speakers with Dolby Atmos & Hi-Res Audio, Infrared Remote Control, IP54 Splash & Dust Resistance",
      "resolution": "FHD+ AMOLED (2436 x 1080 pixels), 20:9 ratio (~393 ppi)",
      "peakBrightness": "1700 nits peak brightness, 100% DCI-P3",
      "hdrSupport": "120Hz refresh rate, TÜV Low Blue Light Eye-Care certified",
      "dimensions": "166.6 x 77.0 x 7.4 mm, 187g",
      "buildMaterials": "Glass front, Transformers / Cyber-inspired matte composite back, ultra-slim 7.4mm body",
      "simSlot": "Dual SIM (Nano-SIM, dual stand-by, microSD slot up to 1TB)",
      "waterResistance": "IP54 dust and splash resistance with Wet Hand Touch control",
      "stabilization": "Electronic Image Stabilization (EIS) with PDAF",
      "videoRecording": "2K (1440p) @ 30fps, 1080p @ 30/60fps with EIS",
      "opticsFeatures": "108MP Ultra-Clear sensor (1/1.52\", f/1.89, 3x in-sensor lossless zoom), auxiliary light sensor, Quad-LED flash",
      "frontVideoRecording": "1080p @ 30fps with Dual micro-slit LED flash",
      "wirelessCharging": "Not supported (33W Fast Charge wired)",
      "wifiBluetooth": "Wi-Fi 5 (802.11ac dual-band), Bluetooth 5.3, NFC, FM Radio, IR Blaster",
      "specialHardware": "TÜV Rheinland 5-Year Lag-Free fluency certification, infrared remote control",
      "biometricsAudio": "In-display optical fingerprint scanner, dual stereo speakers with Dolby Atmos & Hi-Res audio"
    },
    "colors": [
      "Obsidian Edge",
      "Arctic Glow"
    ],
    "colorImages": {
      "Obsidian Edge": "/images/tecno-spark-30-pro-obsidian-edge.webp",
      "Arctic Glow": "/images/tecno-spark-30-pro-arctic-glow.webp"
    },
    "colorHexes": {
      "Obsidian Edge": "#25272e",
      "Arctic Glow": "#edf0f4"
    },
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Rawalpindi",
      "Islamabad",
      "Faisalabad",
      "Multan",
      "Gujranwala",
      "Peshawar"
    ],
    "images": [
      "/images/tecno-spark-30-pro-obsidian-edge.webp",
      "/images/tecno-spark-30-pro-arctic-glow.webp"
    ],
    "price": 41499,
    "metaTitle": "Tecno Spark 30 Pro Price in Pakistan & Specs",
    "metaDescription": "Official Tecno Spark 30 Pro price in Pakistan starts at Rs. 41,499. Check full specifications (8 GB LPDDR4X, 128 GB, 108MP Ultra-Clear Main Camera, 5000 mAh High-Capacity Battery), Official PTA Approved rates (Passport Tax: Rs. 9,580 / CNIC Tax: Rs. 11,560), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "xiaomi-redmi-14c",
    "name": "Xiaomi Redmi 14C",
    "brand": "Xiaomi",
    "model": "Redmi 14C (128GB)",
    "pricePKR": 29999,
    "officialPricePKR": 29999,
    "marketPriceRangePKR": {
      "min": 29000,
      "max": 31000
    },
    "variants": [
      {
        "id": "r14c-4-128",
        "name": "4GB / 128GB",
        "ram": "4 GB LPDDR4X (+ 4 GB Memory Extension = 8GB)",
        "storage": "128 GB internal storage",
        "pricePKR": 29999,
        "officialPricePKR": 29999,
        "marketPriceRangePKR": {
          "min": 29000,
          "max": 31000
        }
      },
      {
        "id": "r14c-6-128",
        "name": "6GB / 128GB",
        "ram": "6 GB LPDDR4X (+ 6 GB Memory Extension = 12GB)",
        "storage": "128 GB internal storage",
        "pricePKR": 42999,
        "officialPricePKR": 44999,
        "marketPriceRangePKR": {
          "min": 41500,
          "max": 44000
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 3200,
      "cnicTaxPKR": 4030,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 3200,
    "ptaCnicTax": 4030,
    "isLocallyAssembled": true,
    "releaseDate": "August 2024",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/xiaomi-redmi-14c-midnight-black.webp",
    "tags": [
      "trending",
      "budget"
    ],
    "specs": {
      "display": "6.88\" Immersive Dot Drop Display, 120Hz Smooth Refresh Rate, 1640 x 720 pixels, 600 nits Peak Brightness, TUV Low Blue Light Certification, Ultra-Slim 8.22mm Circular Deco Glass Back",
      "refreshRate": "120Hz Immersive Display",
      "processor": "MediaTek Helio G81-Ultra (12nm) Octa-Core (2x2.0 GHz Cortex-A75 & 6x1.8 GHz Cortex-A55) with Mali-G52 MC2 GPU",
      "ram": "4 GB / 6 GB LPDDR4X (+ up to 6GB Memory Extension)",
      "storage": "128 GB eMMC 5.1 internal storage (dedicated microSD slot up to 1TB)",
      "mainCamera": "50MP AI Dual Camera (f/1.8, 5P lens, PDAF) + Auxiliary lens with FilmCamera filters & 1080p@30fps Video",
      "selfieCamera": "13MP Front Camera (f/2.0, Soft-light Ring, 1080p Video)",
      "battery": "5160 mAh Massive Battery",
      "charging": "18W Fast Charging via USB Type-C",
      "os": "Xiaomi HyperOS based on Android 14",
      "network": "4G Dual SIM, Side-Mounted Fingerprint Sensor, 3.5mm Headphone Jack, 150% Volume Boost Speaker, FM Radio",
      "resolution": "HD+ Dot Drop IPS LCD (1640 x 720 pixels), 20.6:9 ratio (~260 ppi)",
      "peakBrightness": "600 nits HBM, 450 nits typical",
      "hdrSupport": "120Hz refresh rate, TÜV Rheinland Low Blue Light and Flicker Free certified",
      "dimensions": "171.88 x 77.8 x 8.22 mm, 204g",
      "buildMaterials": "Glass front, premium circular glass back design (or starry blue composite), matte flat frame",
      "simSlot": "Triple SIM tray (2 Nano-SIMs + dedicated microSD up to 1TB)",
      "waterResistance": "Splash resistant body",
      "stabilization": "Standard digital stabilization with PDAF",
      "videoRecording": "1080p @ 30fps, 720p @ 30fps (Helio G81-Ultra limits to 1080p30)",
      "opticsFeatures": "50MP Main (f/1.8, 5P lens, PDAF), auxiliary decorative lens, LED flash",
      "frontVideoRecording": "1080p @ 30fps with soft-light ring",
      "wirelessCharging": "Not supported (18W Fast Charging wired via USB Type-C)",
      "wifiBluetooth": "Wi-Fi 5 (802.11ac dual-band), Bluetooth 5.4, FM radio, 3.5mm audio jack",
      "specialHardware": "Large immersive 6.88-inch display, ultra-slim 8.22mm profile with circular camera deco",
      "biometricsAudio": "Side-mounted capacitive fingerprint sensor, single bottom speaker with 150% volume boost, 3.5mm jack"
    },
    "colors": [
      "Midnight Black",
      "Sage Green",
      "Dreamy Purple",
      "Starry Blue"
    ],
    "colorImages": {
      "Midnight Black": "/images/xiaomi-redmi-14c-midnight-black.webp",
      "Sage Green": "/images/xiaomi-redmi-14c-sage-green.webp",
      "Dreamy Purple": "/images/xiaomi-redmi-14c-dreamy-purple.webp",
      "Starry Blue": "/images/xiaomi-redmi-14c-starry-blue.webp"
    },
    "colorHexes": {
      "Midnight Black": "#1e2025",
      "Sage Green": "#859b6c",
      "Dreamy Purple": "#d7d1e8",
      "Starry Blue": "#2f4d80"
    },
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Islamabad",
      "Rawalpindi",
      "Faisalabad",
      "Multan",
      "Peshawar",
      "Sialkot"
    ],
    "images": [
      "/images/xiaomi-redmi-14c-midnight-black.webp",
      "/images/xiaomi-redmi-14c-sage-green.webp",
      "/images/xiaomi-redmi-14c-dreamy-purple.webp",
      "/images/xiaomi-redmi-14c-starry-blue.webp"
    ],
    "price": 29999,
    "metaTitle": "Xiaomi Redmi 14C Price in Pakistan & Specs",
    "metaDescription": "Official Xiaomi Redmi 14C price in Pakistan starts at Rs. 29,999. Check full specifications (4 GB, 128 GB eMMC 5.1 internal storage, 50MP AI Dual Camera, 5160 mAh Massive Battery), Official PTA Approved rates (Passport Tax: Rs. 3,200 / CNIC Tax: Rs. 4,030), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "vivo-y28-4g",
    "name": "Vivo Y28",
    "brand": "Vivo",
    "model": "Y28 (128GB / 256GB)",
    "pricePKR": 38999,
    "officialPricePKR": 47999,
    "marketPriceRangePKR": {
      "min": 38000,
      "max": 40500
    },
    "variants": [
      {
        "id": "y28-8-128",
        "name": "8GB / 128GB",
        "ram": "8 GB LPDDR4X (+ 8 GB Extended RAM = 16GB)",
        "storage": "128 GB internal storage",
        "pricePKR": 41999,
        "officialPricePKR": 47999,
        "marketPriceRangePKR": {
          "min": 41000,
          "max": 43500
        }
      },
      {
        "id": "y28-8-256",
        "name": "8GB / 256GB",
        "ram": "8 GB LPDDR4X (+ 8 GB Extended RAM = 16GB)",
        "storage": "256 GB internal storage",
        "pricePKR": 46999,
        "officialPricePKR": 52999,
        "marketPriceRangePKR": {
          "min": 45500,
          "max": 48500
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 9580,
      "cnicTaxPKR": 11560,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 9580,
    "ptaCnicTax": 11560,
    "isLocallyAssembled": true,
    "releaseDate": "July 2024",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/vivo-y28-4g-gleaming-orange.webp",
    "tags": [
      "trending",
      "budget"
    ],
    "specs": {
      "display": "6.68\" Sunlight Eye Protection Display, 90Hz Refresh Rate, 1608 x 720 pixels, 1000 nits High Brightness Mode, TUV Rheinland Low Blue Light Certified",
      "refreshRate": "90Hz Sunlight Display",
      "processor": "MediaTek Helio G85 (12nm) Octa-Core (2x2.0 GHz Cortex-A75 & 6x1.8 GHz Cortex-A55) with Mali-G52 MC2 GPU",
      "ram": "8 GB LPDDR4X (+ 8 GB Extended RAM = 16GB total)",
      "storage": "128 GB / 256 GB internal storage (microSD card expandable up to 1TB)",
      "mainCamera": "50MP HD Main Camera (f/1.8, PDAF) + 2MP Bokeh Camera (f/2.4) with Dynamic Light Rhythm Ring & 1080p Video",
      "selfieCamera": "8MP Front Camera (f/2.05, Aura Screen Light)",
      "battery": "6000 mAh Ultra-Large 4-Year Health Battery",
      "charging": "44W FlashCharge (50% in 35 mins via Type-C)",
      "os": "Funtouch OS 14 based on Android 14",
      "network": "4G Dual SIM, Side-Mounted Capacitive Fingerprint, Dual Stereo Speakers (300% Audio Booster), IP64 Dust & Water Resistance, Dynamic Light Notification Ring",
      "resolution": "HD+ Sunlight Eye Protection LCD (1608 x 720 pixels), 20:9 ratio (~264 ppi)",
      "peakBrightness": "1000 nits HBM (Sunlight Display)",
      "hdrSupport": "90Hz refresh rate, TÜV Rheinland Low Blue Light certification",
      "dimensions": "165.7 x 76.0 x 7.99 mm, 199g",
      "buildMaterials": "Glass front, 3D diamond star patterned back with metallic frame",
      "simSlot": "Hybrid Dual SIM (Nano-SIM, dual stand-by, microSD slot up to 1TB)",
      "waterResistance": "IP64 dust and water splash resistance with Wet Touch technology",
      "stabilization": "Electronic Image Stabilization (EIS) with PDAF",
      "videoRecording": "1080p @ 30fps (MediaTek Helio G85 ISP limits to 1080p30)",
      "opticsFeatures": "50MP Ultra HD (f/1.8, AF), 2MP Bokeh (f/2.4), Dynamic Light ring flash for music & notifications",
      "frontVideoRecording": "1080p @ 30fps with Aura Screen Light",
      "wirelessCharging": "Not supported (44W FlashCharge wired)",
      "wifiBluetooth": "Wi-Fi 5 (802.11ac dual-band), Bluetooth 5.0, 3.5mm audio jack",
      "specialHardware": "Massive 6000 mAh battery with 4-Year Durability Guarantee, Dynamic Light rear notification ring",
      "biometricsAudio": "Side-mounted capacitive fingerprint sensor, dual stereo speakers with 300% Audio Booster, 3.5mm jack"
    },
    "colors": [
      "Gleaming Orange",
      "Agate Green"
    ],
    "colorImages": {
      "Gleaming Orange": "/images/vivo-y28-4g-gleaming-orange.webp",
      "Agate Green": "/images/vivo-y28-4g-agate-green.webp"
    },
    "colorHexes": {
      "Gleaming Orange": "#f4caa5",
      "Agate Green": "#1a3b37"
    },
    "popularInCities": [
      "Lahore",
      "Karachi",
      "Multan",
      "Faisalabad",
      "Rawalpindi",
      "Islamabad",
      "Gujranwala",
      "Sargodha"
    ],
    "images": [
      "/images/vivo-y28-4g-gleaming-orange.webp",
      "/images/vivo-y28-4g-agate-green.webp"
    ],
    "price": 38999,
    "metaTitle": "Vivo Y28 Price in Pakistan & Specs",
    "metaDescription": "Official Vivo Y28 price in Pakistan starts at Rs. 38,999. Check full specifications (8 GB LPDDR4X, 128 GB, 50MP HD Main Camera, 6000 mAh Ultra-Large 4-Year Health Battery), Official PTA Approved rates (Passport Tax: Rs. 9,580 / CNIC Tax: Rs. 11,560), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "samsung-galaxy-a06",
    "name": "Samsung Galaxy A06",
    "brand": "Samsung",
    "model": "Galaxy A06 (64GB / 128GB)",
    "pricePKR": 22499,
    "officialPricePKR": 27999,
    "marketPriceRangePKR": {
      "min": 21800,
      "max": 23500
    },
    "variants": [
      {
        "id": "a06-4-64",
        "name": "4GB / 64GB",
        "ram": "4 GB LPDDR4X (+ 4 GB RAM Plus)",
        "storage": "64 GB internal storage",
        "pricePKR": 22499,
        "officialPricePKR": 27999,
        "marketPriceRangePKR": {
          "min": 21800,
          "max": 23500
        }
      },
      {
        "id": "a06-4-128",
        "name": "4GB / 128GB",
        "ram": "4 GB LPDDR4X (+ 4 GB RAM Plus)",
        "storage": "128 GB internal storage",
        "pricePKR": 26299,
        "officialPricePKR": 32999,
        "marketPriceRangePKR": {
          "min": 25500,
          "max": 27500
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 3200,
      "cnicTaxPKR": 4030,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 3200,
    "ptaCnicTax": 4030,
    "isLocallyAssembled": true,
    "releaseDate": "August 2024",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/samsung-galaxy-a06-blue-black.webp",
    "tags": [
      "trending",
      "budget"
    ],
    "specs": {
      "display": "6.7\" HD+ PLS LCD Infinity-U Display, 60Hz Refresh Rate, 720 x 1600 pixels, 20:9 Aspect Ratio, Key Island Tactile Grip Frame Design",
      "refreshRate": "60Hz Infinity-U Display",
      "processor": "MediaTek Helio G85 (12nm) Octa-Core (2x2.0 GHz Cortex-A75 & 6x1.8 GHz Cortex-A55) with Mali-G52 MC2 GPU",
      "ram": "4 GB LPDDR4X (+ 4 GB RAM Plus)",
      "storage": "64 GB / 128 GB internal storage (dedicated microSD slot up to 1TB)",
      "mainCamera": "50MP Main Camera (f/1.8, AF) + 2MP Depth Sensor (f/2.4) with LED Flash & 1080p@60fps Video",
      "selfieCamera": "8MP Front Camera (f/2.0, 1080p Video)",
      "battery": "5000 mAh Long-Lasting Battery",
      "charging": "25W Fast Charging via USB Type-C",
      "os": "Android 14 with One UI 6.1 (Up to 2 OS upgrades & 4 years security patches)",
      "network": "4G LTE Dual SIM, Side-Mounted Fingerprint Sensor, Samsung Knox Vault hardware security, 3.5mm Headphone Jack, Bluetooth 5.3",
      "resolution": "HD+ PLS LCD (1600 x 720 pixels), 20:9 ratio (~262 ppi)",
      "peakBrightness": "500 nits typical brightness",
      "hdrSupport": "60Hz standard refresh rate, Infinity-U display notch",
      "dimensions": "167.3 x 77.3 x 8.0 mm, 189g",
      "buildMaterials": "Glass front, ridged textured plastic back with Key Island frame",
      "simSlot": "Dedicated Triple SIM slot (2 Nano-SIMs + dedicated microSD up to 1TB)",
      "waterResistance": "Splash resistant body",
      "stabilization": "Standard digital stabilization with autofocus",
      "videoRecording": "1080p @ 30/60fps with digital stabilization (MediaTek Helio G85 ISP limits to 1080p; NO 4K or 8K)",
      "opticsFeatures": "50MP Main (f/1.8, AF), 2MP Depth (f/2.4), LED flash",
      "frontVideoRecording": "1080p @ 30fps",
      "wirelessCharging": "Not supported (25W wired fast charging via USB Type-C)",
      "wifiBluetooth": "Wi-Fi 5 (802.11 a/b/g/n/ac dual-band 2.4/5GHz), Bluetooth 5.3, 3.5mm headphone jack",
      "specialHardware": "Samsung Knox Vault hardware security chip, Key Island tactile button frame",
      "biometricsAudio": "Side-mounted capacitive fingerprint sensor, single bottom loudspeaker, 3.5mm headphone jack"
    },
    "colors": [
      "Blue Black",
      "Light Blue",
      "Gold"
    ],
    "colorImages": {
      "Blue Black": "/images/samsung-galaxy-a06-blue-black.webp",
      "Light Blue": "/images/samsung-galaxy-a06-light-blue.webp",
      "Gold": "/images/samsung-galaxy-a06-gold.webp"
    },
    "colorHexes": {
      "Blue Black": "#1d2028",
      "Light Blue": "#c8ddef",
      "Gold": "#e5d19c"
    },
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Rawalpindi",
      "Islamabad",
      "Faisalabad",
      "Multan",
      "Gujranwala",
      "Peshawar",
      "Quetta"
    ],
    "images": [
      "/images/samsung-galaxy-a06-blue-black.webp",
      "/images/samsung-galaxy-a06-light-blue.webp",
      "/images/samsung-galaxy-a06-gold.webp"
    ],
    "price": 22499,
    "metaTitle": "Samsung Galaxy A06 Price in Pakistan & Specs",
    "metaDescription": "Official Samsung Galaxy A06 price in Pakistan starts at Rs. 22,499. Check full specifications (4 GB LPDDR4X, 64 GB, 50MP Main Camera, 5000 mAh Long-Lasting Battery), Official PTA Approved rates (Passport Tax: Rs. 3,200 / CNIC Tax: Rs. 4,030), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "tecno-spark-50-pro",
    "name": "Tecno Spark 50 Pro",
    "brand": "Tecno",
    "model": "Spark 50 Pro (8GB / 128GB)",
    "pricePKR": 74999,
    "officialPricePKR": 74999,
    "marketPriceRangePKR": {
      "min": 74000,
      "max": 76000
    },
    "variants": [
      {
        "id": "tecno-spark-50-pro-128gb",
        "name": "8GB / 128GB",
        "ram": "8GB physical RAM; up to 16GB extended memory",
        "storage": "128 GB UFS Internal Storage (microSD expandable up to 1TB)",
        "pricePKR": 74999,
        "officialPricePKR": 74999,
        "marketPriceRangePKR": {
          "min": 74000,
          "max": 76000
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 9580,
      "cnicTaxPKR": 11560,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 9580,
    "ptaCnicTax": 11560,
    "isLocallyAssembled": true,
    "releaseDate": "September 2026",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/tecno-spark-50-pro-pakistan-priceoye-0h4ue-500x500.webp",
    "tags": [
      "trending",
      "budget",
      "camera",
      "battery"
    ],
    "specs": {
      "display": "6.78-inch HD+ display; 120Hz; 1576 x 720 pixels",
      "refreshRate": "120Hz Smooth Refresh Display",
      "processor": "MediaTek Helio G100 Ultimate (6nm)",
      "ram": "8GB physical RAM; up to 16GB extended memory",
      "storage": "128GB; Pakistan specification",
      "mainCamera": "50MP Sony LYTIA 600 Main Sensor (f/1.8, 1/1.95\", PDAF) + AI auxiliary lens, Single LED Flash, AI Eraser 2.0, Live Photo, Universal Tone",
      "selfieCamera": "8MP Front Camera with Front LED Flash & AI Portrait mode",
      "battery": "6000 mAh Mega Battery (retains >80% capacity after 1900 cycles) with Bypass Charging",
      "charging": "60W Super Charge wired (approx. 63% in 30 mins, full charge in ~55 mins) via USB Type-C",
      "os": "HiOS 16 based on Android 16 (FreeLink 2.0 signal enhancement, Ask Ella AI assistant)",
      "network": "4G LTE Dual Nano-SIM, Dual Stereo Speakers with DTS Sound, NFC, Infrared Port, IP68 & IP69 Dust/Water Resistance",
      "resolution": "1576 x 720 pixels (HD+)",
      "peakBrightness": "600 nits typical brightness, outdoor sunlight readability mode",
      "hdrSupport": "120Hz high refresh rate, TÜV Rheinland Low Blue Light certified",
      "dimensions": "167.8 x 79.2 x 7.8 mm",
      "buildMaterials": "SGS Five-Star Premium Drop Resistance certified body (survives drops up to 1.8m), ultra-slim 7.8mm profile, IP68/IP69 rating",
      "simSlot": "Dedicated Triple Slot (2 Nano-SIMs + 1 microSD card up to 1TB)",
      "waterResistance": "IP68 & IP69 dust and water resistance (high-pressure water jet & immersion resistant)",
      "stabilization": "Electronic Image Stabilization (EIS) with PDAF",
      "videoRecording": "1080p @ 30/60fps with EIS (MediaTek Helio G100 ISP)",
      "opticsFeatures": "50MP Sony LYTIA 600 sensor, AI Eraser 2.0, Universal Tone, Live Photo, Super Night Mode",
      "frontVideoRecording": "1080p @ 30fps with Front Flash",
      "wirelessCharging": "Not supported (60W wired Super Charge with Bypass Charging)",
      "wifiBluetooth": "Dual-band Wi-Fi (2.4/5GHz), Bluetooth 5.4, NFC, FM, infrared remote",
      "specialHardware": "FreeLink 2.0 signal enhancement, Ask Ella AI assistant, 1.8m drop resistance, Infrared remote control",
      "biometricsAudio": "Side-mounted capacitive fingerprint sensor, dual stereo speakers with DTS Sound & volume booster, 3.5mm headphone jack"
    },
    "colors": [
      "Ink Black",
      "Sunset Orange",
      "Lake Blue",
      "Frost Silver"
    ],
    "colorImages": {
      "Ink Black": "/images/tecno-spark-50-pro-pakistan-priceoye-0h4ue-500x500.webp",
      "Sunset Orange": "/images/tecno-spark-50-pro-pakistan-priceoye-2xuj7-500x500.webp",
      "Lake Blue": "/images/tecno-spark-50-pro-pakistan-priceoye-8hkck-500x500.webp",
      "Frost Silver": "/images/tecno-spark-50-pro-pakistan-priceoye-q4jkd-500x500.webp"
    },
    "colorHexes": {
      "Ink Black": "#232428",
      "Sunset Orange": "#e37722",
      "Lake Blue": "#204ab5",
      "Frost Silver": "#d8dcde"
    },
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Faisalabad",
      "Rawalpindi",
      "Multan",
      "Peshawar",
      "Gujranwala",
      "Hyderabad"
    ],
    "images": [
      "/images/tecno-spark-50-pro-pakistan-priceoye-0h4ue-500x500.webp",
      "/images/tecno-spark-50-pro-pakistan-priceoye-2xuj7-500x500.webp",
      "/images/tecno-spark-50-pro-pakistan-priceoye-8hkck-500x500.webp",
      "/images/tecno-spark-50-pro-pakistan-priceoye-q4jkd-500x500.webp"
    ],
    "price": 74999,
    "metaTitle": "Tecno Spark 50 Pro Price in Pakistan & Specs",
    "metaDescription": "Official Tecno Spark 50 Pro price in Pakistan starts at Rs. 74,999. Check full specifications (8GB physical RAM; up to 16GB extended memory, 128GB; Pakistan specification, 50MP Sony LYTIA 600 Main Sensor, 6000 mAh Mega Battery), Official PTA Approved rates (Passport Tax: Rs. 9,580 / CNIC Tax: Rs. 11,560), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "vivo-v80-lite-5g",
    "name": "Vivo V80 Lite 5G",
    "brand": "Vivo",
    "model": "V80 Lite 5G (8GB/256GB)",
    "pricePKR": 111999,
    "officialPricePKR": 124999,
    "marketPriceRangePKR": {
      "min": 109000,
      "max": 114500
    },
    "variants": [
      {
        "id": "vivo-v80-lite-5g-256gb",
        "name": "8GB/256GB",
        "ram": "8 GB LPDDR4X (+8GB Extended RAM)",
        "storage": "256GB UFS 3.1",
        "pricePKR": 111999,
        "officialPricePKR": 124999,
        "marketPriceRangePKR": {
          "min": 109000,
          "max": 114500
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 68900,
      "cnicTaxPKR": 84200,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 68900,
    "ptaCnicTax": 84200,
    "isLocallyAssembled": true,
    "releaseDate": "September 2026",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/vivo-v80-lite-silk-white.webp",
    "tags": [
      "trending",
      "camera",
      "flagship",
      "battery"
    ],
    "specs": {
      "display": "6.83-inch AMOLED; 2800 x 1260; up to 120Hz",
      "refreshRate": "120Hz AMOLED",
      "processor": "MediaTek Dimensity 7360-Turbo (4nm); 4 x 2.5GHz + 4 x 2.0GHz",
      "ram": "8GB LPDDR4X; 8GB software extended RAM",
      "storage": "128GB / 256GB UFS 3.1; no memory-card expansion",
      "mainCamera": "50MP f/1.8 main + 2MP f/2.4 secondary; rear flash",
      "selfieCamera": "32MP front, f/2.0",
      "battery": "7050mAh typical; 6850mAh rated",
      "charging": "44W FlashCharge",
      "os": "Android 16 with OriginOS 6 at launch",
      "network": "5G; dual nano-SIM standby; USB-C 2.0",
      "resolution": "2800 x 1260; 449ppi",
      "peakBrightness": "3000 nits local peak; 2000 nits HBM",
      "hdrSupport": "P3 wide color gamut; up to 120Hz",
      "dimensions": "164.42 x 75.25mm; Sapphire Blue: 7.99mm, 197g; Silk White: 8.10mm, 199g",
      "buildMaterials": "Plastic composite back",
      "simSlot": "Two nano-SIMs",
      "waterResistance": "IP68/IP69 laboratory-rated protection",
      "stabilization": "Stabilization mode not specified in manufacturer technical table",
      "videoRecording": "MP4 recording; resolution/frame-rate requires confirmation",
      "opticsFeatures": "Night, Portrait, Pro and Dual View modes",
      "frontVideoRecording": "Video and Dual View supported",
      "wirelessCharging": "Manufacturer lists 44W wired FlashCharge",
      "wifiBluetooth": "Dual-band Wi-Fi; Bluetooth 5.4; no NFC or FM",
      "specialHardware": "Gyroscope; USB OTG",
      "biometricsAudio": "In-display optical fingerprint"
    },
    "colors": [
      "Silk White",
      "Sapphire Blue"
    ],
    "colorImages": {
      "Silk White": "/images/vivo-v80-lite-silk-white.webp",
      "Sapphire Blue": "/images/vivo-v80-lite-sapphire-blue.webp"
    },
    "colorHexes": {
      "Silk White": "#eeece7",
      "Sapphire Blue": "#384e80"
    },
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Islamabad",
      "Rawalpindi",
      "Multan",
      "Faisalabad",
      "Peshawar",
      "Sialkot"
    ],
    "images": [
      "/images/vivo-v80-lite-silk-white.webp",
      "/images/vivo-v80-lite-sapphire-blue.webp"
    ],
    "price": 111999,
    "metaTitle": "Vivo V80 Lite 5G Price in Pakistan & Specs",
    "metaDescription": "Official Vivo V80 Lite 5G price in Pakistan starts at Rs. 111,999. Check full specifications (8GB LPDDR4X; 8GB software extended RAM, 128GB, 50MP f/1.8 main, 7050mAh typical; 6850mAh rated), Official PTA Approved rates (Passport Tax: Rs. 68,900 / CNIC Tax: Rs. 84,200), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "samsung-galaxy-z-fold-6",
    "name": "Samsung Galaxy Z Fold 6",
    "brand": "Samsung",
    "model": "Galaxy Z Fold 6 (12GB/256GB, 12GB/512GB, 12GB/1TB)",
    "pricePKR": 469999,
    "officialPricePKR": 604999,
    "marketPriceRangePKR": {
      "min": 460000,
      "max": 485000
    },
    "variants": [
      {
        "id": "samsung-z-fold-6-256gb",
        "name": "12GB/256GB",
        "ram": "12 GB LPDDR5X",
        "storage": "256 GB UFS 4.0 Storage",
        "pricePKR": 469999,
        "officialPricePKR": 604999,
        "marketPriceRangePKR": {
          "min": 460000,
          "max": 485000
        }
      },
      {
        "id": "samsung-z-fold-6-512gb",
        "name": "12GB/512GB",
        "ram": "12 GB LPDDR5X",
        "storage": "512 GB UFS 4.0 Storage",
        "pricePKR": 485999,
        "officialPricePKR": 635000,
        "marketPriceRangePKR": {
          "min": 475000,
          "max": 500000
        }
      },
      {
        "id": "samsung-z-fold-6-1tb",
        "name": "12GB/1TB",
        "ram": "12 GB LPDDR5X",
        "storage": "1 TB (1024 GB) UFS 4.0 Storage",
        "pricePKR": 549999,
        "officialPricePKR": 699999,
        "marketPriceRangePKR": {
          "min": 535000,
          "max": 565000
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 148000,
      "cnicTaxPKR": 178000,
      "status": "Official PTA Approved",
      "isLocallyAssembled": false
    },
    "ptaPassportTax": 148000,
    "ptaCnicTax": 178000,
    "isLocallyAssembled": false,
    "releaseDate": "July 2024",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/samsung-galaxy-z-fold-6-pakistan-priceoye-f5s5a-500x500.webp",
    "tags": [
      "trending",
      "flagship",
      "gaming",
      "camera"
    ],
    "specs": {
      "display": "Main: 7.6\" Dynamic AMOLED 2X Foldable, QXGA+ (2160 x 1856 pixels), 1-120Hz LTPO Adaptive Refresh Rate, 2600 nits Peak Brightness, S-Pen Fold Edition support. Cover: 6.3\" Dynamic AMOLED 2X (2376 x 968 pixels), 120Hz, Corning Gorilla Glass Victus 2",
      "refreshRate": "120Hz LTPO Dynamic AMOLED 2X Dual Displays",
      "processor": "Qualcomm Snapdragon 8 Gen 3 for Galaxy (4nm) Octa-Core (1x3.39 GHz Cortex-X4, 3x3.1 GHz Cortex-A720, 2x2.9 GHz Cortex-A720 & 2x2.2 GHz Cortex-A520) with Adreno 750 (1 GHz) GPU & 1.6x Larger Vapor Chamber",
      "ram": "12 GB LPDDR5X High-Bandwidth RAM",
      "storage": "256 GB / 512 GB / 1 TB UFS 4.0 ultra-fast storage",
      "mainCamera": "Flagship Triple System: 50MP Wide Main (f/1.8, Dual Pixel PDAF, OIS) + 12MP Ultra-Wide (f/2.2, 123° FOV) + 10MP Telephoto (f/2.4, PDAF, OIS, 3x Optical Zoom, 30x Space Zoom) with 8K 30fps & 4K 60fps HDR10+ recording",
      "selfieCamera": "Cover: 10MP Selfie Camera (f/2.2, 4K60) + Under-Display Camera (UDC): 4MP (f/1.8)",
      "battery": "4400 mAh Dual-Cell Intelligent Battery (All-day productivity)",
      "charging": "25W Wired Super Fast Charging (50% in ~30 mins) + 15W Fast Wireless Charging 2.0 + 4.5W Wireless PowerShare",
      "os": "One UI 6.1.1 based on Android 14 (7 Years of guaranteed Android OS upgrades & 7 Years Security Updates, Galaxy AI Suite)",
      "network": "5G Dual SIM (Nano-SIM + eSIM / Dual eSIM), Enhanced Armor Aluminum frame, IP48 Water Resistance, Side-Mounted Capacitive Fingerprint Sensor, Stereo Speakers tuned by AKG with Dolby Atmos, USB-C 3.2 Gen 1 with Samsung DeX support",
      "resolution": "Main: QXGA+ Dynamic AMOLED 2X (2160 x 1856 pixels, ~374 ppi). Cover: HD+ Dynamic AMOLED 2X (2376 x 968 pixels, ~410 ppi)",
      "peakBrightness": "2600 nits peak brightness on both inner and cover displays, Vision Booster",
      "hdrSupport": "HDR10+, 1-120Hz LTPO adaptive refresh rate on both screens",
      "dimensions": "Unfolded: 153.5 x 132.6 x 5.6 mm. Folded: 153.5 x 68.1 x 12.1 mm, 239g",
      "buildMaterials": "Enhanced Armor Aluminum frame, Corning Gorilla Glass Victus 2 on cover and back, dual-rail hinge",
      "simSlot": "Dual SIM (Nano-SIM and eSIM, or Dual eSIM)",
      "waterResistance": "IP48 water resistance (up to 1.5m for 30 mins) with particle ingress protection",
      "stabilization": "Dual OIS: Optical Image Stabilization on 50MP Wide Main and 10MP Telephoto lenses",
      "videoRecording": "8K @ 30fps, 4K @ 30/60/120fps, 1080p @ 30/60/240fps slow-mo, HDR10+, stereo audio rec.",
      "opticsFeatures": "50MP Dual Pixel AF (f/1.8, OIS), 10MP Telephoto (3x optical, 30x Space Zoom, OIS), 12MP Ultra-wide (123° FOV), ProVisual Engine",
      "frontVideoRecording": "Cover: 4K @ 30/60fps. Under-Display: 1080p @ 30/60fps",
      "wirelessCharging": "15W Fast Wireless Charging 2.0 + 4.5W Wireless PowerShare reverse charging",
      "wifiBluetooth": "Wi-Fi 6E (802.11ax; 2.4/5/6 GHz), Bluetooth 5.3, Ultra Wideband (UWB)",
      "specialHardware": "S-Pen Fold Edition support, Samsung DeX desktop computing mode, 1.6x larger vapor chamber cooling",
      "biometricsAudio": "Side-mounted capacitive fingerprint scanner, stereo speakers tuned by AKG with Dolby Atmos"
    },
    "colors": [
      "Silver Shadow",
      "Navy",
      "Pink",
      "Crafted Black"
    ],
    "colorImages": {
      "Silver Shadow": "/images/samsung-galaxy-z-fold-6-pakistan-priceoye-f5s5a-500x500.webp",
      "Navy": "/images/samsung-galaxy-z-fold-6-pakistan-priceoye-bdvbl-500x500.webp",
      "Pink": "/images/samsung-galaxy-z-fold-6-pakistan-priceoye-906j8-500x500.webp",
      "Crafted Black": "/images/samsung-galaxy-z-fold-6-pakistan-priceoye-vxopk-500x500.webp"
    },
    "colorHexes": {
      "Silver Shadow": "#c8cbcf",
      "Navy": "#223046",
      "Pink": "#edd4db",
      "Crafted Black": "#202224"
    },
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Islamabad",
      "Rawalpindi",
      "Peshawar",
      "Multan",
      "Faisalabad",
      "Quetta"
    ],
    "images": [
      "/images/samsung-galaxy-z-fold-6-pakistan-priceoye-f5s5a-500x500.webp",
      "/images/samsung-galaxy-z-fold-6-pakistan-priceoye-bdvbl-500x500.webp",
      "/images/samsung-galaxy-z-fold-6-pakistan-priceoye-906j8-500x500.webp",
      "/images/samsung-galaxy-z-fold-6-pakistan-priceoye-vxopk-500x500.webp"
    ],
    "price": 469999,
    "metaTitle": "Samsung Galaxy Z Fold 6 Price in Pakistan & Specs",
    "metaDescription": "Official Samsung Galaxy Z Fold 6 price in Pakistan starts at Rs. 469,999. Check full specifications (12 GB LPDDR5X High-Bandwidth RAM, 256 GB, Flagship Triple System: 50MP Wide Main, 4400 mAh Dual-Cell Intelligent Battery), Official PTA Approved rates (Passport Tax: Rs. 148,000 / CNIC Tax: Rs. 178,000), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "infinix-zero-40-5g",
    "name": "Infinix Zero 40 5G",
    "brand": "Infinix",
    "model": "Zero 40 5G",
    "pricePKR": 94500,
    "officialPricePKR": 99999,
    "marketPriceRangePKR": {
      "min": 95000,
      "max": 99999
    },
    "ptaTax": {
      "passportTaxPKR": 15000,
      "cnicTaxPKR": 18000,
      "status": "Official PTA Approved"
    },
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "infinix-zero-40-5g-v1",
        "name": "12GB / 256GB",
        "ram": "12GB RAM",
        "storage": "256GB Storage",
        "pricePKR": 94500,
        "officialPricePKR": 99999,
        "marketPriceRangePKR": {
          "min": 95000,
          "max": 99999
        }
      }
    ],
    "colors": [
      "Moving Titanium",
      "Rock Black",
      "Violet Garden"
    ],
    "specs": {
      "display": "6.78\" AMOLED 144Hz",
      "refreshRate": "144Hz",
      "processor": "MediaTek Dimensity 8200 Ultimate",
      "ram": "12GB",
      "storage": "256GB",
      "mainCamera": "108MP OIS + 50MP Ultrawide",
      "selfieCamera": "50MP",
      "battery": "5000 mAh",
      "charging": "45W Fast Charging",
      "os": "XOS 14 based on Android 14",
      "network": "5G",
      "resolution": "1080 x 2436 pixels (FHD+), 19.5:9 ratio (~393 ppi)",
      "peakBrightness": "1300 nits peak brightness, 100% DCI-P3 wide color gamut",
      "hdrSupport": "144Hz 3D curved AMOLED, TÜV Rheinland eye comfort certified",
      "dimensions": "164.3 x 74.8 x 7.9 mm; 195 g",
      "buildMaterials": "Corning Gorilla Glass 5 front, curved glass / eco-leather back, matte composite frame",
      "simSlot": "Dual SIM (Nano-SIM, dual stand-by)",
      "waterResistance": "IP54 dust and splash resistance",
      "stabilization": "OIS (Optical Image Stabilization) on 108MP main camera + EIS video stabilization",
      "videoRecording": "4K @ 60/30fps, 1080p @ 60/30fps with GoPro Mode integration",
      "opticsFeatures": "108MP OIS main (1/1.67\") + 50MP ultra-wide (120° FOV, PDAF) + 2MP depth, GoPro mode, RAW HDR",
      "frontVideoRecording": "4K @ 60fps vlog recording with 50MP autofocus front camera",
      "wirelessCharging": "20W Wireless Fast Charge + 45W Wired Super Charge (60% in 25 mins)",
      "wifiBluetooth": "Wi-Fi 6 (802.11ax dual-band), Bluetooth 5.4, NFC, FM Radio",
      "specialHardware": "GoPro mode integration, dual stereo speakers tuned by JBL, Infrared remote control",
      "biometricsAudio": "In-display optical fingerprint sensor, dual stereo speakers tuned by JBL with Hi-Res Audio"
    },
    "image": "/images/phones/infinix-zero-40-5g-pakistan-priceoye-942sd-500x500.webp",
    "images": [
      "/images/phones/infinix-zero-40-5g-pakistan-priceoye-942sd-500x500.webp",
      "/images/phones/infinix-zero-40-5g-pakistan-priceoye-kovvu-500x500.webp",
      "/images/phones/infinix-zero-40-5g-pakistan-priceoye-t3zks-500x500.webp"
    ],
    "releaseDate": "2024-08-30",
    "tags": [
      "5g"
    ],
    "colorHexes": {
      "Moving Titanium": "#E3E4E5",
      "Rock Black": "#1A1A1A",
      "Violet Garden": "#D8BFD8"
    },
    "colorImages": {
      "Moving Titanium": "/images/phones/infinix-zero-40-5g-pakistan-priceoye-942sd-500x500.webp",
      "Rock Black": "/images/phones/infinix-zero-40-5g-pakistan-priceoye-kovvu-500x500.webp",
      "Violet Garden": "/images/phones/infinix-zero-40-5g-pakistan-priceoye-t3zks-500x500.webp"
    },
    "price": 94500,
    "ptaPassportTax": 15000,
    "ptaCnicTax": 18000,
    "isLocallyAssembled": false,
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Islamabad",
      "Rawalpindi",
      "Peshawar",
      "Multan",
      "Faisalabad",
      "Gujranwala"
    ],
    "metaTitle": "Infinix Zero 40 5G Price in Pakistan & Specs",
    "metaDescription": "Official Infinix Zero 40 5G price in Pakistan starts at Rs. 99,999. Check full specifications (12GB, 256GB, 108MP OIS, 5000 mAh), Official PTA Approved rates (Passport Tax: Rs. 15,000 / CNIC Tax: Rs. 18,000), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "redmi-note-14-pro-plus-5g",
    "name": "Redmi Note 14 Pro+ 5G",
    "brand": "Xiaomi",
    "model": "Note 14 Pro+ 5G",
    "pricePKR": 135000,
    "officialPricePKR": 135000,
    "marketPriceRangePKR": {
      "min": 130000,
      "max": 135000
    },
    "ptaTax": {
      "passportTaxPKR": 15000,
      "cnicTaxPKR": 18000,
      "status": "Official PTA Approved"
    },
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "redmi-note-14-pro-plus-5g-v1",
        "name": "12GB / 256GB",
        "ram": "12GB RAM",
        "storage": "256GB Storage",
        "pricePKR": 135000,
        "officialPricePKR": 135000,
        "marketPriceRangePKR": {
          "min": 130000,
          "max": 135000
        }
      }
    ],
    "colors": [
      "Midnight Black",
      "Mirror Porcelain White",
      "Sand Star Green",
      "Phantom Purple"
    ],
    "specs": {
      "display": "6.67-inch CrystalRes AMOLED; 2712 x 1220; 120Hz; Gorilla Glass Victus 2",
      "refreshRate": "120Hz",
      "processor": "Snapdragon 7s Gen 3",
      "ram": "12GB",
      "storage": "256GB",
      "mainCamera": "200MP main (f/1.65, 1/1.4-inch, OIS) + 8MP ultrawide (f/2.2) + 2MP macro (f/2.4); Pakistan/global version",
      "selfieCamera": "20MP front, f/2.2",
      "battery": "5110mAh typical (Pakistan/global version)",
      "charging": "120W HyperCharge",
      "os": "HyperOS based on Android 14",
      "network": "5G",
      "resolution": "2712 x 1220 (1.5K)",
      "peakBrightness": "3000 nits peak",
      "hdrSupport": "Dolby Vision, HDR10+, 12-bit color",
      "stabilization": "Optical stabilization on main camera",
      "videoRecording": "4K at 24/30fps; 1080p at 30/60fps",
      "frontVideoRecording": "1080p at 30/60fps",
      "wifiBluetooth": "Wi-Fi 6/6E subject to region; Bluetooth 5.4; NFC",
      "waterResistance": "IP68; laboratory immersion up to 1.5m for 30 minutes",
      "biometricsAudio": "In-screen fingerprint; dual speakers, Dolby Atmos",
      "dimensions": "162.53 x 74.67mm; thickness 8.75–8.85mm and weight 205.13–210.14g by finish",
      "buildMaterials": "Corning Gorilla Glass Victus 2 front, curved glass back, high-strength composite aluminum frame",
      "simSlot": "Dual SIM (Nano-SIM, dual stand-by)",
      "opticsFeatures": "200MP Samsung HPE 1/1.4\" sensor, f/1.65, OIS, 4x in-sensor lossless zoom, 8MP ultra-wide, 2MP macro",
      "wirelessCharging": "Not supported (120W HyperCharge wired; 100% in ~19 mins)",
      "specialHardware": "LiquidCool technology, X-axis linear vibration motor, Infrared blaster"
    },
    "image": "/images/phones/xiaomi-redmi-note-14-pro-plus-pakistan-priceoye-dcuyr-500x500.webp",
    "images": [
      "/images/phones/xiaomi-redmi-note-14-pro-plus-pakistan-priceoye-dcuyr-500x500.webp",
      "/images/phones/xiaomi-redmi-note-14-pro-plus-pakistan-priceoye-dh643-500x500.webp",
      "/images/phones/xiaomi-redmi-note-14-pro-plus-pakistan-priceoye-futbw-500x500.webp",
      "/images/phones/xiaomi-redmi-note-14-pro-plus-pakistan-priceoye-pqiez-500x500.webp"
    ],
    "releaseDate": "2024-09-26",
    "tags": [
      "5g"
    ],
    "colorHexes": {
      "Midnight Black": "#000000",
      "Mirror Porcelain White": "#FFFFFF",
      "Sand Star Green": "#C4D8D1",
      "Phantom Purple": "#8A2BE2"
    },
    "colorImages": {
      "Midnight Black": "/images/phones/xiaomi-redmi-note-14-pro-plus-pakistan-priceoye-dcuyr-500x500.webp",
      "Mirror Porcelain White": "/images/phones/xiaomi-redmi-note-14-pro-plus-pakistan-priceoye-dh643-500x500.webp",
      "Sand Star Green": "/images/phones/xiaomi-redmi-note-14-pro-plus-pakistan-priceoye-futbw-500x500.webp",
      "Phantom Purple": "/images/phones/xiaomi-redmi-note-14-pro-plus-pakistan-priceoye-pqiez-500x500.webp"
    },
    "price": 135000,
    "ptaPassportTax": 15000,
    "ptaCnicTax": 18000,
    "isLocallyAssembled": false,
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Islamabad",
      "Rawalpindi",
      "Peshawar",
      "Multan",
      "Faisalabad",
      "Gujranwala"
    ],
    "metaTitle": "Redmi Note 14 Pro+ 5G Price in Pakistan & Specs",
    "metaDescription": "Official Redmi Note 14 Pro+ 5G price in Pakistan starts at Rs. 135,000. Check full specifications (12GB, 256GB, 200MP main, 5110mAh typical), Official PTA Approved rates (Passport Tax: Rs. 15,000 / CNIC Tax: Rs. 18,000), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "realme-13-pro-plus-5g",
    "name": "Realme 13 Pro+ 5G",
    "brand": "Realme",
    "model": "13 Pro+ 5G",
    "pricePKR": 121000,
    "officialPricePKR": 121000,
    "marketPriceRangePKR": {
      "min": 115000,
      "max": 121000
    },
    "ptaTax": {
      "passportTaxPKR": 15000,
      "cnicTaxPKR": 18000,
      "status": "Official PTA Approved"
    },
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "realme-13-pro-plus-5g-v1",
        "name": "8GB / 256GB",
        "ram": "8GB RAM",
        "storage": "256GB Storage",
        "pricePKR": 121000,
        "officialPricePKR": 121000,
        "marketPriceRangePKR": {
          "min": 115000,
          "max": 121000
        }
      },
      {
        "id": "realme-13-pro-plus-5g-v2",
        "name": "12GB / 512GB",
        "ram": "12GB RAM",
        "storage": "512GB Storage",
        "pricePKR": 145000,
        "officialPricePKR": 145000,
        "marketPriceRangePKR": {
          "min": 140000,
          "max": 145000
        }
      }
    ],
    "colors": [
      "Monet Gold",
      "Emerald Green"
    ],
    "specs": {
      "display": "6.7-inch OLED; 2412 x 1080; up to 120Hz; 10-bit color",
      "refreshRate": "120Hz",
      "processor": "Snapdragon 7s Gen 2",
      "ram": "8GB/12GB",
      "storage": "256GB/512GB",
      "mainCamera": "50MP Sony LYT-701 main (1/1.56-inch, f/1.88, OIS) + 50MP Sony LYT-600 periscope (1/1.95-inch, 73mm, f/2.65, OIS) + 8MP ultrawide (f/2.2, 112-degree view)",
      "selfieCamera": "32MP Sony front camera, f/2.45, 90-degree view",
      "battery": "5200 mAh",
      "charging": "80W Fast Charging",
      "os": "Realme UI 5.0 based on Android 14",
      "network": "5G",
      "resolution": "2412 x 1080 (FHD+)",
      "peakBrightness": "600 nits typical; 1200 global maximum; 2000 local peak",
      "stabilization": "OIS on main and periscope cameras; EIS supported in specified video modes",
      "videoRecording": "4K at 30fps; 1080p at 30/60fps",
      "frontVideoRecording": "Up to 4K at 30fps",
      "wifiBluetooth": "Wi-Fi 6 dual-band; Bluetooth 5.2; regional NFC availability varies",
      "dimensions": "161.34 x 73.91mm; glass: 8.23mm, 190g; leather: 8.41mm, 185.5g",
      "biometricsAudio": "In-display optical fingerprint; dual speakers with OReality Audio",
      "simSlot": "Two nano-SIM slots",
      "hdrSupport": "120Hz refresh rate, 2160Hz high-frequency PWM dimming, Pro-XDR display",
      "buildMaterials": "Corning Gorilla Glass 7i front, Monet-inspired glass / vegan leather back, metallic middle frame",
      "waterResistance": "IP65 dust and water resistance",
      "opticsFeatures": "HYPERIMAGE+ architecture, 50MP Sony LYT-701 OIS main + 50MP Sony LYT-600 3x periscope zoom (up to 120x SuperZoom), 8MP ultrawide",
      "wirelessCharging": "Not supported (80W Ultra Charge wired; 50% in ~19 mins)",
      "specialHardware": "3D VC cooling system, AI Ultra Clarity, AI Smart Removal, tactile linear vibration"
    },
    "image": "/images/phones/realme-13-plus-5g-pakistan-priceoye-269o1-500x500.webp",
    "images": [
      "/images/phones/realme-13-plus-5g-pakistan-priceoye-269o1-500x500.webp",
      "/images/phones/realme-13-plus-5g-pakistan-priceoye-eba8g-500x500.webp"
    ],
    "releaseDate": "2024-07-30",
    "tags": [
      "5g"
    ],
    "colorHexes": {
      "Monet Gold": "#D4AF37",
      "Emerald Green": "#50C878"
    },
    "colorImages": {
      "Monet Gold": "/images/phones/realme-13-plus-5g-pakistan-priceoye-eba8g-500x500.webp",
      "Emerald Green": "/images/phones/realme-13-plus-5g-pakistan-priceoye-269o1-500x500.webp"
    },
    "price": 121000,
    "ptaPassportTax": 15000,
    "ptaCnicTax": 18000,
    "isLocallyAssembled": false,
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Islamabad",
      "Rawalpindi",
      "Peshawar",
      "Multan",
      "Faisalabad",
      "Gujranwala"
    ],
    "metaTitle": "Realme 13 Pro+ 5G Price in Pakistan & Specs",
    "metaDescription": "Official Realme 13 Pro+ 5G price in Pakistan starts at Rs. 121,000. Check full specifications (8GB, 256GB, 50MP Sony LYT-701 main, 5200 mAh), Official PTA Approved rates (Passport Tax: Rs. 15,000 / CNIC Tax: Rs. 18,000), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "oppo-reno-12f-5g",
    "name": "Oppo Reno 12F 5G",
    "brand": "Oppo",
    "model": "Reno 12F 5G",
    "pricePKR": 71999,
    "officialPricePKR": 79999,
    "marketPriceRangePKR": {
      "min": 75000,
      "max": 79999
    },
    "ptaTax": {
      "passportTaxPKR": 15000,
      "cnicTaxPKR": 18000,
      "status": "Official PTA Approved"
    },
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "oppo-reno-12f-5g-v1",
        "name": "8GB / 256GB",
        "ram": "8GB RAM",
        "storage": "256GB Storage",
        "pricePKR": 71999,
        "officialPricePKR": 79999,
        "marketPriceRangePKR": {
          "min": 75000,
          "max": 79999
        }
      }
    ],
    "colors": [
      "Amber Orange",
      "Olive Green"
    ],
    "specs": {
      "display": "6.67-inch flat OLED; 2400 x 1080; up to 120Hz; AGC DT-Star2 cover glass",
      "refreshRate": "120Hz",
      "processor": "MediaTek Dimensity 6300",
      "ram": "12GB LPDDR4X (Pakistan version)",
      "storage": "256GB UFS 2.2; memory card supported",
      "mainCamera": "50MP main (f/1.8, autofocus) + 8MP ultrawide (f/2.2, 112-degree view) + 2MP macro (f/2.4)",
      "selfieCamera": "32MP front (f/2.4, 90-degree view)",
      "battery": "5000 mAh",
      "charging": "45W SUPERVOOC",
      "os": "ColorOS 14 based on Android 14",
      "network": "5G",
      "resolution": "2400 x 1080 pixels; 394ppi",
      "peakBrightness": "600 nits typical; 1200 sunlight; 2100 local peak",
      "dimensions": "163.1 x 75.8 x 7.76 mm; about 187g",
      "videoRecording": "1080p at 30/60fps; 720p slow motion at 120fps",
      "frontVideoRecording": "1080p at 30fps",
      "wifiBluetooth": "Wi-Fi 5 dual-band; Bluetooth 5.3; NFC not supported on Pakistan version",
      "simSlot": "Dual nano-SIM",
      "biometricsAudio": "In-display optical fingerprint; face unlock; USB-C audio",
      "hdrSupport": "120Hz Smart Adaptive Refresh Rate, 100% DCI-P3 wide color gamut, hardware low blue light",
      "buildMaterials": "AGC DT-Star2 glass front, All-Round Armor 360° drop-resistant frame, Cosmos Ring design",
      "waterResistance": "IP64 water and dust resistance, Splash Touch support",
      "stabilization": "EIS (Electronic Image Stabilization) + Dual View Video",
      "opticsFeatures": "50MP Ultra-Clear Main (f/1.8) + 8MP Ultra-Wide (112° FOV) + 2MP Macro, Halo Light notification ring, AI Eraser 2.0",
      "wirelessCharging": "Not supported (45W SUPERVOOC Flash Charge)",
      "specialHardware": "Cosmos Ring Halo Light with music rhythm sync, AI LinkBoost 360-degree antenna, Splash Touch"
    },
    "image": "/images/phones/oppo-reno-12f-5g-sa-pakistan-priceoye-dsxnc-500x500.webp",
    "images": [
      "/images/phones/oppo-reno-12f-5g-sa-pakistan-priceoye-dsxnc-500x500.webp",
      "/images/phones/oppo-reno-12f-5g-sa-pakistan-priceoye-eogj1-500x500.webp"
    ],
    "releaseDate": "2024-06-28",
    "tags": [
      "5g"
    ],
    "colorHexes": {
      "Amber Orange": "#FF7E00",
      "Olive Green": "#556B2F"
    },
    "colorImages": {
      "Amber Orange": "/images/phones/oppo-reno-12f-5g-sa-pakistan-priceoye-dsxnc-500x500.webp",
      "Olive Green": "/images/phones/oppo-reno-12f-5g-sa-pakistan-priceoye-eogj1-500x500.webp"
    },
    "price": 71999,
    "ptaPassportTax": 15000,
    "ptaCnicTax": 18000,
    "isLocallyAssembled": false,
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Islamabad",
      "Rawalpindi",
      "Peshawar",
      "Multan",
      "Faisalabad",
      "Gujranwala"
    ],
    "metaTitle": "Oppo Reno 12F 5G Price in Pakistan & Specs",
    "metaDescription": "Official Oppo Reno 12F 5G price in Pakistan starts at Rs. 79,999. Check full specifications (12GB LPDDR4X, 256GB UFS 2.2; memory card supported, 50MP main, 5000 mAh), Official PTA Approved rates (Passport Tax: Rs. 15,000 / CNIC Tax: Rs. 18,000), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "realme-13-plus-5g",
    "name": "Realme 13+ 5G",
    "brand": "Realme",
    "model": "13+ 5G (12GB/256GB)",
    "pricePKR": 75999,
    "officialPricePKR": 89999,
    "marketPriceRangePKR": {
      "min": 81000,
      "max": 89999
    },
    "price": 75999,
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 15500,
      "cnicTaxPKR": 18500,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 15500,
    "ptaCnicTax": 18500,
    "isLocallyAssembled": true,
    "variants": [
      {
        "id": "realme-13-plus-12-256",
        "name": "12GB / 256GB",
        "ram": "12GB LPDDR4X (+14GB Dynamic RAM)",
        "storage": "256GB UFS 3.1 High-Speed Storage",
        "pricePKR": 75999,
        "officialPricePKR": 89999,
        "marketPriceRangePKR": {
          "min": 81000,
          "max": 89999
        }
      }
    ],
    "colors": [
      "Victory Gold",
      "Dark Purple"
    ],
    "colorHexes": {
      "Victory Gold": "#D4AF37",
      "Dark Purple": "#3B2F4C"
    },
    "colorImages": {
      "Victory Gold": "/images/phones/realme-13-plus-5g-pakistan-priceoye-269o1-500x500.webp",
      "Dark Purple": "/images/phones/realme-13-plus-5g-pakistan-priceoye-eba8g-500x500.webp"
    },
    "image": "/images/phones/realme-13-plus-5g-pakistan-priceoye-269o1-500x500.webp",
    "images": [
      "/images/phones/realme-13-plus-5g-pakistan-priceoye-269o1-500x500.webp",
      "/images/phones/realme-13-plus-5g-pakistan-priceoye-eba8g-500x500.webp"
    ],
    "specs": {
      "display": "6.67-inch FHD+ 120Hz Esports OLED, 2000 nits Peak Brightness, 100% P3 Color Gamut, Pro-XDR Support",
      "refreshRate": "120Hz",
      "processor": "MediaTek Dimensity 7300 Energy 5G (4nm) Octa-Core (4x2.5 GHz Cortex-A78 & 4x2.0 GHz Cortex-A55)",
      "ram": "12GB LPDDR4X (+14GB Dynamic RAM Expansion)",
      "storage": "256GB UFS 3.1 (Expandable up to 2TB via MicroSD)",
      "mainCamera": "50MP Sony LYT-600 OIS Primary (f/1.8, 1/1.95\", 26mm, PDAF) + 2MP Depth Sensor (f/2.4)",
      "selfieCamera": "16MP Front Selfie Camera (f/2.45, 82.6° FOV)",
      "battery": "5000 mAh High-Density Battery",
      "charging": "80W Ultra Charge (50% in 19 mins via USB Type-C)",
      "os": "Realme UI 5.0 based on Android 14",
      "network": "5G Dual SIM (SA/NSA), Dual 4G VoLTE",
      "resolution": "1080 x 2400 pixels (~395 ppi)",
      "peakBrightness": "2000 nits local peak brightness, 1200 nits HBM, 600 nits typical",
      "hdrSupport": "HDR10+, Pro-XDR, TÜV Rheinland Flicker-Free & Low Blue Light Certified",
      "dimensions": "161.7 x 74.7 x 7.6 mm; ~185 grams",
      "buildMaterials": "ArmorShell Protection, Aviation-grade aluminum inner frame, tactile anti-scratch back plate",
      "simSlot": "Hybrid Dual SIM (Nano-SIM, dual stand-by) + MicroSD Slot",
      "waterResistance": "IP65 Dust and Water Resistance with Rainwater Smart Touch",
      "stabilization": "Hardware Optical Image Stabilization (OIS) + Electronic Image Stabilization (EIS)",
      "videoRecording": "4K @ 30fps, 1080p @ 30/60/120fps with Gyro-EIS",
      "opticsFeatures": "50MP Sony LYT-600 Sensor, NightEye Engine, Street Photography Mode 4.0, Super OIS",
      "frontVideoRecording": "1080p @ 30fps with AI Portrait Retouching",
      "wirelessCharging": "Not supported (80W Ultra Charge Wired Protocol)",
      "wifiBluetooth": "Wi-Fi 6 (802.11ax dual-band), Bluetooth 5.4, 360° NFC, USB Type-C 2.0",
      "specialHardware": "Stainless Steel Vapor Chamber Cooling (6050mm² VC Area), GT Mode, Dual Stereo Speakers with Hi-Res Audio",
      "biometricsAudio": "In-display optical fingerprint scanner, AI Face Unlock, Dual Stereo Speakers with OReality Audio"
    },
    "releaseDate": "2024-11-25",
    "tags": [
      "5g",
      "gaming",
      "trending"
    ],
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Islamabad",
      "Rawalpindi",
      "Faisalabad",
      "Multan",
      "Peshawar"
    ],
    "metaTitle": "Realme 13+ 5G Price in Pakistan & Specs",
    "metaDescription": "Official Realme 13+ 5G price in Pakistan is Rs. 89,999. Featuring MediaTek Dimensity 7300 Energy, 50MP Sony LYT-600 OIS, 120Hz OLED, and 80W Ultra Charge."
  },
  {
    "id": "xiaomi-14t",
    "name": "Xiaomi 14T",
    "brand": "Xiaomi",
    "model": "14T (12GB/512GB)",
    "pricePKR": 159999,
    "officialPricePKR": 175999,
    "marketPriceRangePKR": {
      "min": 168000,
      "max": 175999
    },
    "price": 159999,
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 43000,
      "cnicTaxPKR": 51611,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 43000,
    "ptaCnicTax": 51611,
    "isLocallyAssembled": true,
    "variants": [
      {
        "id": "xiaomi-14t-12-512",
        "name": "12GB / 512GB",
        "ram": "12GB LPDDR5X (8533Mbps)",
        "storage": "512GB UFS 4.0 Ultra Storage",
        "pricePKR": 159999,
        "officialPricePKR": 175999,
        "marketPriceRangePKR": {
          "min": 168000,
          "max": 175999
        }
      }
    ],
    "colors": [
      "Titan Gray",
      "Titan Black"
    ],
    "colorHexes": {
      "Titan Gray": "#707372",
      "Titan Black": "#22252A"
    },
    "colorImages": {
      "Titan Gray": "/images/phones/xiaomi-14t-pakistan-priceoye-ykxzz-500x500.webp",
      "Titan Black": "/images/phones/xiaomi-14t-pakistan-priceoye-9m6xb-500x500.webp"
    },
    "image": "/images/phones/xiaomi-14t-pakistan-priceoye-ykxzz-500x500.webp",
    "images": [
      "/images/phones/xiaomi-14t-pakistan-priceoye-ykxzz-500x500.webp",
      "/images/phones/xiaomi-14t-pakistan-priceoye-9m6xb-500x500.webp"
    ],
    "specs": {
      "display": "6.67-inch 1.5K 144Hz AI AMOLED, 4000 nits Peak Brightness, DCI-P3, 3840Hz PWM Dimming, Dolby Vision",
      "refreshRate": "144Hz",
      "processor": "MediaTek Dimensity 8300-Ultra (4nm) Octa-Core (1x3.35 GHz Cortex-A715 & 3x3.2 GHz Cortex-A715 & 4x2.2 GHz Cortex-A510)",
      "ram": "12GB LPDDR5X Ultra-High-Bandwidth RAM",
      "storage": "512GB UFS 4.0 High-Speed Flash Storage",
      "mainCamera": "Leica Summilux Triple Array: 50MP Sony IMX906 OIS (f/1.7, 1/1.56\", 23mm) + 50MP Leica Telephoto (f/1.9, 50mm, 2.6x optical zoom) + 12MP Leica Ultra-Wide (f/2.2, 15mm, 120°)",
      "selfieCamera": "32MP Front Camera (f/2.0, 25mm, HDR10+, 4K Video)",
      "battery": "5000 mAh High-Density Surge Battery",
      "charging": "67W HyperCharge (100% in 45 mins via USB Type-C)",
      "os": "Xiaomi HyperOS based on Android 14 (with Advanced Xiaomi AI)",
      "network": "5G Dual SIM (SA/NSA), Dual VoLTE, Wi-Fi 6E",
      "resolution": "2712 x 1220 pixels, 446 ppi",
      "peakBrightness": "4000 nits peak brightness, 1600 nits HBM",
      "hdrSupport": "Dolby Vision, HDR10+, HDR10, HLG, TÜV Rheinland Circadian & Low Blue Light Certified",
      "dimensions": "160.5 x 75.1 x 7.8 mm; 195 grams",
      "buildMaterials": "High-strength aluminum alloy frame, Corning Gorilla Glass 5 front, matte glass rear",
      "simSlot": "Dual SIM (Nano-SIM, dual stand-by, eSIM supported)",
      "waterResistance": "IP68 Dust and Water Resistance (up to 2m for 30 mins)",
      "stabilization": "Optical Image Stabilization (OIS) on Main + EIS video stabilization",
      "videoRecording": "4K @ 24/30/60fps, 1080p @ 30/60/120/240/960fps, 10-bit Log recording with LUT preview",
      "opticsFeatures": "Leica Authentic Look & Leica Vibrant Look, Master Portrait system, Leica watermarks, Ultra Night Video",
      "frontVideoRecording": "4K @ 30fps, 1080p @ 30/60fps with HDR10+",
      "wirelessCharging": "Not supported (67W HyperCharge wired)",
      "wifiBluetooth": "Wi-Fi 6E (802.11ax), Bluetooth 5.4, Multi-functional NFC, IR Blaster",
      "specialHardware": "Xiaomi IceLoop thermal cooling system, Surge G1 battery management chipset, Surge P2 charging chipset",
      "biometricsAudio": "In-display optical fingerprint sensor, AI Face Unlock, Dual Stereo Speakers with Dolby Atmos & Hi-Res Audio"
    },
    "releaseDate": "2024-09-26",
    "tags": [
      "5g",
      "camera",
      "flagship",
      "trending"
    ],
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Islamabad",
      "Rawalpindi",
      "Faisalabad",
      "Multan",
      "Peshawar"
    ],
    "metaTitle": "Xiaomi 14T Price in Pakistan & Specs",
    "metaDescription": "Official Xiaomi 14T price in Pakistan is Rs. 175,999. Featuring Leica Summilux 50MP triple cameras, Dimensity 8300-Ultra, 144Hz 1.5K AMOLED, and 67W HyperCharge."
  },
  {
    "id": "vivo-v40e-5g",
    "name": "Vivo V40e 5G",
    "brand": "Vivo",
    "model": "V40e 5G (8GB/256GB)",
    "pricePKR": 89499,
    "officialPricePKR": 99999,
    "marketPriceRangePKR": {
      "min": 89999,
      "max": 99999
    },
    "price": 89499,
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 15500,
      "cnicTaxPKR": 18500,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 15500,
    "ptaCnicTax": 18500,
    "isLocallyAssembled": true,
    "variants": [
      {
        "id": "vivo-v40e-8-256",
        "name": "8GB / 256GB",
        "ram": "8GB LPDDR4X (+8GB Extended RAM)",
        "storage": "256GB UFS 2.2 Storage",
        "pricePKR": 89499,
        "officialPricePKR": 99999,
        "marketPriceRangePKR": {
          "min": 89999,
          "max": 99999
        }
      }
    ],
    "colors": [
      "Royal Bronze",
      "Mint Green"
    ],
    "colorHexes": {
      "Royal Bronze": "#664F3F",
      "Mint Green": "#8FBC8F"
    },
    "colorImages": {
      "Royal Bronze": "/images/phones/vivo-v40e-pakistan-priceoye-pj8wl-500x500.webp",
      "Mint Green": "/images/phones/vivo-v40e-pakistan-priceoye-risa6-500x500.webp"
    },
    "image": "/images/phones/vivo-v40e-pakistan-priceoye-pj8wl-500x500.webp",
    "images": [
      "/images/phones/vivo-v40e-pakistan-priceoye-pj8wl-500x500.webp",
      "/images/phones/vivo-v40e-pakistan-priceoye-risa6-500x500.webp"
    ],
    "specs": {
      "display": "6.77-inch 3D Curved 120Hz AMOLED, 4500 nits Local Peak Brightness, 1.07 Billion Colors, SGS Low Blue Light Certified",
      "refreshRate": "120Hz",
      "processor": "MediaTek Dimensity 7300 (4nm) Octa-Core (4x2.5 GHz Cortex-A78 & 4x2.0 GHz Cortex-A55) with Mali-G615 GPU",
      "ram": "8GB LPDDR4X (+8GB Extended Virtual RAM = 16GB RAM)",
      "storage": "256GB UFS 2.2 Storage",
      "mainCamera": "50MP Sony IMX882 OIS Main (f/1.79, 1/1.95\", PDAF) + 8MP Ultra-Wide (f/2.2, 116° FOV) with Studio-Grade Smart Aura Light",
      "selfieCamera": "50MP Eye-AF Group Selfie Camera (f/2.0, 92° Wide FOV, Auto Focus)",
      "battery": "5500 mAh BlueOcean High-Energy Battery",
      "charging": "80W FlashCharge (50% in 25 mins via Type-C)",
      "os": "Funtouch OS 14 based on Android 14 (3 Years of Security Patches)",
      "network": "5G Dual SIM (SA/NSA), Dual 4G VoLTE",
      "resolution": "2392 x 1080 pixels (~388 ppi)",
      "peakBrightness": "4500 nits local peak brightness, 1300 nits HBM",
      "hdrSupport": "HDR10+, 100% DCI-P3 Cinematic Gamut, Hardware Low Blue Light",
      "dimensions": "163.7 x 75.0 x 7.49 mm; 183 grams (Ultra-Slim Design)",
      "buildMaterials": "Schott Xensation α Glass front, reinforced luxury composite back, diamond-cushioned shock structure",
      "simSlot": "Dual SIM (Nano-SIM, dual stand-by)",
      "waterResistance": "IP64 Dust and Water Resistance with Wet Hand Touch Algorithm",
      "stabilization": "Hardware Optical Image Stabilization (OIS) + EIS Hybrid Stabilization",
      "videoRecording": "4K @ 30fps with Hybrid Image Stabilization, 1080p @ 30/60fps",
      "opticsFeatures": "Studio Aura Light with AI Smart Color Temperature, Festival Portrait Mode, 2x In-Sensor Portrait Zoom",
      "frontVideoRecording": "4K @ 30fps, 1080p @ 30fps with Eye Autofocus Tracking",
      "wirelessCharging": "Not supported (80W FlashCharge wired)",
      "wifiBluetooth": "Wi-Fi 5 (802.11ac dual-band), Bluetooth 5.4, USB Type-C 2.0 with OTG",
      "specialHardware": "Smart Aura Light Ring with dynamic color temperature adjustment, AI Eraser, AI Photo Enhance",
      "biometricsAudio": "In-display optical fingerprint scanner, AI Face Unlock, Dual Stereo Speakers with 300% Audio Booster"
    },
    "releaseDate": "2024-10-02",
    "tags": [
      "5g",
      "camera",
      "trending"
    ],
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Islamabad",
      "Rawalpindi",
      "Faisalabad",
      "Multan",
      "Peshawar"
    ],
    "metaTitle": "Vivo V40e 5G Price in Pakistan & Specs",
    "metaDescription": "Official Vivo V40e 5G price in Pakistan is Rs. 99,999. Featuring 50MP Sony IMX882 OIS camera, 50MP Eye-AF selfie, 5500 mAh battery, 80W FlashCharge, and 3D Curved AMOLED."
  },
  {
    "id": "oppo-a60",
    "name": "Oppo A60",
    "brand": "Oppo",
    "model": "A60 (8GB/256GB)",
    "pricePKR": 48499,
    "officialPricePKR": 54999,
    "marketPriceRangePKR": {
      "min": 49999,
      "max": 54999
    },
    "price": 48499,
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 9500,
      "cnicTaxPKR": 11500,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 9500,
    "ptaCnicTax": 11500,
    "isLocallyAssembled": true,
    "variants": [
      {
        "id": "oppo-a60-8-256",
        "name": "8GB / 256GB",
        "ram": "8GB LPDDR4X (+8GB RAM Expansion)",
        "storage": "256GB UFS 2.2 Storage",
        "pricePKR": 48499,
        "officialPricePKR": 54999,
        "marketPriceRangePKR": {
          "min": 49999,
          "max": 54999
        }
      }
    ],
    "colors": [
      "Ripple Blue",
      "Midnight Purple"
    ],
    "colorHexes": {
      "Ripple Blue": "#6BB9E8",
      "Midnight Purple": "#2D2438"
    },
    "colorImages": {
      "Ripple Blue": "/images/phones/oppo-a60-pakistan-priceoye-35e5g-500x500.webp",
      "Midnight Purple": "/images/phones/oppo-a60-pakistan-priceoye-8fppo-500x500.webp"
    },
    "image": "/images/phones/oppo-a60-pakistan-priceoye-35e5g-500x500.webp",
    "images": [
      "/images/phones/oppo-a60-pakistan-priceoye-35e5g-500x500.webp",
      "/images/phones/oppo-a60-pakistan-priceoye-8fppo-500x500.webp"
    ],
    "specs": {
      "display": "6.67-inch 90Hz Ultra Bright Display, 950 nits Peak Sunlight Brightness, Splash Touch Technology",
      "refreshRate": "90Hz",
      "processor": "Qualcomm Snapdragon 680 4G (6nm) Octa-Core (4x2.4 GHz Kryo 265 Gold & 4x1.9 GHz Kryo 265 Silver)",
      "ram": "8GB LPDDR4X (+8GB Dynamic RAM Expansion)",
      "storage": "256GB UFS 2.2 (expandable up to 1TB via dedicated microSD slot)",
      "mainCamera": "50MP Ultra-Clear Primary (f/1.8, 5P lens, PDAF) + 2MP Portrait Lens (f/2.4, 3P lens)",
      "selfieCamera": "8MP Front Selfie Camera (f/2.0, 78° FOV)",
      "battery": "5000 mAh Durable Battery (4-Year Battery Health Integrity)",
      "charging": "45W SUPERVOOC Flash Charge (50% in 30 mins)",
      "os": "ColorOS 14.0.1 based on Android 14 with Trinity Engine Fluency",
      "network": "4G LTE Dual SIM, VoLTE, VoWiFi",
      "resolution": "1604 x 720 pixels (HD+), 264 ppi",
      "peakBrightness": "950 nits peak sunlight brightness",
      "hdrSupport": "83% NTSC / 100% DCI-P3 color gamut coverage, Eye-care certified",
      "dimensions": "165.7 x 76.0 x 7.68 mm; ~186 grams",
      "buildMaterials": "MIL-STD-810H Military-Grade Shock Resistance, reinforced double tempered glass, magnetic particle design",
      "simSlot": "Dedicated Dual SIM + MicroSD Card Slot (3 slots total)",
      "waterResistance": "IP54 Dust and Water Resistance with Splash Touch control",
      "stabilization": "Electronic Image Stabilization (EIS) with Dual-View Video",
      "videoRecording": "1080p @ 30fps, 720p @ 30fps",
      "opticsFeatures": "50MP Ultra-Clear Mode, Night Mode, Portrait Bokeh, Dual-View Video, AI Retouching",
      "frontVideoRecording": "1080p @ 30fps, 720p @ 30fps",
      "wirelessCharging": "Not supported (45W SUPERVOOC Flash Charge)",
      "wifiBluetooth": "Wi-Fi 5 (802.11ac dual-band), Bluetooth 5.0, 3.5mm Headphone Jack, USB Type-C 2.0",
      "specialHardware": "US Military-Grade Shock Resistance MIL-STD-810H certification, 300% Ultra Volume Mode, Dual Stereo Speakers",
      "biometricsAudio": "Side-mounted capacitive fingerprint sensor, AI Face Unlock, Dual Stereo Speakers with 300% Volume Boost"
    },
    "releaseDate": "2024-04-26",
    "tags": [
      "budget",
      "trending",
      "battery"
    ],
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Islamabad",
      "Rawalpindi",
      "Faisalabad",
      "Multan",
      "Peshawar",
      "Gujranwala"
    ],
    "metaTitle": "Oppo A60 Price in Pakistan & Specs",
    "metaDescription": "Official Oppo A60 price in Pakistan is Rs. 54,999. Featuring Military-Grade shock resistance, 50MP camera, 45W SUPERVOOC, 5000 mAh battery, and 950 nits display."
  },
  {
    "id": "tecno-pova-6-pro-5g",
    "name": "Tecno Pova 6 Pro 5G",
    "brand": "Tecno",
    "model": "Pova 6 Pro 5G (12GB/256GB)",
    "pricePKR": 68999,
    "officialPricePKR": 68999,
    "marketPriceRangePKR": {
      "min": 64000,
      "max": 68999
    },
    "price": 68999,
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 12500,
      "cnicTaxPKR": 14500,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 12500,
    "ptaCnicTax": 14500,
    "isLocallyAssembled": true,
    "variants": [
      {
        "id": "tecno-pova-6-pro-12-256",
        "name": "12GB / 256GB",
        "ram": "12GB Physical RAM (+12GB Extended Memory Fusion = 24GB)",
        "storage": "256GB High-Speed Storage",
        "pricePKR": 68999,
        "officialPricePKR": 68999,
        "marketPriceRangePKR": {
          "min": 64000,
          "max": 68999
        }
      }
    ],
    "colors": [
      "Meteorite Grey",
      "Comet Green"
    ],
    "colorHexes": {
      "Meteorite Grey": "#4F5257",
      "Comet Green": "#3E9B4F"
    },
    "colorImages": {
      "Meteorite Grey": "/images/phones/tecno-pova-6-pro-pakistan-priceoye-89ubh-500x500.webp",
      "Comet Green": "/images/phones/tecno-pova-6-pro-pakistan-priceoye-89ubh-500x500.webp"
    },
    "image": "/images/phones/tecno-pova-6-pro-pakistan-priceoye-89ubh-500x500.webp",
    "images": [
      "/images/phones/tecno-pova-6-pro-pakistan-priceoye-89ubh-500x500.webp"
    ],
    "specs": {
      "display": "6.78-inch 120Hz FHD+ AMOLED, 1300 nits Peak Brightness, 2160Hz High-Frequency PWM Dimming, 100% DCI-P3",
      "refreshRate": "120Hz",
      "processor": "MediaTek Dimensity 6080 5G (6nm) Octa-Core (2x2.4 GHz Cortex-A76 & 6x2.0 GHz Cortex-A55) with Mali-G57 MC2",
      "ram": "12GB RAM (+12GB Memory Fusion = 24GB total RAM)",
      "storage": "256GB Internal Storage (expandable via microSD slot)",
      "mainCamera": "108MP Ultra Vivid Primary (f/1.89, 1/1.52\", 0.7μm, 3x in-sensor zoom) + 2MP Depth + AI Light Sensor with Quad-LED Flash",
      "selfieCamera": "32MP Ultra-Clear Selfie Camera with Dual-Color LED Flash",
      "battery": "6000 mAh Mega Battery (Supports -20°C extreme cold charging)",
      "charging": "70W Ultra Charge (50% in 20 mins, 100% in 50 mins) + 10W Reverse Wired Charging",
      "os": "HiOS 14 based on Android 14",
      "network": "5G Dual SIM (SA/NSA), Dual 4G VoLTE",
      "resolution": "2436 x 1080 pixels (FHD+), 393 ppi",
      "peakBrightness": "1300 nits peak brightness, 5,000,000:1 contrast ratio",
      "hdrSupport": "100% DCI-P3 wide color gamut, TÜV Rheinland Low Blue Light Eye-Care certified",
      "dimensions": "165.5 x 76.1 x 7.88 mm; ~198 grams",
      "buildMaterials": "Futuristic Cyber Mecha design with dynamic light MiniLED strip (210 independent LEDs)",
      "simSlot": "Dual SIM (Nano-SIM, dual stand-by) + dedicated microSD slot",
      "waterResistance": "IP53 Splash and Dust Resistance",
      "stabilization": "Electronic Image Stabilization (EIS) with PDAF",
      "videoRecording": "2K (1440p) @ 30fps, 1080p @ 30/60fps with gyro-EIS",
      "opticsFeatures": "108MP Ultra Vivid mode, 3x In-Sensor Lossless Zoom, Super Night Algorithm, Sky Shop, Dual Video",
      "frontVideoRecording": "1080p @ 30/60fps with dual-tone selfie illumination",
      "wirelessCharging": "Not supported (70W Ultra Charge wired + 10W reverse charging)",
      "wifiBluetooth": "Wi-Fi 5 (802.11ac dual-band), Bluetooth 5.3, NFC, IR Blaster, FM Radio",
      "specialHardware": "Dynamic-Light MiniLED interface with 9 customizable lighting effects, POVA SuperCooled System (27342mm² total cooling area)",
      "biometricsAudio": "In-display optical fingerprint scanner, AI Face Unlock, Dual Stereo Speakers with Dolby Atmos & Hi-Res Audio"
    },
    "releaseDate": "2024-04-04",
    "tags": [
      "5g",
      "gaming",
      "battery",
      "trending"
    ],
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Islamabad",
      "Rawalpindi",
      "Faisalabad",
      "Multan",
      "Peshawar"
    ],
    "metaTitle": "Tecno Pova 6 Pro 5G Price in Pakistan & Specs",
    "metaDescription": "Official Tecno Pova 6 Pro 5G price in Pakistan is Rs. 68,999. Featuring 6000 mAh battery, 70W Ultra Charge, 108MP camera, 120Hz AMOLED, and MiniLED Mecha design."
  },
  {
    "id": "honor-x9b-5g",
    "name": "Honor X9b 5G",
    "brand": "Honor",
    "model": "X9b 5G (12GB/256GB)",
    "pricePKR": 88999,
    "officialPricePKR": 129999,
    "marketPriceRangePKR": {
      "min": 104990,
      "max": 129999
    },
    "price": 88999,
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 22000,
      "cnicTaxPKR": 28000,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 22000,
    "ptaCnicTax": 28000,
    "isLocallyAssembled": true,
    "variants": [
      {
        "id": "honor-x9b-12-256",
        "name": "12GB / 256GB",
        "ram": "12GB Physical RAM (+8GB HONOR RAM Turbo = 20GB)",
        "storage": "256GB High-Speed Internal Storage",
        "pricePKR": 88999,
        "officialPricePKR": 129999,
        "marketPriceRangePKR": {
          "min": 104990,
          "max": 129999
        }
      }
    ],
    "colors": [
      "Sunrise Orange",
      "Midnight Black"
    ],
    "colorHexes": {
      "Sunrise Orange": "#E65100",
      "Midnight Black": "#1A1A1A"
    },
    "colorImages": {
      "Sunrise Orange": "/images/phones/honor-x9b-pakistan-priceoye-esvfe-500x500.webp",
      "Midnight Black": "/images/phones/honor-x9b-pakistan-priceoye-6piui-500x500.webp"
    },
    "image": "/images/phones/honor-x9b-pakistan-priceoye-esvfe-500x500.webp",
    "images": [
      "/images/phones/honor-x9b-pakistan-priceoye-esvfe-500x500.webp",
      "/images/phones/honor-x9b-pakistan-priceoye-6piui-500x500.webp"
    ],
    "specs": {
      "display": "6.78-inch 1.5K 120Hz Curved AMOLED, 1200 nits Peak, 1920Hz PWM Dimming, HONOR Ultra-Bounce Anti-Drop Glass (SGS 5-Star Drop Resistance)",
      "refreshRate": "120Hz",
      "processor": "Qualcomm Snapdragon 6 Gen 1 (4nm) Octa-Core (4x2.2 GHz Cortex-A78 & 4x1.8 GHz Cortex-A55) with Adreno 710 GPU",
      "ram": "12GB RAM (+8GB HONOR RAM Turbo = 20GB Total RAM)",
      "storage": "256GB High-Speed Internal Flash Storage",
      "mainCamera": "108MP Ultra-Clear Main (f/1.75, 1/1.67\", 3x Lossless Zoom, Motion Capture) + 5MP Ultra-Wide & Depth (f/2.2) + 2MP Macro (f/2.4)",
      "selfieCamera": "16MP Front Selfie Camera (f/2.45, 1080p Video, Facial Unlock)",
      "battery": "5800 mAh DXOMARK Gold-Rated Ultra-Durable Battery (Maintains >80% Health After 1,000 Cycles)",
      "charging": "35W HONOR SuperCharge Fast Charging via Type-C",
      "os": "MagicOS 7.2 based on Android 13 (Upgradable to MagicOS 8 / Android 14)",
      "network": "5G Dual SIM (SA/NSA), Dual VoLTE, VoWiFi",
      "resolution": "2652 x 1220 pixels (1.5K Retina Resolution), 429 ppi",
      "peakBrightness": "1200 nits peak brightness, 1.07 Billion Colors",
      "hdrSupport": "100% DCI-P3 wide color gamut, TÜV Rheinland Low Blue Light Hardware Certification",
      "dimensions": "163.6 x 75.5 x 7.98 mm; ~185 grams",
      "buildMaterials": "HONOR Ultra-Bounce 3-level protection system, aerospace-grade buffer material, vegan leather or frosted matte glass back",
      "simSlot": "Dual SIM (Nano-SIM, dual stand-by)",
      "waterResistance": "IP53 Dust and Water Resistance with 360-degree shock cushioning",
      "stabilization": "Electronic Image Stabilization (EIS) with AI Instant Motion Capture",
      "videoRecording": "4K @ 30fps, 1080p @ 30fps with gyro-EIS",
      "opticsFeatures": "108MP Ultra-Clear Mode, 3x Lossless In-Sensor Zoom, Millisecond Motion Capture, Super Night Mode, Multi-Video Recording",
      "frontVideoRecording": "1080p @ 30fps with AI Portrait Beauty",
      "wirelessCharging": "Not supported (35W HONOR SuperCharge wired)",
      "wifiBluetooth": "Wi-Fi 5 (802.11 a/b/g/n/ac dual-band), Bluetooth 5.1, NFC, USB Type-C 2.0 with OTG",
      "specialHardware": "SGS 5-Star Comprehensive Drop Resistance Certification, Ultra-Bounce Anti-Drop curved display architecture",
      "biometricsAudio": "In-display optical fingerprint scanner, AI Face Unlock, High-amplitude loudspeaker"
    },
    "releaseDate": "2024-02-15",
    "tags": [
      "5g",
      "battery",
      "camera",
      "trending"
    ],
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Islamabad",
      "Rawalpindi",
      "Faisalabad",
      "Multan",
      "Peshawar"
    ],
    "metaTitle": "Honor X9b 5G Price in Pakistan & Specs",
    "metaDescription": "Official Honor X9b 5G price in Pakistan is Rs. 129,999. Featuring SGS 5-star drop resistant display, 5800 mAh battery, 108MP camera, Snapdragon 6 Gen 1, and 35W SuperCharge."
  },
  {
    "id": "samsung-galaxy-a25-5g",
    "name": "Samsung Galaxy A25 5G",
    "brand": "Samsung",
    "model": "Galaxy A25 5G (8GB/256GB)",
    "pricePKR": 69999,
    "officialPricePKR": 90499,
    "marketPriceRangePKR": {
      "min": 82000,
      "max": 90499
    },
    "price": 69999,
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 15500,
      "cnicTaxPKR": 18500,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 15500,
    "ptaCnicTax": 18500,
    "isLocallyAssembled": true,
    "variants": [
      {
        "id": "samsung-a25-8-256",
        "name": "8GB / 256GB",
        "ram": "8GB RAM (+8GB RAM Plus)",
        "storage": "256GB Built-in Storage (microSD up to 1TB)",
        "pricePKR": 69999,
        "officialPricePKR": 90499,
        "marketPriceRangePKR": {
          "min": 82000,
          "max": 90499
        }
      }
    ],
    "colors": [
      "Light Blue",
      "Blue Black"
    ],
    "colorHexes": {
      "Light Blue": "#A0C4E2",
      "Blue Black": "#1E2530"
    },
    "colorImages": {
      "Light Blue": "/images/phones/samsung-galaxy-a25-pakistan-priceoye-pv407-500x500.webp",
      "Blue Black": "/images/phones/samsung-galaxy-a25-pakistan-priceoye-v7nee-500x500.webp"
    },
    "image": "/images/phones/samsung-galaxy-a25-pakistan-priceoye-pv407-500x500.webp",
    "images": [
      "/images/phones/samsung-galaxy-a25-pakistan-priceoye-pv407-500x500.webp",
      "/images/phones/samsung-galaxy-a25-pakistan-priceoye-v7nee-500x500.webp"
    ],
    "specs": {
      "display": "6.5-inch 120Hz FHD+ Super AMOLED, 1000 nits (HBM) Vision Booster, Eye Comfort Shield",
      "refreshRate": "120Hz",
      "processor": "Samsung Exynos 1280 (5nm) Octa-Core (2x2.4 GHz Cortex-A78 & 6x2.0 GHz Cortex-A55) with Mali-G68 GPU",
      "ram": "8GB RAM (+8GB Samsung RAM Plus virtual memory)",
      "storage": "256GB Internal Storage (expandable up to 1TB via microSD card slot)",
      "mainCamera": "50MP Primary with Hardware OIS (f/1.8, PDAF) + 8MP Ultra-Wide (f/2.2, 120° FOV) + 2MP Macro (f/2.4)",
      "selfieCamera": "13MP Front Camera (f/2.2, wide-angle)",
      "battery": "5000 mAh All-Day Battery (Up to 2 days usage)",
      "charging": "25W Super Fast Charging via USB Type-C",
      "os": "One UI 6.0 based on Android 14 (4 Years of OS Upgrades + 5 Years Security Updates)",
      "network": "5G Dual SIM (SA/NSA/Sub6), Dual 4G VoLTE",
      "resolution": "2340 x 1080 pixels (FHD+), 396 ppi",
      "peakBrightness": "1000 nits HBM brightness with Vision Booster outdoor visibility",
      "hdrSupport": "Eye Comfort Shield SGS certified, 16M color depth",
      "dimensions": "161.0 x 76.5 x 8.3 mm; 197 grams",
      "buildMaterials": "Signature Key Island ergonomic frame, durable tactile patterned back finish, Corning glass front",
      "simSlot": "Hybrid Dual SIM (Nano-SIM, dual stand-by) or MicroSD Card",
      "waterResistance": "Everyday splash and dust resistance",
      "stabilization": "Hardware Optical Image Stabilization (OIS) + VDIS (Video Digital Image Stabilization)",
      "videoRecording": "4K @ 30fps, 1080p @ 30fps, 720p @ 480fps slow-motion",
      "opticsFeatures": "50MP OIS High-Resolution Sensor, Nightography, Single Take, Remaster Picture, Object Eraser",
      "frontVideoRecording": "1080p @ 30fps",
      "wirelessCharging": "Not supported (25W Super Fast wired charging)",
      "wifiBluetooth": "Wi-Fi 5 (802.11 a/b/g/n/ac dual-band), Bluetooth 5.3, NFC, 3.5mm Headphone Jack, USB Type-C 2.0",
      "specialHardware": "Samsung Knox Vault security chip (EAL5+ certified), Key Island design, Stereo Speakers with Dolby Atmos",
      "biometricsAudio": "Side-mounted physical fingerprint sensor, AI Face Unlock, Stereo Speakers with Dolby Atmos sound"
    },
    "releaseDate": "2024-01-10",
    "tags": [
      "5g",
      "trending"
    ],
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Islamabad",
      "Rawalpindi",
      "Faisalabad",
      "Multan",
      "Peshawar",
      "Gujranwala"
    ],
    "metaTitle": "Samsung Galaxy A25 5G Price in Pakistan & Specs",
    "metaDescription": "Official Samsung Galaxy A25 5G price in Pakistan is Rs. 90,499. Featuring 120Hz Super AMOLED display, 50MP OIS camera, Exynos 1280 5G, Knox Vault, and 25W fast charging."
  },
  {
    "id": "xiaomi-poco-x6-pro-5g",
    "name": "Xiaomi Poco X6 Pro 5G",
    "brand": "Xiaomi",
    "model": "Poco X6 Pro 5G (12GB/512GB)",
    "pricePKR": 122099,
    "officialPricePKR": 129999,
    "marketPriceRangePKR": {
      "min": 119999,
      "max": 129999
    },
    "price": 122099,
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 22000,
      "cnicTaxPKR": 28000,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 22000,
    "ptaCnicTax": 28000,
    "isLocallyAssembled": true,
    "variants": [
      {
        "id": "poco-x6-pro-12-512",
        "name": "12GB / 512GB",
        "ram": "12GB LPDDR5X (up to 8533Mbps)",
        "storage": "512GB UFS 4.0 Ultra Storage",
        "pricePKR": 122099,
        "officialPricePKR": 129999,
        "marketPriceRangePKR": {
          "min": 119999,
          "max": 129999
        }
      }
    ],
    "colors": [
      "Poco Yellow",
      "Black"
    ],
    "colorHexes": {
      "Poco Yellow": "#F7B900",
      "Black": "#1C1C1E"
    },
    "colorImages": {
      "Poco Yellow": "/images/phones/xiaomi-poco-x6-pro-pakistan-priceoye-kno5y-500x500.webp",
      "Black": "/images/phones/xiaomi-poco-x6-pro-pakistan-priceoye-2gpj3-500x500.webp"
    },
    "image": "/images/phones/xiaomi-poco-x6-pro-pakistan-priceoye-kno5y-500x500.webp",
    "images": [
      "/images/phones/xiaomi-poco-x6-pro-pakistan-priceoye-kno5y-500x500.webp",
      "/images/phones/xiaomi-poco-x6-pro-pakistan-priceoye-2gpj3-500x500.webp"
    ],
    "specs": {
      "display": "6.67-inch CrystalRes 1.5K 120Hz Flow AMOLED DotDisplay, 1800 nits Peak, 2160Hz Instant Touch, Dolby Vision, HDR10+",
      "refreshRate": "120Hz",
      "processor": "MediaTek Dimensity 8300-Ultra (4nm) Flagship SoC (1x3.35 GHz Cortex-A715 & 3x3.2 GHz Cortex-A715 & 4x2.2 GHz Cortex-A510)",
      "ram": "12GB LPDDR5X High-Speed Memory (+Memory Expansion 3.0)",
      "storage": "512GB UFS 4.0 High-Speed Flash Storage",
      "mainCamera": "64MP Triple Camera with OIS (f/1.7, 1/2.0\", 0.7μm, 4-in-1 pixel binning) + 8MP Ultra-Wide (f/2.2, 120° FOV) + 2MP Macro (f/2.4)",
      "selfieCamera": "16MP Front Camera (f/2.4, HDR, 1080p 60fps)",
      "battery": "5000 mAh High-Capacity Battery",
      "charging": "67W Turbo Charge (100% in 45 mins via USB Type-C)",
      "os": "Xiaomi HyperOS based on Android 14 (WildBoost Optimization 2.0)",
      "network": "5G Dual SIM (SA/NSA), Dual 4G VoLTE",
      "resolution": "2712 x 1220 pixels (1.5K CrystalRes), 446 ppi",
      "peakBrightness": "1800 nits peak brightness, 1200 nits HBM, 5,000,000:1 contrast ratio",
      "hdrSupport": "Dolby Vision, HDR10+, 68 Billion Colors (12-bit), TÜV Rheinland Eye Care Certified",
      "dimensions": "160.45 x 74.34 x 8.25 mm (plastic) / 8.35 mm (vegan leather); ~186 grams",
      "buildMaterials": "Corning Gorilla Glass 5 front, classic POVA camera island, vegan leather or glossy back finish",
      "simSlot": "Dual SIM (Nano-SIM, dual stand-by)",
      "waterResistance": "IP54 Dust and Splash Resistance",
      "stabilization": "Hardware Optical Image Stabilization (OIS) + Electronic Image Stabilization (EIS) Dual Stabilization",
      "videoRecording": "4K @ 24/30fps, 1080p @ 30/60fps, 720p @ 30fps with OIS/EIS",
      "opticsFeatures": "POCO Imaging Engine, 2x In-Sensor Lossless Zoom, Motion Tracking Focus, Night Mode 2.0, Film Camera Filters",
      "frontVideoRecording": "1080p @ 30/60fps with Screen Softlight Flash",
      "wirelessCharging": "Not supported (67W Turbo Charge wired)",
      "wifiBluetooth": "Wi-Fi 6 (802.11ax), Bluetooth 5.4, NFC, IR Blaster, USB Type-C 2.0",
      "specialHardware": "LiquidCool Technology 2.0 (5000mm² Stainless Steel Vapor Chamber), WildBoost Gaming Engine 2.0",
      "biometricsAudio": "In-screen optical fingerprint scanner, AI Face Unlock, Dual Stereo Speakers with Dolby Atmos & Hi-Res Wireless Audio"
    },
    "releaseDate": "2024-01-16",
    "tags": [
      "5g",
      "gaming",
      "trending"
    ],
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Islamabad",
      "Rawalpindi",
      "Faisalabad",
      "Multan",
      "Peshawar"
    ],
    "metaTitle": "Xiaomi Poco X6 Pro 5G Price in Pakistan & Specs",
    "metaDescription": "Official Xiaomi Poco X6 Pro 5G price in Pakistan is Rs. 129,999. Featuring Dimensity 8300-Ultra, 1.5K 120Hz Flow AMOLED, 64MP OIS camera, 67W Turbo Charge, and 512GB storage."
  },
  {
    "id": "tecno-spark-go-1",
    "name": "Tecno Spark Go 1",
    "brand": "Tecno",
    "model": "Spark Go 1 (4GB/128GB)",
    "pricePKR": 16999,
    "officialPricePKR": 26499,
    "marketPriceRangePKR": {
      "min": 22999,
      "max": 26499
    },
    "price": 16999,
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 0,
      "cnicTaxPKR": 0,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 0,
    "ptaCnicTax": 0,
    "isLocallyAssembled": true,
    "variants": [
      {
        "id": "tecno-spark-go-1-4-128",
        "name": "4GB / 128GB",
        "ram": "4GB RAM (+4GB Extended RAM = 8GB)",
        "storage": "128GB Storage",
        "pricePKR": 26499,
        "officialPricePKR": 26499,
        "marketPriceRangePKR": {
          "min": 25500,
          "max": 26499
        }
      },
      {
        "id": "tecno-spark-go-1-3-64",
        "name": "3GB / 64GB",
        "ram": "3GB RAM (+3GB Extended RAM = 6GB)",
        "storage": "64GB Storage",
        "pricePKR": 16999,
        "officialPricePKR": 22999,
        "marketPriceRangePKR": {
          "min": 21999,
          "max": 22999
        }
      }
    ],
    "colors": [
      "Startrail Black",
      "Glittery White"
    ],
    "colorHexes": {
      "Startrail Black": "#1F2326",
      "Glittery White": "#E8ECEF"
    },
    "colorImages": {
      "Startrail Black": "/images/phones/tecno-spark-go-1-pakistan-priceoye-ljx8q-500x500.webp",
      "Glittery White": "/images/phones/tecno-spark-go-1-pakistan-priceoye-ljx8q-500x500.webp"
    },
    "image": "/images/phones/tecno-spark-go-1-pakistan-priceoye-ljx8q-500x500.webp",
    "images": [
      "/images/phones/tecno-spark-go-1-pakistan-priceoye-ljx8q-500x500.webp"
    ],
    "specs": {
      "display": "6.67-inch 120Hz Punch-Hole Screen, Dynamic Port Notification Bar, Wet & Oily Touch Control",
      "refreshRate": "120Hz",
      "processor": "Unisoc T615 (12nm) Octa-Core (2x1.8 GHz Cortex-A75 & 6x1.6 GHz Cortex-A55) with Mali-G57 MP1",
      "ram": "4GB RAM (+4GB Extended Memory = 8GB RAM)",
      "storage": "128GB Internal Storage (expandable up to 1TB via dedicated microSD slot)",
      "mainCamera": "13MP HDR Primary Camera (f/1.8, 1/3.06\", PDAF) with Dual-LED Flash",
      "selfieCamera": "8MP Front Selfie Camera with Dual-Micro-Slit Flash",
      "battery": "5000 mAh Marathon Battery (Over 4 Years Battery Health)",
      "charging": "15W Type-C Fast Charging",
      "os": "Android 14 Go Edition with 4-Year Lag-Free Fluency Certification",
      "network": "4.5G (LTE Advanced) Dual SIM, VoLTE",
      "resolution": "1600 x 720 pixels (HD+), 263 ppi",
      "peakBrightness": "480 nits typical brightness",
      "hdrSupport": "Standard color gamut with Eye Care low blue light mode",
      "dimensions": "165.62 x 77.01 x 8.35 mm; ~189 grams",
      "buildMaterials": "Durable polycarbonate body with matte starlight texture, ergonomic flat edges",
      "simSlot": "Dedicated Dual Nano-SIM + MicroSD Card Slot (3 slots total)",
      "waterResistance": "IP54 Dust and Water Resistance with Wet Hand Touch control",
      "stabilization": "Electronic Image Stabilization (EIS)",
      "videoRecording": "1080p @ 30fps, 720p @ 30fps",
      "opticsFeatures": "13MP HDR Mode, Portrait Bokeh, AI Scene Recognition, Dual-Flash Illumination",
      "frontVideoRecording": "1080p @ 30fps with front LED flash",
      "wirelessCharging": "Not supported (15W Type-C wired charging)",
      "wifiBluetooth": "Wi-Fi 802.11 a/b/g/n/ac dual-band, Bluetooth 5.0, FM Radio, Infrared Remote Control, USB Type-C",
      "specialHardware": "Dynamic Port notification capsule, Infrared Remote Control (appliance remote), Dual Stereo Speakers with DTS Sound",
      "biometricsAudio": "Side-mounted physical fingerprint sensor, AI Face Unlock, Dual Stereo Speakers with DTS Audio Booster"
    },
    "releaseDate": "2024-09-05",
    "tags": [
      "budget",
      "battery",
      "trending"
    ],
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Islamabad",
      "Rawalpindi",
      "Faisalabad",
      "Multan",
      "Peshawar",
      "Gujranwala",
      "Hyderabad"
    ],
    "metaTitle": "Tecno Spark Go 1 Price in Pakistan & Specs",
    "metaDescription": "Official Tecno Spark Go 1 price in Pakistan starts at Rs. 22,999. Featuring 120Hz punch-hole display, Dynamic Port, 5000 mAh battery, 15W Type-C, and dual speakers."
  },
  {
    "id": "samsung-galaxy-s24-fe",
    "name": "Samsung Galaxy S24 FE",
    "brand": "Samsung",
    "model": "Galaxy S24 FE (8GB/256GB)",
    "pricePKR": 167999,
    "officialPricePKR": 219999,
    "marketPriceRangePKR": {
      "min": 175999,
      "max": 219999
    },
    "price": 167999,
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 45000,
      "cnicTaxPKR": 54000,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 45000,
    "ptaCnicTax": 54000,
    "isLocallyAssembled": true,
    "variants": [
      {
        "id": "samsung-s24fe-8-256",
        "name": "8GB / 256GB",
        "ram": "8GB LPDDR5X RAM",
        "storage": "256GB UFS 4.0 Storage",
        "pricePKR": 167999,
        "officialPricePKR": 219999,
        "marketPriceRangePKR": {
          "min": 175999,
          "max": 219999
        }
      }
    ],
    "colors": [
      "Blue",
      "Graphite"
    ],
    "colorHexes": {
      "Blue": "#6C93B5",
      "Graphite": "#363A3E"
    },
    "colorImages": {
      "Blue": "/images/phones/samsung-galaxy-s24-fe-pakistan-priceoye-7nmbv-500x500.webp",
      "Graphite": "/images/phones/samsung-galaxy-s24-fe-pakistan-priceoye-ngsex-500x500.webp"
    },
    "image": "/images/phones/samsung-galaxy-s24-fe-pakistan-priceoye-7nmbv-500x500.webp",
    "images": [
      "/images/phones/samsung-galaxy-s24-fe-pakistan-priceoye-7nmbv-500x500.webp",
      "/images/phones/samsung-galaxy-s24-fe-pakistan-priceoye-ngsex-500x500.webp"
    ],
    "specs": {
      "display": "6.7-inch 120Hz Dynamic AMOLED 2X, 1900 nits Peak Brightness, Corning Gorilla Glass Victus+, Vision Booster",
      "refreshRate": "120Hz",
      "processor": "Samsung Exynos 2400e (4nm) Deca-Core Flagship Processor (1x3.1 GHz + 2x2.9 GHz + 3x2.6 GHz + 4x1.95 GHz) with Xclipse 940 GPU (Ray Tracing)",
      "ram": "8GB LPDDR5X High-Bandwidth RAM",
      "storage": "256GB UFS 4.0 High-Speed Flash Storage",
      "mainCamera": "Flagship ProVisual Engine: 50MP Wide OIS (f/1.8, 1/1.57\", Dual Pixel PDAF) + 12MP Ultra-Wide (f/2.2, 123° FOV) + 8MP Telephoto OIS (f/2.4, 3x optical zoom, 30x Space Zoom)",
      "selfieCamera": "10MP Front Camera (f/2.4, 26mm, Dual Pixel AF, 4K60 Recording)",
      "battery": "4700 mAh Intelligent Battery (Up to 28 hours video playback)",
      "charging": "25W Wired Fast Charging (50% in 30 mins) + 15W Fast Wireless Charging + Wireless PowerShare reverse charging",
      "os": "One UI 6.1 based on Android 14 (Guaranteed 7 Generations of OS Upgrades & 7 Years Security Updates)",
      "network": "5G Dual SIM (SA/NSA/Sub6), eSIM supported, Gigabit 4G LTE",
      "resolution": "2340 x 1080 pixels (FHD+), 385 ppi",
      "peakBrightness": "1900 nits peak brightness, 1200 nits HBM with Vision Booster",
      "hdrSupport": "HDR10+, 120Hz Adaptive Refresh Rate, TÜV Eye Comfort Certified",
      "dimensions": "162.0 x 77.3 x 8.0 mm; 213 grams",
      "buildMaterials": "Corning Gorilla Glass Victus+ front and back, Enhanced Armor Aluminum frame",
      "simSlot": "Dual SIM (Nano-SIM and eSIM supported across all Pakistan networks)",
      "waterResistance": "IP68 Dust and Water Resistance (up to 1.5m fresh water for up to 30 mins)",
      "stabilization": "Dual Hardware Optical Image Stabilization (OIS on Main & Telephoto) + Super Steady Video",
      "videoRecording": "8K @ 30fps, 4K @ 60/120fps (Slow-mo), 1080p @ 30/60/120/240fps with HDR10+",
      "opticsFeatures": "ProVisual AI Engine, 3x Optical Zoom, Nightography Video, Generative Edit, Portrait Studio, Instant Slow-mo",
      "frontVideoRecording": "4K @ 30/60fps, 1080p @ 30/60fps with Dual Pixel Autofocus",
      "wirelessCharging": "15W Fast Wireless Charging 2.0 + 4.5W Wireless PowerShare reverse charging",
      "wifiBluetooth": "Wi-Fi 6E (802.11ax tri-band), Bluetooth 5.3, NFC, USB Type-C 3.2 Gen 1 with DisplayPort & Samsung DeX",
      "specialHardware": "Galaxy AI Suite (Circle to Search, Live Translate, Note Assist, Generative Photo Edit), 1.1x larger vapor chamber cooling, Samsung Knox Vault security chip",
      "biometricsAudio": "Under-display optical fingerprint scanner, AI Face Unlock, Stereo Speakers tuned by AKG with Dolby Atmos"
    },
    "releaseDate": "2024-10-03",
    "tags": [
      "flagship",
      "5g",
      "camera",
      "trending"
    ],
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Islamabad",
      "Rawalpindi",
      "Faisalabad",
      "Multan",
      "Peshawar"
    ],
    "metaTitle": "Samsung Galaxy S24 FE Price in Pakistan & Specs",
    "metaDescription": "Official Samsung Galaxy S24 FE price in Pakistan is Rs. 219,999. Featuring Galaxy AI, Exynos 2400e, 50MP triple camera with 3x optical zoom, 6.7\" 120Hz Dynamic AMOLED 2X, and 7 years of OS updates."
  },
  {
    "id": "apple-iphone-16-pro-max",
    "name": "Apple iPhone 16 Pro Max",
    "brand": "Apple",
    "model": "iPhone 16 Pro Max (256GB, 512GB, 1TB)",
    "pricePKR": 459999,
    "officialPricePKR": 535000,
    "marketPriceRangePKR": {
      "min": 440000,
      "max": 475000
    },
    "price": 459999,
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 128500,
      "cnicTaxPKR": 148500,
      "status": "Official PTA Approved",
      "isLocallyAssembled": false
    },
    "ptaPassportTax": 128500,
    "ptaCnicTax": 148500,
    "isLocallyAssembled": false,
    "variants": [
      {
        "id": "iphone-16-pro-max-256",
        "name": "256GB",
        "ram": "8GB Unified Memory",
        "storage": "256GB NVMe Storage",
        "pricePKR": 459999,
        "officialPricePKR": 535000,
        "marketPriceRangePKR": {
          "min": 440000,
          "max": 475000
        }
      },
      {
        "id": "iphone-16-pro-max-512",
        "name": "512GB",
        "ram": "8GB Unified Memory",
        "storage": "512GB NVMe Storage",
        "pricePKR": 519999,
        "officialPricePKR": 595000,
        "marketPriceRangePKR": {
          "min": 495000,
          "max": 535000
        }
      },
      {
        "id": "iphone-16-pro-max-1tb",
        "name": "1TB",
        "ram": "8GB Unified Memory",
        "storage": "1TB NVMe Storage",
        "pricePKR": 589999,
        "officialPricePKR": 665000,
        "marketPriceRangePKR": {
          "min": 560000,
          "max": 610000
        }
      }
    ],
    "colors": [
      "Desert Titanium",
      "Natural Titanium",
      "White Titanium",
      "Black Titanium"
    ],
    "colorHexes": {
      "Desert Titanium": "#F2E1D1",
      "Natural Titanium": "#807B75",
      "White Titanium": "#BFBEBA",
      "Black Titanium": "#353533"
    },
    "colorImages": {
      "Desert Titanium": "/images/phones/apple-iphone-16-pro-max-pakistan-priceoye-tb3u6-500x500.webp",
      "Natural Titanium": "/images/phones/apple-iphone-16-pro-max-pakistan-priceoye-4kurn-500x500.webp",
      "White Titanium": "/images/phones/apple-iphone-16-pro-max-pakistan-priceoye-hivz2-500x500.webp",
      "Black Titanium": "/images/phones/apple-iphone-16-pro-max-pakistan-priceoye-o2qpn-500x500.webp"
    },
    "image": "/images/phones/apple-iphone-16-pro-max-pakistan-priceoye-tb3u6-500x500.webp",
    "images": [
      "/images/phones/apple-iphone-16-pro-max-pakistan-priceoye-tb3u6-500x500.webp",
      "/images/phones/apple-iphone-16-pro-max-pakistan-priceoye-4kurn-500x500.webp",
      "/images/phones/apple-iphone-16-pro-max-pakistan-priceoye-hivz2-500x500.webp",
      "/images/phones/apple-iphone-16-pro-max-pakistan-priceoye-o2qpn-500x500.webp"
    ],
    "specs": {
      "display": "6.9-inch Super Retina XDR OLED ProMotion (1-120Hz), 2000 nits Peak Outdoor Brightness, Dynamic Island, Ceramic Shield 2nd-gen, Always-On Display",
      "refreshRate": "120Hz",
      "processor": "Apple A18 Pro (3nm) 6-core CPU (2 performance + 4 efficiency) with 6-core GPU, Hardware-accelerated Ray Tracing & 16-core Neural Engine",
      "ram": "8GB Unified Memory",
      "storage": "256GB / 512GB / 1TB NVMe Flash Storage",
      "mainCamera": "Pro 48MP Triple System: 48MP Fusion (24mm, f/1.78, 2nd-gen Sensor-Shift OIS, 100% Focus Pixels) + 48MP Ultra-Wide (13mm, f/2.2, Macro) + 12MP 5x Telephoto (120mm, f/2.8, 3D sensor-shift OIS, tetraprism)",
      "selfieCamera": "12MP TrueDepth front camera (f/1.9, Autofocus with Focus Pixels, 4K Dolby Vision 60fps)",
      "battery": "4685 mAh (Up to 33 hours video playback)",
      "charging": "Fast USB-C charging (50% in 30 mins with 20W+ adapter) + 25W MagSafe Wireless + 15W Qi2 Wireless",
      "os": "iOS 18 (Upgradable with Apple Intelligence features)",
      "network": "5G (sub-6 GHz and mmWave), Gigabit LTE with 4x4 MIMO, Wi-Fi 7 (802.11be)",
      "resolution": "2868 x 1320 pixels at 460 ppi",
      "peakBrightness": "2000 nits peak outdoor brightness, 1000 nits typical, 1 nit minimum",
      "hdrSupport": "HDR with Dolby Vision, HDR10+, HLG",
      "dimensions": "163.0 x 77.6 x 8.25 mm; Weight: 227 grams",
      "buildMaterials": "Grade 5 Titanium frame with microblasted finish, latest-gen Ceramic Shield front, textured matte glass back",
      "simSlot": "Dual SIM (Nano-SIM + eSIM or Dual eSIM supported across Pakistan networks)",
      "waterResistance": "IP68 rated (up to 6m fresh water for 30 mins)",
      "stabilization": "Second-generation sensor-shift optical image stabilization (Fusion) & 3D sensor-shift OIS (Telephoto)",
      "videoRecording": "4K Dolby Vision @ 24/25/30/60/100/120 fps; 1080p ProRes up to 120 fps; Spatial Video recording at 1080p 30 fps",
      "opticsFeatures": "Dedicated Camera Control capacitive button with force sensor and haptics, Photographic Styles 2nd-gen, Audio Mix with 4 studio mics",
      "frontVideoRecording": "4K Dolby Vision video recording at 24/25/30/60 fps, Cinematic mode up to 4K HDR at 30 fps",
      "wirelessCharging": "MagSafe wireless charging up to 25W with 30W adapter; Qi2 wireless charging up to 15W",
      "wifiBluetooth": "Wi-Fi 7 (802.11be) with 2x2 MIMO, Bluetooth 5.3, Second-gen Ultra Wideband chip, Thread",
      "specialHardware": "Capacitive Camera Control button, Action Button, Emergency SOS via satellite, Crash Detection",
      "biometricsAudio": "Face ID facial recognition, Spatial Audio playback with Dolby Atmos, 4 studio-quality microphones with wind noise reduction"
    },
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Islamabad",
      "Rawalpindi",
      "Peshawar",
      "Faisalabad"
    ],
    "metaTitle": "Apple iPhone 16 Pro Max Price in Pakistan & Specifications | Pak Mobile Arena",
    "metaDescription": "Latest Apple iPhone 16 Pro Max price in Pakistan starts at PKR 459,999. Check full specifications, A18 Pro chip, 4K120fps Dolby Vision, Camera Control button, and official PTA tax.",
    "releaseDate": "2024-09-20",
    "tags": [
      "flagship",
      "trending",
      "camera",
      "gaming",
      "battery",
      "5g"
    ]
  },
  {
    "id": "samsung-galaxy-a16",
    "name": "Samsung Galaxy A16",
    "brand": "Samsung",
    "model": "Galaxy A16 (6GB/128GB, 8GB/256GB)",
    "pricePKR": 46999,
    "officialPricePKR": 54999,
    "marketPriceRangePKR": {
      "min": 45500,
      "max": 61999
    },
    "price": 46999,
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 8500,
      "cnicTaxPKR": 10500,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 8500,
    "ptaCnicTax": 10500,
    "isLocallyAssembled": true,
    "variants": [
      {
        "id": "samsung-a16-6-128",
        "name": "6GB / 128GB",
        "ram": "6GB LPDDR4X RAM",
        "storage": "128GB Internal Storage",
        "pricePKR": 46999,
        "officialPricePKR": 54999,
        "marketPriceRangePKR": {
          "min": 45500,
          "max": 48500
        }
      },
      {
        "id": "samsung-a16-8-256",
        "name": "8GB / 256GB",
        "ram": "8GB LPDDR4X RAM",
        "storage": "256GB Internal Storage",
        "pricePKR": 52999,
        "officialPricePKR": 61999,
        "marketPriceRangePKR": {
          "min": 51500,
          "max": 61999
        }
      }
    ],
    "colors": [
      "Blue Black",
      "Light Blue",
      "Gold",
      "Light Gray"
    ],
    "colorHexes": {
      "Blue Black": "#1A222B",
      "Light Blue": "#9BBAD4",
      "Gold": "#E6D3A3",
      "Light Gray": "#9AA07C"
    },
    "colorImages": {
      "Blue Black": "/images/phones/samsung-galaxy-a16-pakistan-priceoye-t80oz-500x500.webp",
      "Light Blue": "/images/phones/samsung-galaxy-a16-pakistan-priceoye-8l0ws-500x500.webp",
      "Gold": "/images/phones/samsung-galaxy-a16-pakistan-priceoye-24hkq-500x500.webp",
      "Light Gray": "/images/phones/samsung-galaxy-a16-pakistan-priceoye-v7l1c-500x500.webp"
    },
    "image": "/images/phones/samsung-galaxy-a16-pakistan-priceoye-t80oz-500x500.webp",
    "images": [
      "/images/phones/samsung-galaxy-a16-pakistan-priceoye-t80oz-500x500.webp",
      "/images/phones/samsung-galaxy-a16-pakistan-priceoye-8l0ws-500x500.webp",
      "/images/phones/samsung-galaxy-a16-pakistan-priceoye-24hkq-500x500.webp",
      "/images/phones/samsung-galaxy-a16-pakistan-priceoye-v7l1c-500x500.webp"
    ],
    "specs": {
      "display": "6.7-inch FHD+ Super AMOLED Display (90Hz refresh rate, 800 nits HBM, Infinity-U notch)",
      "refreshRate": "90Hz",
      "processor": "MediaTek Helio G99 (6nm) Octa-Core (2x2.2 GHz Cortex-A76 & 6x2.0 GHz Cortex-A55) with Mali-G57 MC2 GPU",
      "ram": "6GB / 8GB LPDDR4X RAM + RAM Plus virtual expansion",
      "storage": "128GB / 256GB Internal Storage, expandable via microSD up to 1.5TB",
      "mainCamera": "50MP Triple Camera: 50MP Main (f/1.8, AF) + 5MP Ultra-Wide (f/2.2) + 2MP Macro (f/2.4)",
      "selfieCamera": "13MP Front Camera (f/2.0, HDR, 1080p video)",
      "battery": "5000 mAh All-Day Battery",
      "charging": "25W Super Fast Charging (USB Type-C)",
      "os": "One UI 6.1 based on Android 14 (Industry-leading 6 generations of OS upgrades & 6 years of security updates)",
      "network": "4G LTE Dual SIM, VoLTE supported across Pakistani carriers",
      "resolution": "2340 x 1080 pixels (FHD+), 385 ppi",
      "peakBrightness": "800 nits High Brightness Mode (HBM)",
      "dimensions": "164.4 x 77.9 x 7.9 mm; Weight: 200 grams",
      "buildMaterials": "Glossy polymer back with Samsung signature floating camera design, Key Island frame",
      "simSlot": "Hybrid Dual SIM (Nano-SIM, dual stand-by, shared microSD slot)",
      "waterResistance": "IP54 Dust and Splash Resistant",
      "stabilization": "Digital Electronic Image Stabilization (EIS)",
      "videoRecording": "1080p @ 30fps with stabilization; Slow-motion 120fps @ 720p",
      "frontVideoRecording": "1080p @ 30fps",
      "wifiBluetooth": "Wi-Fi 802.11 a/b/g/n/ac (2.4GHz + 5GHz), Bluetooth 5.3, NFC, GPS, GLONASS, Galileo",
      "specialHardware": "Samsung Knox Vault hardware-level security (EAL5+ certified), 6 years guaranteed Android OS upgrades",
      "biometricsAudio": "Side-mounted fingerprint scanner, Face Recognition, Dolby Atmos audio enhancement"
    },
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Islamabad",
      "Rawalpindi",
      "Multan",
      "Gujranwala"
    ],
    "metaTitle": "Samsung Galaxy A16 Price in Pakistan & Specifications | Pak Mobile Arena",
    "metaDescription": "Samsung Galaxy A16 price in Pakistan starts at PKR 46,999. Check Super AMOLED 90Hz display, Helio G99 processor, 50MP camera, and 6 years of guaranteed OS updates.",
    "releaseDate": "2024-10-15",
    "tags": [
      "budget",
      "battery",
      "trending"
    ]
  },
  {
    "id": "xiaomi-poco-f6",
    "name": "Xiaomi Poco F6",
    "brand": "Xiaomi",
    "model": "Poco F6 (12GB/512GB)",
    "pricePKR": 131999,
    "officialPricePKR": 134999,
    "marketPriceRangePKR": {
      "min": 128000,
      "max": 138000
    },
    "price": 131999,
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 18500,
      "cnicTaxPKR": 21500,
      "status": "Official PTA Approved",
      "isLocallyAssembled": false
    },
    "ptaPassportTax": 18500,
    "ptaCnicTax": 21500,
    "isLocallyAssembled": false,
    "variants": [
      {
        "id": "poco-f6-12-512",
        "name": "12GB / 512GB",
        "ram": "12GB LPDDR5X RAM",
        "storage": "512GB UFS 4.0 Storage",
        "pricePKR": 131999,
        "officialPricePKR": 134999,
        "marketPriceRangePKR": {
          "min": 128000,
          "max": 138000
        }
      }
    ],
    "colors": [
      "Black",
      "Green",
      "Titanium"
    ],
    "colorHexes": {
      "Black": "#1F1F1F",
      "Green": "#536859",
      "Titanium": "#A8A39D"
    },
    "colorImages": {
      "Black": "/images/phones/xiaomi-poco-f6-pakistan-priceoye-0x4ad-500x500.webp",
      "Green": "/images/phones/xiaomi-poco-f6-pakistan-priceoye-o9pdi-500x500.webp",
      "Titanium": "/images/phones/poco-f6-pakistan-priceoye-t9w26-500x500.webp"
    },
    "image": "/images/phones/xiaomi-poco-f6-pakistan-priceoye-0x4ad-500x500.webp",
    "images": [
      "/images/phones/xiaomi-poco-f6-pakistan-priceoye-0x4ad-500x500.webp",
      "/images/phones/xiaomi-poco-f6-pakistan-priceoye-o9pdi-500x500.webp",
      "/images/phones/poco-f6-pakistan-priceoye-t9w26-500x500.webp"
    ],
    "specs": {
      "display": "6.67-inch 1.5K CrystalRes 120Hz Flow AMOLED (2712 x 1220), 2400 nits Peak Brightness, Corning Gorilla Glass Victus, 2160Hz Instant Touch Sampling Rate",
      "refreshRate": "120Hz",
      "processor": "Qualcomm Snapdragon 8s Gen 3 (4nm) Flagship Processor (1x3.0 GHz Cortex-X4 + 4x2.8 GHz Cortex-A720 + 3x2.0 GHz Cortex-A520) with Adreno 735 GPU & WildBoost 3.0",
      "ram": "12GB LPDDR5X Ultra-Fast RAM",
      "storage": "512GB UFS 4.0 High-Speed Internal Storage",
      "mainCamera": "50MP Dual Camera with OIS: 50MP Sony IMX882 (f/1.59, 1/1.95\", OIS + EIS) + 8MP Ultra-Wide (Sony IMX355, 119° FOV)",
      "selfieCamera": "20MP Front Camera (f/2.2, OmniVision OV20B, HDR, 1080p 60fps)",
      "battery": "5000 mAh High-Density Battery with LiquidCool Technology 4.0 (IceLoop cooling system)",
      "charging": "90W Turbo HyperCharge (100% in approx 35 minutes, 90W charger included in box)",
      "os": "Xiaomi HyperOS based on Android 14 (3 OS Upgrades + 4 Years Security Updates)",
      "network": "5G Dual SIM (SA/NSA), Dual 5G Standby, Wi-Fi 6, 4G LTE",
      "resolution": "2712 x 1220 pixels (1.5K), 446 ppi",
      "peakBrightness": "2400 nits peak brightness, 1200 nits HBM, 1920Hz PWM dimming",
      "hdrSupport": "Dolby Vision, HDR10+, TÜV Rheinland Low Blue Light certified",
      "dimensions": "160.5 x 74.5 x 8.0 mm; Weight: 179 grams (lightweight gaming design)",
      "buildMaterials": "Corning Gorilla Glass Victus front, textured ergonomic curved back, reinforced composite chassis",
      "simSlot": "Dual Nano-SIM (Dual 5G Standby)",
      "waterResistance": "IP64 Dust and Water Splash Resistance",
      "stabilization": "Hardware Optical Image Stabilization (OIS) + Electronic Image Stabilization (EIS)",
      "videoRecording": "4K @ 30/60fps with OIS/EIS, 1080p @ 30/60/120/240fps slow-mo",
      "frontVideoRecording": "1080p @ 30/60fps, 720p @ 30fps",
      "wifiBluetooth": "Wi-Fi 6 (802.11ax), Bluetooth 5.4, Dual-frequency GPS, NFC, IR Blaster",
      "specialHardware": "LiquidCool Technology 4.0 with 4800mm² IceLoop pump, IR Blaster, X-axis linear vibration motor",
      "biometricsAudio": "In-display optical fingerprint scanner, Dual stereo speakers with Dolby Atmos and Hi-Res Audio certification"
    },
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Islamabad",
      "Rawalpindi",
      "Peshawar",
      "Faisalabad"
    ],
    "metaTitle": "Xiaomi Poco F6 Price in Pakistan & Specifications | Pak Mobile Arena",
    "metaDescription": "Xiaomi Poco F6 price in Pakistan is PKR 131,999 for 12GB/512GB. Check Snapdragon 8s Gen 3 processor, 1.5K 120Hz Flow AMOLED display, 90W charging, and 50MP Sony OIS camera.",
    "releaseDate": "2024-05-23",
    "tags": [
      "flagship",
      "gaming",
      "trending",
      "5g"
    ]
  },
  {
    "id": "infinix-smart-9",
    "name": "Infinix Smart 9",
    "brand": "Infinix",
    "model": "Smart 9 (3GB/64GB, 4GB/128GB)",
    "pricePKR": 25499,
    "officialPricePKR": 26999,
    "marketPriceRangePKR": {
      "min": 22500,
      "max": 26999
    },
    "price": 25499,
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 2800,
      "cnicTaxPKR": 3500,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 2800,
    "ptaCnicTax": 3500,
    "isLocallyAssembled": true,
    "variants": [
      {
        "id": "infinix-smart-9-3-64",
        "name": "3GB / 64GB",
        "ram": "3GB RAM + 3GB Extended",
        "storage": "64GB Internal Storage",
        "pricePKR": 22999,
        "officialPricePKR": 23999,
        "marketPriceRangePKR": {
          "min": 22500,
          "max": 24000
        }
      },
      {
        "id": "infinix-smart-9-4-128",
        "name": "4GB / 128GB",
        "ram": "4GB RAM + 4GB Extended",
        "storage": "128GB Internal Storage",
        "pricePKR": 25499,
        "officialPricePKR": 26999,
        "marketPriceRangePKR": {
          "min": 24999,
          "max": 26999
        }
      }
    ],
    "colors": [
      "Metallic Black",
      "Sandstone Gold",
      "Mint Green",
      "Neo Titanium"
    ],
    "colorHexes": {
      "Metallic Black": "#1C1D21",
      "Sandstone Gold": "#D5C2A5",
      "Mint Green": "#79BDA6",
      "Neo Titanium": "#878681"
    },
    "colorImages": {
      "Metallic Black": "/images/phones/infinix-smart-9-pakistan-priceoye-4p4kk-500x500.webp",
      "Sandstone Gold": "/images/phones/infinix-smart-9-pakistan-priceoye-ncns4-500x500.webp",
      "Mint Green": "/images/phones/infinix-smart-9-pakistan-priceoye-yvwoe-500x500.webp",
      "Neo Titanium": "/images/phones/infinix-smart-9-pakistan-priceoye-u1t33-500x500.webp"
    },
    "image": "/images/phones/infinix-smart-9-pakistan-priceoye-4p4kk-500x500.webp",
    "images": [
      "/images/phones/infinix-smart-9-pakistan-priceoye-4p4kk-500x500.webp",
      "/images/phones/infinix-smart-9-pakistan-priceoye-ncns4-500x500.webp",
      "/images/phones/infinix-smart-9-pakistan-priceoye-yvwoe-500x500.webp",
      "/images/phones/infinix-smart-9-pakistan-priceoye-u1t33-500x500.webp"
    ],
    "specs": {
      "display": "6.7-inch HD+ Punch-Hole Display with 120Hz Refresh Rate, Dynamic Bar interactive notifications, 500 nits brightness",
      "refreshRate": "120Hz",
      "processor": "MediaTek Helio G81 (12nm) Octa-Core Processor (2x2.0 GHz Cortex-A75 & 6x1.7 GHz Cortex-A55) with Mali-G52 MC2 GPU",
      "ram": "3GB / 4GB RAM + up to 4GB Extended RAM",
      "storage": "64GB / 128GB Internal Storage, dedicated microSD expansion up to 2TB",
      "mainCamera": "13MP AI Dual Camera (f/1.8, PDAF) with Dual LED Flash, Portrait mode, HDR",
      "selfieCamera": "8MP Front Camera with Front LED Flash, Face Unlock",
      "battery": "5000 mAh Long-Lasting Battery with 4-Year Battery Health Guarantee",
      "charging": "10W Charging via Type-C",
      "os": "XOS 14 based on Android 14 (Go Edition / Standard Edition optimized)",
      "network": "4G LTE Dual SIM, VoLTE supported across Pakistani carriers",
      "resolution": "1600 x 720 pixels (HD+), 262 ppi",
      "peakBrightness": "500 nits typical brightness",
      "dimensions": "165.7 x 77.1 x 8.35 mm; Weight: 188 grams",
      "buildMaterials": "Glossy tactile patterned back with metallic-finish frame, drop-resistant build",
      "simSlot": "Triple Slot: Dual Nano-SIM + Dedicated microSD card slot",
      "waterResistance": "IP54 Dust and Splash Resistant",
      "videoRecording": "1080p @ 30fps",
      "frontVideoRecording": "1080p @ 30fps",
      "wifiBluetooth": "Wi-Fi 802.11 a/b/g/n/ac (Dual-band), Bluetooth 5.0, FM Radio, GPS, Type-C 2.0",
      "specialHardware": "Dual Stereo Speakers with 300% Ultra Volume Mode, Dynamic Bar notifications, 48-Month Fluency Certified",
      "biometricsAudio": "Side-mounted fingerprint scanner, Face Unlock, Dual Stereo Speakers with DTS Audio Processing, 3.5mm headphone jack"
    },
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Faisalabad",
      "Rawalpindi",
      "Gujranwala",
      "Multan"
    ],
    "metaTitle": "Infinix Smart 9 Price in Pakistan & Specifications | Pak Mobile Arena",
    "metaDescription": "Infinix Smart 9 price in Pakistan starts at PKR 25,499. Check 120Hz display, Helio G81 processor, 5000 mAh battery, dual stereo speakers, and official Carlcare PTA approval.",
    "releaseDate": "2024-10-08",
    "tags": [
      "budget",
      "battery",
      "trending"
    ]
  },
  {
    "id": "oppo-a3x",
    "name": "Oppo A3x",
    "brand": "Oppo",
    "model": "A3x (4GB/64GB, 4GB/128GB)",
    "pricePKR": 25500,
    "officialPricePKR": 27999,
    "marketPriceRangePKR": {
      "min": 24999,
      "max": 36999
    },
    "price": 25500,
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 3500,
      "cnicTaxPKR": 4500,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 3500,
    "ptaCnicTax": 4500,
    "isLocallyAssembled": true,
    "variants": [
      {
        "id": "oppo-a3x-4-64",
        "name": "4GB / 64GB",
        "ram": "4GB RAM + 4GB Expansion",
        "storage": "64GB Internal Storage",
        "pricePKR": 25500,
        "officialPricePKR": 27999,
        "marketPriceRangePKR": {
          "min": 24999,
          "max": 27500
        }
      },
      {
        "id": "oppo-a3x-4-128",
        "name": "4GB / 128GB",
        "ram": "4GB RAM + 4GB Expansion",
        "storage": "128GB Internal Storage",
        "pricePKR": 32999,
        "officialPricePKR": 36999,
        "marketPriceRangePKR": {
          "min": 32000,
          "max": 36999
        }
      }
    ],
    "colors": [
      "Ocean Blue",
      "Nebula Red"
    ],
    "colorHexes": {
      "Ocean Blue": "#1F5673",
      "Nebula Red": "#634255"
    },
    "colorImages": {
      "Ocean Blue": "/images/phones/oppo-a3x-pakistan-priceoye-95dz3-500x500.webp",
      "Nebula Red": "/images/phones/oppo-a3x-pakistan-priceoye-by3z8-500x500.webp"
    },
    "image": "/images/phones/oppo-a3x-pakistan-priceoye-95dz3-500x500.webp",
    "images": [
      "/images/phones/oppo-a3x-pakistan-priceoye-95dz3-500x500.webp",
      "/images/phones/oppo-a3x-pakistan-priceoye-by3z8-500x500.webp"
    ],
    "specs": {
      "display": "6.67-inch HD+ 90Hz Ultra-Bright Display, 1000 nits Peak Outdoor Brightness, Splash Touch technology, Double-Reinforced Panda Glass",
      "refreshRate": "90Hz",
      "processor": "Qualcomm Snapdragon 6s 4G Gen 1 (6nm) Octa-Core Processor with Adreno 610 GPU",
      "ram": "4GB LPDDR4X RAM + up to 4GB RAM Expansion",
      "storage": "64GB / 128GB eMMC 5.1 Internal Storage, expandable up to 1TB via dedicated microSD",
      "mainCamera": "8MP Ultra-Clear Main Camera (f/2.0, 78° FOV, AF) with Flicker Sensor & LED Flash",
      "selfieCamera": "5MP Front Selfie Camera (f/2.2, AI Portrait Retouching)",
      "battery": "5100 mAh Long-Life Battery (Maintains >80% health after 4 years / 1600 charge cycles)",
      "charging": "45W SUPERVOOC Flash Charge (50% charge in just 30 minutes, 45W charger included in box)",
      "os": "ColorOS 14 based on Android 14 (36-Month Fluency Protection)",
      "network": "4G LTE Dual SIM, VoLTE supported",
      "resolution": "1604 x 720 pixels (HD+), 264 ppi",
      "peakBrightness": "1000 nits Peak Outdoor Brightness (Readable under harsh direct sunlight)",
      "dimensions": "165.77 x 76.08 x 7.68 mm; Weight: 186 grams (Ultra Slim 7.68mm body)",
      "buildMaterials": "Military-Grade Shock Resistance (MIL-STD 810H certified), Double-Tempered Glass, Splash-Proof chassis",
      "simSlot": "Triple Slot (Dual Nano-SIM + Dedicated microSD card)",
      "waterResistance": "IP54 Dust & Multiple Liquid Resistance (Coffee, soup, rain, Splash Touch operable with wet hands)",
      "videoRecording": "1080p @ 30fps, 720p @ 30fps",
      "frontVideoRecording": "1080p @ 30fps, 720p @ 30fps",
      "wifiBluetooth": "Wi-Fi 5 (802.11ac), Bluetooth 5.0 (BLE), USB Type-C 2.0, USB OTG",
      "specialHardware": "MIL-STD 810H Military-Grade shock resistance, 300% Ultra Volume Mode, 45W SUPERVOOC charging",
      "biometricsAudio": "Side-mounted fingerprint sensor, AI Face Recognition, 300% Ultra Volume single speaker, 3.5mm audio jack"
    },
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Rawalpindi",
      "Peshawar",
      "Multan",
      "Hyderabad"
    ],
    "metaTitle": "Oppo A3x Price in Pakistan & Specifications | Pak Mobile Arena",
    "metaDescription": "Oppo A3x price in Pakistan starts at PKR 25,500. Check military-grade shock resistance, 1000-nit screen, 45W SUPERVOOC charging, and Snapdragon 6s 4G Gen 1 specs.",
    "releaseDate": "2024-08-20",
    "tags": [
      "budget",
      "battery",
      "trending"
    ]
  },
  {
    "id": "vivo-y18",
    "name": "Vivo Y18",
    "brand": "Vivo",
    "model": "Y18 (4GB/128GB, 6GB/128GB)",
    "pricePKR": 32999,
    "officialPricePKR": 32999,
    "marketPriceRangePKR": {
      "min": 31500,
      "max": 39999
    },
    "price": 32999,
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 4500,
      "cnicTaxPKR": 5500,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 4500,
    "ptaCnicTax": 5500,
    "isLocallyAssembled": true,
    "variants": [
      {
        "id": "vivo-y18-4-128",
        "name": "4GB / 128GB",
        "ram": "4GB LPDDR4X RAM",
        "storage": "128GB eMMC 5.1 Storage",
        "pricePKR": 32999,
        "officialPricePKR": 32999,
        "marketPriceRangePKR": {
          "min": 31500,
          "max": 33500
        }
      },
      {
        "id": "vivo-y18-6-128",
        "name": "6GB / 128GB",
        "ram": "6GB LPDDR4X RAM",
        "storage": "128GB eMMC 5.1 Storage",
        "pricePKR": 38499,
        "officialPricePKR": 39999,
        "marketPriceRangePKR": {
          "min": 37500,
          "max": 39999
        }
      }
    ],
    "colors": [
      "Wave Aqua",
      "Lemon Green",
      "Mocha Brown"
    ],
    "colorHexes": {
      "Wave Aqua": "#089489",
      "Lemon Green": "#ADF802",
      "Mocha Brown": "#4A3728"
    },
    "colorImages": {
      "Wave Aqua": "/images/phones/vivo-y18-pakistan-priceoye-ihy80-500x500.webp",
      "Lemon Green": "/images/phones/vivo-y18-pakistan-priceoye-rs4vh-500x500.webp",
      "Mocha Brown": "/images/phones/vivo-y18-pakistan-priceoye-u7vvi-500x500.webp"
    },
    "image": "/images/phones/vivo-y18-pakistan-priceoye-u7vvi-500x500.webp",
    "images": [
      "/images/phones/vivo-y18-pakistan-priceoye-u7vvi-500x500.webp",
      "/images/phones/vivo-y18-pakistan-priceoye-ihy80-500x500.webp",
      "/images/phones/vivo-y18-pakistan-priceoye-rs4vh-500x500.webp"
    ],
    "specs": {
      "display": "6.56-inch 90Hz Sunlight Display, 840 nits High Brightness Mode (HBM), TÜV Rheinland Low Blue Light certified eye care",
      "refreshRate": "90Hz",
      "processor": "MediaTek Helio G85 (12nm) Gaming Processor (2x2.0 GHz Cortex-A75 & 6x1.8 GHz Cortex-A55) with Mali-G52 MC2 GPU",
      "ram": "4GB / 6GB LPDDR4X RAM + Extended RAM up to 6GB",
      "storage": "128GB eMMC 5.1 Internal Storage, expandable via microSD up to 1TB",
      "mainCamera": "50MP Ultra-Clear Dual Camera: 50MP Main (f/1.8, PDAF, Super Night Algorithm) + 0.08MP Auxiliary sensor",
      "selfieCamera": "8MP Front Portrait Camera (f/2.05, Aura Screen Light, Multi-Style Portrait)",
      "battery": "5000 mAh Long-Life Battery with Smart Charging Engine 2.0 (4-Year Battery Health)",
      "charging": "15W Fast Charge via USB Type-C",
      "os": "Funtouch OS 14 based on Android 14",
      "network": "4G LTE Dual SIM, VoLTE supported across Pakistani networks",
      "resolution": "1612 x 720 pixels (HD+), 269 ppi",
      "peakBrightness": "840 nits High Brightness Mode (HBM)",
      "dimensions": "163.63 x 75.58 x 8.39 mm; Weight: 185 grams",
      "buildMaterials": "Composite polymer back with micro-nano 3D lithography texture, 2.5D flat frame",
      "simSlot": "Triple Slot (Dual Nano-SIM + Dedicated microSD card up to 1TB)",
      "waterResistance": "IP54 Dust & Water Resistance",
      "videoRecording": "1080p @ 30fps",
      "frontVideoRecording": "1080p @ 30fps",
      "wifiBluetooth": "Wi-Fi 802.11 a/b/g/n/ac (Dual Band 2.4GHz / 5GHz), Bluetooth 5.0, FM Radio, USB Type-C 2.0",
      "specialHardware": "3D Micro-textured rear finish, Multi-Turbo 5.5 gaming optimizer, Ultra Game Mode",
      "biometricsAudio": "Side-mounted capacitive fingerprint sensor, Face Access, Audio Booster 150% volume mode, 3.5mm headphone jack"
    },
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Faisalabad",
      "Multan",
      "Gujranwala",
      "Sialkot"
    ],
    "metaTitle": "Vivo Y18 Price in Pakistan & Specifications | Pak Mobile Arena",
    "metaDescription": "Vivo Y18 price in Pakistan starts at PKR 32,999. Check 50MP camera, 840-nit 90Hz display, Helio G85 gaming processor, and 5000 mAh battery specs.",
    "releaseDate": "2024-05-10",
    "tags": [
      "budget",
      "battery",
      "trending"
    ]
  },
  {
    "id": "tecno-camon-30s",
    "name": "Tecno Camon 30S",
    "brand": "Tecno",
    "model": "Camon 30S (8GB/256GB)",
    "pricePKR": 54999,
    "officialPricePKR": 53999,
    "marketPriceRangePKR": {
      "min": 51999,
      "max": 55000
    },
    "price": 54999,
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 7500,
      "cnicTaxPKR": 9000,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 7500,
    "ptaCnicTax": 9000,
    "isLocallyAssembled": true,
    "variants": [
      {
        "id": "tecno-camon-30s-8-256",
        "name": "8GB / 256GB",
        "ram": "8GB LPDDR4X RAM",
        "storage": "256GB UFS 2.2 Storage",
        "pricePKR": 54999,
        "officialPricePKR": 53999,
        "marketPriceRangePKR": {
          "min": 51999,
          "max": 55000
        }
      }
    ],
    "colors": [
      "Celestial Black",
      "Dawn Gold",
      "Nebula Violet"
    ],
    "colorHexes": {
      "Celestial Black": "#172236",
      "Dawn Gold": "#F2F3AF",
      "Nebula Violet": "#95708F"
    },
    "colorImages": {
      "Celestial Black": "/images/phones/tecno-camon-v30s-pakistan-priceoye-2hope-500x500.webp",
      "Dawn Gold": "/images/phones/tecno-camon-v30s-pakistan-priceoye-nnxme-500x500.webp",
      "Nebula Violet": "/images/phones/tecno-camon-v30s-pakistan-priceoye-4gstc-500x500.webp"
    },
    "image": "/images/phones/tecno-camon-v30s-pakistan-priceoye-xa1j1-500x500.webp",
    "images": [
      "/images/phones/tecno-camon-v30s-pakistan-priceoye-xa1j1-500x500.webp",
      "/images/phones/tecno-camon-v30s-pakistan-priceoye-2hope-500x500.webp",
      "/images/phones/tecno-camon-v30s-pakistan-priceoye-nnxme-500x500.webp",
      "/images/phones/tecno-camon-v30s-pakistan-priceoye-4gstc-500x500.webp"
    ],
    "specs": {
      "display": "6.78-inch FHD+ 120Hz 3D Curved AMOLED Display, 1300 nits Peak Brightness, 10-bit color depth (1.07B colors), Corning Gorilla Glass 5, 2160Hz High-frequency PWM dimming",
      "refreshRate": "120Hz",
      "processor": "MediaTek Helio G100 (6nm) Octa-Core Processor (2x2.2 GHz Cortex-A76 & 6x2.0 GHz Cortex-A55) with Mali-G57 MC2 GPU",
      "ram": "8GB LPDDR4X RAM + up to 8GB Memory Fusion",
      "storage": "256GB UFS 2.2 Internal Storage",
      "mainCamera": "50MP Sony IMX896 OIS Flagship Camera (f/1.88, 1/1.56\" sensor, Optical Image Stabilization, 100MP Ultra-Clear Mode) + 2MP Depth sensor + Light sensor with Dual Color Temperature Flash",
      "selfieCamera": "13MP Front Camera with Dual LED Flash and Eye Tracking Autofocus",
      "battery": "5000 mAh Long-Lasting Battery with AI Smart Charging",
      "charging": "33W Ultra Charge (USB Type-C, 50% in approx 30 minutes, 33W charger in box)",
      "os": "HiOS 14 based on Android 14 (Guaranteed updates & Ella AI integration)",
      "network": "4G LTE Advanced Dual SIM, VoLTE",
      "resolution": "2436 x 1080 pixels (FHD+), 393 ppi",
      "peakBrightness": "1300 nits peak brightness, 800 nits HBM",
      "hdrSupport": "DCI-P3 100% wide color gamut, TÜV Rheinland Low Blue Light certification",
      "dimensions": "164.49 x 74.6 x 7.62 mm; Weight: 176 grams (Ultra Slim 7.62mm curved body)",
      "buildMaterials": "Curved double-sided glass design, Corning Gorilla Glass 5 front, color-changing photochromic back",
      "simSlot": "Dual Nano-SIM",
      "waterResistance": "IP53 Dust and Splash Resistant with Wet Touch Technology",
      "stabilization": "Hardware Optical Image Stabilization (OIS) on Sony IMX896 sensor",
      "videoRecording": "2K @ 30fps, 1080p @ 30/60fps with OIS stabilization, HDR Video",
      "frontVideoRecording": "1080p @ 30fps with Dual LED Flash illumination",
      "wifiBluetooth": "Wi-Fi 802.11 a/b/g/n/ac (Dual-band), Bluetooth 5.2, NFC, FM Radio, Type-C 2.0",
      "specialHardware": "Sony IMX896 flagship 1/1.56\" camera sensor, Wet Hand Touch algorithm, Color-changing back panel",
      "biometricsAudio": "In-display optical fingerprint scanner, Dual Stereo Speakers with Dolby Atmos and Hi-Res Audio certification"
    },
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Rawalpindi",
      "Islamabad",
      "Peshawar",
      "Quetta"
    ],
    "metaTitle": "Tecno Camon 30S Price in Pakistan & Specifications | Pak Mobile Arena",
    "metaDescription": "Tecno Camon 30S price in Pakistan is PKR 54,999. Check 3D curved AMOLED 120Hz display, Sony IMX896 OIS camera, Helio G100 processor, and 33W charging specs.",
    "releaseDate": "2024-09-18",
    "tags": [
      "camera",
      "trending",
      "budget"
    ]
  },
  {
    "id": "vivo-v30e-5g",
    "name": "Vivo V30e 5G",
    "brand": "Vivo",
    "model": "V30e 5G (8GB/256GB)",
    "pricePKR": 95999,
    "officialPricePKR": 95999,
    "marketPriceRangePKR": {
      "min": 88999,
      "max": 96000
    },
    "price": 95999,
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 12500,
      "cnicTaxPKR": 14500,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 12500,
    "ptaCnicTax": 14500,
    "isLocallyAssembled": true,
    "variants": [
      {
        "id": "vivo-v30e-8-256",
        "name": "8GB / 256GB",
        "ram": "8GB LPDDR4X RAM",
        "storage": "256GB UFS 2.2 Storage",
        "pricePKR": 95999,
        "officialPricePKR": 95999,
        "marketPriceRangePKR": {
          "min": 88999,
          "max": 96000
        }
      }
    ],
    "colors": [
      "Classy Brown",
      "Silk Blue"
    ],
    "colorHexes": {
      "Classy Brown": "#493842",
      "Silk Blue": "#C2D6E8"
    },
    "colorImages": {
      "Classy Brown": "/images/phones/vivo-v30e-pakistan-priceoye-9myv8-500x500.webp",
      "Silk Blue": "/images/phones/vivo-v30e-pakistan-priceoye-g3cns-500x500.webp"
    },
    "image": "/images/phones/vivo-v30e-pakistan-priceoye-cnq65-500x500.webp",
    "images": [
      "/images/phones/vivo-v30e-pakistan-priceoye-cnq65-500x500.webp",
      "/images/phones/vivo-v30e-pakistan-priceoye-9myv8-500x500.webp",
      "/images/phones/vivo-v30e-pakistan-priceoye-g3cns-500x500.webp"
    ],
    "specs": {
      "display": "6.78-inch FHD+ 120Hz 3D Curved AMOLED Display, 1300 nits Local Peak Brightness, 100% DCI-P3, Schott Xensation glass protection, 1.07 Billion Colors",
      "refreshRate": "120Hz",
      "processor": "Qualcomm Snapdragon 6 Gen 1 (4nm) 5G Octa-Core Processor (4x2.2 GHz Cortex-A78 & 4x1.8 GHz Cortex-A55) with Adreno 710 GPU",
      "ram": "8GB LPDDR4X RAM + up to 8GB Extended RAM",
      "storage": "256GB UFS 2.2 Storage, expandable via microSD up to 1TB",
      "mainCamera": "Studio Portrait System: 50MP Sony IMX882 OIS Main Camera (f/1.79, 1/1.95\", 2x Professional Portrait Zoom) + 8MP Ultra-Wide Angle Camera (f/2.2, 120° FOV) + Smart Color Temperature Studio Aura Light",
      "selfieCamera": "50MP AF Eye-Autofocus Selfie Camera (f/2.0, 82° FOV, 4K Video Recording)",
      "battery": "5500 mAh Ultra-Slim High-Density Battery (Up to 4 years / 1600 cycles health)",
      "charging": "44W FlashCharge (USB Type-C, smart charging algorithm)",
      "os": "Funtouch OS 14 based on Android 14 (3 Years of Android OS upgrades + 4 Years of security patches)",
      "network": "5G Dual SIM (SA/NSA), Dual 5G Standby, 4G LTE",
      "resolution": "2400 x 1080 pixels (FHD+), 388 ppi",
      "peakBrightness": "1300 nits local peak brightness, 950 nits HBM",
      "hdrSupport": "HDR10+, SGS Low Blue Light Eye Care Certified",
      "dimensions": "164.36 x 74.75 x 7.75 mm; Weight: 188 grams (Ultra Slim 7.75mm body)",
      "buildMaterials": "3D Curved glass front, matte textured anti-glare rear finish with premium Time Messenger camera ring",
      "simSlot": "Hybrid Dual SIM (Nano-SIM, dual stand-by, shared microSD slot)",
      "waterResistance": "IP64 Dust and Water Resistance with Wet-Hand Touch",
      "stabilization": "Hardware Optical Image Stabilization (OIS) on Sony IMX882 sensor",
      "videoRecording": "4K @ 30fps with OIS/EIS, 1080p @ 30/60fps, Hybrid Image Stabilization",
      "frontVideoRecording": "4K @ 30fps, 1080p @ 30fps with autofocus",
      "wifiBluetooth": "Wi-Fi 802.11 a/b/g/n/ac (2.4GHz + 5GHz), Bluetooth 5.1, GPS, GLONASS, Galileo, USB Type-C 2.0",
      "specialHardware": "Smart Aura Light with intelligent warm/cool color temperature adaptation, 5500 mAh battery in a 7.75mm thin frame",
      "biometricsAudio": "In-display optical fingerprint scanner, Face Access, Hi-Res Audio certification"
    },
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Islamabad",
      "Rawalpindi",
      "Peshawar",
      "Multan"
    ],
    "metaTitle": "Vivo V30e 5G Price in Pakistan & Specifications | Pak Mobile Arena",
    "metaDescription": "Vivo V30e 5G price in Pakistan is PKR 95,999. Check 50MP Sony IMX882 OIS camera, Studio Aura Light, 5500 mAh battery, Snapdragon 6 Gen 1 5G, and 3D curved display.",
    "releaseDate": "2024-05-09",
    "tags": [
      "camera",
      "5g",
      "battery",
      "trending"
    ]
  },
  {
    "id": "honor-x8b",
    "name": "Honor X8b",
    "brand": "Honor",
    "model": "X8b (8GB/512GB)",
    "pricePKR": 65500,
    "officialPricePKR": 79999,
    "marketPriceRangePKR": {
      "min": 64000,
      "max": 79999
    },
    "price": 65500,
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 10500,
      "cnicTaxPKR": 12500,
      "status": "Official PTA Approved",
      "isLocallyAssembled": false
    },
    "ptaPassportTax": 10500,
    "ptaCnicTax": 12500,
    "isLocallyAssembled": false,
    "variants": [
      {
        "id": "honor-x8b-8-512",
        "name": "8GB / 512GB",
        "ram": "8GB RAM + 8GB Turbo",
        "storage": "512GB Internal Storage",
        "pricePKR": 65500,
        "officialPricePKR": 79999,
        "marketPriceRangePKR": {
          "min": 64000,
          "max": 79999
        }
      }
    ],
    "colors": [
      "Glamorous Green",
      "Titanium Silver",
      "Midnight Black"
    ],
    "colorHexes": {
      "Glamorous Green": "#1E4D3E",
      "Titanium Silver": "#F2F1F6",
      "Midnight Black": "#000316"
    },
    "colorImages": {
      "Glamorous Green": "/images/phones/honor-x8b-pakistan-priceoye-osrsb-500x500.webp",
      "Titanium Silver": "/images/phones/honor-x8b-pakistan-priceoye-koov6-500x500.webp",
      "Midnight Black": "/images/phones/honor-x8b-pakistan-priceoye-iab8b-500x500.webp"
    },
    "image": "/images/phones/honor-x8b-pakistan-priceoye-1sg68-500x500.webp",
    "images": [
      "/images/phones/honor-x8b-pakistan-priceoye-1sg68-500x500.webp",
      "/images/phones/honor-x8b-pakistan-priceoye-osrsb-500x500.webp",
      "/images/phones/honor-x8b-pakistan-priceoye-koov6-500x500.webp",
      "/images/phones/honor-x8b-pakistan-priceoye-iab8b-500x500.webp"
    ],
    "specs": {
      "display": "6.7-inch AMOLED Display, 2000 nits Peak Brightness, 90Hz Refresh Rate, 3240Hz Risk-Free PWM Dimming, Magic Capsule interactive notch",
      "refreshRate": "90Hz",
      "processor": "Qualcomm Snapdragon 680 (6nm) Octa-Core Processor (4x2.4 GHz Kryo 265 Gold & 4x1.9 GHz Kryo 265 Silver) with Adreno 610 GPU",
      "ram": "8GB RAM + up to 8GB Honor RAM Turbo",
      "storage": "512GB Massive Internal Storage (Store over 125,000 photos)",
      "mainCamera": "108MP Ultra-Clear Triple Camera: 108MP Main (f/1.75, 1/1.67\" ISOCELL HM6 sensor) + 5MP Wide & Depth (f/2.2) + 2MP Macro (f/2.4)",
      "selfieCamera": "50MP Spotlight Front Camera (f/2.1) with Dedicated Front Softlight Flash",
      "battery": "4500 mAh High-Density Battery",
      "charging": "35W Honor SuperCharge (USB Type-C, 35W adapter included)",
      "os": "MagicOS 7.2 based on Android 13 (Upgradable to MagicOS 8 / Android 14)",
      "network": "4G LTE Dual SIM, VoLTE supported",
      "resolution": "2412 x 1080 pixels (FHD+), 394 ppi",
      "peakBrightness": "2000 nits peak brightness, 1200 nits HBM",
      "hdrSupport": "100% DCI-P3 color gamut, TÜV Rheinland flicker-free certified with 3240Hz PWM dimming",
      "dimensions": "161.05 x 74.55 x 6.78 mm; Weight: 166 grams (Ultra-Slim 6.78mm featherweight body)",
      "buildMaterials": "Retro vegan leather patterned back (Glamorous Green) or matte silky finish, SGS 5-star drop resistance certification",
      "simSlot": "Dual Nano-SIM (Dual Standby)",
      "waterResistance": "SGS 5-Star Drop & Impact Resistance certified",
      "videoRecording": "1080p @ 30fps, 8x digital zoom",
      "frontVideoRecording": "1080p @ 30fps with Front Spotlight illumination",
      "wifiBluetooth": "Wi-Fi 802.11 a/b/g/n/ac (2.4GHz + 5GHz), Bluetooth 5.0, GPS, OTG, Type-C 2.0",
      "specialHardware": "Magic Capsule interactive pill notification, 50MP selfie with physical front LED softlight, 512GB storage at sub-70K price",
      "biometricsAudio": "Side-mounted fingerprint scanner, 2D Face Recognition, High-volume speaker"
    },
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Islamabad",
      "Rawalpindi",
      "Faisalabad",
      "Multan"
    ],
    "metaTitle": "Honor X8b Price in Pakistan & Specifications | Pak Mobile Arena",
    "metaDescription": "Honor X8b price in Pakistan starts at PKR 65,500 for 512GB. Check 108MP camera, 50MP softlight selfie, 6.78mm ultra-slim vegan leather design, and 2000-nit AMOLED display.",
    "releaseDate": "2024-03-31",
    "tags": [
      "camera",
      "trending",
      "budget"
    ]
  },
  {
    "id": "realme-note-50",
    "name": "Realme Note 50",
    "brand": "Realme",
    "model": "Note 50 (4GB/64GB, 4GB/128GB)",
    "pricePKR": 21999,
    "officialPricePKR": 24999,
    "marketPriceRangePKR": {
      "min": 21500,
      "max": 27499
    },
    "price": 21999,
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 2500,
      "cnicTaxPKR": 3200,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 2500,
    "ptaCnicTax": 3200,
    "isLocallyAssembled": true,
    "variants": [
      {
        "id": "realme-note-50-4-64",
        "name": "4GB / 64GB",
        "ram": "4GB LPDDR4X RAM",
        "storage": "64GB Internal Storage",
        "pricePKR": 21999,
        "officialPricePKR": 24999,
        "marketPriceRangePKR": {
          "min": 21500,
          "max": 23500
        }
      },
      {
        "id": "realme-note-50-4-128",
        "name": "4GB / 128GB",
        "ram": "4GB LPDDR4X RAM",
        "storage": "128GB Internal Storage",
        "pricePKR": 24499,
        "officialPricePKR": 27499,
        "marketPriceRangePKR": {
          "min": 24000,
          "max": 27499
        }
      }
    ],
    "colors": [
      "Sky Blue",
      "Midnight Black"
    ],
    "colorHexes": {
      "Sky Blue": "#7FAEC9",
      "Midnight Black": "#000316"
    },
    "colorImages": {
      "Sky Blue": "/images/phones/realme-note-50-pakistan-priceoye-o6utc-500x500.webp",
      "Midnight Black": "/images/phones/realme-note-50-pakistan-priceoye-8ashs-500x500.webp"
    },
    "image": "/images/phones/realme-note-50-pakistan-priceoye-o6utc-500x500.webp",
    "images": [
      "/images/phones/realme-note-50-pakistan-priceoye-o6utc-500x500.webp",
      "/images/phones/realme-note-50-pakistan-priceoye-8ashs-500x500.webp"
    ],
    "specs": {
      "display": "6.74-inch 90Hz Vivid Display, 560 nits Peak Brightness, 180Hz Touch Sampling Rate, Mini Capsule notification pill",
      "refreshRate": "90Hz",
      "processor": "Unisoc T612 (12nm) Octa-Core Processor (2x1.8 GHz Cortex-A75 & 6x1.8 GHz Cortex-A55) with Mali-G57 GPU",
      "ram": "4GB LPDDR4X RAM + up to 4GB Dynamic RAM Expansion",
      "storage": "64GB / 128GB Internal Storage, dedicated microSD expandable up to 2TB",
      "mainCamera": "13MP AI Primary Camera (f/2.2, PDAF) with B&W Auxiliary sensor, Night Mode, HDR",
      "selfieCamera": "5MP AI Selfie Camera (f/2.22, 76.8° FOV)",
      "battery": "5000 mAh Massive Battery (Up to 106 hours music playback, 48-Month Fluency)",
      "charging": "10W Charging via USB Type-C",
      "os": "realme UI based on Android 13 (T Edition, lightweight & responsive)",
      "network": "4G LTE Dual SIM, VoLTE supported across all Pakistan networks",
      "resolution": "1600 x 720 pixels (HD+), 260 ppi",
      "peakBrightness": "560 nits peak brightness",
      "dimensions": "167.2 x 76.7 x 7.99 mm; Weight: 186 grams (Ultra Slim 7.99mm profile)",
      "buildMaterials": "Two-tone shimmering matte and glossy finish, IP54 dust and splash resistant chassis",
      "simSlot": "Triple Slot: 2 Nano-SIM cards + 1 microSD card",
      "waterResistance": "IP54 Dust and Water Resistance (Survived 48-hour high-temperature and humidity tests)",
      "videoRecording": "1080p @ 30fps, 720p @ 30fps",
      "frontVideoRecording": "720p @ 30fps",
      "wifiBluetooth": "Wi-Fi 802.11 a/b/g/n/ac (2.4GHz + 5GHz), Bluetooth 5.0, GPS, GLONASS, Type-C 2.0",
      "specialHardware": "Mini Capsule interactive notifications (battery status, data usage, daily steps), 24-Month Realme Warranty",
      "biometricsAudio": "Side-mounted fingerprint sensor, AI Face Unlock, Bottom-firing speaker, 3.5mm headphone jack"
    },
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Faisalabad",
      "Rawalpindi",
      "Gujranwala",
      "Multan"
    ],
    "metaTitle": "Realme Note 50 Price in Pakistan & Specifications | Pak Mobile Arena",
    "metaDescription": "Realme Note 50 price in Pakistan starts at PKR 21,999. Check 90Hz display, Unisoc T612 octa-core processor, IP54 rating, 5000 mAh battery, and official 24-month warranty.",
    "releaseDate": "2024-01-23",
    "tags": [
      "budget",
      "battery",
      "trending"
    ]
  },
  {
    "id": "samsung-galaxy-s25-ultra",
    "name": "Samsung Galaxy S25 Ultra",
    "brand": "Samsung",
    "model": "Galaxy S25 Ultra",
    "pricePKR": 354999,
    "price": 354999,
    "officialPricePKR": 414999,
    "marketPriceRangePKR": {
      "min": 354999,
      "max": 414999
    },
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 115000,
      "cnicTaxPKR": 137000,
      "status": "Official PTA Approved",
      "isLocallyAssembled": false
    },
    "ptaPassportTax": 115000,
    "ptaCnicTax": 137000,
    "isLocallyAssembled": false,
    "variants": [
      {
        "id": "samsung-galaxy-s25-ultra-12-256",
        "name": "12GB / 256GB",
        "ram": "12GB LPDDR5X",
        "storage": "256GB UFS 4.0",
        "pricePKR": 354999,
        "officialPricePKR": 414999,
        "marketPriceRangePKR": {
          "min": 354999,
          "max": 414999
        }
      },
      {
        "id": "samsung-galaxy-s25-ultra-12-512",
        "name": "12GB / 512GB",
        "ram": "12GB LPDDR5X",
        "storage": "512GB UFS 4.0",
        "pricePKR": 414999,
        "officialPricePKR": 439999,
        "marketPriceRangePKR": {
          "min": 414999,
          "max": 439999
        }
      }
    ],
    "colors": [
      "Titanium Silverblue",
      "Titanium Gray",
      "Titanium Black"
    ],
    "colorHexes": {
      "Titanium Silverblue": "#9FAEC0",
      "Titanium Gray": "#76777B",
      "Titanium Black": "#2C2C2D"
    },
    "image": "/images/phones/samsung-galaxy-s25-ultra-pakistan-priceoye-bbrjh-500x500.webp",
    "images": [
      "/images/phones/samsung-galaxy-s25-ultra-pakistan-priceoye-bbrjh-500x500.webp",
      "/images/phones/samsung-galaxy-s25-ultra-pakistan-priceoye-8rng7-500x500.webp"
    ],
    "specs": {
      "display": "6.9-inch Dynamic LTPO AMOLED 2X, 120Hz, HDR10+, 2600 nits peak brightness, Corning Gorilla Armor 2",
      "refreshRate": "120Hz",
      "processor": "Qualcomm Snapdragon 8 Elite for Galaxy (3nm Octa-core up to 4.47GHz)",
      "ram": "12GB LPDDR5X",
      "storage": "256GB / 512GB UFS 4.0 High-Speed Flash",
      "mainCamera": "200 MP (f/1.7, OIS, PDAF) + 50 MP (periscope telephoto, 5x optical zoom, OIS) + 10 MP (telephoto, 3x optical, OIS) + 50 MP (ultrawide, 120°)",
      "selfieCamera": "12 MP (f/2.2, Dual Pixel PDAF, 4K@60fps HDR)",
      "battery": "5000 mAh Li-Ion Battery with Smart AI Power Management",
      "charging": "45W Wired Fast Charging (65% in 30 min) + 15W Fast Qi2 Wireless + 4.5W Reverse Wireless",
      "os": "Android 15 with One UI 7 (7 Major Android OS Upgrades & 7 Years Security Updates)",
      "network": "5G SA/NSA Dual SIM + eSIM, Wi-Fi 7, Bluetooth 5.4, Ultra Wideband (UWB)",
      "resolution": "1440 x 3120 pixels (QHD+), 498 ppi density",
      "peakBrightness": "2600 nits peak brightness",
      "waterResistance": "IP68 Dust and Water Resistant (up to 1.5m for 30 mins)",
      "buildMaterials": "Grade 5 Titanium Frame with Corning Gorilla Armor 2 front and frosted glass back",
      "stabilization": "Dual Optical Image Stabilization (OIS) + Super Steady Video Stabilization",
      "videoRecording": "8K @ 30fps, 4K @ 120fps, 4K @ 60fps HDR10+ with stereo audio recording"
    },
    "releaseDate": "2025-01-22",
    "tags": [
      "flagship",
      "5g",
      "camera",
      "trending",
      "gaming"
    ],
    "metaTitle": "Samsung Galaxy S25 Ultra Price in Pakistan & Specs | Pak Mobile Arena",
    "metaDescription": "Samsung Galaxy S25 Ultra price in Pakistan starts at Rs. 354,999. Features Snapdragon 8 Elite, 200MP Quad Camera, 6.9-inch Dynamic AMOLED 2X, and S-Pen."
  },
  {
    "id": "realme-c65",
    "name": "Realme C65",
    "brand": "Realme",
    "model": "C65",
    "pricePKR": 36799,
    "price": 36799,
    "officialPricePKR": 39999,
    "marketPriceRangePKR": {
      "min": 36799,
      "max": 39999
    },
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 5500,
      "cnicTaxPKR": 7500,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 5500,
    "ptaCnicTax": 7500,
    "isLocallyAssembled": true,
    "variants": [
      {
        "id": "realme-c65-8-256",
        "name": "8GB / 256GB",
        "ram": "8GB RAM (+8GB Dynamic RAM)",
        "storage": "256GB Built-in",
        "pricePKR": 36799,
        "officialPricePKR": 39999,
        "marketPriceRangePKR": {
          "min": 36799,
          "max": 39999
        }
      }
    ],
    "colors": [
      "Starlight Purple",
      "Starlight Black"
    ],
    "colorHexes": {
      "Starlight Purple": "#7A639E",
      "Starlight Black": "#23262A"
    },
    "image": "/images/phones/realme-c65-pakistan-priceoye-2l7tg-500x500.webp",
    "images": [
      "/images/phones/realme-c65-pakistan-priceoye-2l7tg-500x500.webp",
      "/images/phones/realme-c65-pakistan-priceoye-c4f59-500x500.webp"
    ],
    "specs": {
      "display": "6.67-inch 90Hz Eye Comfort HD+ IPS Display, 625 nits peak, TÜV Rheinland Low Blue Light Certification",
      "refreshRate": "90Hz",
      "processor": "MediaTek Helio G85 (12nm) Octa-Core (2x2.0 GHz Cortex-A75 & 6x1.8 GHz Cortex-A55)",
      "ram": "8GB LPDDR4X (+8GB Dynamic Extended Virtual RAM)",
      "storage": "256GB Internal Storage, dedicated microSDXC expansion slot up to 2TB",
      "mainCamera": "50 MP AI Primary Camera (f/1.8, PDAF) + 2 MP Depth Sensor with Quad LED Flash",
      "selfieCamera": "8 MP AI Front Camera (f/2.05, 1080p@30fps)",
      "battery": "5000 mAh Massive Battery with 48-Month Fluency Guarantee",
      "charging": "45W Fast Charging (50% charge in 30 mins) via USB Type-C",
      "os": "Android 14 with Realme UI 5.0",
      "network": "4G LTE Dual SIM Dual Standby, VoLTE, VoWiFi",
      "resolution": "720 x 1604 pixels, 264 ppi",
      "waterResistance": "IP54 Dust & Splash Resistance with Rainwater Smart Touch",
      "dimensions": "164.6 x 76.1 x 7.64 mm, 185g"
    },
    "releaseDate": "2024-04-04",
    "tags": [
      "budget",
      "battery",
      "trending"
    ],
    "metaTitle": "Realme C65 Price in Pakistan & Specs | Pak Mobile Arena",
    "metaDescription": "Realme C65 official price in Pakistan starts at Rs. 36,799. Features 45W Fast Charging, 5000mAh battery, 50MP AI camera, and 6.67-inch 90Hz display."
  },
  {
    "id": "xiaomi-redmi-a3",
    "name": "Xiaomi Redmi A3",
    "brand": "Xiaomi",
    "model": "Redmi A3",
    "pricePKR": 21999,
    "price": 21999,
    "officialPricePKR": 25999,
    "marketPriceRangePKR": {
      "min": 21999,
      "max": 25999
    },
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 3200,
      "cnicTaxPKR": 4500,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 3200,
    "ptaCnicTax": 4500,
    "isLocallyAssembled": true,
    "variants": [
      {
        "id": "xiaomi-redmi-a3-4-128",
        "name": "4GB / 128GB",
        "ram": "4GB (+4GB Extended RAM)",
        "storage": "128GB eMMC 5.1",
        "pricePKR": 21999,
        "officialPricePKR": 25999,
        "marketPriceRangePKR": {
          "min": 21999,
          "max": 25999
        }
      }
    ],
    "colors": [
      "Midnight Black",
      "Forest Green",
      "Star Blue"
    ],
    "colorHexes": {
      "Midnight Black": "#1A1A1A",
      "Forest Green": "#2D4836",
      "Star Blue": "#4E7399"
    },
    "image": "/images/phones/xiaomi-redmi-a3-pakistan-priceoye-0sexf-500x500.webp",
    "images": [
      "/images/phones/xiaomi-redmi-a3-pakistan-priceoye-0sexf-500x500.webp",
      "/images/phones/xiaomi-redmi-a3-pakistan-priceoye-yvadt-500x500.webp"
    ],
    "specs": {
      "display": "6.71-inch 90Hz Dot Drop HD+ Display, Corning Gorilla Glass 3, DC Dimming Eye Protection",
      "refreshRate": "90Hz",
      "processor": "MediaTek Helio G36 (12nm) Octa-Core Processor up to 2.2GHz",
      "ram": "4GB LPDDR4X (+4GB Virtual RAM)",
      "storage": "128GB Storage, expandable up to 1TB via dedicated microSD slot",
      "mainCamera": "8 MP AI Dual Camera (f/2.0) with Auxiliary Lens and Film Camera Filters",
      "selfieCamera": "5 MP Front Camera (f/2.2) with Soft-light Ring for Night Selfies",
      "battery": "5000 mAh Long-Lasting Battery (up to 29 hours of calling)",
      "charging": "10W Charging via USB Type-C Port",
      "os": "Android 14 (Go Edition) with 2 Major OS Updates & 3 Years Security Patches",
      "network": "4G LTE Dual SIM, Side-mounted Fingerprint Sensor, 3.5mm Headphone Jack",
      "resolution": "1650 x 720 pixels, 268 ppi",
      "dimensions": "168.3 x 76.3 x 8.32 mm, 199g"
    },
    "releaseDate": "2024-02-14",
    "tags": [
      "budget",
      "trending",
      "battery"
    ],
    "metaTitle": "Xiaomi Redmi A3 Price in Pakistan & Specs | Pak Mobile Arena",
    "metaDescription": "Xiaomi Redmi A3 official price in Pakistan starts at Rs. 21,999. Features premium circular glass design, 90Hz display, 5000mAh battery, and Type-C."
  },
  {
    "id": "honor-x7b",
    "name": "Honor X7b",
    "brand": "Honor",
    "model": "X7b",
    "pricePKR": 46500,
    "price": 46500,
    "officialPricePKR": 54999,
    "marketPriceRangePKR": {
      "min": 46500,
      "max": 54999
    },
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 7200,
      "cnicTaxPKR": 9500,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 7200,
    "ptaCnicTax": 9500,
    "isLocallyAssembled": true,
    "variants": [
      {
        "id": "honor-x7b-8-256",
        "name": "8GB / 256GB",
        "ram": "8GB (+8GB HONOR RAM Turbo)",
        "storage": "256GB Built-in",
        "pricePKR": 46500,
        "officialPricePKR": 54999,
        "marketPriceRangePKR": {
          "min": 46500,
          "max": 54999
        }
      }
    ],
    "colors": [
      "Flowing Silver",
      "Emerald Green",
      "Midnight Black"
    ],
    "colorHexes": {
      "Flowing Silver": "#D1D5DB",
      "Emerald Green": "#1B4D3E",
      "Midnight Black": "#1F2937"
    },
    "image": "/images/phones/honor-x7b-pakistan-priceoye-e84gh-500x500.webp",
    "images": [
      "/images/phones/honor-x7b-pakistan-priceoye-e84gh-500x500.webp",
      "/images/phones/honor-x7b-pakistan-priceoye-inzkg-500x500.webp"
    ],
    "specs": {
      "display": "6.8-inch 90Hz FHD+ TFT LCD Ultra-Large Sunlight Display, 850 nits peak, TÜV Rheinland Flicker Free",
      "refreshRate": "90Hz",
      "processor": "Qualcomm Snapdragon 680 (6nm) Octa-Core (4x2.4 GHz Kryo 265 Gold & 4x1.9 GHz Kryo 265 Silver)",
      "ram": "8GB RAM (+8GB HONOR RAM Turbo Expansion)",
      "storage": "256GB High-Capacity Internal Storage",
      "mainCamera": "108 MP Ultra-Clear Primary (f/1.75, 1/1.67\" sensor) + 5 MP Ultra-Wide (f/2.2) + 2 MP Depth (f/2.4)",
      "selfieCamera": "8 MP Front Camera (f/2.0, 1080p@30fps)",
      "battery": "6000 mAh DXOMARK Gold Rated Battery (up to 3 days continuous usage)",
      "charging": "35W HONOR SuperCharge via Type-C",
      "os": "MagicOS 7.2 based on Android 13 (upgradable)",
      "network": "4G LTE Dual SIM, Dual Stereo Speakers with 200% High Volume Mode",
      "resolution": "2412 x 1080 pixels (FHD+), 389 ppi",
      "dimensions": "166.7 x 76.5 x 8.24 mm, 199g"
    },
    "releaseDate": "2023-12-01",
    "tags": [
      "battery",
      "camera",
      "trending",
      "budget"
    ],
    "metaTitle": "Honor X7b Price in Pakistan & Specs | Pak Mobile Arena",
    "metaDescription": "Honor X7b official price in Pakistan starts at Rs. 46,500. Features 6000mAh battery, 108MP matrix camera, 6.8-inch FHD+ 90Hz screen, and 35W SuperCharge."
  },
  {
    "id": "vivo-y03",
    "name": "Vivo Y03",
    "brand": "Vivo",
    "model": "Y03",
    "pricePKR": 25999,
    "price": 25999,
    "officialPricePKR": 27999,
    "marketPriceRangePKR": {
      "min": 25999,
      "max": 27999
    },
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 3800,
      "cnicTaxPKR": 5200,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 3800,
    "ptaCnicTax": 5200,
    "isLocallyAssembled": true,
    "variants": [
      {
        "id": "vivo-y03-4-64",
        "name": "4GB / 64GB",
        "ram": "4GB (+4GB Extended RAM)",
        "storage": "64GB eMMC 5.1",
        "pricePKR": 25999,
        "officialPricePKR": 27999,
        "marketPriceRangePKR": {
          "min": 25999,
          "max": 27999
        }
      }
    ],
    "colors": [
      "Space Black",
      "Gem Green"
    ],
    "colorHexes": {
      "Space Black": "#1E1E1E",
      "Gem Green": "#355E3B"
    },
    "image": "/images/phones/vivo-y03-pakistan-priceoye-k5v2s-500x500.webp",
    "images": [
      "/images/phones/vivo-y03-pakistan-priceoye-k5v2s-500x500.webp",
      "/images/phones/vivo-y03-pakistan-priceoye-98169-500x500.webp"
    ],
    "specs": {
      "display": "6.56-inch 90Hz Sunlight IPS LCD Display, TÜV Rheinland Low Blue Light Certification",
      "refreshRate": "90Hz",
      "processor": "MediaTek Helio G85 (12nm) Octa-Core Processor",
      "ram": "4GB LPDDR4X (+4GB Extended Virtual RAM)",
      "storage": "64GB eMMC 5.1, dedicated microSDXC expandable up to 1TB",
      "mainCamera": "13 MP Primary Camera (f/2.2) + 0.08 MP Auxiliary Lens with LED Flash",
      "selfieCamera": "5 MP Front Camera (f/2.2)",
      "battery": "5000 mAh Battery with 4-Year Battery Health Durability Protection",
      "charging": "15W FlashCharge via USB Type-C",
      "os": "Funtouch OS 14 based on Android 14",
      "network": "4G LTE Dual SIM, IP54 Dust and Water Resistance",
      "resolution": "1612 x 720 pixels (HD+), 269 ppi",
      "dimensions": "163.78 x 75.73 x 8.39 mm, 185g"
    },
    "releaseDate": "2024-03-13",
    "tags": [
      "budget",
      "battery",
      "trending"
    ],
    "metaTitle": "Vivo Y03 Price in Pakistan & Specs | Pak Mobile Arena",
    "metaDescription": "Vivo Y03 official price in Pakistan starts at Rs. 25,999. Features Helio G85 processor, 90Hz sunlight display, 5000mAh battery, and IP54 resistance."
  },
  {
    "id": "infinix-hot-50i",
    "name": "Infinix Hot 50i",
    "brand": "Infinix",
    "model": "Hot 50i",
    "pricePKR": 29299,
    "price": 29299,
    "officialPricePKR": 32999,
    "marketPriceRangePKR": {
      "min": 29299,
      "max": 32999
    },
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 3800,
      "cnicTaxPKR": 5200,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 3800,
    "ptaCnicTax": 5200,
    "isLocallyAssembled": true,
    "variants": [
      {
        "id": "infinix-hot-50i-6-128",
        "name": "6GB / 128GB",
        "ram": "6GB LPDDR4X (+6GB Extended RAM)",
        "storage": "128GB Built-in Storage",
        "pricePKR": 29299,
        "officialPricePKR": 32999,
        "marketPriceRangePKR": {
          "min": 29299,
          "max": 32999
        }
      }
    ],
    "colors": [
      "Titanium Grey",
      "Sage Green",
      "Sleek Black",
      "Dreamy Purple"
    ],
    "colorHexes": {
      "Titanium Grey": "#7A7772",
      "Sage Green": "#788057",
      "Sleek Black": "#1E1E1E",
      "Dreamy Purple": "#C160BD"
    },
    "colorImages": {
      "Titanium Grey": "/images/phones/infinix-hot-50i-titanium-grey.webp",
      "Sage Green": "/images/phones/infinix-hot-50i-sage-green.webp",
      "Sleek Black": "/images/phones/infinix-hot-50i-sleek-black.webp",
      "Dreamy Purple": "/images/phones/infinix-hot-50i-dreamy-purple.webp"
    },
    "image": "/images/phones/infinix-hot-50i-titanium-grey.webp",
    "images": [
      "/images/phones/infinix-hot-50i-titanium-grey.webp",
      "/images/phones/infinix-hot-50i-sage-green.webp",
      "/images/phones/infinix-hot-50i-sleek-black.webp",
      "/images/phones/infinix-hot-50i-dreamy-purple.webp"
    ],
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Faisalabad",
      "Rawalpindi",
      "Multan"
    ],
    "specs": {
      "display": "6.7\" 120Hz Punch-Hole IPS Display with Dynamic Bar, 500 nits Peak Brightness, 240Hz Touch Sampling Rate",
      "refreshRate": "120Hz Punch-Hole IPS",
      "processor": "MediaTek Helio G81 (12nm) Octa-Core (2x2.0 GHz Cortex-A75 & 6x1.7 GHz Cortex-A55) with ARM Mali-G52 MC2 GPU",
      "ram": "6GB LPDDR4X (+6GB Virtual Extended RAM = 12GB Effective Memory)",
      "storage": "128GB eMMC 5.1 Internal Storage, dedicated microSD slot expandable up to 2TB",
      "mainCamera": "48MP AI Ultra-Clear Main Sensor (f/1.79, 1/2.0\" sensor, PDAF, 5P lens) + Auxiliary Depth Lens with Quad-LED Flash",
      "selfieCamera": "8MP Front Camera (f/2.0) with Dual-LED Flash and Portrait Beautification",
      "battery": "5000 mAh High-Density Battery with 4-Year Battery Health Durability Guarantee (1600 cycles)",
      "charging": "18W Fast Charging via USB Type-C, Reverse Wired Charging Support",
      "os": "Android 14 (Go Edition) with XOS 14.5 (48-Month TÜV SÜD Fluency Certified)",
      "network": "4G LTE Dual SIM, IP54 Splash & Dust Resistance, Dual Stereo Speakers with 300% Ultra Volume Mode, Side Fingerprint",
      "resolution": "HD+ (1600 x 720 pixels), 20:9 aspect ratio (~262 ppi)",
      "peakBrightness": "500 nits peak outdoor brightness, Sunlight Readable Mode",
      "hdrSupport": "120Hz dynamic refresh rate (60/90/120Hz auto-switch), Dynamic Bar notification pill",
      "dimensions": "165.7 x 77.1 x 8.1 mm, 184g",
      "buildMaterials": "Glass front, textured lightweight polycarbonate unibody, feather-light ergonomic grip",
      "simSlot": "Triple Slot: Dual SIM (Nano-SIM, dual stand-by) + dedicated microSDXC slot",
      "waterResistance": "IP54 dust and splash resistant with Wet & Greasy Touch Control",
      "stabilization": "Electronic Image Stabilization (EIS) on rear camera",
      "videoRecording": "1080p @ 30fps, 720p @ 30fps video recording",
      "opticsFeatures": "48MP f/1.79 main sensor, Super Night Mode, Portrait Mode with Bokeh, Time-lapse, Document Mode, Quad-LED flash",
      "frontVideoRecording": "1080p @ 30fps with Dual-LED flash illumination",
      "wirelessCharging": "Not supported (18W Fast Wired Charging via Type-C)",
      "wifiBluetooth": "Wi-Fi 802.11 a/b/g/n/ac (dual-band 2.4GHz & 5GHz), Bluetooth 5.3, GPS/GLONASS/Galileo",
      "specialHardware": "Dynamic Bar interactive island for charging and call notifications, 300% Ultra Volume audio amplifier",
      "biometricsAudio": "Side-mounted capacitive fingerprint scanner, Face Unlock, dual stereo speakers with DTS sound processing, 3.5mm headphone jack"
    },
    "releaseDate": "2024-09-10",
    "tags": [
      "budget",
      "battery",
      "trending"
    ],
    "metaTitle": "Infinix Hot 50i Price in Pakistan & Specs | Pak Mobile Arena",
    "metaDescription": "Infinix Hot 50i price in Pakistan starts at Rs. 29,299. Features 120Hz punch-hole display, Helio G81 processor, 48MP AI camera, and 5000mAh battery."
  },
  {
    "id": "oppo-a58",
    "name": "Oppo A58",
    "brand": "Oppo",
    "model": "A58",
    "pricePKR": 43999,
    "price": 43999,
    "officialPricePKR": 49999,
    "marketPriceRangePKR": {
      "min": 43999,
      "max": 49999
    },
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 7200,
      "cnicTaxPKR": 9500,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 7200,
    "ptaCnicTax": 9500,
    "isLocallyAssembled": true,
    "variants": [
      {
        "id": "oppo-a58-6-128",
        "name": "6GB / 128GB",
        "ram": "6GB LPDDR4X (+6GB RAM Expansion)",
        "storage": "128GB eMMC 5.1",
        "pricePKR": 43999,
        "officialPricePKR": 49999,
        "marketPriceRangePKR": {
          "min": 43999,
          "max": 49999
        }
      }
    ],
    "colors": [
      "Glowing Black",
      "Dazzling Green"
    ],
    "colorHexes": {
      "Glowing Black": "#1F2024",
      "Dazzling Green": "#2AB12A"
    },
    "colorImages": {
      "Glowing Black": "/images/phones/oppo-a58-glowing-black.webp",
      "Dazzling Green": "/images/phones/oppo-a58-dazzling-green.webp"
    },
    "image": "/images/phones/oppo-a58-glowing-black.webp",
    "images": [
      "/images/phones/oppo-a58-glowing-black.webp",
      "/images/phones/oppo-a58-dazzling-green.webp"
    ],
    "popularInCities": [
      "Lahore",
      "Karachi",
      "Islamabad",
      "Peshawar",
      "Gujranwala"
    ],
    "specs": {
      "display": "6.72\" FHD+ Sunlight Punch-Hole LTPS Display, 680 nits Peak Brightness, 100% DCI-P3 Color Gamut",
      "refreshRate": "60Hz Sunlight Display (180Hz Touch Sampling Rate)",
      "processor": "MediaTek Helio G85 (12nm) Octa-Core (2x2.0 GHz Cortex-A75 & 6x1.8 GHz Cortex-A55) with ARM Mali-G52 MC2 GPU",
      "ram": "6GB LPDDR4X @ 1800MHz (+6GB Virtual RAM Expansion = up to 12GB RAM)",
      "storage": "128GB eMMC 5.1 Storage, dedicated microSD slot expandable up to 1TB",
      "mainCamera": "50MP AI Ultra-Clear Main (f/1.8, 75.5° FOV, 5P lens, AF open-loop motor) + 2MP Portrait Lens (f/2.4, 89.1° FOV, 3P lens)",
      "selfieCamera": "8MP Punch-Hole Front Camera (f/2.0, 80° FOV, 4P lens) with AI Portrait Retouching",
      "battery": "5000 mAh (typical) Long-Lasting Battery with 36-Month Fluency Protection",
      "charging": "33W SUPERVOOC Fast Charge (52% in 30 minutes, 100% in 75 minutes) via USB Type-C",
      "os": "ColorOS 13.1 based on Android 13 (Upgradable to Android 14 with ColorOS 14)",
      "network": "4G LTE Dual SIM, IPX4 Water Resistance, Dual Stereo Speakers with Ultra Volume Mode 300%, NFC, Side Fingerprint",
      "resolution": "FHD+ (2400 x 1080 pixels), 20:9 ratio (~391 ppi, 91.4% screen-to-body ratio)",
      "peakBrightness": "680 nits peak outdoor brightness, 550 nits typical, 4096-level intelligent dimming",
      "hdrSupport": "100% DCI-P3 cinematic wide color gamut, 100% sRGB, 16.7M colors (8-bit)",
      "dimensions": "165.65 x 75.98 x 7.99 mm, 192g",
      "buildMaterials": "2.8D curved back with silk-satin texture, matte polymer composite frame, fingerprint-resistant finish",
      "simSlot": "Dual SIM (Nano-SIM, dual stand-by) + dedicated microSDXC expansion slot",
      "waterResistance": "IPX4 water resistance rating (tested against water sprays from all directions)",
      "stabilization": "Electronic Image Stabilization (EIS) on video capture",
      "videoRecording": "1080p @ 30fps, 720p @ 30fps with video EIS zoom support",
      "opticsFeatures": "50MP AI primary camera, Night Mode, Portrait Bokeh Flare, Extra HD 50MP composite, Panorama, Google Lens",
      "frontVideoRecording": "1080p @ 30fps, 720p @ 30fps with portrait enhancement",
      "wirelessCharging": "Not supported (33W SUPERVOOC wired)",
      "wifiBluetooth": "Wi-Fi 5 (802.11 a/b/g/n/ac dual-band 2.4/5GHz), Bluetooth 5.3 (SBC, AAC, aptX HD), NFC supported",
      "specialHardware": "Dual stereo acoustic chamber with Dirac sound tuning, 300% Ultra Volume Mode for noisy outdoor calls",
      "biometricsAudio": "Side-mounted capacitive fingerprint sensor, Face Unlock, dual stereo speakers, 3.5mm stereo earphone jack"
    },
    "releaseDate": "2023-07-28",
    "tags": [
      "budget",
      "battery",
      "trending"
    ],
    "metaTitle": "Oppo A58 Price in Pakistan & Specs | Pak Mobile Arena",
    "metaDescription": "Oppo A58 price in Pakistan starts at Rs. 43,999. Features 33W SUPERVOOC, 5000mAh battery, 6.72-inch FHD+ sunlight display, and 50MP AI camera."
  },
  {
    "id": "samsung-galaxy-a05",
    "name": "Samsung Galaxy A05",
    "brand": "Samsung",
    "model": "Galaxy A05",
    "pricePKR": 21299,
    "price": 21299,
    "officialPricePKR": 24999,
    "marketPriceRangePKR": {
      "min": 21299,
      "max": 24999
    },
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 3200,
      "cnicTaxPKR": 4500,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 3200,
    "ptaCnicTax": 4500,
    "isLocallyAssembled": true,
    "variants": [
      {
        "id": "samsung-galaxy-a05-4-64",
        "name": "4GB / 64GB",
        "ram": "4GB RAM (+4GB RAM Plus)",
        "storage": "64GB eMMC 5.1",
        "pricePKR": 21299,
        "officialPricePKR": 24999,
        "marketPriceRangePKR": {
          "min": 21299,
          "max": 24999
        }
      }
    ],
    "colors": [
      "Black",
      "Light Green",
      "Silver"
    ],
    "colorHexes": {
      "Black": "#2F2F2F",
      "Light Green": "#9AA07C",
      "Silver": "#C0C0C0"
    },
    "colorImages": {
      "Black": "/images/phones/samsung-galaxy-a05-black.webp",
      "Light Green": "/images/phones/samsung-galaxy-a05-light-green.webp",
      "Silver": "/images/phones/samsung-galaxy-a05-silver.webp"
    },
    "image": "/images/phones/samsung-galaxy-a05-black.webp",
    "images": [
      "/images/phones/samsung-galaxy-a05-black.webp",
      "/images/phones/samsung-galaxy-a05-light-green.webp",
      "/images/phones/samsung-galaxy-a05-silver.webp"
    ],
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Rawalpindi",
      "Islamabad",
      "Sialkot"
    ],
    "specs": {
      "display": "6.7\" PLS LCD Infinity-U HD+ Display, 16 Million Colors, 450 nits Typical Brightness",
      "refreshRate": "60Hz Infinity-U Display",
      "processor": "MediaTek Helio G85 (12nm) Octa-Core (2x2.0 GHz Cortex-A75 & 6x1.8 GHz Cortex-A55) with ARM Mali-G52 MC2 GPU",
      "ram": "4GB RAM (+4GB RAM Plus Virtual Memory = 8GB Total)",
      "storage": "64GB Internal Storage, dedicated microSD card slot expandable up to 1TB",
      "mainCamera": "50MP Wide Main Camera (f/1.8 aperture, Auto Focus) + 2MP Depth Camera (f/2.4 aperture) with Single LED Flash",
      "selfieCamera": "8MP Front Selfie Camera (f/2.0 aperture)",
      "battery": "5000 mAh (typical) Long-Lasting Battery with Smart AI Power Management",
      "charging": "25W Super Fast Charging via USB Type-C 2.0 (Power Delivery 3.0 PPS)",
      "os": "Android 13 with One UI Core 5.1 (Guaranteed 2 Major Android OS Upgrades & 4 Years Security Maintenance)",
      "network": "4G LTE Dual SIM, Dolby Atmos Sound Support, 3.5mm Headphone Jack, Bluetooth 5.3",
      "resolution": "HD+ (1600 x 720 pixels), 20:9 ratio (~262 ppi)",
      "peakBrightness": "450 nits typical brightness, adaptive screen tone adjustment",
      "hdrSupport": "16M colors depth, vivid color profile tuning",
      "dimensions": "168.8 x 78.2 x 8.8 mm, 195g",
      "buildMaterials": "Glass front, durable polycarbonate rear panel with fine linear patterned texture, rounded ergonomic edges",
      "simSlot": "Triple Slot: SIM 1 + SIM 2 + dedicated MicroSD expansion slot",
      "waterResistance": "Standard daily splash resistance",
      "stabilization": "Digital Video Stabilization",
      "videoRecording": "FHD (1920 x 1080) @ 60fps / @ 30fps, Slow Motion 120fps @ HD",
      "opticsFeatures": "50MP f/1.8 autofocus lens, 10x digital zoom, Portrait Mode with Depth sensing, Pro Mode, Food Mode, Night Mode",
      "frontVideoRecording": "FHD (1920 x 1080) @ 30fps",
      "wirelessCharging": "Not supported (25W Super Fast Wired Charging via Type-C)",
      "wifiBluetooth": "Wi-Fi 802.11 a/b/g/n/ac (2.4G+5GHz VHT80), Bluetooth 5.3, GPS/Glonass/Beidou/Galileo",
      "specialHardware": "Samsung Knox security platform, linear patterned back panel with anti-smudge coating",
      "biometricsAudio": "Face Unlock, loudspeaker, Dolby Atmos audio enhancement for wired earphones, 3.5mm stereo earjack"
    },
    "releaseDate": "2023-10-15",
    "tags": [
      "budget",
      "battery",
      "trending"
    ],
    "metaTitle": "Samsung Galaxy A05 Price in Pakistan & Specs | Pak Mobile Arena",
    "metaDescription": "Samsung Galaxy A05 price in Pakistan starts at Rs. 21,299. Features 50MP main camera, 5000mAh battery with 25W charging, 6.7-inch screen, and Helio G85."
  },
  {
    "id": "realme-c61",
    "name": "Realme C61",
    "brand": "Realme",
    "model": "C61",
    "pricePKR": 29499,
    "price": 29499,
    "officialPricePKR": 32999,
    "marketPriceRangePKR": {
      "min": 29499,
      "max": 32999
    },
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 4800,
      "cnicTaxPKR": 6800,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 4800,
    "ptaCnicTax": 6800,
    "isLocallyAssembled": true,
    "variants": [
      {
        "id": "realme-c61-6-128",
        "name": "6GB / 128GB",
        "ram": "6GB LPDDR4X (+6GB Dynamic RAM)",
        "storage": "128GB High-Speed Storage",
        "pricePKR": 29499,
        "officialPricePKR": 32999,
        "marketPriceRangePKR": {
          "min": 29499,
          "max": 32999
        }
      }
    ],
    "colors": [
      "Safari Green",
      "Sparkle Gold"
    ],
    "colorHexes": {
      "Safari Green": "#264740",
      "Sparkle Gold": "#EFE1BE"
    },
    "colorImages": {
      "Safari Green": "/images/phones/realme-c61-dark-green.webp",
      "Sparkle Gold": "/images/phones/realme-c61-sparkle-gold.webp"
    },
    "image": "/images/phones/realme-c61-dark-green.webp",
    "images": [
      "/images/phones/realme-c61-dark-green.webp",
      "/images/phones/realme-c61-sparkle-gold.webp"
    ],
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Faisalabad",
      "Rawalpindi",
      "Gujranwala"
    ],
    "specs": {
      "display": "6.74\" 90Hz Eye Comfort Sunlight Display, 560 nits Peak Brightness, 180Hz Touch Sampling Rate, DC Dimming",
      "refreshRate": "90Hz Eye Comfort Display",
      "processor": "Unisoc T612 (12nm) High-Efficiency Octa-Core (2x1.8 GHz Cortex-A75 & 6x1.8 GHz Cortex-A55) with ARM Mali-G57 GPU",
      "ram": "6GB LPDDR4X (+6GB Dynamic Virtual RAM = 12GB Effective Memory)",
      "storage": "128GB High-Speed Storage, dedicated microSD expansion up to 2TB",
      "mainCamera": "50MP AI Primary Camera (f/1.8 aperture, 5P lens, PDAF) + Auxiliary Depth Sensor with LED Flash",
      "selfieCamera": "5MP AI Front Camera (f/2.22, 3P lens, 78° FOV) with AI Portrait Retouching",
      "battery": "5000 mAh Massive Battery with 4-Year Battery Health Durability Guarantee (≥80% capacity after 1000 cycles)",
      "charging": "15W Quick Charge via USB Type-C with multi-level voltage protection",
      "os": "realme UI based on Android 14 (48-Month TÜV Fluency Certified, Mini Capsule 2.0 & Dynamic Button)",
      "network": "4G LTE Dual SIM, IP54 Water & Dust Resistance, ArmorShell Drop Protection, Side Fingerprint Scanner",
      "resolution": "HD+ (1600 x 720 pixels), 20:9 ratio (~260 ppi, 90.3% screen-to-body ratio)",
      "peakBrightness": "560 nits peak brightness, 450 nits typical",
      "hdrSupport": "90Hz refresh rate, 16.7M colors, TÜV Rheinland High Reliability Certified",
      "dimensions": "167.26 x 76.67 x 7.84 mm, 188g (Ultra-Slim 7.84mm Metallic Frame)",
      "buildMaterials": "Integrated metallic high-gloss frame, ArmorShell drop-resistant structural matrix, anti-scratch back",
      "simSlot": "Triple Slot: Dual SIM (Nano-SIM, dual stand-by) + dedicated microSDXC slot",
      "waterResistance": "IP54 dust & water resistance with Rainwater Smart Touch protection",
      "stabilization": "Electronic Image Stabilization (EIS) on video",
      "videoRecording": "1080p @ 30fps, 720p @ 30fps, 480p @ 30fps",
      "opticsFeatures": "50MP AI camera, Night Mode, Portrait Bokeh, Street Filter, HDR, Panoramic View, Pro Mode, Time-lapse",
      "frontVideoRecording": "720p @ 30fps, 480p @ 30fps",
      "wirelessCharging": "Not supported (15W Quick Charge wired via Type-C)",
      "wifiBluetooth": "Wi-Fi 802.11 a/b/g/n/ac (2.4GHz / 5GHz dual band), Bluetooth 5.0, GPS/AGPS/GLONASS/BDS/Galileo",
      "specialHardware": "ArmorShell drop-resistant structural matrix, Mini Capsule 2.0 interactive notifications, Dynamic Button",
      "biometricsAudio": "Side-mounted capacitive fingerprint sensor, Face Unlock, UltraBoom speaker with 150% volume boost, 3.5mm audio jack"
    },
    "releaseDate": "2024-06-28",
    "tags": [
      "budget",
      "battery",
      "trending"
    ],
    "metaTitle": "Realme C61 Price in Pakistan & Specs | Pak Mobile Arena",
    "metaDescription": "Realme C61 price in Pakistan starts at Rs. 29,499. Features ultra-slim 7.84mm metallic frame, 50MP AI camera, 5000mAh battery, and IP54 ArmorShell design."
  },
  {
    "id": "vivo-y17s",
    "name": "Vivo Y17s",
    "brand": "Vivo",
    "model": "Y17s",
    "pricePKR": 32499,
    "price": 32499,
    "officialPricePKR": 36999,
    "marketPriceRangePKR": {
      "min": 32499,
      "max": 36999
    },
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 5200,
      "cnicTaxPKR": 7200,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 5200,
    "ptaCnicTax": 7200,
    "isLocallyAssembled": true,
    "variants": [
      {
        "id": "vivo-y17s-6-128",
        "name": "6GB / 128GB",
        "ram": "6GB LPDDR4X (+6GB Extended RAM)",
        "storage": "128GB eMMC 5.1",
        "pricePKR": 32499,
        "officialPricePKR": 36999,
        "marketPriceRangePKR": {
          "min": 32499,
          "max": 36999
        }
      }
    ],
    "colors": [
      "Glitter Purple",
      "Forest Green",
      "Diamond Orange"
    ],
    "colorHexes": {
      "Glitter Purple": "#800080",
      "Forest Green": "#009460",
      "Diamond Orange": "#E67E22"
    },
    "colorImages": {
      "Glitter Purple": "/images/phones/vivo-y17s-glitter-purple.webp",
      "Forest Green": "/images/phones/vivo-y17s-forest-green.webp",
      "Diamond Orange": "/images/phones/vivo-y17s-diamond-orange.webp"
    },
    "image": "/images/phones/vivo-y17s-glitter-purple.webp",
    "images": [
      "/images/phones/vivo-y17s-glitter-purple.webp",
      "/images/phones/vivo-y17s-forest-green.webp",
      "/images/phones/vivo-y17s-diamond-orange.webp"
    ],
    "popularInCities": [
      "Lahore",
      "Karachi",
      "Multan",
      "Islamabad",
      "Faisalabad"
    ],
    "specs": {
      "display": "6.56\" 90Hz Sunlight IPS Display, 840 nits Peak Brightness, 83% NTSC Color Gamut, TÜV Low Blue Light",
      "refreshRate": "90Hz Sunlight IPS Display",
      "processor": "MediaTek Helio G85 (12nm) Octa-Core (2x2.0 GHz Cortex-A75 & 6x1.8 GHz Cortex-A55) with ARM Mali-G52 MC2 GPU",
      "ram": "6GB LPDDR4X (+6GB Extended Virtual RAM 3.0 = 12GB Total Memory)",
      "storage": "128GB eMMC 5.1 Storage, dedicated microSD slot expandable up to 1TB",
      "mainCamera": "50MP Ultra-Clear Main (f/1.8, PDAF) + 2MP Bokeh Camera (f/2.4) with LED Flash",
      "selfieCamera": "8MP Front Camera (f/2.0) with Aura Screen Light for Low-Light Selfies",
      "battery": "5000 mAh High-Capacity Battery with Smart Overnight Charging Protection",
      "charging": "15W FlashCharge via USB Type-C",
      "os": "Funtouch OS 13 based on Android 13 (Upgradable to Android 14 with Funtouch OS 14)",
      "network": "4G LTE Dual SIM, IP54 Dust & Splash Resistance, Side-mounted Capacitive Fingerprint Scanner, 3.5mm Earphone Jack",
      "resolution": "HD+ (1612 x 720 pixels), 20.1:9 ratio (~269 ppi)",
      "peakBrightness": "840 nits peak outdoor brightness under direct sunlight, 500 nits typical",
      "hdrSupport": "83% NTSC wide color saturation, TÜV Rheinland Low Blue Light certified",
      "dimensions": "163.74 x 75.43 x 8.09 mm, 186g",
      "buildMaterials": "2.5D composite frosted matte back cover, metallic finish camera deco ring, anti-fingerprint coating",
      "simSlot": "Triple Slot: Dual Nano-SIM (Dual Standby) + dedicated MicroSD card slot",
      "waterResistance": "IP54 dust and splash resistance rating",
      "stabilization": "Electronic Image Stabilization (EIS)",
      "videoRecording": "1080p @ 30fps, 720p @ 30fps",
      "opticsFeatures": "50MP f/1.8 main camera, Super Night Mode, Portrait Bokeh Flare, Live Photo, Slow Motion, Time-Lapse, Document Scanning",
      "frontVideoRecording": "1080p @ 30fps with Aura Screen Light fill",
      "wirelessCharging": "Not supported (15W FlashCharge wired via Type-C)",
      "wifiBluetooth": "Wi-Fi 802.11 a/b/g/n/ac (dual-band 2.4GHz / 5GHz), Bluetooth 5.0, GPS/BeiDou/GLONASS/Galileo/QZSS",
      "specialHardware": "Audio Booster mode up to 150%, 2.5D curved frosted back texture",
      "biometricsAudio": "Side-mounted capacitive fingerprint scanner (0.24s unlock), Face Unlock, 150% volume booster loudspeaker, 3.5mm earphone jack"
    },
    "releaseDate": "2023-09-18",
    "tags": [
      "budget",
      "battery",
      "trending"
    ],
    "metaTitle": "Vivo Y17s Price in Pakistan & Specs | Pak Mobile Arena",
    "metaDescription": "Vivo Y17s price in Pakistan starts at Rs. 32,499. Features 50MP portrait camera, 6.56-inch sunlight display, 5000mAh battery, and IP54 rating."
  },
  {
    "id": "honor-x6a",
    "name": "Honor X6a",
    "brand": "Honor",
    "model": "X6a",
    "pricePKR": 27999,
    "price": 27999,
    "officialPricePKR": 29999,
    "marketPriceRangePKR": {
      "min": 27499,
      "max": 29999
    },
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 3200,
      "cnicTaxPKR": 4500,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 3200,
    "ptaCnicTax": 4500,
    "isLocallyAssembled": true,
    "variants": [
      {
        "id": "honor-x6a-4-128",
        "name": "4GB / 128GB",
        "ram": "4GB RAM (+4GB HONOR RAM Turbo)",
        "storage": "128GB Built-in Storage",
        "pricePKR": 27999,
        "officialPricePKR": 29999,
        "marketPriceRangePKR": {
          "min": 27499,
          "max": 29999
        }
      }
    ],
    "colors": [
      "Cyan Lake",
      "Midnight Black",
      "Sky Silver"
    ],
    "colorHexes": {
      "Cyan Lake": "#1E6B7B",
      "Midnight Black": "#1A1A1A",
      "Sky Silver": "#D3D8DE"
    },
    "colorImages": {
      "Cyan Lake": "/images/phones/honor-x6a-cyan-lake.webp",
      "Midnight Black": "/images/phones/honor-x6a-midnight-black.webp",
      "Sky Silver": "/images/phones/honor-x6a-sky-silver.webp"
    },
    "image": "/images/phones/honor-x6a-cyan-lake.webp",
    "images": [
      "/images/phones/honor-x6a-cyan-lake.webp",
      "/images/phones/honor-x6a-midnight-black.webp",
      "/images/phones/honor-x6a-sky-silver.webp"
    ],
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Rawalpindi",
      "Islamabad",
      "Faisalabad",
      "Multan",
      "Peshawar"
    ],
    "specs": {
      "display": "6.56\" TFT LCD, 90Hz Refresh Rate, 16.7 Million Colors, Dynamic Dimming Eye Comfort Display",
      "refreshRate": "90Hz Smooth Display with Dynamic Dimming",
      "processor": "MediaTek Helio G36 (12nm) Octa-Core (4x2.2 GHz Cortex-A53 & 4x1.7 GHz Cortex-A53) with PowerVR GE8320 GPU",
      "ram": "4GB RAM (+4GB HONOR RAM Turbo = 8GB Equivalent Memory)",
      "storage": "128GB Internal Storage, MicroSD expansion slot up to 1TB",
      "mainCamera": "50MP Triple AI Camera: 50MP Wide Main (f/1.8, PDAF) + 2MP Macro (f/2.4) + 2MP Depth (f/2.4) with LED Flash",
      "selfieCamera": "5MP Front Camera (f/2.2 aperture) with Portrait mode and 2D Face Recognition",
      "battery": "5200 mAh (typical) High-Capacity Lithium-Polymer Battery",
      "charging": "22.5W HONOR SuperCharge via USB Type-C (31% charge in approximately 20 minutes)",
      "os": "MagicOS 7.1 based on Android 13 with Google Mobile Services (GMS)",
      "network": "4G LTE Dual SIM (Nano-SIM, dual stand-by), 3.5mm Earphone Jack, Bluetooth 5.1",
      "resolution": "HD+ (1612 x 720 pixels), 20.15:9 aspect ratio (~269 ppi density)",
      "peakBrightness": "520 nits peak brightness with Dynamic Dimming and Circadian Night Display",
      "hdrSupport": "16.7M colors, TÜV Rheinland Low Blue Light hardware certification",
      "dimensions": "163.32 x 75.07 x 8.35 mm, 188g weight",
      "buildMaterials": "Glass front, polycarbonate frame and metallic-sheen rear panel with anti-fingerprint coating",
      "simSlot": "Dual SIM (Nano-SIM, dual stand-by) + dedicated MicroSD expansion slot",
      "waterResistance": "Standard daily splash and dust resistance",
      "stabilization": "Electronic Image Stabilization (EIS) for 1080p video recording",
      "videoRecording": "1080p (1920 x 1080) video recording @ 30fps with continuous autofocus",
      "opticsFeatures": "50MP Ultra-Clear Mode, Portrait Mode with Bokeh, Time-Lapse, Super Macro, HDR, Smile Capture",
      "frontVideoRecording": "1080p @ 30fps with AI beautification filters",
      "wirelessCharging": "Not supported (22.5W wired HONOR SuperCharge via Type-C)",
      "wifiBluetooth": "Wi-Fi 802.11 a/b/g/n/ac (2.4GHz and 5GHz dual-band), Bluetooth 5.1 BLE, GPS/AGPS/GLONASS/BeiDou/Galileo",
      "specialHardware": "Side-mounted fingerprint scanner, Dynamic Dimming eye comfort technology, 3.5mm audio jack",
      "biometricsAudio": "Side-Mounted Fingerprint Sensor, 2D Face Recognition, Bottom-firing speaker, High-res audio output via 3.5mm jack"
    },
    "releaseDate": "August 2023",
    "tags": [
      "budget",
      "honor",
      "50mp-camera",
      "5200mah-battery",
      "trending",
      "under-30k"
    ],
    "metaTitle": "Honor X6a Price in Pakistan & Verified Specifications | Pak Mobile Arena",
    "metaDescription": "Check official Honor X6a price in Pakistan, 5200mAh battery, 50MP triple camera, 90Hz display, PTA tax rates and authentic user specs."
  },
  {
    "id": "infinix-hot-40i",
    "name": "Infinix Hot 40i",
    "brand": "Infinix",
    "model": "Hot 40i",
    "pricePKR": 28499,
    "price": 28499,
    "officialPricePKR": 30999,
    "marketPriceRangePKR": {
      "min": 28499,
      "max": 30999
    },
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 3500,
      "cnicTaxPKR": 4800,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 3500,
    "ptaCnicTax": 4800,
    "isLocallyAssembled": true,
    "variants": [
      {
        "id": "infinix-hot-40i-8-128",
        "name": "8GB / 128GB",
        "ram": "8GB LPDDR4X (+8GB Extended RAM = 16GB)",
        "storage": "128GB UFS 2.2 Storage",
        "pricePKR": 28499,
        "officialPricePKR": 30999,
        "marketPriceRangePKR": {
          "min": 28499,
          "max": 30999
        }
      },
      {
        "id": "infinix-hot-40i-8-256",
        "name": "8GB / 256GB",
        "ram": "8GB LPDDR4X (+8GB Extended RAM = 16GB)",
        "storage": "256GB UFS 2.2 Storage",
        "pricePKR": 31999,
        "officialPricePKR": 34999,
        "marketPriceRangePKR": {
          "min": 31999,
          "max": 34999
        }
      }
    ],
    "colors": [
      "Starlit Black",
      "Palm Blue",
      "Horizon Gold",
      "Starfall Green"
    ],
    "colorHexes": {
      "Starlit Black": "#1C1D21",
      "Palm Blue": "#4B729F",
      "Horizon Gold": "#E5C388",
      "Starfall Green": "#6C9371"
    },
    "colorImages": {
      "Starlit Black": "/images/phones/infinix-hot-40i-starlit-black.webp",
      "Palm Blue": "/images/phones/infinix-hot-40i-palm-blue.webp",
      "Horizon Gold": "/images/phones/infinix-hot-40i-horizon-gold.webp",
      "Starfall Green": "/images/phones/infinix-hot-40i-starfall-green.webp"
    },
    "image": "/images/phones/infinix-hot-40i-starlit-black.webp",
    "images": [
      "/images/phones/infinix-hot-40i-starlit-black.webp",
      "/images/phones/infinix-hot-40i-palm-blue.webp",
      "/images/phones/infinix-hot-40i-horizon-gold.webp",
      "/images/phones/infinix-hot-40i-starfall-green.webp"
    ],
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Rawalpindi",
      "Islamabad",
      "Faisalabad",
      "Gujranwala",
      "Multan"
    ],
    "specs": {
      "display": "6.56\" IPS LCD Punch-Hole Display, 90Hz Refresh Rate, Magic Ring Dynamic Notification Bar",
      "refreshRate": "90Hz Smooth Punch-Hole Screen with Magic Ring Interaction",
      "processor": "Unisoc T606 (12nm) Octa-Core (2x1.6 GHz Cortex-A75 & 6x1.6 GHz Cortex-A55) with ARM Mali-G57 MP1 GPU",
      "ram": "8GB LPDDR4X RAM (+8GB Extended RAM = 16GB Total Memory)",
      "storage": "128GB / 256GB UFS 2.2 Fast Flash Storage, dedicated microSD slot expandable up to 1TB",
      "mainCamera": "50MP AI Dual Camera: 50MP Wide (f/1.6, AF, 5P lens) + 0.08MP auxiliary lens with Quad-LED Flash",
      "selfieCamera": "32MP Crystal-Clear Selfie Camera (f/2.2 aperture) with Dual-LED Front Flash and 90° Wide-Angle lens",
      "battery": "5000 mAh (typical) High-Density Battery with Power Marathon technology",
      "charging": "18W FastCharge via USB Type-C 2.0 (charges 20% to 75% in approximately 35 minutes)",
      "os": "Android 13 with XOS 13.0 user interface",
      "network": "4G LTE Dual Nano-SIM, 3.5mm Headphone Jack, USB Type-C 2.0 with OTG",
      "resolution": "HD+ (1612 x 720 pixels), 20:9 ratio (~269 ppi density)",
      "peakBrightness": "480 nits peak brightness, sunlight readable display algorithm",
      "hdrSupport": "Vivid color enhancement mode, Eye Care low blue light mode",
      "dimensions": "163.6 x 75.6 x 8.3 mm, 190g weight",
      "buildMaterials": "Glass front, composite textured back panel with optical microscopic crystal texture, flat frame",
      "simSlot": "Triple Slot: Dual Nano-SIM + dedicated MicroSD expansion slot",
      "waterResistance": "Everyday splash and humidity protection",
      "stabilization": "Software electronic video stabilization for 1080p recording",
      "videoRecording": "1080p @ 30fps, 720p @ 30fps with HDR mode",
      "opticsFeatures": "50MP Ultra Night Mode, Super Night Filter, AI Portrait, HDR, Panorama, Slow Motion, AR Space",
      "frontVideoRecording": "1080p @ 30fps with Front Dual Flash night video recording",
      "wirelessCharging": "Not supported (18W wired FastCharge via Type-C)",
      "wifiBluetooth": "Wi-Fi 802.11 a/b/g/n/ac (2.4GHz & 5GHz dual-band), Bluetooth 5.0, GPS, OTG support",
      "specialHardware": "Magic Ring interactive notifications (charging, calls, face unlock status), Side Fingerprint, Quad-LED rear flash",
      "biometricsAudio": "Side-Mounted Fingerprint Sensor, Face Unlock, 200% Super Volume Speaker with DTS Audio Processing, 3.5mm audio jack"
    },
    "releaseDate": "December 2023",
    "tags": [
      "budget",
      "infinix",
      "32mp-selfie",
      "50mp-camera",
      "magic-ring",
      "trending",
      "under-35k"
    ],
    "metaTitle": "Infinix Hot 40i Price in Pakistan & Full Specs | Pak Mobile Arena",
    "metaDescription": "Infinix Hot 40i price in Pakistan starts at Rs. 28,499. Features 32MP selfie camera, 50MP dual camera, 90Hz Magic Ring display, 18W fast charging and official PTA approval."
  },
  {
    "id": "infinix-smart-8",
    "name": "Infinix Smart 8",
    "brand": "Infinix",
    "model": "Smart 8",
    "pricePKR": 21999,
    "price": 21999,
    "officialPricePKR": 23999,
    "marketPriceRangePKR": {
      "min": 21499,
      "max": 23999
    },
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 2800,
      "cnicTaxPKR": 3900,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 2800,
    "ptaCnicTax": 3900,
    "isLocallyAssembled": true,
    "variants": [
      {
        "id": "infinix-smart-8-4-64",
        "name": "4GB / 64GB",
        "ram": "4GB RAM (+4GB Extended RAM = 8GB)",
        "storage": "64GB Built-in Storage",
        "pricePKR": 21999,
        "officialPricePKR": 23999,
        "marketPriceRangePKR": {
          "min": 21499,
          "max": 23999
        }
      },
      {
        "id": "infinix-smart-8-4-128",
        "name": "4GB / 128GB",
        "ram": "4GB RAM (+4GB Extended RAM = 8GB)",
        "storage": "128GB Built-in Storage",
        "pricePKR": 23499,
        "officialPricePKR": 25999,
        "marketPriceRangePKR": {
          "min": 23499,
          "max": 25999
        }
      }
    ],
    "colors": [
      "Timber Black",
      "Shiny Gold",
      "Crystal Green",
      "Galaxy White"
    ],
    "colorHexes": {
      "Timber Black": "#1D1E22",
      "Shiny Gold": "#D9B464",
      "Crystal Green": "#488B80",
      "Galaxy White": "#E9ECF1"
    },
    "colorImages": {
      "Timber Black": "/images/phones/infinix-smart-8-timber-black.webp",
      "Shiny Gold": "/images/phones/infinix-smart-8-shiny-gold.webp",
      "Crystal Green": "/images/phones/infinix-smart-8-crystal-green.webp",
      "Galaxy White": "/images/phones/infinix-smart-8-galaxy-white.webp"
    },
    "image": "/images/phones/infinix-smart-8-timber-black.webp",
    "images": [
      "/images/phones/infinix-smart-8-timber-black.webp",
      "/images/phones/infinix-smart-8-shiny-gold.webp",
      "/images/phones/infinix-smart-8-crystal-green.webp",
      "/images/phones/infinix-smart-8-galaxy-white.webp"
    ],
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Rawalpindi",
      "Islamabad",
      "Peshawar",
      "Faisalabad",
      "Sialkot"
    ],
    "specs": {
      "display": "6.6\" IPS LCD Punch-Hole Display, 90Hz Refresh Rate, Magic Ring Dynamic Status Bar, 500 nits Peak",
      "refreshRate": "90Hz Fluid Punch-Hole Display with Magic Ring",
      "processor": "Unisoc T606 (12nm) Octa-Core (2x1.6 GHz Cortex-A75 & 6x1.6 GHz Cortex-A55) with ARM Mali-G57 MP1",
      "ram": "4GB RAM (+4GB Extended RAM = 8GB Total Usable Memory)",
      "storage": "64GB / 128GB Built-in Storage, dedicated microSD card slot expandable up to 2TB",
      "mainCamera": "13MP Dual AI Camera: 13MP Wide (f/1.8, AF) + 0.08MP auxiliary lens with Ring-LED Flash",
      "selfieCamera": "8MP Front Camera (f/2.0 aperture) with Front LED Flash",
      "battery": "5000 mAh (typical) Long-Life Battery with Power Marathon 3.0",
      "charging": "10W Charging via USB Type-C port",
      "os": "Android 13 (Go edition) with XOS 13 interface",
      "network": "4G LTE Dual SIM, 3.5mm Audio Jack, USB Type-C with OTG support",
      "resolution": "HD+ (1612 x 720 pixels), 20:9 ratio (~267 ppi density)",
      "peakBrightness": "500 nits peak brightness, Dark Region Enhancement technology",
      "hdrSupport": "Standard dynamic range, Eye Protection warm tone filter",
      "dimensions": "163.6 x 75.6 x 8.5 mm, 184g weight",
      "buildMaterials": "Glass front, textured composite rear panel with timber-inspired micro-groove texture, flat edges",
      "simSlot": "Triple Slot: Dual Nano-SIM + dedicated MicroSD expansion slot",
      "waterResistance": "Everyday splash resistance",
      "stabilization": "Standard software video stabilization",
      "videoRecording": "1080p @ 30fps, 720p @ 30fps",
      "opticsFeatures": "13MP AI Cam, Ring-LED Flash, Portrait Mode, Beauty Mode, HDR, Panorama",
      "frontVideoRecording": "1080p @ 30fps with front LED flash lighting",
      "wirelessCharging": "Not supported (10W wired Type-C)",
      "wifiBluetooth": "Wi-Fi 802.11 a/b/g/n/ac (dual-band 2.4/5GHz), Bluetooth 5.0, GPS, USB OTG",
      "specialHardware": "Magic Ring interactive notifications, Ring Flash design, Side-mounted Fingerprint scanner, Type-C port",
      "biometricsAudio": "Side-Mounted Fingerprint Sensor, Face Unlock, 200% Super Volume Speaker with DTS Audio Enhancement, 3.5mm jack"
    },
    "releaseDate": "November 2023",
    "tags": [
      "budget",
      "infinix",
      "entry-level",
      "90hz-display",
      "5000mah-battery",
      "trending",
      "under-25k"
    ],
    "metaTitle": "Infinix Smart 8 Price in Pakistan & Specs | Pak Mobile Arena",
    "metaDescription": "Infinix Smart 8 price in Pakistan is Rs. 21,999. Featuring 90Hz Magic Ring punch-hole display, 5000mAh battery, Type-C charging, side fingerprint sensor, and verified PTA approval."
  },
  {
    "id": "oppo-a38",
    "name": "OPPO A38",
    "brand": "OPPO",
    "model": "A38",
    "pricePKR": 34999,
    "price": 34999,
    "officialPricePKR": 36999,
    "marketPriceRangePKR": {
      "min": 34499,
      "max": 36999
    },
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 4200,
      "cnicTaxPKR": 5800,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 4200,
    "ptaCnicTax": 5800,
    "isLocallyAssembled": true,
    "variants": [
      {
        "id": "oppo-a38-4-128",
        "name": "4GB / 128GB",
        "ram": "4GB LPDDR4X (+4GB RAM Expansion = 8GB)",
        "storage": "128GB eMMC 5.1 Storage",
        "pricePKR": 34999,
        "officialPricePKR": 36999,
        "marketPriceRangePKR": {
          "min": 34499,
          "max": 36999
        }
      }
    ],
    "colors": [
      "Glowing Black",
      "Glowing Gold"
    ],
    "colorHexes": {
      "Glowing Black": "#1E1E20",
      "Glowing Gold": "#DFC89A"
    },
    "colorImages": {
      "Glowing Black": "/images/phones/oppo-a38-glowing-black.webp",
      "Glowing Gold": "/images/phones/oppo-a38-glowing-gold.webp"
    },
    "image": "/images/phones/oppo-a38-glowing-black.webp",
    "images": [
      "/images/phones/oppo-a38-glowing-black.webp",
      "/images/phones/oppo-a38-glowing-gold.webp"
    ],
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Rawalpindi",
      "Islamabad",
      "Multan",
      "Faisalabad",
      "Gujranwala"
    ],
    "specs": {
      "display": "6.56\" Sunlight 90Hz Display, 720 nits Peak Brightness, 100% DCI-P3 & 96% NTSC Color Gamut",
      "refreshRate": "90Hz Sunlight-Readable Display",
      "processor": "MediaTek Helio G85 (12nm) Octa-Core (2x2.0 GHz Cortex-A75 & 6x1.8 GHz Cortex-A55) with ARM Mali-G52 MC2 GPU",
      "ram": "4GB LPDDR4X RAM (+4GB OPPO RAM Expansion = 8GB)",
      "storage": "128GB eMMC 5.1 Internal Storage, dedicated microSD slot expandable up to 1TB",
      "mainCamera": "50MP AI Dual Camera: 50MP Primary (f/1.8, 75.5° FOV, 5P lens, AF) + 2MP Bokeh Lens (f/2.4) with LED Flash",
      "selfieCamera": "5MP Front Camera (f/2.2 aperture, 76.8° FOV, 3P lens)",
      "battery": "5000 mAh (typical) Long-Life Battery with Smart Charging Protection",
      "charging": "33W SUPERVOOC Fast Charge via USB Type-C (charges over 50% in approximately 30 minutes)",
      "os": "ColorOS 13.1 based on Android 13 with 36-Month Fluency Protection",
      "network": "4G LTE Dual SIM, 3.5mm Earphone Jack, USB Type-C 2.0 with OTG",
      "resolution": "HD+ (1612 x 720 pixels), 20.1:9 ratio (~269 ppi density)",
      "peakBrightness": "720 nits peak brightness under direct sunlight",
      "hdrSupport": "96% NTSC gamut coverage, All-Day AI Eye Comfort certified",
      "dimensions": "163.74 x 75.03 x 8.16 mm, 190g weight",
      "buildMaterials": "Glass front, OPPO Glow shimmering matte-textured back panel, IP54 dust and splash resistant frame",
      "simSlot": "Triple Slot: Dual Nano-SIM + dedicated MicroSD expansion slot",
      "waterResistance": "IP54 dust and water splash resistance rating",
      "stabilization": "EIS digital video stabilization for 1080p recording",
      "videoRecording": "1080p @ 30fps, 720p @ 30fps",
      "opticsFeatures": "50MP High-Res Mode, AI Portrait Retouching, Portrait Bokeh, Night Mode, Panorama, Time-Lapse",
      "frontVideoRecording": "1080p @ 30fps, 720p @ 30fps",
      "wirelessCharging": "Not supported (33W wired SUPERVOOC via Type-C)",
      "wifiBluetooth": "Wi-Fi 802.11 a/b/g/n/ac (2.4G & 5GHz dual-band), Bluetooth 5.3, BLE, SBC, AAC, aptX HD, LDAC",
      "specialHardware": "33W SUPERVOOC charging circuit, 300% Ultra-Volume Mode, IP54 water resistance, OPPO Glow design",
      "biometricsAudio": "Side-Mounted Fingerprint Sensor, Facial Recognition, 300% Ultra-Volume Loudspeaker, 3.5mm headphone jack"
    },
    "releaseDate": "September 2023",
    "tags": [
      "budget",
      "oppo",
      "33w-supervooc",
      "50mp-camera",
      "ip54",
      "trending",
      "under-40k"
    ],
    "metaTitle": "OPPO A38 Price in Pakistan & Full Specifications | Pak Mobile Arena",
    "metaDescription": "OPPO A38 price in Pakistan is Rs. 34,999. Highlights 33W SUPERVOOC fast charge, 50MP AI camera, 90Hz Sunlight display, IP54 rating, and official PTA tax status."
  },
  {
    "id": "realme-c51",
    "name": "realme C51",
    "brand": "realme",
    "model": "C51",
    "pricePKR": 25499,
    "price": 25499,
    "officialPricePKR": 27999,
    "marketPriceRangePKR": {
      "min": 25499,
      "max": 27999
    },
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 3400,
      "cnicTaxPKR": 4700,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 3400,
    "ptaCnicTax": 4700,
    "isLocallyAssembled": true,
    "variants": [
      {
        "id": "realme-c51-4-64",
        "name": "4GB / 64GB",
        "ram": "4GB LPDDR4X (+4GB Dynamic RAM = 8GB)",
        "storage": "64GB Built-in Storage",
        "pricePKR": 25499,
        "officialPricePKR": 27999,
        "marketPriceRangePKR": {
          "min": 25499,
          "max": 27999
        }
      },
      {
        "id": "realme-c51-4-128",
        "name": "4GB / 128GB",
        "ram": "4GB LPDDR4X (+4GB Dynamic RAM = 8GB)",
        "storage": "128GB Built-in Storage",
        "pricePKR": 27499,
        "officialPricePKR": 29999,
        "marketPriceRangePKR": {
          "min": 27499,
          "max": 29999
        }
      }
    ],
    "colors": [
      "Mint Green",
      "Carbon Black"
    ],
    "colorHexes": {
      "Mint Green": "#A2C5AC",
      "Carbon Black": "#252629"
    },
    "colorImages": {
      "Mint Green": "/images/phones/realme-c51-mint-green.webp",
      "Carbon Black": "/images/phones/realme-c51-carbon-black.webp"
    },
    "image": "/images/phones/realme-c51-mint-green.webp",
    "images": [
      "/images/phones/realme-c51-mint-green.webp",
      "/images/phones/realme-c51-carbon-black.webp"
    ],
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Rawalpindi",
      "Islamabad",
      "Faisalabad",
      "Multan",
      "Peshawar"
    ],
    "specs": {
      "display": "6.74\" 90Hz Display, 16.7 Million Colors, Mini Capsule Notification Bar, 560 nits Peak",
      "refreshRate": "90Hz Smooth Display with Mini Capsule",
      "processor": "Unisoc Tiger T612 (12nm) Octa-Core (2x1.8 GHz Cortex-A75 & 6x1.8 GHz Cortex-A55) with ARM Mali-G57 GPU",
      "ram": "4GB LPDDR4X RAM (+4GB Dynamic RAM Expansion = 8GB)",
      "storage": "64GB / 128GB Built-in Storage, dedicated microSD card slot expandable up to 2TB",
      "mainCamera": "50MP AI Primary Camera: 50MP Wide (f/1.8, 77° FOV, 5P lens, AF) + 0.08MP auxiliary lens with LED Flash",
      "selfieCamera": "5MP Front Selfie Camera (f/2.22 aperture, 76.8° FOV, 3P lens)",
      "battery": "5000 mAh (typical) Massive Battery with Smart Battery Protection",
      "charging": "33W SUPERVOOC Charge via USB Type-C (0 to 50% charge in just 28 minutes)",
      "os": "realme UI T Edition based on Android 13",
      "network": "4G LTE Dual SIM, 3.5mm Headphone Jack, USB Type-C 2.0 with OTG",
      "resolution": "HD+ (1600 x 720 pixels), 20:9 ratio (~260 ppi density)",
      "peakBrightness": "560 nits peak brightness, 83% NTSC color gamut",
      "hdrSupport": "16.7M colors, Sunlight Display technology",
      "dimensions": "167.2 x 76.7 x 7.99 mm, 186g weight (ultra-slim profile)",
      "buildMaterials": "Glass front, stylish dual-texture sparkling finish with matte lower section and glossy camera island",
      "simSlot": "Triple Slot: Dual Nano-SIM + dedicated MicroSD expansion slot up to 2TB",
      "waterResistance": "Standard everyday splash protection",
      "stabilization": "EIS digital stabilization for 1080p recording",
      "videoRecording": "1080p @ 30fps, 720p @ 30fps, 480p @ 30fps",
      "opticsFeatures": "50MP Mode, Night Mode, Panoramic View, Expert, Timelapse, Portrait Mode, HDR, AI Scene Recognition",
      "frontVideoRecording": "720p @ 30fps, 480p @ 30fps",
      "wirelessCharging": "Not supported (33W wired SUPERVOOC via Type-C)",
      "wifiBluetooth": "Wi-Fi 802.11 a/b/g/n/ac (2.4GHz & 5GHz dual-band), Bluetooth 5.0, GPS/AGPS/GLONASS/Galileo",
      "specialHardware": "33W SUPERVOOC fast charge, Mini Capsule status bar, 7.99mm ultra-slim body, 150% UltraBoom Speaker",
      "biometricsAudio": "Fast Side-Mounted Fingerprint Sensor, Face Unlock, 150% UltraBoom Loudspeaker, 3.5mm audio jack"
    },
    "releaseDate": "July 2023",
    "tags": [
      "budget",
      "realme",
      "33w-supervooc",
      "50mp-camera",
      "mini-capsule",
      "trending",
      "under-30k"
    ],
    "metaTitle": "realme C51 Price in Pakistan & Detailed Specs | Pak Mobile Arena",
    "metaDescription": "realme C51 price in Pakistan starts at Rs. 25,499. Includes 33W SUPERVOOC charging, 50MP AI camera, 90Hz Mini Capsule screen, 7.99mm slim design and PTA approval."
  },
  {
    "id": "realme-c53",
    "name": "realme C53",
    "brand": "realme",
    "model": "C53",
    "pricePKR": 31499,
    "price": 31499,
    "officialPricePKR": 33999,
    "marketPriceRangePKR": {
      "min": 31499,
      "max": 33999
    },
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 3800,
      "cnicTaxPKR": 5200,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 3800,
    "ptaCnicTax": 5200,
    "isLocallyAssembled": true,
    "variants": [
      {
        "id": "realme-c53-6-128",
        "name": "6GB / 128GB",
        "ram": "6GB LPDDR4X (+6GB Dynamic RAM = 12GB)",
        "storage": "128GB Built-in Storage",
        "pricePKR": 31499,
        "officialPricePKR": 33999,
        "marketPriceRangePKR": {
          "min": 31499,
          "max": 33999
        }
      }
    ],
    "colors": [
      "Champion Gold",
      "Mighty Black"
    ],
    "colorHexes": {
      "Champion Gold": "#E3CF97",
      "Mighty Black": "#1C1D21"
    },
    "colorImages": {
      "Champion Gold": "/images/phones/realme-c53-champion-gold.webp",
      "Mighty Black": "/images/phones/realme-c53-mighty-black.webp"
    },
    "image": "/images/phones/realme-c53-champion-gold.webp",
    "images": [
      "/images/phones/realme-c53-champion-gold.webp",
      "/images/phones/realme-c53-mighty-black.webp"
    ],
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Rawalpindi",
      "Islamabad",
      "Faisalabad",
      "Peshawar",
      "Sargodha"
    ],
    "specs": {
      "display": "6.74\" 90Hz Display, 16.7 Million Colors, Mini Capsule Notification Bar, 560 nits Peak",
      "refreshRate": "90Hz Smooth Display with Mini Capsule",
      "processor": "Unisoc Tiger T612 (12nm) Octa-Core (2x1.8 GHz Cortex-A75 & 6x1.8 GHz Cortex-A55) with ARM Mali-G57 GPU",
      "ram": "6GB LPDDR4X RAM (+6GB Dynamic RAM Expansion = 12GB)",
      "storage": "128GB Built-in Storage, dedicated microSD card slot expandable up to 2TB",
      "mainCamera": "50MP AI Primary Camera: 50MP Wide (f/1.8, 77° FOV, 5P lens, AF) + 0.08MP auxiliary lens with LED Flash",
      "selfieCamera": "8MP Front Selfie Camera (f/2.0 aperture, 78° FOV, 4P lens) with HDR support",
      "battery": "5000 mAh (typical) Massive Battery with Smart Battery Protection",
      "charging": "33W SUPERVOOC Charge via USB Type-C (charges 50% in approximately 31 minutes)",
      "os": "realme UI T Edition based on Android 13",
      "network": "4G LTE Dual SIM, 3.5mm Headphone Jack, USB Type-C 2.0 with OTG",
      "resolution": "HD+ (1600 x 720 pixels), 20:9 ratio (~260 ppi density)",
      "peakBrightness": "560 nits peak brightness, 83% NTSC color gamut",
      "hdrSupport": "16.7M colors, Eye Comfort certification",
      "dimensions": "167.3 x 76.7 x 7.49 mm, 182g weight (Champion 7.49mm ultra-slim profile)",
      "buildMaterials": "Glass front, Shiny Champion golden texture with shimmering golden silk gradient coating, flat edges",
      "simSlot": "Triple Slot: Dual Nano-SIM + dedicated MicroSD expansion slot up to 2TB",
      "waterResistance": "Standard everyday splash protection",
      "stabilization": "EIS digital stabilization for 1080p recording",
      "videoRecording": "1080p @ 30fps, 720p @ 30fps, 480p @ 30fps",
      "opticsFeatures": "50MP Mode, Night Mode, Panoramic View, Expert, Timelapse, Portrait Mode, HDR, AI Scene Recognition",
      "frontVideoRecording": "720p @ 30fps with AI portrait retouching",
      "wirelessCharging": "Not supported (33W wired SUPERVOOC via Type-C)",
      "wifiBluetooth": "Wi-Fi 802.11 a/b/g/n/ac (2.4GHz & 5GHz dual-band), Bluetooth 5.0, GPS/AGPS/GLONASS/Galileo",
      "specialHardware": "Champion 7.49mm ultra-slim body, 33W SUPERVOOC fast charge, Mini Capsule interactive bar, 150% UltraBoom Speaker",
      "biometricsAudio": "Side-Mounted Fast Fingerprint Sensor, Face Unlock, 150% UltraBoom Loudspeaker, 3.5mm headphone jack"
    },
    "releaseDate": "May 2023",
    "tags": [
      "budget",
      "realme",
      "33w-supervooc",
      "50mp-camera",
      "7.49mm-slim",
      "trending",
      "under-35k"
    ],
    "metaTitle": "realme C53 Price in Pakistan & Official Specs | Pak Mobile Arena",
    "metaDescription": "realme C53 price in Pakistan is Rs. 31,499. Boasting 7.49mm ultra-slim body, 33W SUPERVOOC, 50MP AI camera, 90Hz Mini Capsule screen, and PTA approval."
  },
  {
    "id": "tecno-spark-20",
    "name": "Tecno Spark 20",
    "brand": "Tecno",
    "model": "Spark 20",
    "pricePKR": 32999,
    "price": 32999,
    "officialPricePKR": 34999,
    "marketPriceRangePKR": {
      "min": 32499,
      "max": 34999
    },
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 3900,
      "cnicTaxPKR": 5300,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 3900,
    "ptaCnicTax": 5300,
    "isLocallyAssembled": true,
    "variants": [
      {
        "id": "tecno-spark-20-8-256",
        "name": "8GB / 256GB",
        "ram": "8GB LPDDR4X (+8GB Extended RAM = 16GB)",
        "storage": "256GB Built-in Storage",
        "pricePKR": 32999,
        "officialPricePKR": 34999,
        "marketPriceRangePKR": {
          "min": 32499,
          "max": 34999
        }
      }
    ],
    "colors": [
      "Gravity Black",
      "Cyber White",
      "Neon Gold",
      "Magic Skin Blue"
    ],
    "colorHexes": {
      "Gravity Black": "#1F1F21",
      "Cyber White": "#E6E8ED",
      "Neon Gold": "#E4C479",
      "Magic Skin Blue": "#49789F"
    },
    "colorImages": {
      "Gravity Black": "/images/phones/tecno-spark-20-gravity-black.webp",
      "Cyber White": "/images/phones/tecno-spark-20-cyber-white.webp",
      "Neon Gold": "/images/phones/tecno-spark-20-neon-gold.webp",
      "Magic Skin Blue": "/images/phones/tecno-spark-20-magic-skin-blue.webp"
    },
    "image": "/images/phones/tecno-spark-20-gravity-black.webp",
    "images": [
      "/images/phones/tecno-spark-20-gravity-black.webp",
      "/images/phones/tecno-spark-20-cyber-white.webp",
      "/images/phones/tecno-spark-20-neon-gold.webp",
      "/images/phones/tecno-spark-20-magic-skin-blue.webp"
    ],
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Rawalpindi",
      "Islamabad",
      "Faisalabad",
      "Multan",
      "Hyderabad"
    ],
    "specs": {
      "display": "6.56\" IPS LCD Punch-Hole Display, 90Hz Refresh Rate, Dynamic Port Notification Pill",
      "refreshRate": "90Hz Smooth Punch-Hole Screen with Dynamic Port",
      "processor": "MediaTek Helio G85 (12nm) Octa-Core (2x2.0 GHz Cortex-A75 & 6x1.8 GHz Cortex-A55) with ARM Mali-G52 MC2 GPU",
      "ram": "8GB LPDDR4X RAM (+8GB Memory Fusion = 16GB Total RAM)",
      "storage": "256GB Built-in Storage, dedicated microSD card slot expandable up to 1TB",
      "mainCamera": "50MP Ultra-Clear Dual Camera: 50MP Primary (f/1.6, PDAF) + 0.08MP auxiliary lens with Dual-LED Flash",
      "selfieCamera": "32MP Glowing Selfie Camera (f/2.2 aperture) with Dual Micro-slit Flash (3 color temperatures)",
      "battery": "5000 mAh (typical) High-Capacity Battery",
      "charging": "18W Fast Charging via USB Type-C 2.0",
      "os": "Android 13 with HiOS 13.5 user interface",
      "network": "4G LTE Dual SIM, 3.5mm Headphone Jack, Dual Stereo Speakers with DTS Sound",
      "resolution": "HD+ (1612 x 720 pixels), 20:9 ratio (~269 ppi density)",
      "peakBrightness": "500 nits peak brightness, readable under sunlight",
      "hdrSupport": "Standard dynamic range, Eye Protection filter mode",
      "dimensions": "163.69 x 75.6 x 8.45 mm, 192g weight",
      "buildMaterials": "Glass front, composite back panel with Magic Skin eco-leather option, flat square frame, IP53 rating",
      "simSlot": "Triple Slot: Dual Nano-SIM + dedicated MicroSD expansion slot",
      "waterResistance": "IP53 dust and splash protection certified",
      "stabilization": "EIS digital video stabilization",
      "videoRecording": "1440p (2K) @ 30fps, 1080p @ 30fps, 720p @ 30fps",
      "opticsFeatures": "50MP Ultra-Clear Mode, Super Night Mode, Portrait Mode with Bokeh, HDR, Pro Mode, Dual Flash",
      "frontVideoRecording": "1080p @ 30fps with front Dual Flash color temperature adjustment",
      "wirelessCharging": "Not supported (18W wired Type-C)",
      "wifiBluetooth": "Wi-Fi 802.11 a/b/g/n/ac (2.4G & 5GHz dual-band), Bluetooth 5.2, GPS, FM Radio, USB OTG",
      "specialHardware": "Stereo Dual Speakers with DTS Sound (400% volume boost), IP53 rating, Dynamic Port, 32MP Glowing Selfie with 3-temp flash",
      "biometricsAudio": "Side-Mounted Fingerprint Sensor, Fast Face Unlock, Dual Stereo Speakers with DTS Audio, 3.5mm headphone jack"
    },
    "releaseDate": "December 2023",
    "tags": [
      "budget",
      "tecno",
      "32mp-selfie",
      "dual-stereo-speakers",
      "256gb-storage",
      "ip53",
      "trending",
      "under-35k"
    ],
    "metaTitle": "Tecno Spark 20 Price in Pakistan & Detailed Specs | Pak Mobile Arena",
    "metaDescription": "Tecno Spark 20 price in Pakistan is Rs. 32,999 for 256GB. Offers 32MP Glowing Selfie, 50MP camera, dual stereo speakers, 90Hz Dynamic Port display, and verified PTA tax info."
  },
  {
    "id": "vivo-y27s",
    "name": "vivo Y27s",
    "brand": "Vivo",
    "model": "Y27s",
    "pricePKR": 43999,
    "price": 43999,
    "officialPricePKR": 46999,
    "marketPriceRangePKR": {
      "min": 43499,
      "max": 46999
    },
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 4800,
      "cnicTaxPKR": 6600,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 4800,
    "ptaCnicTax": 6600,
    "isLocallyAssembled": true,
    "variants": [
      {
        "id": "vivo-y27s-8-128",
        "name": "8GB / 128GB",
        "ram": "8GB LPDDR4X (+8GB Extended RAM 3.0 = 16GB)",
        "storage": "128GB UFS 2.2 Storage",
        "pricePKR": 43999,
        "officialPricePKR": 46999,
        "marketPriceRangePKR": {
          "min": 43499,
          "max": 46999
        }
      },
      {
        "id": "vivo-y27s-8-256",
        "name": "8GB / 256GB",
        "ram": "8GB LPDDR4X (+8GB Extended RAM 3.0 = 16GB)",
        "storage": "256GB UFS 2.2 Storage",
        "pricePKR": 48999,
        "officialPricePKR": 51999,
        "marketPriceRangePKR": {
          "min": 48499,
          "max": 51999
        }
      }
    ],
    "colors": [
      "Burgundy Black",
      "Garden Green"
    ],
    "colorHexes": {
      "Burgundy Black": "#261A1D",
      "Garden Green": "#476C55"
    },
    "colorImages": {
      "Burgundy Black": "/images/phones/vivo-y27s-burgundy-black.webp",
      "Garden Green": "/images/phones/vivo-y27s-garden-green.webp"
    },
    "image": "/images/phones/vivo-y27s-burgundy-black.webp",
    "images": [
      "/images/phones/vivo-y27s-burgundy-black.webp",
      "/images/phones/vivo-y27s-garden-green.webp"
    ],
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Rawalpindi",
      "Islamabad",
      "Faisalabad",
      "Multan",
      "Peshawar"
    ],
    "specs": {
      "display": "6.64\" FHD+ Sunlight Display, 90Hz Refresh Rate, 650 nits Peak, 100% P3 Color Gamut",
      "refreshRate": "90Hz FHD+ Sunlight Display",
      "processor": "Qualcomm Snapdragon 680 4G (6nm) Octa-Core (4x2.4 GHz Kryo 265 Gold & 4x1.9 GHz Kryo 265 Silver) with Adreno 610 GPU",
      "ram": "8GB LPDDR4X RAM (+8GB Extended RAM 3.0 = 16GB)",
      "storage": "128GB / 256GB UFS 2.2 Storage, dedicated microSD slot expandable up to 1TB",
      "mainCamera": "50MP Dual Camera: 50MP Wide (f/1.8, AF) + 2MP Bokeh Camera (f/2.4) with LED Flash",
      "selfieCamera": "8MP Front Camera (f/2.0 aperture) with Aura Screen Light and Portrait Beauty",
      "battery": "5000 mAh (typical) High-Capacity Battery with 24-Dimension Security Protection",
      "charging": "44W FlashCharge via USB Type-C (charges 0 to 30% in approximately 15 minutes)",
      "os": "Funtouch OS 13 based on Android 13",
      "network": "4G LTE Dual SIM, 3.5mm Audio Jack, USB Type-C 2.0 with OTG",
      "resolution": "FHD+ (2388 x 1080 pixels), 19.9:9 ratio (~394 ppi density)",
      "peakBrightness": "650 nits peak brightness Sunlight Display",
      "hdrSupport": "100% DCI-P3 color gamut, Eye Protection mode",
      "dimensions": "164.06 x 76.17 x 8.17 mm, 192g weight",
      "buildMaterials": "Glass front, composite plastic matte finish with anti-scratch and anti-fingerprint surface, IP54 rating",
      "simSlot": "Triple Slot: Dual Nano-SIM + dedicated MicroSD expansion slot up to 1TB",
      "waterResistance": "IP54 dust and splash water resistance",
      "stabilization": "EIS electronic image stabilization for smooth 1080p recording",
      "videoRecording": "1080p @ 30fps, 720p @ 30fps",
      "opticsFeatures": "50MP Ultra HD, Super Night Mode, Bokeh Flare Portrait, Double Exposure, Slow Motion, Time-Lapse",
      "frontVideoRecording": "1080p @ 30fps with Aura Screen Light",
      "wirelessCharging": "Not supported (44W wired FlashCharge via Type-C)",
      "wifiBluetooth": "Wi-Fi 802.11 a/b/g/n/ac (2.4G & 5GHz dual-band), Bluetooth 5.0, GPS/BEIDOU/GLONASS/GALILEO/QZSS, OTG",
      "specialHardware": "44W FlashCharge, Snapdragon 680 6nm processor, IP54 rating, Audio Booster up to 200%",
      "biometricsAudio": "Side-Mounted Fingerprint Sensor, Face Access, Audio Booster speaker, 3.5mm headphone jack"
    },
    "releaseDate": "November 2023",
    "tags": [
      "mid-range",
      "vivo",
      "44w-flashcharge",
      "snapdragon-680",
      "fhd-display",
      "ip54",
      "trending",
      "under-50k"
    ],
    "metaTitle": "vivo Y27s Price in Pakistan & Full Specs | Pak Mobile Arena",
    "metaDescription": "vivo Y27s price in Pakistan is Rs. 43,999. Features 44W FlashCharge, Snapdragon 680, 50MP camera, 90Hz FHD+ display, IP54 rating, and verified PTA tax status."
  },
  {
    "id": "vivo-y36",
    "name": "vivo Y36",
    "brand": "Vivo",
    "model": "Y36",
    "pricePKR": 48999,
    "price": 48999,
    "officialPricePKR": 52999,
    "marketPriceRangePKR": {
      "min": 48499,
      "max": 52999
    },
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 5200,
      "cnicTaxPKR": 7200,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 5200,
    "ptaCnicTax": 7200,
    "isLocallyAssembled": true,
    "variants": [
      {
        "id": "vivo-y36-8-128",
        "name": "8GB / 128GB",
        "ram": "8GB LPDDR4X (+8GB Extended RAM 3.0 = 16GB)",
        "storage": "128GB UFS 2.2 Storage",
        "pricePKR": 48999,
        "officialPricePKR": 52999,
        "marketPriceRangePKR": {
          "min": 48499,
          "max": 52999
        }
      },
      {
        "id": "vivo-y36-8-256",
        "name": "8GB / 256GB",
        "ram": "8GB LPDDR4X (+8GB Extended RAM 3.0 = 16GB)",
        "storage": "256GB UFS 2.2 Storage",
        "pricePKR": 54999,
        "officialPricePKR": 58999,
        "marketPriceRangePKR": {
          "min": 54499,
          "max": 58999
        }
      }
    ],
    "colors": [
      "Glitter Aqua",
      "Meteor Black",
      "Vibrant Gold"
    ],
    "colorHexes": {
      "Glitter Aqua": "#49A7A6",
      "Meteor Black": "#1E1E22",
      "Vibrant Gold": "#D8B868"
    },
    "colorImages": {
      "Glitter Aqua": "/images/phones/vivo-y36-glitter-aqua.webp",
      "Meteor Black": "/images/phones/vivo-y36-meteor-black.webp",
      "Vibrant Gold": "/images/phones/vivo-y36-vibrant-gold.webp"
    },
    "image": "/images/phones/vivo-y36-glitter-aqua.webp",
    "images": [
      "/images/phones/vivo-y36-glitter-aqua.webp",
      "/images/phones/vivo-y36-meteor-black.webp",
      "/images/phones/vivo-y36-vibrant-gold.webp"
    ],
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Rawalpindi",
      "Islamabad",
      "Faisalabad",
      "Multan",
      "Sialkot"
    ],
    "specs": {
      "display": "6.64\" FHD+ Dotch Display, 90Hz Refresh Rate, 650 nits Sunlight Readable, 2388 x 1080 Resolution",
      "refreshRate": "90Hz Smooth FHD+ Sunlight Display",
      "processor": "Qualcomm Snapdragon 680 4G (6nm) Octa-Core (4x2.4 GHz Kryo 265 Gold & 4x1.9 GHz Kryo 265 Silver) with Adreno 610 GPU",
      "ram": "8GB LPDDR4X RAM (+8GB Extended RAM 3.0 = 16GB)",
      "storage": "128GB / 256GB UFS 2.2 Storage, dedicated microSD slot expandable up to 1TB",
      "mainCamera": "50MP AI Dual Camera: 50MP Wide (f/1.8, AF) + 2MP Bokeh Camera (f/2.4) with LED Flash",
      "selfieCamera": "16MP Front Portrait Camera (f/2.45 aperture) with Aura Screen Light and AI Portrait algorithm",
      "battery": "5000 mAh (typical) High-Capacity Battery with Smart Charging Engine",
      "charging": "44W FlashCharge via USB Type-C (charges 30% in approximately 15 minutes)",
      "os": "Funtouch OS 13 based on Android 13",
      "network": "4G LTE Dual SIM, 3.5mm Headphone Jack, USB Type-C 2.0 with OTG",
      "resolution": "FHD+ (2388 x 1080 pixels), 19.9:9 ratio (~395 ppi density)",
      "peakBrightness": "650 nits peak brightness Sunlight Display",
      "hdrSupport": "P3 color gamut, Eye Protection certified",
      "dimensions": "164.06 x 76.17 x 8.07 mm, 202g weight",
      "buildMaterials": "Glass front, 2.5D Curved Fluorite AG Glass back panel with dream ripple texture, IP54 rating",
      "simSlot": "Triple Slot: Dual Nano-SIM + dedicated MicroSD expansion slot up to 1TB",
      "waterResistance": "IP54 dust and splash water resistance certified",
      "stabilization": "EIS electronic image stabilization for stable video",
      "videoRecording": "1080p @ 30fps, 720p @ 30fps",
      "opticsFeatures": "50MP Ultra HD, Super Night Mode with multi-frame noise reduction, Bokeh Flare Portrait, Double Exposure, Live Photo",
      "frontVideoRecording": "1080p @ 30fps with Aura Screen Light illumination",
      "wirelessCharging": "Not supported (44W wired FlashCharge via Type-C)",
      "wifiBluetooth": "Wi-Fi 802.11 a/b/g/n/ac (2.4G & 5GHz dual-band), Bluetooth 5.1, GPS/BEIDOU/GLONASS/GALILEO/QZSS, OTG",
      "specialHardware": "2.5D Fluorite AG Glass back panel, 44W FlashCharge, 16MP Selfie with Aura Light, 200% Audio Booster, IP54 rating",
      "biometricsAudio": "Side-Mounted Capacitive Fingerprint Sensor, Face Access, 200% Audio Booster Loudspeaker, 3.5mm headphone jack"
    },
    "releaseDate": "May 2023",
    "tags": [
      "mid-range",
      "vivo",
      "44w-flashcharge",
      "fluorite-ag-glass",
      "16mp-selfie",
      "fhd-display",
      "ip54",
      "trending",
      "under-55k"
    ],
    "metaTitle": "vivo Y36 Price in Pakistan & Authentic Specs | Pak Mobile Arena",
    "metaDescription": "vivo Y36 price in Pakistan is Rs. 48,999. Offers Fluorite AG Glass design, 44W FlashCharge, 50MP camera, 16MP selfie, 90Hz FHD+ screen, IP54 and verified PTA status."
  },
  {
    "id": "xiaomi-redmi-12",
    "name": "Xiaomi Redmi 12",
    "brand": "Xiaomi",
    "model": "Redmi 12",
    "pricePKR": 34999,
    "price": 34999,
    "officialPricePKR": 37999,
    "marketPriceRangePKR": {
      "min": 34499,
      "max": 37999
    },
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 4200,
      "cnicTaxPKR": 5800,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 4200,
    "ptaCnicTax": 5800,
    "isLocallyAssembled": true,
    "variants": [
      {
        "id": "xiaomi-redmi-12-8-128",
        "name": "8GB / 128GB",
        "ram": "8GB LPDDR4X (+8GB Memory Extension = 16GB)",
        "storage": "128GB eMMC 5.1 Storage",
        "pricePKR": 34999,
        "officialPricePKR": 37999,
        "marketPriceRangePKR": {
          "min": 34499,
          "max": 37999
        }
      },
      {
        "id": "xiaomi-redmi-12-8-256",
        "name": "8GB / 256GB",
        "ram": "8GB LPDDR4X (+8GB Memory Extension = 16GB)",
        "storage": "256GB eMMC 5.1 Storage",
        "pricePKR": 38999,
        "officialPricePKR": 41999,
        "marketPriceRangePKR": {
          "min": 38499,
          "max": 41999
        }
      }
    ],
    "colors": [
      "Midnight Black",
      "Sky Blue",
      "Polar Silver"
    ],
    "colorHexes": {
      "Midnight Black": "#1E1F22",
      "Sky Blue": "#8CB2D4",
      "Polar Silver": "#C8CED7"
    },
    "colorImages": {
      "Midnight Black": "/images/phones/xiaomi-redmi-12-midnight-black.webp",
      "Sky Blue": "/images/phones/xiaomi-redmi-12-sky-blue.webp",
      "Polar Silver": "/images/phones/xiaomi-redmi-12-polar-silver.webp"
    },
    "image": "/images/phones/xiaomi-redmi-12-midnight-black.webp",
    "images": [
      "/images/phones/xiaomi-redmi-12-midnight-black.webp",
      "/images/phones/xiaomi-redmi-12-sky-blue.webp",
      "/images/phones/xiaomi-redmi-12-polar-silver.webp"
    ],
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Rawalpindi",
      "Islamabad",
      "Faisalabad",
      "Multan",
      "Peshawar"
    ],
    "specs": {
      "display": "6.79\" FHD+ DotDisplay, 90Hz AdaptiveSync Refresh Rate, 2460 x 1080 Resolution, SGS Low Blue Light Certified",
      "refreshRate": "90Hz AdaptiveSync FHD+ Display (36/48/60/90Hz)",
      "processor": "MediaTek Helio G88 (12nm) Octa-Core (2x2.0 GHz Cortex-A75 & 6x1.8 GHz Cortex-A55) with ARM Mali-G52 MC2 GPU",
      "ram": "8GB LPDDR4X RAM (+8GB Memory Extension = 16GB)",
      "storage": "128GB / 256GB eMMC 5.1 Storage, dedicated microSD card slot expandable up to 1TB",
      "mainCamera": "50MP Triple AI Camera: 50MP Main (f/1.8, AF) + 8MP Ultra-Wide (f/2.2, 120° FOV) + 2MP Macro (f/2.4) with LED Flash",
      "selfieCamera": "8MP Front Selfie Camera (f/2.1 aperture)",
      "battery": "5000 mAh (typical) High-Capacity Battery",
      "charging": "18W Fast Charging via USB Type-C port",
      "os": "MIUI 14 based on Android 13 (upgradable to Xiaomi HyperOS)",
      "network": "4G LTE Dual SIM (Nano-SIM, dual stand-by), 3.5mm Headphone Jack, IR Blaster",
      "resolution": "FHD+ (2460 x 1080 pixels), 20.5:9 ratio (~396 ppi density)",
      "peakBrightness": "550 nits peak brightness (HBM), 1500:1 contrast ratio",
      "hdrSupport": "70% NTSC color gamut, Reading Mode 3.0, SGS Low Blue Light certified",
      "dimensions": "168.6 x 76.28 x 8.17 mm, 198.5g weight",
      "buildMaterials": "Corning Gorilla Glass front, premium glass back panel, polycarbonate flat frame, IP53 rating",
      "simSlot": "Hybrid Dual SIM (Nano-SIM, dual stand-by or MicroSD slot up to 1TB)",
      "waterResistance": "IP53 splash and dust resistant certified",
      "stabilization": "EIS electronic image stabilization",
      "videoRecording": "1080p @ 30fps, 720p @ 30fps",
      "opticsFeatures": "50MP Ultra HD, 120° Ultra-Wide Angle, filmCamera filters, Night Mode, Portrait Mode, Macro Mode, HDR",
      "frontVideoRecording": "1080p @ 30fps, 720p @ 30fps with filmCamera filters",
      "wirelessCharging": "Not supported (18W wired Type-C)",
      "wifiBluetooth": "Wi-Fi 802.11 a/b/g/n/ac (2.4GHz & 5GHz dual-band), Bluetooth 5.3, GPS/GLONASS/Galileo/BDS, IR Blaster, FM Radio",
      "specialHardware": "Premium glass back panel, 8.17mm slim, 90Hz FHD+ DotDisplay, IR Blaster, IP53 rating, 1217 super linear speaker",
      "biometricsAudio": "Side-Mounted Fingerprint Sensor, AI Face Unlock, 1217 Super Linear Speaker, 3.5mm headphone jack"
    },
    "releaseDate": "June 2023",
    "tags": [
      "budget",
      "xiaomi",
      "redmi",
      "glass-back",
      "ultra-wide-camera",
      "90hz-fhd",
      "ip53",
      "trending",
      "under-40k"
    ],
    "metaTitle": "Xiaomi Redmi 12 Price in Pakistan & Detailed Specs | Pak Mobile Arena",
    "metaDescription": "Xiaomi Redmi 12 price in Pakistan is Rs. 34,999. Featuring premium glass back, 50MP triple camera with 120° ultra-wide, 90Hz FHD+ screen, IP53 rating and PTA tax rates."
  },
  {
    "id": "oppo-a7-pro",
    "name": "Oppo A7 Pro",
    "brand": "Oppo",
    "model": "A7 Pro 5G (8GB/128GB)",
    "pricePKR": 139999,
    "officialPricePKR": 139999,
    "marketPriceRangePKR": {
      "min": 135999,
      "max": 143999
    },
    "variants": [
      {
        "id": "a7-pro-8-128",
        "name": "8GB / 128GB",
        "ram": "8 GB LPDDR4X",
        "storage": "128 GB (UFS 2.2, microSDXC supported)",
        "pricePKR": 139999,
        "officialPricePKR": 139999,
        "marketPriceRangePKR": {
          "min": 135999,
          "max": 143999
        }
      },
      {
        "id": "a7-pro-8-256",
        "name": "8GB / 256GB",
        "ram": "8 GB LPDDR4X",
        "storage": "256 GB (UFS 2.2, microSDXC supported)",
        "pricePKR": 159999,
        "officialPricePKR": 159999,
        "marketPriceRangePKR": {
          "min": 154999,
          "max": 164999
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 30204,
      "cnicTaxPKR": 32665,
      "status": "Official PTA Approved",
      "isLocallyAssembled": false
    },
    "ptaPassportTax": 30204,
    "ptaCnicTax": 32665,
    "isLocallyAssembled": false,
    "releaseDate": "November 2026",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/phones/oppo-a7-pro-5g-pakistan-priceoye-41bw2-500x500.webp",
    "tags": [
      "5g",
      "battery",
      "camera"
    ],
    "specs": {
      "display": "6.57\" Flexible AMOLED, FHD+ 2372 x 1080 pixels, 120Hz Adaptive Refresh Rate, 1400 nits HBM Peak Brightness, 100% DCI-P3, Crystal Guard protection",
      "refreshRate": "120Hz Flexible AMOLED",
      "processor": "MediaTek Dimensity 6360 Max (6nm) Octa-Core (2x2.4 GHz Cortex-A76 & 6x2.0 GHz Cortex-A55) with Mali-G57 MC2 GPU",
      "ram": "8 GB LPDDR4X",
      "storage": "128 GB / 256 GB (UFS 2.2, microSDXC supported)",
      "mainCamera": "50MP Main (f/1.9, PDAF, OIS) + 2MP Monochrome (f/2.4) with LED flash, HDR, panorama",
      "selfieCamera": "50MP Ultra-Wide Front Camera (f/2.1, 100° FOV, AF)",
      "battery": "8000 mAh Si/C Li-Ion (rated 7820 mAh)",
      "charging": "45W SUPERVOOC wired (45W UFCS/PPS, 13.5W PD), 10W reverse wired",
      "os": "Android 16 with ColorOS 16.0",
      "network": "5G Dual SIM (Nano-SIM, dual stand-by), 4G LTE, eSIM not supported",
      "resolution": "FHD+ AMOLED (2372 x 1080 pixels), ~397 ppi",
      "peakBrightness": "1400 nits HBM, 800 nits typical",
      "hdrSupport": "Not specified",
      "dimensions": "159.08 x 75.81 x 8.80 mm, 205g",
      "buildMaterials": "Glass front, plastic frame, plastic back",
      "simSlot": "Dual Nano-SIM + microSDXC (eSIM not supported)",
      "waterResistance": "IP68/IP69K dust and water resistant (up to 1.5m for 30 mins)",
      "stabilization": "OIS on 50MP main sensor + gyro-EIS",
      "videoRecording": "2.5K @ 30fps (via OTA), 1080p @ 30/60fps with gyro-EIS",
      "opticsFeatures": "50MP main with PDAF, 2MP monochrome, Night, Portrait, Underwater mode, dual-view video",
      "frontVideoRecording": "2.5K @ 30fps (via OTA), 1080p @ 30fps",
      "wirelessCharging": "Not supported (45W wired SUPERVOOC)",
      "wifiBluetooth": "Wi-Fi 5 (802.11ac dual-band), Bluetooth 5.4, NFC",
      "specialHardware": "Infrared port, under-display optical fingerprint, face recognition",
      "biometricsAudio": "Under-display optical fingerprint scanner, face recognition, loudspeaker (3.5mm jack: No)"
    },
    "colors": [
      "Shine Titanium",
      "Surfing Blue"
    ],
    "images": [
      "/images/phones/oppo-a7-pro-5g-pakistan-priceoye-41bw2-500x500.webp"
    ],
    "price": 139999,
    "metaTitle": "Oppo A7 Pro Price in Pakistan & Specs",
    "metaDescription": "Official Oppo A7 Pro price in Pakistan starts at Rs. 139,999. Check full specifications (8 GB, 128 GB built-in, 50MP main with OIS, 8000 mAh battery), Official PTA Approved rates (Passport Tax: Rs. 30,204 / CNIC Tax: Rs. 32,665), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "motorola-edge-70-pro",
    "name": "Motorola Edge 70 Pro",
    "brand": "Motorola",
    "model": "Edge 70 Pro (12GB/512GB)",
    "pricePKR": 169749,
    "officialPricePKR": 174999,
    "marketPriceRangePKR": {
      "min": 164999,
      "max": 174999
    },
    "variants": [
      {
        "id": "edge-70-pro-12-512",
        "name": "12GB / 512GB",
        "ram": "12 GB LPDDR5X",
        "storage": "512 GB (UFS 4.1, no card slot)",
        "pricePKR": 169749,
        "officialPricePKR": 174999,
        "marketPriceRangePKR": {
          "min": 164999,
          "max": 174999
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 45000,
      "cnicTaxPKR": 54000,
      "status": "Official PTA Approved",
      "isLocallyAssembled": false
    },
    "ptaPassportTax": 45000,
    "ptaCnicTax": 54000,
    "isLocallyAssembled": false,
    "releaseDate": "November 2026",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/phones/motorola-edge-70-pro-pakistan-priceoye-qhfj0-500x500.webp",
    "tags": [
      "flagship",
      "5g",
      "camera"
    ],
    "specs": {
      "display": "6.78\" Extreme AMOLED, 1.5K 1272 x 2772 pixels, 144Hz Refresh Rate, 5200 nits Peak Brightness, HDR, Corning Gorilla Glass 7i, Pantone Validated",
      "refreshRate": "144Hz Extreme AMOLED",
      "processor": "MediaTek Dimensity 8500 Extreme (4nm) Octa-Core (1x3.4 GHz + 3x3.2 GHz + 4x2.2 GHz Cortex-A725) with Mali-G720 MC8 GPU",
      "ram": "12 GB LPDDR5X",
      "storage": "512 GB (UFS 4.1, no card slot)",
      "mainCamera": "50MP Main Sony LYTIA 710 (f/1.8, PDAF, OIS) + 50MP Periscope Telephoto (f/2.5, 3.5x optical zoom, OIS) + 50MP Ultra-Wide (f/2.0, 122°, macro) with LED flash, HDR, panorama, 50x Super Zoom Pro",
      "selfieCamera": "50MP Front Camera (f/1.9, PDAF, Quad Pixel)",
      "battery": "6500 mAh Si/C Li-Ion (rated 6300 mAh)",
      "charging": "90W TurboPower wired (charger sold separately), 15W wireless (region-dependent), 10W reverse wireless",
      "os": "Android 16 with Hello UI and moto ai (3 major Android upgrades)",
      "network": "5G Dual SIM (Nano-SIM + eSIM / Nano-SIM + Nano-SIM, variant-dependent)",
      "resolution": "1.5K Extreme AMOLED (1272 x 2772 pixels), ~450 ppi",
      "peakBrightness": "5200 nits peak, 1800 nits HBM",
      "hdrSupport": "HDR10+, Pantone Validated display",
      "dimensions": "162.7 x 75.6 x 7.2 mm, 183g",
      "buildMaterials": "Corning Gorilla Glass 7i front, plastic frame, silicone polymer (eco-leather) back",
      "simSlot": "Nano-SIM + eSIM / Nano-SIM + Nano-SIM (variant-dependent)",
      "waterResistance": "IP68/IP69 dust and water resistant, MIL-STD-810H compliant",
      "stabilization": "OIS on main and periscope telephoto + gyro-EIS",
      "videoRecording": "4K @ 30/60/120fps, 1080p @ 30/60/120/240fps with gyro-EIS, HDR10+",
      "opticsFeatures": "50MP Sony LYTIA 710 main, 50MP periscope 3.5x optical zoom, 50MP ultrawide 122° macro, 50x Super Zoom Pro (AI), Pantone Validated colour",
      "frontVideoRecording": "4K @ 30fps, 1080p @ 30/120fps",
      "wirelessCharging": "15W wireless (region-dependent), 10W reverse wireless",
      "wifiBluetooth": "Wi-Fi 7 (802.11be tri-band), Bluetooth 5.4, NFC",
      "specialHardware": "MIL-STD-810H, Smart Connect, moto ai, vapour chamber cooling, Pantone Validated display",
      "biometricsAudio": "Under-display optical fingerprint scanner, stereo speakers with Dolby Atmos (3.5mm jack: No)"
    },
    "colors": [
      "Pantone Titan",
      "Pantone Zinfandel",
      "Pantone Chicory Coffee",
      "Pantone Lily White"
    ],
    "images": [
      "/images/phones/motorola-edge-70-pro-pakistan-priceoye-qhfj0-500x500.webp"
    ],
    "price": 169749,
    "metaTitle": "Motorola Edge 70 Pro Price in Pakistan & Specs",
    "metaDescription": "Official Motorola Edge 70 Pro price in Pakistan starts at Rs. 174,999. Check full specifications (12 GB, 512 GB built-in, 50MP triple camera with 3.5x periscope zoom, 6500 mAh battery), Official PTA Approved rates (Passport Tax: Rs. 45,000 / CNIC Tax: Rs. 54,000), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "samsung-galaxy-a08",
    "name": "Samsung Galaxy A08",
    "brand": "Samsung",
    "model": "Galaxy A08 (4GB/64GB)",
    "pricePKR": 55999,
    "officialPricePKR": 55999,
    "marketPriceRangePKR": {
      "min": 53999,
      "max": 57999
    },
    "variants": [
      {
        "id": "a08-4-64",
        "name": "4GB / 64GB",
        "ram": "4 GB",
        "storage": "64 GB (microSDXC dedicated slot up to 2TB)",
        "pricePKR": 55999,
        "officialPricePKR": 55999,
        "marketPriceRangePKR": {
          "min": 53999,
          "max": 57999
        }
      },
      {
        "id": "a08-4-128",
        "name": "4GB / 128GB",
        "ram": "4 GB",
        "storage": "128 GB (microSDXC dedicated slot up to 2TB)",
        "pricePKR": 67999,
        "officialPricePKR": 67999,
        "marketPriceRangePKR": {
          "min": 65999,
          "max": 69999
        }
      },
      {
        "id": "a08-6-128",
        "name": "6GB / 128GB",
        "ram": "6 GB",
        "storage": "128 GB (microSDXC dedicated slot up to 2TB)",
        "pricePKR": 78999,
        "officialPricePKR": 78999,
        "marketPriceRangePKR": {
          "min": 76999,
          "max": 80999
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 9580,
      "cnicTaxPKR": 11560,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 9580,
    "ptaCnicTax": 11560,
    "isLocallyAssembled": true,
    "releaseDate": "November 2026",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/phones/samsung-galaxy-a08-pakistan-priceoye-wb3os-500x500.webp",
    "tags": [
      "budget",
      "battery"
    ],
    "specs": {
      "display": "6.7\" PLS LCD, HD+ 720 x 1600 pixels, 90Hz Refresh Rate, Infinity-U notch",
      "refreshRate": "90Hz PLS LCD",
      "processor": "MediaTek Helio G99+ (6nm) Octa-Core (2x2.2 GHz Cortex-A76 & 6x2.0 GHz Cortex-A55) with Mali-G57 MC2 GPU",
      "ram": "4 GB / 6 GB",
      "storage": "64 GB / 128 GB (microSDXC dedicated slot up to 2TB)",
      "mainCamera": "50MP Main (f/1.8, PDAF) + 2MP Depth (f/2.4) with LED flash, digital zoom up to 10x",
      "selfieCamera": "8MP Front Camera (f/2.0)",
      "battery": "6000 mAh Li-Ion (rated minimum 5830 mAh)",
      "charging": "25W wired fast charging",
      "os": "Android 17 with One UI 9 (6 major OS upgrades & 6 years security updates)",
      "network": "4G LTE Dual SIM (Nano-SIM, dual stand-by), no 5G",
      "resolution": "HD+ PLS LCD (1600 x 720 pixels), 20:9 ratio (~262 ppi)",
      "peakBrightness": "Not specified",
      "hdrSupport": "Not specified",
      "dimensions": "167.4 x 77.4 x 8.0 mm, 197g",
      "buildMaterials": "Glass front, plastic back, plastic frame",
      "simSlot": "Dual Nano-SIM with dedicated microSD slot (SIM 1 + SIM 2 + MicroSD)",
      "waterResistance": "IP64 dust and splash resistant",
      "stabilization": "No OIS (Samsung official); EIS not specified",
      "videoRecording": "1080p @ 30fps, slow motion 120fps @ HD",
      "opticsFeatures": "50MP main with PDAF, 2MP depth sensor, LED flash",
      "frontVideoRecording": "1080p @ 30fps",
      "wirelessCharging": "Not supported (25W wired charging)",
      "wifiBluetooth": "Wi-Fi 5 (802.11ac dual-band), Bluetooth 5.3, USB Type-C 2.0",
      "specialHardware": "Samsung Knox Vault, Circle to Search, RAM Plus",
      "biometricsAudio": "Side-mounted fingerprint scanner, mono loudspeaker, 3.5mm headphone jack"
    },
    "colors": [
      "Dark Blue",
      "Silver",
      "Green"
    ],
    "images": [
      "/images/phones/samsung-galaxy-a08-pakistan-priceoye-wb3os-500x500.webp"
    ],
    "price": 55999,
    "metaTitle": "Samsung Galaxy A08 Price in Pakistan & Specs",
    "metaDescription": "Official Samsung Galaxy A08 price in Pakistan starts at Rs. 55,999. Check full specifications (4 GB, 64 GB built-in, 50MP main camera, 6000 mAh battery), Official PTA Approved rates (Passport Tax: Rs. 9,580 / CNIC Tax: Rs. 11,560), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "samsung-galaxy-a18",
    "name": "Samsung Galaxy A18",
    "brand": "Samsung",
    "model": "Galaxy A18 (8GB/128GB)",
    "pricePKR": 99999,
    "officialPricePKR": 99999,
    "marketPriceRangePKR": {
      "min": 96999,
      "max": 102999
    },
    "variants": [
      {
        "id": "a18-8-128",
        "name": "8GB / 128GB",
        "ram": "8 GB",
        "storage": "128 GB (microSDXC up to 2TB via hybrid slot)",
        "pricePKR": 99999,
        "officialPricePKR": 99999,
        "marketPriceRangePKR": {
          "min": 96999,
          "max": 102999
        }
      },
      {
        "id": "a18-8-256",
        "name": "8GB / 256GB",
        "ram": "8 GB",
        "storage": "256 GB (microSDXC up to 2TB via hybrid slot)",
        "pricePKR": 122500,
        "officialPricePKR": 122500,
        "marketPriceRangePKR": {
          "min": 118999,
          "max": 125999
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 12500,
      "cnicTaxPKR": 14500,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 12500,
    "ptaCnicTax": 14500,
    "isLocallyAssembled": true,
    "releaseDate": "November 2026",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/phones/samsung-galaxy-a18-pakistan-priceoye-iy9xk-500x500.webp",
    "tags": [
      "trending",
      "camera"
    ],
    "specs": {
      "display": "6.7\" Super AMOLED, FHD+ 1080 x 2340 pixels, 90Hz Refresh Rate, 800 nits HBM, Corning Gorilla Glass 3, Infinity-U notch",
      "refreshRate": "90Hz Super AMOLED",
      "processor": "Samsung Exynos 1610 (5nm) Octa-Core (2x2.4 GHz Cortex-A7X & 6x2.0 GHz Cortex-A55) with Mali-G68 GPU",
      "ram": "8 GB",
      "storage": "128 GB / 256 GB (microSDXC up to 2TB via hybrid slot)",
      "mainCamera": "50MP Main (f/1.8, PDAF) + 5MP Ultra-Wide (f/2.2) + 2MP Macro (f/2.4) with LED flash, panorama, photo HDR",
      "selfieCamera": "13MP Front Camera (f/2.0)",
      "battery": "5000 mAh Li-Po",
      "charging": "25W wired fast charging (50% in 30 mins)",
      "os": "Android 17 with One UI 9 (6 major OS upgrades & 6 years security updates)",
      "network": "4G LTE Dual SIM (Nano-SIM, dual stand-by), no 5G on Pakistan 4G variant",
      "resolution": "FHD+ Super AMOLED (2340 x 1080 pixels), 19.5:9 ratio (~385 ppi)",
      "peakBrightness": "800 nits HBM",
      "hdrSupport": "Not specified",
      "dimensions": "164.4 x 77.9 x 7.7 mm, 196g",
      "buildMaterials": "Glass front (Corning Gorilla Glass 3), plastic back, plastic frame",
      "simSlot": "Hybrid Dual SIM (Nano-SIM, dual stand-by, shares slot with microSD)",
      "waterResistance": "IP64 dust and splash resistant",
      "stabilization": "No OIS (Samsung official); gyro-EIS on video",
      "videoRecording": "1080p @ 30fps, slow motion 120fps @ HD",
      "opticsFeatures": "50MP main with PDAF, 5MP ultra-wide, 2MP macro, LED flash, panorama, photo HDR, gyro-EIS video",
      "frontVideoRecording": "1080p @ 30fps",
      "wirelessCharging": "Not supported (25W wired charging)",
      "wifiBluetooth": "Wi-Fi 5 (802.11ac dual-band), Bluetooth 5.3, NFC, USB Type-C 2.0",
      "specialHardware": "Samsung Knox Vault, Circle to Search, RAM Plus",
      "biometricsAudio": "Side-mounted fingerprint scanner, mono loudspeaker (3.5mm jack: No)"
    },
    "colors": [
      "Black",
      "Silver",
      "Light Blue"
    ],
    "images": [
      "/images/phones/samsung-galaxy-a18-pakistan-priceoye-iy9xk-500x500.webp"
    ],
    "price": 95995,
    "metaTitle": "Samsung Galaxy A18 Price in Pakistan & Specs",
    "metaDescription": "Official Samsung Galaxy A18 price in Pakistan starts at Rs. 99,999. Check full specifications (8 GB, 128 GB built-in, 50MP triple camera, 5000 mAh battery), Official PTA Approved rates (Passport Tax: Rs. 12,500 / CNIC Tax: Rs. 14,500), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "honor-x9e-pro",
    "name": "Honor X9e Pro",
    "brand": "Honor",
    "model": "X9e Pro 5G (8GB/256GB)",
    "pricePKR": 119999,
    "officialPricePKR": 119999,
    "marketPriceRangePKR": {
      "min": 115999,
      "max": 123999
    },
    "variants": [
      {
        "id": "x9e-pro-8-256",
        "name": "8GB / 256GB",
        "ram": "8 GB (RAM expansion up to 24GB virtual)",
        "storage": "256 GB built-in (no microSD slot)",
        "pricePKR": 119999,
        "officialPricePKR": 119999,
        "marketPriceRangePKR": {
          "min": 115999,
          "max": 123999
        }
      },
      {
        "id": "x9e-pro-12-256",
        "name": "12GB / 256GB",
        "ram": "12 GB (RAM expansion up to 24GB virtual)",
        "storage": "256 GB built-in (no microSD slot)",
        "pricePKR": 154999,
        "officialPricePKR": 154999,
        "marketPriceRangePKR": {
          "min": 149999,
          "max": 159999
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 44985,
      "cnicTaxPKR": 50605,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 44985,
    "ptaCnicTax": 50605,
    "isLocallyAssembled": true,
    "releaseDate": "November 2026",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/phones/honor-x9e-pro-pakistan-priceoye-phlpr-500x500.webp",
    "tags": [
      "5g",
      "battery",
      "camera"
    ],
    "specs": {
      "display": "6.8\" LTPS AMOLED, 1.5K 2788 x 1280 pixels, 120Hz Adaptive Refresh Rate, 10000 nits Peak Brightness, 1 billion colours, 100% DCI-P3, Corning Gorilla Glass Victus 2",
      "refreshRate": "120Hz LTPS AMOLED",
      "processor": "Qualcomm Snapdragon 6 Gen 5 (4nm) Octa-Core (4x2.6 GHz Cortex-A78 & 4x2.0 GHz Cortex-A55) with Adreno 812 GPU",
      "ram": "8 GB / 12 GB (RAM expansion up to 24GB virtual)",
      "storage": "256 GB built-in (no microSD slot)",
      "mainCamera": "108MP Main (f/1.75, PDAF, OIS + EIS) + 5MP Ultra-Wide (f/2.2) with LED flash, panorama, HDR",
      "selfieCamera": "16MP Front Camera (f/2.45)",
      "battery": "11000 mAh Silicon-Carbon (rated 10510 mAh)",
      "charging": "80W HONOR SuperCharge wired, 27W reverse wired charging",
      "os": "Android 16 with MagicOS 10",
      "network": "5G Dual SIM (Nano-SIM, dual stand-by)",
      "resolution": "1.5K LTPS AMOLED (2788 x 1280 pixels), 19.5:9 ratio (~451 ppi)",
      "peakBrightness": "10000 nits peak, 2000 nits HBM, 800 nits typical",
      "hdrSupport": "HDR support, 1 billion colours, 100% DCI-P3",
      "dimensions": "162.2 x 77 x 8.08 mm, 203g",
      "buildMaterials": "Glass front (Corning Gorilla Glass Victus 2), plastic frame, plastic or silicone polymer (eco leather) back",
      "simSlot": "Dual Nano-SIM (no microSD slot)",
      "waterResistance": "IP66 + IP68 + IP69 + IP69K dust and water resistant, SGS 5-star drop resistance",
      "stabilization": "OIS + EIS (CIPA 6.0 level)",
      "videoRecording": "4K, 1080p (fps not specified)",
      "opticsFeatures": "108MP HIGH-RES mode, AI Image, underwater camera mode",
      "frontVideoRecording": "1080p @ 30fps",
      "wirelessCharging": "Not specified",
      "wifiBluetooth": "Wi-Fi 6e (802.11ax tri-band), Bluetooth 6.0, NFC, infrared port",
      "specialHardware": "SGS 5-star drop/crush certification, underwater mode, AI FreeGrip, IR blaster, NFC",
      "biometricsAudio": "Under-display optical fingerprint scanner, stereo speakers (3.5mm jack: No)"
    },
    "colors": [
      "Deep Purple",
      "Reddish Brown",
      "Dawn Gold",
      "Midnight Black"
    ],
    "images": [
      "/images/phones/honor-x9e-pro-pakistan-priceoye-phlpr-500x500.webp"
    ],
    "price": 119999,
    "metaTitle": "Honor X9e Pro Price in Pakistan & Specs",
    "metaDescription": "Official Honor X9e Pro price in Pakistan starts at Rs. 119,999. Check full specifications (8 GB, 256 GB built-in, 108MP main with OIS, 11000 mAh battery), Official PTA Approved rates (Passport Tax: Rs. 44,985 / CNIC Tax: Rs. 50,605), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "motorola-moto-g47",
    "name": "Motorola Moto G47",
    "brand": "Motorola",
    "model": "Moto G47 5G (8GB/128GB)",
    "pricePKR": 72495,
    "officialPricePKR": 75999,
    "marketPriceRangePKR": {
      "min": 69999,
      "max": 74999
    },
    "variants": [
      {
        "id": "g47-8-128",
        "name": "8GB / 128GB",
        "ram": "8 GB LPDDR4X (+ up to 16GB virtual RAM Boost)",
        "storage": "128 GB (UFS 2.2, microSDXC up to 1TB)",
        "pricePKR": 72495,
        "officialPricePKR": 75999,
        "marketPriceRangePKR": {
          "min": 69999,
          "max": 74999
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 9580,
      "cnicTaxPKR": 11560,
      "status": "Official PTA Approved",
      "isLocallyAssembled": false
    },
    "ptaPassportTax": 9580,
    "ptaCnicTax": 11560,
    "isLocallyAssembled": false,
    "releaseDate": "November 2026",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/phones/motorola-moto-g47-5g-pakistan-priceoye-6e9fg-500x500.webp",
    "tags": [
      "5g",
      "camera",
      "battery"
    ],
    "specs": {
      "display": "6.67\" IPS LCD, HD+ 720 x 1604 pixels, 120Hz Refresh Rate, 1050 nits (HBM), Corning Gorilla Glass 7i, Water Touch support",
      "refreshRate": "120Hz IPS LCD",
      "processor": "MediaTek Dimensity 6300 (6nm) Octa-Core (2x2.4 GHz Cortex-A76 & 6x2.0 GHz Cortex-A55) with Mali-G57 MC2 GPU",
      "ram": "8 GB LPDDR4X (+ up to 16GB virtual RAM Boost)",
      "storage": "128 GB (UFS 2.2, microSDXC up to 1TB)",
      "mainCamera": "108MP Main (f/1.7, PDAF, 3x lossless zoom) + 2MP Macro (f/2.4) with LED flash, HDR, panorama",
      "selfieCamera": "8MP Front Camera (f/2.0)",
      "battery": "5200 mAh (rated 5100 mAh)",
      "charging": "20W TurboPower wired, 6W reverse wired",
      "os": "Android 16 with Hello UI",
      "network": "5G Dual SIM (Nano-SIM, dual stand-by)",
      "resolution": "HD+ IPS LCD (1604 x 720 pixels), 20:9 ratio (~264 ppi)",
      "peakBrightness": "1050 nits (HBM)",
      "hdrSupport": "Not specified",
      "dimensions": "166.23 x 76.50 x 7.85 mm, 191g",
      "buildMaterials": "Glass front (Corning Gorilla Glass 7i), plastic frame, silicone polymer (eco leather) back",
      "simSlot": "Dual Nano-SIM + microSDXC",
      "waterResistance": "IP64 dust and splash resistant, MIL-STD-810H compliant",
      "stabilization": "Not specified",
      "videoRecording": "1440p @ 30fps, 1080p @ 30/60fps",
      "opticsFeatures": "108MP main with 3x lossless zoom, Macro Vision, 2-in-1 light sensor, AI imaging",
      "frontVideoRecording": "1440p @ 30fps, 1080p @ 30/60fps",
      "wirelessCharging": "Not specified",
      "wifiBluetooth": "Wi-Fi 5 (802.11ac dual-band), Bluetooth 5.4, NFC, FM radio",
      "specialHardware": "MIL-STD-810H durability, Water Touch display, Dolby Atmos, Circle to Search, Gemini AI, 3.5mm headphone jack",
      "biometricsAudio": "Side-mounted fingerprint scanner, stereo speakers with Dolby Atmos, 3.5mm headphone jack"
    },
    "colors": [
      "PANTONE Impenetrable",
      "PANTONE Nautical Blue",
      "PANTONE Fuchsia Red"
    ],
    "images": [
      "/images/phones/motorola-moto-g47-5g-pakistan-priceoye-6e9fg-500x500.webp"
    ],
    "price": 72495,
    "metaTitle": "Motorola Moto G47 Price in Pakistan & Specs",
    "metaDescription": "Official Motorola Moto G47 price in Pakistan starts at Rs. 75,999. Check full specifications (8 GB, 128 GB built-in, 108MP main camera, 5200 mAh battery), Official PTA Approved rates (Passport Tax: Rs. 9,580 / CNIC Tax: Rs. 11,560), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "nubia-neo-5-max",
    "name": "nubia Neo 5 Max",
    "brand": "nubia",
    "model": "Neo 5 Max PadPhone 5G (8GB/256GB)",
    "pricePKR": 90495,
    "officialPricePKR": 99999,
    "marketPriceRangePKR": {
      "min": 87999,
      "max": 92999
    },
    "variants": [
      {
        "id": "neo-5-max-8-256",
        "name": "8GB / 256GB",
        "ram": "8 GB LPDDR5X (+ up to 12GB Dynamic RAM)",
        "storage": "256 GB (UFS 2.2, no card slot)",
        "pricePKR": 90495,
        "officialPricePKR": 99999,
        "marketPriceRangePKR": {
          "min": 87999,
          "max": 92999
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 68900,
      "cnicTaxPKR": 84200,
      "status": "Official PTA Approved",
      "isLocallyAssembled": false
    },
    "ptaPassportTax": 68900,
    "ptaCnicTax": 84200,
    "isLocallyAssembled": false,
    "releaseDate": "November 2026",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/phones/zte-nubia-neo-5-max-pakistan-priceoye-91j6c-500x500.webp",
    "tags": [
      "gaming",
      "5g",
      "battery"
    ],
    "specs": {
      "display": "7.5\" IPS LCD, 1.5K 1280 x 2772 pixels, 120Hz Refresh Rate, 1000 nits Peak Brightness, SGS hardware-level eye care",
      "refreshRate": "120Hz IPS LCD (up to 144Hz in supported games)",
      "processor": "MediaTek Dimensity 7100 (6nm) Octa-Core (4x2.4 GHz Cortex-A78 & 4x2.0 GHz Cortex-A55) with Mali-G610 MC2 GPU",
      "ram": "8 GB LPDDR5X (+ up to 12GB Dynamic RAM)",
      "storage": "256 GB (UFS 2.2, no card slot)",
      "mainCamera": "50MP Main (f/1.8, PDAF) + 2MP Depth with LED flash, HDR, panorama",
      "selfieCamera": "16MP Front Camera (f/2.0)",
      "battery": "7100 mAh dual-cell",
      "charging": "45W wired (PD, 100% in ~70 mins), bypass charging, 10W reverse charging",
      "os": "Android 16 with MyOS 16, Game Space 5.0",
      "network": "5G Dual SIM (Nano-SIM, dual stand-by)",
      "resolution": "1.5K IPS LCD (2772 x 1280 pixels), 19.5:9 ratio (~407 ppi)",
      "peakBrightness": "1000 nits",
      "hdrSupport": "Not specified",
      "dimensions": "180.9 x 88.4 x 8.0 mm, 245g",
      "buildMaterials": "Glass front, cyber-mecha polycarbonate back, composite frame",
      "simSlot": "Dual Nano-SIM (no card slot)",
      "waterResistance": "IP64 dust and splash resistant",
      "stabilization": "Not specified",
      "videoRecording": "1080p @ 30fps",
      "opticsFeatures": "50MP main with PDAF, 2MP depth sensor, LED flash, HDR, panorama",
      "frontVideoRecording": "1080p @ 30fps",
      "wirelessCharging": "Not specified",
      "wifiBluetooth": "Wi-Fi (802.11 a/b/g/n/ac dual-band), Bluetooth 5.2, NFC",
      "specialHardware": "990Hz Neo Triggers 5.0 shoulder triggers, RGB light, dual-layer VC cooling, Z-axis linear motor, AI Copilot Demi 2.0",
      "biometricsAudio": "Side-mounted fingerprint scanner, stereo speakers with Dolby Atmos (3.5mm jack: No)"
    },
    "colors": [
      "Shadow Black",
      "Titanium Gold",
      "Cyber Silver"
    ],
    "images": [
      "/images/phones/zte-nubia-neo-5-max-pakistan-priceoye-91j6c-500x500.webp"
    ],
    "price": 99999,
    "metaTitle": "nubia Neo 5 Max Price in Pakistan & Specs",
    "metaDescription": "Official nubia Neo 5 Max price in Pakistan starts at Rs. 99,999. Check full specifications (8 GB, 256 GB built-in, 50MP main camera, 7100 mAh battery), Official PTA Approved rates (Passport Tax: Rs. 68,900 / CNIC Tax: Rs. 84,200), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "nubia-neo-5-pro",
    "name": "nubia Neo 5 Pro",
    "brand": "nubia",
    "model": "Neo 5 Pro 5G (12GB/256GB)",
    "pricePKR": 108495,
    "officialPricePKR": 119999,
    "marketPriceRangePKR": {
      "min": 108495,
      "max": 144999
    },
    "variants": [
      {
        "id": "neo-5-pro-12-256",
        "name": "12GB / 256GB",
        "ram": "12 GB",
        "storage": "256 GB (no card slot)",
        "pricePKR": 108495,
        "officialPricePKR": 119999,
        "marketPriceRangePKR": {
          "min": 108495,
          "max": 144999
        }
      }
    ],
    "ptaTax": {
      "passportTaxPKR": 68900,
      "cnicTaxPKR": 84200,
      "status": "Official PTA Approved",
      "isLocallyAssembled": false
    },
    "ptaPassportTax": 68900,
    "ptaCnicTax": 84200,
    "isLocallyAssembled": false,
    "releaseDate": "November 2026",
    "rating": 0,
    "reviewCount": 0,
    "image": "/images/phones/zte-nubia-neo-5-pro-pakistan-priceoye-5jgtl-500x500.webp",
    "tags": [
      "gaming",
      "5g"
    ],
    "specs": {
      "display": "6.8\" OLED/AMOLED, FHD+ 1080 x 2392 pixels, 120Hz Refresh Rate, 1300 nits Peak Brightness",
      "refreshRate": "120Hz OLED",
      "processor": "Unisoc T9100 (6nm) Octa-Core (1x2.7 GHz Cortex-A76 + 3x2.3 GHz Cortex-A76 + 4x2.1 GHz Cortex-A55) with Mali-G57 MP4 GPU",
      "ram": "12 GB",
      "storage": "256 GB (no card slot)",
      "mainCamera": "50MP Main (PDAF) + 2MP Depth with LED flash, HDR, panorama",
      "selfieCamera": "16MP Front Camera",
      "battery": "6000 mAh",
      "charging": "80W wired, bypass charging",
      "os": "Android 16 with MyOS 16",
      "network": "5G Dual SIM (Nano-SIM + eSIM / Nano-SIM + Nano-SIM, variant-dependent)",
      "resolution": "FHD+ OLED (2392 x 1080 pixels), 20:9 ratio (~387 ppi)",
      "peakBrightness": "1300 nits (single source)",
      "hdrSupport": "Not specified",
      "dimensions": "166.1 x 78.8 x 8.5 mm, 210g",
      "buildMaterials": "Not specified",
      "simSlot": "Nano-SIM + eSIM / Nano-SIM + Nano-SIM (variant-dependent)",
      "waterResistance": "IP64 dust and splash resistant",
      "stabilization": "Not specified",
      "videoRecording": "4K @ 30fps, 1080p @ 30fps",
      "opticsFeatures": "50MP main with PDAF, 2MP depth sensor, LED flash, HDR, panorama",
      "frontVideoRecording": "1080p @ 30fps",
      "wirelessCharging": "Not specified",
      "wifiBluetooth": "Wi-Fi (802.11 a/b/g/n/ac dual-band), Bluetooth 5.2, NFC",
      "specialHardware": "550Hz Neo Triggers 5.0 shoulder triggers, RGB light, large cooling area",
      "biometricsAudio": "Under-display optical fingerprint scanner, stereo speakers, 3.5mm jack: Not specified"
    },
    "colors": [
      "Black"
    ],
    "images": [
      "/images/phones/zte-nubia-neo-5-pro-pakistan-priceoye-5jgtl-500x500.webp"
    ],
    "price": 108495,
    "metaTitle": "nubia Neo 5 Pro Price in Pakistan & Specs",
    "metaDescription": "Official nubia Neo 5 Pro price in Pakistan starts at Rs. 119,999. Check full specifications (12 GB, 256 GB built-in, 50MP main camera, 6000 mAh battery), Official PTA Approved rates (Passport Tax: Rs. 68,900 / CNIC Tax: Rs. 84,200), and real-time market prices across Karachi, Lahore, Islamabad, and nationwide."
  },
  {
    "id": "samsung-galaxy-s24",
    "name": "Samsung Galaxy S24",
    "brand": "Samsung",
    "model": "Galaxy S24 (8GB/128GB)",
    "pricePKR": 207999,
    "price": 207999,
    "officialPricePKR": 269999,
    "marketPriceRangePKR": {
      "min": 204999,
      "max": 215000
    },
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 125000,
      "cnicTaxPKR": 152000,
      "status": "Official PTA Approved",
      "isLocallyAssembled": false
    },
    "ptaPassportTax": 125000,
    "ptaCnicTax": 152000,
    "isLocallyAssembled": false,
    "releaseDate": "January 2024",
    "image": "/images/phones/samsung-galaxy-s24-onyx-black.webp",
    "tags": [
      "flagship",
      "compact",
      "camera",
      "trending"
    ],
    "specs": {
      "display": "6.2\" Dynamic AMOLED 2X, FHD+ (2340 x 1080), 1-120Hz LTPO Adaptive Refresh Rate, HDR10+, 2600 nits Peak Brightness, Corning Gorilla Glass Victus 2",
      "refreshRate": "120Hz Dynamic LTPO AMOLED 2X",
      "processor": "Samsung Exynos 2400 (4nm) Deca-Core (1x3.2 GHz Cortex-X4 & 2x2.9 GHz Cortex-A720 & 3x2.6 GHz Cortex-A720 & 4x1.95 GHz Cortex-A520) with Xclipse 940 GPU",
      "ram": "8GB LPDDR5X (+ 8GB RAM Plus)",
      "storage": "128GB / 256GB UFS 4.0 High-Speed Internal Storage",
      "mainCamera": "50MP Wide (f/1.8, 24mm, Dual Pixel PDAF, OIS) + 10MP Telephoto (3x Optical Zoom, f/2.4, OIS) + 12MP Ultra-Wide (120˚ FOV, f/2.2)",
      "selfieCamera": "12MP Dual Pixel Front Camera (f/2.2, 26mm, Dual Pixel PDAF, 4K@60fps UHD)",
      "battery": "4000 mAh Li-Ion Intelligent All-Day Battery",
      "charging": "25W Super Fast Charging (50% in 30 mins) + 15W Fast Wireless Charging 2.0 + 4.5W Wireless PowerShare",
      "os": "Android 14 with One UI 6.1 (Guaranteed 7 Major Android OS Upgrades & 7 Years Security Updates, Galaxy AI Suite)",
      "network": "5G Dual SIM (Nano-SIM and eSIM, dual stand-by), IP68 Dust/Water Resistant (1.5m for 30 mins), Enhanced Armor Aluminum Frame, Stereo Speakers tuned by AKG with Dolby Atmos",
      "resolution": "Dynamic AMOLED 2X FHD+ (2340 x 1080 pixels), 19.5:9 ratio (~416 ppi)",
      "peakBrightness": "2600 nits peak brightness, Vision Booster",
      "hdrSupport": "HDR10+, 1-120Hz LTPO adaptive refresh rate",
      "dimensions": "147.0 x 70.6 x 7.6 mm, 167g",
      "buildMaterials": "Armor Aluminum 2 frame; Corning Gorilla Glass Victus 2 front and back",
      "simSlot": "Dual SIM (2 Nano-SIMs and eSIM, dual stand-by)",
      "waterResistance": "IP68 water & dust resistant (up to 1.5m for 30 mins)",
      "stabilization": "OIS (Optical Image Stabilization) on main and telephoto lenses + Super Steady gyro-EIS",
      "videoRecording": "8K @ 24/30fps, 4K @ 30/60fps, 1080p @ 30/60/240fps, HDR10+, stereo audio rec.",
      "opticsFeatures": "50MP Dual Pixel sensor, 3x optical zoom, 30x Space Zoom, ProVisual Engine, Nightography",
      "frontVideoRecording": "4K @ 30/60fps, 1080p @ 30fps with Dual Pixel AF",
      "wirelessCharging": "15W Fast Wireless Charging, 4.5W reverse Wireless PowerShare",
      "wifiBluetooth": "Wi-Fi 6E (802.11ax tri-band), Bluetooth 5.3, NFC",
      "specialHardware": "Samsung DeX desktop mode support, Galaxy AI Suite with Circle to Search and Live Translate",
      "biometricsAudio": "Ultrasonic under-display fingerprint scanner, stereo speakers tuned by AKG with Dolby Atmos"
    },
    "variants": [
      {
        "id": "samsung-galaxy-s24-8-128",
        "name": "8GB / 128GB",
        "ram": "8GB LPDDR5X",
        "storage": "128GB UFS 4.0",
        "pricePKR": 207999,
        "officialPricePKR": 269999,
        "marketPriceRangePKR": {
          "min": 204999,
          "max": 215000
        }
      },
      {
        "id": "samsung-galaxy-s24-8-256",
        "name": "8GB / 256GB",
        "ram": "8GB LPDDR5X",
        "storage": "256GB UFS 4.0",
        "pricePKR": 224999,
        "officialPricePKR": 289999,
        "marketPriceRangePKR": {
          "min": 220000,
          "max": 230000
        }
      }
    ],
    "colors": [
      "Onyx Black",
      "Marble Grey",
      "Cobalt Violet",
      "Amber Yellow"
    ],
    "colorHexes": {
      "Onyx Black": "#222222",
      "Marble Grey": "#D6D6D6",
      "Cobalt Violet": "#4B4453",
      "Amber Yellow": "#E6D8A8"
    },
    "colorImages": {
      "Onyx Black": "/images/phones/samsung-galaxy-s24-onyx-black.webp",
      "Marble Grey": "/images/phones/samsung-galaxy-s24-marble-grey.webp",
      "Cobalt Violet": "/images/phones/samsung-galaxy-s24-cobalt-violet.webp",
      "Amber Yellow": "/images/phones/samsung-galaxy-s24-amber-yellow.webp"
    },
    "images": [
      "/images/phones/samsung-galaxy-s24-onyx-black.webp",
      "/images/phones/samsung-galaxy-s24-marble-grey.webp",
      "/images/phones/samsung-galaxy-s24-cobalt-violet.webp",
      "/images/phones/samsung-galaxy-s24-amber-yellow.webp"
    ],
    "popularInCities": [
      "Lahore",
      "Karachi",
      "Islamabad",
      "Rawalpindi",
      "Faisalabad"
    ],
    "metaTitle": "Samsung Galaxy S24 Price in Pakistan & Specs",
    "metaDescription": "Official Samsung Galaxy S24 price in Pakistan starts at Rs. 207,999. Features 6.2-inch 120Hz Dynamic AMOLED 2X, Exynos 2400, 50MP OIS camera, and Galaxy AI."
  },
  {
    "id": "apple-iphone-16",
    "name": "Apple iPhone 16",
    "brand": "Apple",
    "model": "iPhone 16 (128GB)",
    "pricePKR": 321999,
    "price": 321999,
    "officialPricePKR": 339999,
    "marketPriceRangePKR": {
      "min": 318000,
      "max": 335000
    },
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 132000,
      "cnicTaxPKR": 162000,
      "status": "Official PTA Approved",
      "isLocallyAssembled": false
    },
    "ptaPassportTax": 132000,
    "ptaCnicTax": 162000,
    "isLocallyAssembled": false,
    "releaseDate": "September 2024",
    "image": "/images/phones/apple-iphone-16-black.webp",
    "tags": [
      "flagship",
      "camera",
      "apple-intelligence",
      "trending"
    ],
    "specs": {
      "display": "6.1\" Super Retina XDR OLED, 2556 x 1179 pixels (~460 ppi), Dynamic Island, HDR, True Tone, 2000 nits Peak Outdoor Brightness, 1 nit Minimum Brightness, Latest-Generation Ceramic Shield",
      "refreshRate": "60Hz Super Retina XDR OLED",
      "processor": "Apple A18 Chip (3nm) with 6-core CPU (2 performance and 4 efficiency cores), 5-core GPU, and 16-core Neural Engine",
      "ram": "8GB RAM (optimized for Apple Intelligence)",
      "storage": "128GB / 256GB / 512GB NVMe High-Speed Storage",
      "mainCamera": "48MP Fusion Camera (26mm, f/1.6, sensor-shift OIS, 100% Focus Pixels, support for super-high-resolution 24MP/48MP photos) + 12MP 2x Telephoto (52mm, f/1.6) + 12MP Ultra-Wide (13mm, f/2.2, 120˚ FOV, Macro photography, autofocus)",
      "selfieCamera": "12MP TrueDepth Front Camera (f/1.9, autofocus with Focus Pixels, Retina Flash, 4K Dolby Vision HDR recording up to 60 fps)",
      "battery": "3561 mAh Li-Ion Rechargeable Battery with up to 22 hours video playback",
      "charging": "Fast wired charging (up to 50% charge in 30 minutes with 20W+ adapter) + 25W MagSafe wireless charging (with 30W+ adapter) + 15W Qi2 wireless",
      "os": "iOS 18 (with Apple Intelligence personal intelligence system, Audio Mix, and Siri improvements)",
      "network": "5G (sub-6 GHz), Gigabit LTE, Dual SIM (nano-SIM and eSIM, dual eSIM support), IP68 Dust/Water Resistant (6m for up to 30 mins), Aerospace-grade Aluminum Enclosure, Stereo Speakers",
      "resolution": "Super Retina XDR OLED (2556 x 1179 pixels), 19.5:9 ratio (~460 ppi)",
      "peakBrightness": "2000 nits peak outdoor brightness, 1000 nits max typical, 1600 nits peak HDR",
      "hdrSupport": "HDR with Dolby Vision, HDR10, and HLG",
      "dimensions": "147.6 x 71.6 x 7.80 mm, 170g",
      "buildMaterials": "Aerospace-grade aluminum design; color-infused glass back; latest-generation Ceramic Shield front",
      "simSlot": "Dual SIM (nano-SIM and eSIM; dual eSIM support)",
      "waterResistance": "IP68 rated under IEC standard 60529 (maximum depth of 6 meters up to 30 minutes)",
      "stabilization": "Sensor-shift Optical Image Stabilization (OIS) on 48MP Fusion Camera",
      "videoRecording": "4K Dolby Vision @ 24/25/30/60 fps, 1080p Dolby Vision @ 25/30/60 fps, Cinematic mode up to 4K HDR @ 30 fps, Action mode up to 2.8K @ 60 fps, Spatial Video recording @ 1080p 30 fps",
      "opticsFeatures": "Camera Control button (tactile click + capacitive touch for zoom and depth), Photonic Engine, Deep Fusion, Smart HDR 5, Next-generation portraits with Focus and Depth Control",
      "frontVideoRecording": "4K Dolby Vision @ 24/25/30/60 fps, 1080p @ 25/30/60 fps with Cinematic video stabilization",
      "wirelessCharging": "Up to 25W MagSafe wireless charging, 15W Qi2 wireless charging",
      "wifiBluetooth": "Wi-Fi 7 (802.11be) with 2x2 MIMO, Bluetooth 5.3, Second-generation Ultra Wideband chip, Thread networking",
      "specialHardware": "Dedicated Camera Control sapphire crystal switch, Action Button, Spatial Audio capture with Wind Noise Reduction and Studio Quality mics",
      "biometricsAudio": "Face ID facial recognition via TrueDepth camera, Spatial Audio playback with Dolby Atmos"
    },
    "variants": [
      {
        "id": "apple-iphone-16-128",
        "name": "128GB",
        "ram": "8GB",
        "storage": "128GB NVMe",
        "pricePKR": 321999,
        "officialPricePKR": 339999,
        "marketPriceRangePKR": {
          "min": 318000,
          "max": 335000
        }
      },
      {
        "id": "apple-iphone-16-256",
        "name": "256GB",
        "ram": "8GB",
        "storage": "256GB NVMe",
        "pricePKR": 354999,
        "officialPricePKR": 374999,
        "marketPriceRangePKR": {
          "min": 350000,
          "max": 365000
        }
      }
    ],
    "colors": [
      "Black",
      "White",
      "Pink",
      "Teal",
      "Ultramarine"
    ],
    "colorHexes": {
      "Black": "#2E2F32",
      "White": "#F2F3F5",
      "Pink": "#EDB3C0",
      "Teal": "#89C7C7",
      "Ultramarine": "#4A6FA5"
    },
    "colorImages": {
      "Black": "/images/phones/apple-iphone-16-black.webp",
      "White": "/images/phones/apple-iphone-16-white.webp",
      "Pink": "/images/phones/apple-iphone-16-pink.webp",
      "Teal": "/images/phones/apple-iphone-16-teal.webp",
      "Ultramarine": "/images/phones/apple-iphone-16-ultramarine.webp"
    },
    "images": [
      "/images/phones/apple-iphone-16-black.webp",
      "/images/phones/apple-iphone-16-white.webp",
      "/images/phones/apple-iphone-16-pink.webp",
      "/images/phones/apple-iphone-16-teal.webp",
      "/images/phones/apple-iphone-16-ultramarine.webp"
    ],
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Islamabad",
      "Rawalpindi",
      "Peshawar"
    ],
    "metaTitle": "Apple iPhone 16 Price in Pakistan & Specs",
    "metaDescription": "Apple iPhone 16 price in Pakistan starts at Rs. 321,999. Features A18 chip, Camera Control, 48MP Fusion camera, Dynamic Island, and Apple Intelligence."
  },
  {
    "id": "xiaomi-14t-pro",
    "name": "Xiaomi 14T Pro",
    "brand": "Xiaomi",
    "model": "14T Pro (12GB/512GB)",
    "pricePKR": 229999,
    "price": 229999,
    "officialPricePKR": 249999,
    "marketPriceRangePKR": {
      "min": 225000,
      "max": 235000
    },
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 115000,
      "cnicTaxPKR": 138000,
      "status": "Official PTA Approved",
      "isLocallyAssembled": false
    },
    "ptaPassportTax": 115000,
    "ptaCnicTax": 138000,
    "isLocallyAssembled": false,
    "releaseDate": "September 2024",
    "image": "/images/phones/xiaomi-14t-pro-titan-black.webp",
    "tags": [
      "flagship",
      "leica-camera",
      "performance",
      "trending"
    ],
    "specs": {
      "display": "6.67\" 1.5K CrystalRes AMOLED, 2712 x 1220 pixels, 144Hz Refresh Rate, 4000 nits Peak Brightness, 3840Hz PWM Dimming, HDR10+, Dolby Vision, Corning Gorilla Glass 5",
      "refreshRate": "144Hz 1.5K CrystalRes AMOLED",
      "processor": "MediaTek Dimensity 9300+ (4nm) Octa-Core (1x3.4 GHz Cortex-X4 & 3x2.85 GHz Cortex-X4 & 4x2.0 GHz Cortex-A720) with Immortalis-G720 MC12 GPU",
      "ram": "12GB LPDDR5X",
      "storage": "512GB UFS 4.0 Ultra-High-Speed Storage",
      "mainCamera": "Leica Vario-Summilux 50MP Main (Light Fusion 900, 1/1.31\", f/1.6, 23mm, OIS) + 50MP Leica Telephoto (60mm, f/2.0, OIS) + 12MP Leica Ultra-Wide (15mm, f/2.2, 120˚ FOV)",
      "selfieCamera": "32MP Front Camera (f/2.0, 25mm, HDR, 4K@30fps UHD)",
      "battery": "5000 mAh Li-Po High-Capacity Battery",
      "charging": "120W HyperCharge wired (100% in 19 mins) + 50W Wireless HyperCharge (100% in 45 mins)",
      "os": "Xiaomi HyperOS based on Android 14 (with Advanced AI features and Google Gemini integration)",
      "network": "5G Dual SIM (Nano-SIM + Nano-SIM or eSIM), IP68 Dust/Water Resistant (2m for 30 mins), High-strength 6M13 Aluminum Alloy frame, Stereo Dual Speakers with Dolby Atmos and Hi-Res Audio",
      "resolution": "1.5K CrystalRes AMOLED (2712 x 1220 pixels), 20:9 ratio (~446 ppi)",
      "peakBrightness": "4000 nits peak brightness, 1600 nits HBM",
      "hdrSupport": "Dolby Vision, HDR10+, 144Hz AI adaptive refresh rate",
      "dimensions": "160.4 x 75.1 x 8.39 mm, 209g",
      "buildMaterials": "High-strength 6M13 Aluminum alloy frame; 3D curved glass back; Corning Gorilla Glass 5 front",
      "simSlot": "Dual SIM (Nano-SIM + Nano-SIM or Nano-SIM + eSIM)",
      "waterResistance": "IP68 water & dust resistant (up to 2m for 30 mins)",
      "stabilization": "OIS (Optical Image Stabilization) on main 50MP Light Fusion 900 sensor and telephoto lens",
      "videoRecording": "8K @ 24/30fps, 4K @ 24/30/60fps, 1080p @ 30/60/120/240/960fps, 10-bit Log recording, HDR10+",
      "opticsFeatures": "Leica Authentic Look, Leica Vibrant Look, Master Portrait system, 35mm Documentary, 50mm Swirly Bokeh, 75mm Portrait, 90mm Soft Focus lens styles",
      "frontVideoRecording": "4K @ 30fps, 1080p @ 30/60fps with HDR",
      "wirelessCharging": "50W Wireless HyperCharge (100% in 45 minutes)",
      "wifiBluetooth": "Wi-Fi 7 capability, Bluetooth 5.4, Dual Bluetooth, NFC",
      "specialHardware": "Xiaomi 3D IceLoop cooling system with vapor-liquid separation, Surge P2 charging chip and Surge G1 battery management chip",
      "biometricsAudio": "In-screen optical fingerprint scanner, AI face unlock, stereo speakers with Dolby Atmos"
    },
    "variants": [
      {
        "id": "xiaomi-14t-pro-12-512",
        "name": "12GB / 512GB",
        "ram": "12GB LPDDR5X",
        "storage": "512GB UFS 4.0",
        "pricePKR": 229999,
        "officialPricePKR": 249999,
        "marketPriceRangePKR": {
          "min": 225000,
          "max": 235000
        }
      }
    ],
    "colors": [
      "Titan Black",
      "Titan Gray",
      "Titan Blue"
    ],
    "colorHexes": {
      "Titan Black": "#2C2D30",
      "Titan Gray": "#94969A",
      "Titan Blue": "#3B4E61"
    },
    "colorImages": {
      "Titan Black": "/images/phones/xiaomi-14t-pro-titan-black.webp",
      "Titan Gray": "/images/phones/xiaomi-14t-pro-titan-gray.webp",
      "Titan Blue": "/images/phones/xiaomi-14t-pro-titan-blue.webp"
    },
    "images": [
      "/images/phones/xiaomi-14t-pro-titan-black.webp",
      "/images/phones/xiaomi-14t-pro-titan-gray.webp",
      "/images/phones/xiaomi-14t-pro-titan-blue.webp"
    ],
    "popularInCities": [
      "Lahore",
      "Karachi",
      "Islamabad",
      "Rawalpindi",
      "Multan"
    ],
    "metaTitle": "Xiaomi 14T Pro Price in Pakistan & Specs",
    "metaDescription": "Xiaomi 14T Pro price in Pakistan starts at Rs. 229,999. Features Leica 50MP camera, Dimensity 9300+, 144Hz AMOLED, 120W HyperCharge, and 50W wireless."
  },
  {
    "id": "vivo-y19s",
    "name": "Vivo Y19s",
    "brand": "Vivo",
    "model": "Y19s (4GB/128GB)",
    "pricePKR": 34499,
    "price": 34499,
    "officialPricePKR": 37999,
    "marketPriceRangePKR": {
      "min": 33999,
      "max": 35999
    },
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 3800,
      "cnicTaxPKR": 5200,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 3800,
    "ptaCnicTax": 5200,
    "isLocallyAssembled": true,
    "releaseDate": "October 2024",
    "image": "/images/phones/vivo-y19s-glossy-black.webp",
    "tags": [
      "budget",
      "battery",
      "durability",
      "trending"
    ],
    "specs": {
      "display": "6.68\" 90Hz Sunlight Dotch Display, HD+ (1608 x 720 pixels), 1000 nits Peak HBM Brightness, TÜV Rheinland Low Blue Light Certified",
      "refreshRate": "90Hz Sunlight Dotch Display",
      "processor": "Unisoc T612 (12nm) Octa-Core (2x1.8 GHz Cortex-A75 & 6x1.8 GHz Cortex-A55) with Mali-G57 GPU",
      "ram": "4GB LPDDR4X (+ 4GB Extended RAM)",
      "storage": "128GB eMMC 5.1 Internal Storage (MicroSD expandable up to 1TB)",
      "mainCamera": "50MP Ultra HD Main Camera (f/1.8) + 0.08MP Auxiliary sensor with Multi-Color Dynamic Light Ring Notification",
      "selfieCamera": "5MP Front Camera (f/2.2) with Aura Screen Light",
      "battery": "5500 mAh Ultra-Large Battery with 4-Year Battery Health durability rating",
      "charging": "15W FlashCharge via USB Type-C",
      "os": "Funtouch OS 14 based on Android 14",
      "network": "4G LTE Dual SIM, IP64 Dust & Water Resistance, Anti-Drop 360° Armor Body protection, Dual Stereo Speakers with 300% Audio Booster, Side-mounted Fingerprint Scanner",
      "resolution": "HD+ (1608 x 720 pixels), 20:9 ratio (~264 ppi)",
      "peakBrightness": "1000 nits High Brightness Mode (HBM)",
      "hdrSupport": "TÜV Rheinland Low Blue Light eye protection",
      "dimensions": "165.75 x 76.10 x 8.10 mm, 198g",
      "buildMaterials": "Drop-resistant composite body with reinforced corner cushions and curved frame",
      "simSlot": "Triple Slot: Dual Nano-SIM + dedicated MicroSD slot",
      "waterResistance": "IP64 dust and splash resistant rating with Wet-Hand Touch capability",
      "stabilization": "Electronic Image Stabilization (EIS)",
      "videoRecording": "1080p @ 30fps, 720p @ 30fps",
      "opticsFeatures": "50MP Ultra HD mode, Night Mode, Portrait Bokeh, Dynamic Light RGB ring for music rhythm and notifications",
      "frontVideoRecording": "1080p @ 30fps with Aura Screen fill light",
      "wirelessCharging": "Not supported (15W wired FlashCharge)",
      "wifiBluetooth": "Wi-Fi 802.11 a/b/g/n/ac (dual-band 2.4GHz / 5GHz), Bluetooth 5.2, GPS",
      "specialHardware": "Dynamic Light ring LED sync with music and incoming calls, 300% Ultra Volume dual speakers",
      "biometricsAudio": "Side-mounted capacitive fingerprint scanner, Face Unlock, Dual Stereo Speakers with sound booster"
    },
    "variants": [
      {
        "id": "vivo-y19s-4-128",
        "name": "4GB / 128GB",
        "ram": "4GB LPDDR4X",
        "storage": "128GB",
        "pricePKR": 34499,
        "officialPricePKR": 37999,
        "marketPriceRangePKR": {
          "min": 33999,
          "max": 35999
        }
      }
    ],
    "colors": [
      "Glossy Black",
      "Pearl Silver",
      "Glacier Blue"
    ],
    "colorHexes": {
      "Glossy Black": "#1A1A1A",
      "Pearl Silver": "#E5E5E5",
      "Glacier Blue": "#8AC4D0"
    },
    "colorImages": {
      "Glossy Black": "/images/phones/vivo-y19s-glossy-black.webp",
      "Pearl Silver": "/images/phones/vivo-y19s-pearl-silver.webp",
      "Glacier Blue": "/images/phones/vivo-y19s-glacier-blue.webp"
    },
    "images": [
      "/images/phones/vivo-y19s-glossy-black.webp",
      "/images/phones/vivo-y19s-pearl-silver.webp",
      "/images/phones/vivo-y19s-glacier-blue.webp"
    ],
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Multan",
      "Faisalabad",
      "Peshawar"
    ],
    "metaTitle": "Vivo Y19s Price in Pakistan & Specs",
    "metaDescription": "Vivo Y19s price in Pakistan starts at Rs. 34,499. Features 5500mAh 4-year battery, 50MP camera, 90Hz display, Dynamic Light ring, and IP64 rating."
  },
  {
    "id": "oppo-reno-12",
    "name": "Oppo Reno 12",
    "brand": "Oppo",
    "model": "Reno 12 5G (12GB/256GB)",
    "pricePKR": 147999,
    "price": 147999,
    "officialPricePKR": 159999,
    "marketPriceRangePKR": {
      "min": 144999,
      "max": 152000
    },
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 44000,
      "cnicTaxPKR": 54000,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 44000,
    "ptaCnicTax": 54000,
    "isLocallyAssembled": true,
    "releaseDate": "June 2024",
    "image": "/images/phones/oppo-reno-12-astro-silver.webp",
    "tags": [
      "premium-midrange",
      "camera",
      "ai-features",
      "trending"
    ],
    "specs": {
      "display": "6.7\" Quad-Curved Infinite View 3D AMOLED, FHD+ (2412 x 1080), 120Hz Refresh Rate, 1200 nits Peak Brightness, 1.07 Billion Colors, Corning Gorilla Glass 7i, Splash Touch",
      "refreshRate": "120Hz Quad-Curved 3D AMOLED",
      "processor": "MediaTek Dimensity 7300-Energy for Reno (4nm) Octa-Core (4x2.5 GHz Cortex-A78 & 4x2.0 GHz Cortex-A55) with Arm Mali-G615 MC2 GPU",
      "ram": "12GB LPDDR4X (+ 12GB RAM Expansion = 24GB)",
      "storage": "256GB / 512GB UFS 3.1 High-Speed Storage (expandable up to 1TB via MicroSD)",
      "mainCamera": "50MP Sony LYT-600 Main Camera (1/1.95\", f/1.8, 26mm, OIS, All-Pixel Omni-Directional PDAF) + 8MP Ultra-Wide (112˚ FOV, f/2.2, Sony IMX355) + 2MP Macro (f/2.4)",
      "selfieCamera": "32MP Front Camera (f/2.0, 21mm, autofocus, 4K@30fps UHD)",
      "battery": "5000 mAh Large High-Density Battery (4-Year durable battery cycle)",
      "charging": "80W SUPERVOOC Flash Charge (47% in 18 mins, 100% in 46 mins) with USB Power Delivery support",
      "os": "ColorOS 14.1 based on Android 14 (GenAI Studio, AI Eraser 2.0, AI Smart Image Matting, AI Clear Voice)",
      "network": "5G Dual SIM, IP65 Dust & Water Resistance, High-Strength Alloy Armor Frame with Sponge Bionic Cushioning, BeaconLink network-free Bluetooth calling up to 200m, Dual Stereo Speakers with 300% Ultra Volume",
      "resolution": "Quad-Curved FHD+ (2412 x 1080 pixels), 20:9 ratio (~394 ppi)",
      "peakBrightness": "1200 nits peak outdoor brightness, 600 nits typical",
      "hdrSupport": "HDR10+, 1.07 Billion Colors (10-bit color depth)",
      "dimensions": "161.4 x 74.1 x 7.60 mm, 177g",
      "buildMaterials": "Aerospace-grade high-strength alloy framework; Corning Gorilla Glass 7i front; fluid 3D ripple texture back",
      "simSlot": "Hybrid Dual SIM (Nano-SIM, dual stand-by or Nano-SIM + MicroSD)",
      "waterResistance": "IP65 dust/water resistant with Splash Touch wet finger precision",
      "stabilization": "Hardware Optical Image Stabilization (OIS) on 50MP Sony LYT-600 main camera",
      "videoRecording": "4K @ 30fps, 1080p @ 30/60fps with gyro-EIS, Ultra Steady Video",
      "opticsFeatures": "Sony LYT-600 sensor, AI Portrait Retouching, Pro Portrait mode, Flash Snapshot, AI Studio generative avatar styling",
      "frontVideoRecording": "4K @ 30fps, 1080p @ 30fps with AF autofocus",
      "wirelessCharging": "Not supported (80W wired SUPERVOOC included)",
      "wifiBluetooth": "Wi-Fi 6 (802.11ax), Bluetooth 5.4, BeaconLink off-grid voice calling, NFC with 360° antenna",
      "specialHardware": "BeaconLink technology for voice calls without SIM/Wi-Fi up to 200m, AI LinkBoost 360° antenna",
      "biometricsAudio": "In-display optical fingerprint scanner, AI Face Unlock, dual stereo speakers with 300% volume boost"
    },
    "variants": [
      {
        "id": "oppo-reno-12-12-256",
        "name": "12GB / 256GB",
        "ram": "12GB LPDDR4X",
        "storage": "256GB UFS 3.1",
        "pricePKR": 147999,
        "officialPricePKR": 159999,
        "marketPriceRangePKR": {
          "min": 144999,
          "max": 152000
        }
      }
    ],
    "colors": [
      "Astro Silver",
      "Matte Brown"
    ],
    "colorHexes": {
      "Astro Silver": "#D8DCE0",
      "Matte Brown": "#4E3E37"
    },
    "colorImages": {
      "Astro Silver": "/images/phones/oppo-reno-12-astro-silver.webp",
      "Matte Brown": "/images/phones/oppo-reno-12-matte-brown.webp"
    },
    "images": [
      "/images/phones/oppo-reno-12-astro-silver.webp",
      "/images/phones/oppo-reno-12-matte-brown.webp"
    ],
    "popularInCities": [
      "Lahore",
      "Karachi",
      "Islamabad",
      "Peshawar",
      "Rawalpindi"
    ],
    "metaTitle": "Oppo Reno 12 Price in Pakistan & Specs",
    "metaDescription": "Oppo Reno 12 5G price in Pakistan starts at Rs. 147,999. Features Dimensity 7300-Energy, 50MP Sony OIS camera, 80W SUPERVOOC, and 120Hz Quad-Curved AMOLED."
  },
  {
    "id": "realme-c63",
    "name": "Realme C63",
    "brand": "Realme",
    "model": "C63 (8GB/128GB)",
    "pricePKR": 50999,
    "price": 50999,
    "officialPricePKR": 54999,
    "marketPriceRangePKR": {
      "min": 49499,
      "max": 52999
    },
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 4900,
      "cnicTaxPKR": 6800,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 4900,
    "ptaCnicTax": 6800,
    "isLocallyAssembled": true,
    "releaseDate": "June 2024",
    "image": "/images/phones/realme-c63-leather-blue.webp",
    "tags": [
      "budget",
      "fast-charging",
      "vegan-leather",
      "trending"
    ],
    "specs": {
      "display": "6.74\" 90Hz Eye Comfort Display, HD+ (1600 x 720), 560 nits Peak Brightness, 180Hz Touch Sampling Rate, Mini Capsule 2.0, Rainwater Smart Touch",
      "refreshRate": "90Hz Eye Comfort Display",
      "processor": "Unisoc T612 (12nm) Octa-Core (2x1.8 GHz Cortex-A75 & 6x1.8 GHz Cortex-A55) with Mali-G57 GPU",
      "ram": "8GB LPDDR4X (+ 8GB Dynamic RAM = 16GB)",
      "storage": "128GB / 256GB Internal Storage (Dedicated MicroSD slot expandable up to 2TB)",
      "mainCamera": "50MP AI Main Camera (f/1.8, 5P lens) + Depth auxiliary sensor with LED flash",
      "selfieCamera": "8MP Selfie Camera (f/2.0, 4P lens)",
      "battery": "5000 mAh Massive Battery with 38 levels of charging safety protection",
      "charging": "45W Fast Charge (1 minute of charging delivers up to 1 hour of talk time, TÜV Rheinland Safe Fast-Charge System Certified)",
      "os": "realme UI 5.0 based on Android 14 (with Air Gestures and Dynamic Button functionality)",
      "network": "4G LTE Dual SIM, IP54 Dust & Water Resistance, Premium Vegan Leather finish, 200% UltraBoom Speaker, Side-mounted Fingerprint Scanner",
      "resolution": "HD+ (1600 x 720 pixels), 20:9 ratio (~260 ppi)",
      "peakBrightness": "560 nits peak outdoor brightness, 450 nits typical",
      "hdrSupport": "TÜV Rheinland Low Blue Light certification",
      "dimensions": "167.26 x 76.67 x 7.74 mm, 189g (Leather) / 191g (Jade)",
      "buildMaterials": "Premium stain-resistant Vegan Leather back (Leather Blue) or Magic Glow texture (Jade Green)",
      "simSlot": "Triple Slot: Dual Nano-SIM + dedicated MicroSD card slot",
      "waterResistance": "IP54 dust and splash resistant rating with Rainwater Smart Touch",
      "stabilization": "Electronic Image Stabilization (EIS)",
      "videoRecording": "1080p @ 30fps, 720p @ 30fps",
      "opticsFeatures": "50MP AI photography, Night Mode, Panoramic View, Expert Mode, Portrait Mode with customizable bokeh",
      "frontVideoRecording": "1080p @ 30fps with AI Beauty retouching",
      "wirelessCharging": "Not supported (45W fast wired charging)",
      "wifiBluetooth": "Wi-Fi 802.11 a/b/g/n/ac (2.4GHz / 5GHz), Bluetooth 5.0, 360° NFC",
      "specialHardware": "Air Gestures for touchless scrolling/answering calls, customizable Dynamic Power Button, 360° NFC antenna",
      "biometricsAudio": "Side-mounted capacitive fingerprint scanner, 200% UltraBoom loudspeaker with pulse audio"
    },
    "variants": [
      {
        "id": "realme-c63-8-128",
        "name": "8GB / 128GB",
        "ram": "8GB LPDDR4X",
        "storage": "128GB",
        "pricePKR": 50999,
        "officialPricePKR": 54999,
        "marketPriceRangePKR": {
          "min": 49499,
          "max": 52999
        }
      }
    ],
    "colors": [
      "Leather Blue",
      "Jade Green"
    ],
    "colorHexes": {
      "Leather Blue": "#2B4C7E",
      "Jade Green": "#5C8271"
    },
    "colorImages": {
      "Leather Blue": "/images/phones/realme-c63-leather-blue.webp",
      "Jade Green": "/images/phones/realme-c63-jade-green.webp"
    },
    "images": [
      "/images/phones/realme-c63-leather-blue.webp",
      "/images/phones/realme-c63-jade-green.webp"
    ],
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Faisalabad",
      "Rawalpindi",
      "Gujranwala"
    ],
    "metaTitle": "Realme C63 Price in Pakistan & Specs",
    "metaDescription": "Realme C63 price in Pakistan starts at Rs. 50,999. Features 45W fast charge, 50MP AI camera, vegan leather back, 90Hz display, and Air Gestures."
  },
  {
    "id": "realme-note-60",
    "name": "Realme Note 60",
    "brand": "Realme",
    "model": "Note 60 (4GB/64GB)",
    "pricePKR": 24499,
    "price": 24499,
    "officialPricePKR": 26999,
    "marketPriceRangePKR": {
      "min": 23999,
      "max": 25999
    },
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 3100,
      "cnicTaxPKR": 4200,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 3100,
    "ptaCnicTax": 4200,
    "isLocallyAssembled": true,
    "releaseDate": "August 2024",
    "image": "/images/phones/realme-note-60-voyage-blue.webp",
    "tags": [
      "budget",
      "entry-level",
      "durability",
      "trending"
    ],
    "specs": {
      "display": "6.74\" 90Hz Eye Comfort Display, HD+ (1600 x 720), 560 nits Peak Brightness, 180Hz Touch Sampling Rate, Rainwater Smart Touch, Mini Capsule",
      "refreshRate": "90Hz Eye Comfort Display",
      "processor": "Unisoc T612 (12nm) Octa-Core (2x1.8 GHz Cortex-A75 & 6x1.8 GHz Cortex-A55) with Mali-G57 GPU",
      "ram": "4GB LPDDR4X (+ 4GB Dynamic RAM = 8GB)",
      "storage": "64GB / 128GB Internal Storage (Dedicated MicroSD slot expandable up to 2TB)",
      "mainCamera": "32MP Super Clear AI Camera (f/1.8, 5P lens) with LED flash",
      "selfieCamera": "5MP Selfie Camera (f/2.2)",
      "battery": "5000 mAh Long-Lasting Battery with up to 1000 charging cycles support",
      "charging": "10W Charging via USB Type-C",
      "os": "realme UI based on Android 14",
      "network": "4G LTE Dual SIM, IP64 Dust & Water Resistance, ArmorShell Protection with high-strength die-cast aluminum frame, 3.5mm Headphone Jack",
      "resolution": "HD+ (1600 x 720 pixels), 20:9 ratio (~260 ppi)",
      "peakBrightness": "560 nits peak outdoor brightness",
      "hdrSupport": "TÜV Rheinland High Reliability certified",
      "dimensions": "167.26 x 76.67 x 7.84 mm, 187g",
      "buildMaterials": "ArmorShell structural protection; reinforced glass screen; die-cast aluminum inner structure",
      "simSlot": "Triple Slot: Dual Nano-SIM + dedicated MicroSD card slot",
      "waterResistance": "IP64 dust and water splash resistance rating with Rainwater Smart Touch",
      "stabilization": "Electronic Image Stabilization (EIS)",
      "videoRecording": "1080p @ 30fps, 720p @ 30fps",
      "opticsFeatures": "32MP high-resolution sensor, Night Mode, Portrait Mode, Filter presets",
      "frontVideoRecording": "720p @ 30fps with AI Portrait Retouching",
      "wirelessCharging": "Not supported (10W wired charging via Type-C)",
      "wifiBluetooth": "Wi-Fi 802.11 a/b/g/n/ac (2.4GHz / 5GHz), Bluetooth 5.0, GPS",
      "specialHardware": "ArmorShell Protection system against bending and drops, Mini Capsule notification bar",
      "biometricsAudio": "Side-mounted capacitive fingerprint scanner, loud audio speaker, 3.5mm audio jack"
    },
    "variants": [
      {
        "id": "realme-note-60-4-64",
        "name": "4GB / 64GB",
        "ram": "4GB LPDDR4X",
        "storage": "64GB",
        "pricePKR": 24499,
        "officialPricePKR": 26999,
        "marketPriceRangePKR": {
          "min": 23999,
          "max": 25999
        }
      },
      {
        "id": "realme-note-60-4-128",
        "name": "4GB / 128GB",
        "ram": "4GB LPDDR4X",
        "storage": "128GB",
        "pricePKR": 27499,
        "officialPricePKR": 29999,
        "marketPriceRangePKR": {
          "min": 26999,
          "max": 28999
        }
      }
    ],
    "colors": [
      "Voyage Blue",
      "Marble Black"
    ],
    "colorHexes": {
      "Voyage Blue": "#3A6073",
      "Marble Black": "#212121"
    },
    "colorImages": {
      "Voyage Blue": "/images/phones/realme-note-60-voyage-blue.webp",
      "Marble Black": "/images/phones/realme-note-60-marble-black.webp"
    },
    "images": [
      "/images/phones/realme-note-60-voyage-blue.webp",
      "/images/phones/realme-note-60-marble-black.webp"
    ],
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Multan",
      "Rawalpindi",
      "Sialkot"
    ],
    "metaTitle": "Realme Note 60 Price in Pakistan & Specs",
    "metaDescription": "Realme Note 60 price in Pakistan starts at Rs. 24,499. Features ArmorShell IP64 protection, 32MP camera, 5000mAh battery, and 90Hz eye-comfort display."
  },
  {
    "id": "infinix-hot-50",
    "name": "Infinix Hot 50",
    "brand": "Infinix",
    "model": "Hot 50 (8GB/128GB)",
    "pricePKR": 39999,
    "price": 39999,
    "officialPricePKR": 42999,
    "marketPriceRangePKR": {
      "min": 38999,
      "max": 41499
    },
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 3900,
      "cnicTaxPKR": 5500,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 3900,
    "ptaCnicTax": 5500,
    "isLocallyAssembled": true,
    "releaseDate": "September 2024",
    "image": "/images/phones/infinix-hot-50-sleek-black.webp",
    "tags": [
      "budget-gaming",
      "performance",
      "120hz-display",
      "trending"
    ],
    "specs": {
      "display": "6.78\" 120Hz FHD+ Punch-Hole IPS Display, 2460 x 1080 pixels, 800 nits Peak Brightness, 240Hz Touch Sampling Rate, Dynamic Bar, Wet & Greasy Touch Control",
      "refreshRate": "120Hz FHD+ Punch-Hole IPS",
      "processor": "MediaTek Helio G100 (6nm) Octa-Core (2x2.2 GHz Cortex-A76 & 6x2.0 GHz Cortex-A55) with Mali-G57 MC2 GPU",
      "ram": "8GB LPDDR4X (+ 8GB Extended RAM = 16GB)",
      "storage": "128GB / 256GB UFS 2.2 Storage (Dedicated MicroSD slot expandable up to 2TB)",
      "mainCamera": "50MP Ultra-Clear Main Camera (f/1.6, 1/2.8\", AF) + 2MP Depth + Auxiliary AI lens with Quad-LED Flash",
      "selfieCamera": "8MP Front Camera (f/2.0) with Front LED Flash",
      "battery": "5000 mAh High-Density Battery with 4-Year durable battery health certification",
      "charging": "18W FastCharge with Bypass Charging and Reverse Wired Charging via USB Type-C",
      "os": "XOS 14.5 based on Android 14 (with Folax AI Assistant, Dynamic Bar notifications)",
      "network": "4G LTE Dual SIM, IP54 Splash & Dust Resistance, 7.7mm Ultra-Slim Profile, Dual Stereo Speakers with DTS Sound, TÜV 5-Year Fluency Certification",
      "resolution": "FHD+ (2460 x 1080 pixels), 20.5:9 ratio (~396 ppi)",
      "peakBrightness": "800 nits peak brightness, Always-On Display supported",
      "hdrSupport": "TÜV Rheinland Low Blue Light certification",
      "dimensions": "167.88 x 75.63 x 7.70 mm, 187g",
      "buildMaterials": "7.7mm ultra-slim sleek composite design; metallic-textured camera module",
      "simSlot": "Triple Slot: Dual Nano-SIM + dedicated MicroSD card slot",
      "waterResistance": "IP54 dust and splash resistant rating with Wet Touch precision",
      "stabilization": "Electronic Image Stabilization (EIS)",
      "videoRecording": "2K @ 30fps, 1080p @ 30/60fps with gyro-EIS",
      "opticsFeatures": "50MP Super Night mode, Professional Portrait mode, Dual Video recording, Sky Shop aesthetic filters",
      "frontVideoRecording": "2K @ 30fps, 1080p @ 30fps with front LED flash fill",
      "wirelessCharging": "Not supported (18W wired FastCharge with Bypass Charging)",
      "wifiBluetooth": "Wi-Fi 802.11 a/b/g/n/ac (2.4GHz / 5GHz), Bluetooth 5.2, NFC, FM Radio",
      "specialHardware": "Helio G100 gaming engine, Bypass Charging mode for reduced gaming heat, Dynamic Bar notifications",
      "biometricsAudio": "Side-mounted capacitive fingerprint scanner, dual speakers with DTS audio enhancement, 3.5mm audio jack"
    },
    "variants": [
      {
        "id": "infinix-hot-50-6-128",
        "name": "6GB / 128GB",
        "ram": "6GB LPDDR4X",
        "storage": "128GB UFS 2.2",
        "pricePKR": 36999,
        "officialPricePKR": 39999,
        "marketPriceRangePKR": {
          "min": 35999,
          "max": 37999
        }
      },
      {
        "id": "infinix-hot-50-8-128",
        "name": "8GB / 128GB",
        "ram": "8GB LPDDR4X",
        "storage": "128GB UFS 2.2",
        "pricePKR": 39999,
        "officialPricePKR": 42999,
        "marketPriceRangePKR": {
          "min": 38999,
          "max": 41499
        }
      }
    ],
    "colors": [
      "Sleek Black",
      "Titanium Grey",
      "Sage Green"
    ],
    "colorHexes": {
      "Sleek Black": "#1D1E20",
      "Titanium Grey": "#75787B",
      "Sage Green": "#829384"
    },
    "colorImages": {
      "Sleek Black": "/images/phones/infinix-hot-50-sleek-black.webp",
      "Titanium Grey": "/images/phones/infinix-hot-50-titanium-grey.webp",
      "Sage Green": "/images/phones/infinix-hot-50-sage-green.webp"
    },
    "images": [
      "/images/phones/infinix-hot-50-sleek-black.webp",
      "/images/phones/infinix-hot-50-titanium-grey.webp",
      "/images/phones/infinix-hot-50-sage-green.webp"
    ],
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Faisalabad",
      "Rawalpindi",
      "Gujranwala"
    ],
    "metaTitle": "Infinix Hot 50 Price in Pakistan & Specs",
    "metaDescription": "Infinix Hot 50 price in Pakistan starts at Rs. 39,999. Features Helio G100 processor, 120Hz FHD+ display, 50MP camera, 7.7mm slim design, and IP54 rating."
  },
  {
    "id": "tecno-spark-30",
    "name": "Tecno Spark 30",
    "brand": "Tecno",
    "model": "Spark 30 (8GB/128GB)",
    "pricePKR": 38999,
    "price": 38999,
    "officialPricePKR": 41999,
    "marketPriceRangePKR": {
      "min": 37999,
      "max": 40499
    },
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 3900,
      "cnicTaxPKR": 5500,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 3900,
    "ptaCnicTax": 5500,
    "isLocallyAssembled": true,
    "releaseDate": "September 2024",
    "image": "/images/phones/tecno-spark-30-stellar-shadow.webp",
    "tags": [
      "budget",
      "camera",
      "transformers-edition",
      "trending"
    ],
    "specs": {
      "display": "6.78\" 90Hz FHD+ Punch-Hole IPS Display, 2460 x 1080 pixels, 800 nits Peak Brightness, TÜV Rheinland Low Blue Light Eye Care Certified, Wet Touch Control",
      "refreshRate": "90Hz FHD+ Punch-Hole IPS",
      "processor": "MediaTek Helio G91 (12nm) Octa-Core (2x2.0 GHz Cortex-A75 & 6x1.8 GHz Cortex-A55) with Arm Mali-G52 MC2 GPU",
      "ram": "8GB LPDDR4X (+ 8GB Extended RAM = 16GB)",
      "storage": "128GB / 256GB Internal Storage (Dedicated MicroSD slot expandable up to 1TB)",
      "mainCamera": "64MP SONY IMX682 Ultra-Clear Main Camera (f/1.9, 1/1.73\", 4-in-1 pixel binning) with Quad-LED Flash",
      "selfieCamera": "13MP Front Camera with Dual Micro-slit LED Flash",
      "battery": "5000 mAh Long-Life Battery (1000+ charge cycles durability)",
      "charging": "18W Fast Charge via USB Type-C",
      "os": "HiOS 14 based on Android 14 (with Hasbro Transformers customized themes and sound effects)",
      "network": "4G LTE Dual SIM, IP64 Dust & Water Resistance, Dual Symmetrical Stereo Speakers with Dolby Atmos, Infrared Remote Control, Side-mounted Fingerprint Scanner",
      "resolution": "FHD+ (2460 x 1080 pixels), 20.5:9 ratio (~396 ppi)",
      "peakBrightness": "800 nits peak outdoor brightness",
      "hdrSupport": "TÜV Rheinland Low Blue Light Eye Care certification",
      "dimensions": "168.0 x 76.4 x 7.68 mm, 188g",
      "buildMaterials": "Drop-resistant composite body with official Hasbro Transformers Bumblebee Edition graphics",
      "simSlot": "Triple Slot: Dual Nano-SIM + dedicated MicroSD card slot",
      "waterResistance": "IP64 dust and splash resistant rating with Wet Touch precision",
      "stabilization": "Electronic Image Stabilization (EIS)",
      "videoRecording": "2K @ 30fps, 1080p @ 30fps with gyro-EIS",
      "opticsFeatures": "64MP Sony IMX682 high-clarity sensor, Super Night Mode, AI Portrait enhancement, Sky Alteration",
      "frontVideoRecording": "1080p @ 30fps with Dual micro-slit flash fill",
      "wirelessCharging": "Not supported (18W wired Fast Charge)",
      "wifiBluetooth": "Wi-Fi 802.11 a/b/g/n/ac (2.4GHz / 5GHz), Bluetooth 5.3, NFC, IR Blaster remote",
      "specialHardware": "Official Transformers Bumblebee co-branded design, Infrared blaster for home appliance control",
      "biometricsAudio": "Side-mounted capacitive fingerprint scanner, dual stereo speakers with Dolby Atmos sound"
    },
    "variants": [
      {
        "id": "tecno-spark-30-8-128",
        "name": "8GB / 128GB",
        "ram": "8GB LPDDR4X",
        "storage": "128GB",
        "pricePKR": 38999,
        "officialPricePKR": 41999,
        "marketPriceRangePKR": {
          "min": 37999,
          "max": 40499
        }
      }
    ],
    "colors": [
      "Stellar Shadow",
      "Astral Ice",
      "Bumblebee Edition"
    ],
    "colorHexes": {
      "Stellar Shadow": "#232629",
      "Astral Ice": "#E1EBF5",
      "Bumblebee Edition": "#F5C21B"
    },
    "colorImages": {
      "Stellar Shadow": "/images/phones/tecno-spark-30-stellar-shadow.webp",
      "Astral Ice": "/images/phones/tecno-spark-30-astral-ice.webp",
      "Bumblebee Edition": "/images/phones/tecno-spark-30-bumblebee-edition.webp"
    },
    "images": [
      "/images/phones/tecno-spark-30-stellar-shadow.webp",
      "/images/phones/tecno-spark-30-astral-ice.webp",
      "/images/phones/tecno-spark-30-bumblebee-edition.webp"
    ],
    "popularInCities": [
      "Lahore",
      "Karachi",
      "Rawalpindi",
      "Multan",
      "Hyderabad"
    ],
    "metaTitle": "Tecno Spark 30 Price in Pakistan & Specs",
    "metaDescription": "Tecno Spark 30 price in Pakistan starts at Rs. 38,999. Features 64MP Sony IMX682 camera, Helio G91, 90Hz FHD+ display, Transformers Bumblebee edition, and IP64."
  },
  {
    "id": "honor-x5b-plus",
    "name": "Honor X5b Plus",
    "brand": "Honor",
    "model": "X5b Plus (4GB/128GB)",
    "pricePKR": 26499,
    "price": 26499,
    "officialPricePKR": 28999,
    "marketPriceRangePKR": {
      "min": 25999,
      "max": 27499
    },
    "rating": 0,
    "reviewCount": 0,
    "ptaTax": {
      "passportTaxPKR": 3100,
      "cnicTaxPKR": 4200,
      "status": "Official PTA Approved",
      "isLocallyAssembled": true
    },
    "ptaPassportTax": 3100,
    "ptaCnicTax": 4200,
    "isLocallyAssembled": true,
    "releaseDate": "October 2024",
    "image": "/images/phones/honor-x5b-plus-midnight-black.webp",
    "tags": [
      "budget",
      "battery",
      "entry-level",
      "trending"
    ],
    "specs": {
      "display": "6.56\" 90Hz Waterdrop Eye Comfort Display, HD+ (1612 x 720 pixels), Dynamic Dimming, TÜV Rheinland Low Blue Light Certified",
      "refreshRate": "90Hz Waterdrop Eye Comfort Display",
      "processor": "MediaTek Helio G36 (12nm) Octa-Core (4x2.2 GHz Cortex-A53 & 4x1.6 GHz Cortex-A53) with PowerVR GE8320 GPU",
      "ram": "4GB RAM (+ 4GB HONOR RAM Turbo = 8GB)",
      "storage": "128GB Internal Storage (MicroSD card slot expandable up to 1TB)",
      "mainCamera": "50MP Ultra-Clear Main Camera (f/1.8) + 0.08MP Depth auxiliary sensor with LED flash",
      "selfieCamera": "5MP Front Camera (f/2.2) with Selfie Light",
      "battery": "5200 mAh Long-Lasting Battery with smart power-saving engine",
      "charging": "10W Charging via USB Type-C",
      "os": "MagicOS 8.0 based on Android 14 (with Smart Desktop, HONOR Docs, and Privacy Protection)",
      "network": "4G LTE Dual SIM, Side-mounted Fingerprint Scanner, High-Volume Loudspeaker, 3.5mm Headphone Jack",
      "resolution": "HD+ (1612 x 720 pixels), 20.1:9 ratio (~269 ppi)",
      "peakBrightness": "530 nits typical brightness",
      "hdrSupport": "Dynamic Dimming and TÜV Rheinland certified eye protection",
      "dimensions": "163.59 x 75.33 x 8.39 mm, 194g",
      "buildMaterials": "Textured composite back cover; anti-slip ergonomic edges",
      "simSlot": "Triple Slot: Dual Nano-SIM + dedicated MicroSD card slot",
      "waterResistance": "Splash-resistant internal sealing",
      "stabilization": "Electronic Image Stabilization (EIS)",
      "videoRecording": "1080p @ 30fps, 720p @ 30fps",
      "opticsFeatures": "50MP high-resolution mode, Portrait mode with beauty filters, HDR photo, Night shot",
      "frontVideoRecording": "1080p @ 30fps",
      "wirelessCharging": "Not supported (10W wired charging via Type-C)",
      "wifiBluetooth": "Wi-Fi 802.11 a/b/g/n/ac (2.4GHz / 5GHz), Bluetooth 5.1, GPS",
      "specialHardware": "HONOR RAM Turbo virtual expansion, 5200mAh high-density battery",
      "biometricsAudio": "Side-mounted capacitive fingerprint scanner, Face Unlock, loud audio speaker, 3.5mm headphone jack"
    },
    "variants": [
      {
        "id": "honor-x5b-plus-4-128",
        "name": "4GB / 128GB",
        "ram": "4GB",
        "storage": "128GB",
        "pricePKR": 26499,
        "officialPricePKR": 28999,
        "marketPriceRangePKR": {
          "min": 25999,
          "max": 27499
        }
      }
    ],
    "colors": [
      "Midnight Black",
      "Starry Purple"
    ],
    "colorHexes": {
      "Midnight Black": "#1C1D21",
      "Starry Purple": "#6C5B7B"
    },
    "colorImages": {
      "Midnight Black": "/images/phones/honor-x5b-plus-midnight-black.webp",
      "Starry Purple": "/images/phones/honor-x5b-plus-starry-purple.webp"
    },
    "images": [
      "/images/phones/honor-x5b-plus-midnight-black.webp",
      "/images/phones/honor-x5b-plus-starry-purple.webp"
    ],
    "popularInCities": [
      "Karachi",
      "Lahore",
      "Islamabad",
      "Rawalpindi",
      "Peshawar"
    ],
    "metaTitle": "Honor X5b Plus Price in Pakistan & Specs",
    "metaDescription": "Honor X5b Plus price in Pakistan starts at Rs. 26,499. Features 50MP camera, 5200mAh battery, 6.56-inch 90Hz display, and MagicOS 8.0."
  }
];

export const BRANDS: BrandInfo[] = BRAND_DEFINITIONS.map((b) => ({
  ...b,
  count: PHONES_DATA.filter((p) => p.brand.toLowerCase() === b.name.toLowerCase()).length,
}));

export const phones = PHONES_DATA;
export const allPhones = PHONES_DATA;
export const featuredPhones = PHONES_DATA.filter((p) => p.tags?.includes('flagship') || p.tags?.includes('trending'));
export const trendingPhones = PHONES_DATA.filter((p) => p.tags?.includes('trending'));
export const latestPhones = PHONES_DATA;
export const flagshipPhones = PHONES_DATA.filter((p) => p.tags?.includes('flagship') || p.pricePKR >= 200000);
export const budgetPhones = PHONES_DATA.filter((p) => p.tags?.includes('budget') || p.pricePKR <= 50000);

export const CATEGORIES = [
  { id: 'all', label: 'All Phones', icon: '📱', description: 'Complete catalog of officially verified smartphones in Pakistan' },
  { id: 'flagship', label: 'Flagship Tier', icon: '👑', description: 'Top-tier luxury and cutting-edge flagship devices' },
  { id: 'budget', label: 'Budget Friendly', icon: '💰', description: 'High value devices under PKR 50,000' },
  { id: 'camera', label: 'Camera Kings', icon: '📸', description: 'Flagship optics & high-resolution sensors' },
  { id: 'gaming', label: 'Gaming Beasts', icon: '🎮', description: 'High refresh rate displays & high-performance chipsets' },
  { id: 'battery', label: 'Battery Monsters', icon: '🔋', description: '5000mAh+ capacity with rapid charging' },
  { id: 'trending', label: 'Trending in PK', icon: '🔥', description: 'Most searched devices on PriceOye & WhatMobile' },
];

export const getPhoneById = (id: string): PhoneSpec | undefined => {
  return PHONES_DATA.find((phone) => phone.id === id);
};

export const getPhonesByBrand = (brand: string): PhoneSpec[] => {
  return PHONES_DATA.filter((phone) => phone.brand.toLowerCase() === brand.toLowerCase());
};

export const getPhonesByCategory = (category: string): PhoneSpec[] => {
  if (category === 'all') return PHONES_DATA;
  if (category === 'flagship') return PHONES_DATA.filter((p) => p.tags?.includes('flagship') || p.pricePKR >= 200000);
  if (category === 'budget') return PHONES_DATA.filter((p) => p.tags?.includes('budget') || p.pricePKR <= 50000);
  return PHONES_DATA.filter((p) => p.tags?.includes(category as any));
};

export const searchPhones = (query: string): PhoneSpec[] => {
  const q = query.toLowerCase().trim();
  if (!q) return PHONES_DATA;
  return PHONES_DATA.filter(
    (phone) =>
      phone.name.toLowerCase().includes(q) ||
      phone.brand.toLowerCase().includes(q) ||
      phone.model.toLowerCase().includes(q) ||
      phone.specs.processor.toLowerCase().includes(q)
  );
};
