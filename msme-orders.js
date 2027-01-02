// Makrbazar MSME Place-Wise Order Discovery & Live Bidding Engine

const MSME_BIDS_STORAGE_KEY = 'makrbazar_msme_bids_v1';

// 16 Realistic Indian Manufacturing Orders across 7 States & 14 Industrial Clusters
const SEED_ORDERS = [
    {
        id: 'RFQ-2026-MH-1042',
        title: 'CNC Machined Aluminum 6061-T6 EV Motor Housings',
        buyer: 'Tata AutoComp Tier-1 Supply',
        orderType: 'Enterprise RFQ',
        category: 'CNC Machining',
        state: 'Maharashtra',
        city: 'Pune',
        hub: 'Chakan MIDC Phase II',
        deliveryPlace: 'Chakan Plant, Pune (MH)',
        quantity: 2500,
        unit: 'pcs',
        targetBudget: 1850000,
        material: 'Aluminum 6061-T6, Anodized',
        tolerance: '±0.02 mm · CMM Report Required',
        certifications: ['ISO 9001:2015', 'IATF 16949'],
        maxLeadDays: 25,
        hoursLeft: 9,
        description: '5-axis CNC machined electric 2-wheeler motor housing with leak-test certification and hard black anodizing. Recurring monthly call-off potential for qualified MSME.',
        competingBids: [
            { bidder: 'Precision Tech MSME', city: 'Pune', amount: 1740000, leadDays: 22, submittedAt: '2h ago' },
            { bidder: 'Sahyadri CNC Works', city: 'Nashik', amount: 1795000, leadDays: 24, submittedAt: '5h ago' },
            { bidder: 'Deccan Metalcraft', city: 'Aurangabad', amount: 1825000, leadDays: 25, submittedAt: '8h ago' }
        ]
    },
    {
        id: 'RFQ-2026-MH-1089',
        title: 'Powder-Coated CRCA Electrical Control Enclosures (IP65)',
        buyer: 'Siemens India Partner Hub',
        orderType: 'Enterprise RFQ',
        category: 'Sheet Metal',
        state: 'Maharashtra',
        city: 'Pune',
        hub: 'Pimpri-Chinchwad MIDC',
        deliveryPlace: 'Bhosari Industrial Area, Pune (MH)',
        quantity: 800,
        unit: 'units',
        targetBudget: 1280000,
        material: '1.6mm CRCA Sheet + RAL 7035 Powder Coat',
        tolerance: 'IP65 Gasket Sealed · Laser Cut & CNC Bent',
        certifications: ['ISO 9001:2015'],
        maxLeadDays: 18,
        hoursLeft: 31,
        description: 'Wall-mounted industrial switchgear enclosures with DIN rail mounting plates, laser-cut ventilation louvers, and 80-micron RAL 7035 polyester powder coating.',
        competingBids: [
            { bidder: 'Apex SheetFab', city: 'Pune', amount: 1210000, leadDays: 16, submittedAt: '3h ago' },
            { bidder: 'WestCoast Fabricators', city: 'Navi Mumbai', amount: 1248000, leadDays: 18, submittedAt: '9h ago' }
        ]
    },
    {
        id: 'RFQ-2026-MH-1104',
        title: 'Heavy Structural Conveyor Frames & Skid Assemblies',
        buyer: 'JNPT Logistics Automation',
        orderType: 'PSU / Govt Tender',
        category: 'Sheet Metal',
        state: 'Maharashtra',
        city: 'Nashik',
        hub: 'Ambad MIDC',
        deliveryPlace: 'Navi Mumbai Port Zone (MH)',
        quantity: 120,
        unit: 'sets',
        targetBudget: 2400000,
        material: 'IS 2062 Grade B Structural Steel',
        tolerance: 'AWS D1.1 Welding · Hot-Dip Galvanized',
        certifications: ['ISO 9001:2015', 'ZED Bronze'],
        maxLeadDays: 30,
        hoursLeft: 52,
        description: 'Fabricated heavy-duty roller conveyor skid frames with MIG welding, ultrasonic weld testing on load joints, and hot-dip galvanization.',
        competingBids: [
            { bidder: 'Godavari Fab Industries', city: 'Nashik', amount: 2290000, leadDays: 28, submittedAt: '6h ago' },
            { bidder: 'Konkan Steel Works', city: 'Thane', amount: 2345000, leadDays: 30, submittedAt: '11h ago' }
        ]
    },
    {
        id: 'RFQ-2026-TN-2015',
        title: '100% Organic Cotton Combed Bio-Wash Polo T-Shirts',
        buyer: 'ONDC Buyer — Mystore Apparel Collective',
        orderType: 'ONDC Network',
        category: 'Garment Manufacturing',
        state: 'Tamil Nadu',
        city: 'Tiruppur',
        hub: 'Avinashi Road Apparel Park',
        deliveryPlace: 'Tiruppur Consolidation Hub (TN)',
        quantity: 15000,
        unit: 'pcs',
        targetBudget: 3150000,
        material: '220 GSM 100% Organic Cotton Pique',
        tolerance: 'AQL 2.5 · 6 Sizes (S-3XL) · Custom Woven Label',
        certifications: ['GOTS Organic', 'OEKO-TEX'],
        maxLeadDays: 28,
        hoursLeft: 14,
        description: 'Cut-and-sew export-grade organic cotton polo t-shirts in 4 Pantone colorways with silicon bio-wash, 2-button placket, and polybag barcode packing for ONDC retail distribution.',
        competingBids: [
            { bidder: 'Noyyal Knit Exports', city: 'Tiruppur', amount: 2985000, leadDays: 25, submittedAt: '1h ago' },
            { bidder: 'Kongu Apparel MSME', city: 'Tiruppur', amount: 3060000, leadDays: 27, submittedAt: '4h ago' },
            { bidder: 'Madras Stitchcraft', city: 'Chennai', amount: 3120000, leadDays: 28, submittedAt: '7h ago' }
        ]
    },
    {
        id: 'RFQ-2026-TN-2048',
        title: 'Submersible Pump Cast Iron Impellers & Diffuser Bowls',
        buyer: 'CRI / Coimbatore Agri-Pump OEM',
        orderType: 'Enterprise RFQ',
        category: 'Casting & Forging',
        state: 'Tamil Nadu',
        city: 'Coimbatore',
        hub: 'SIDCO Industrial Estate, Kurichi',
        deliveryPlace: 'Coimbatore Assembly Unit (TN)',
        quantity: 4000,
        unit: 'pcs',
        targetBudget: 1680000,
        material: 'FG 260 Grey Cast Iron · Dynamic Balanced',
        tolerance: 'ISO 1940 G6.3 Balancing · CNC Finish Bore',
        certifications: ['ISO 9001:2015'],
        maxLeadDays: 21,
        hoursLeft: 19,
        description: 'Sand-cast and CNC finish-machined 6-inch submersible pump impellers with dynamic balancing and anti-rust epoxy dip coating.',
        competingBids: [
            { bidder: 'Kovai Foundry Works', city: 'Coimbatore', amount: 1590000, leadDays: 19, submittedAt: '3h ago' },
            { bidder: 'Nilgiri Castings', city: 'Erode', amount: 1635000, leadDays: 21, submittedAt: '6h ago' }
        ]
    },
    {
        id: 'RFQ-2026-TN-2091',
        title: 'Automotive Wiring Harness Injection-Molded Connectors',
        buyer: 'Chennai EV Mobility Systems',
        orderType: 'Enterprise RFQ',
        category: 'Injection Molding',
        state: 'Tamil Nadu',
        city: 'Chennai',
        hub: 'Oragadam Industrial Corridor',
        deliveryPlace: 'Oragadam OEM Plant, Chennai (TN)',
        quantity: 50000,
        unit: 'pcs',
        targetBudget: 1150000,
        material: 'PA66 GF30 Flame Retardant (UL94 V-0)',
        tolerance: '±0.05 mm · Multi-cavity Mold Ready',
        certifications: ['IATF 16949', 'ISO 9001:2015'],
        maxLeadDays: 15,
        hoursLeft: 44,
        description: 'High-temperature PA66 GF30 waterproof 6-pin EV wiring harness housings. Buyer supplies validated 8-cavity steel mold; MSME provides molding, degating, and optical inspection.',
        competingBids: [
            { bidder: 'Ambattur PolyTech', city: 'Chennai', amount: 1085000, leadDays: 14, submittedAt: '5h ago' }
        ]
    },
    {
        id: 'RFQ-2026-GJ-3012',
        title: 'Digital Printed Viscose Georgette & Modal Saree Fabric',
        buyer: 'Reliance Retail Private Label',
        orderType: 'Enterprise RFQ',
        category: 'Textile Production',
        state: 'Gujarat',
        city: 'Surat',
        hub: 'Sachin GIDC Textile Park',
        deliveryPlace: 'Surat Textile Dispatch Hub (GJ)',
        quantity: 25000,
        unit: 'meters',
        targetBudget: 2750000,
        material: '60x60 Viscose Georgette · 44" Width',
        tolerance: 'Colorfastness Grade 4+ · Shrinkage <3%',
        certifications: ['OEKO-TEX', 'ISO 9001:2015'],
        maxLeadDays: 20,
        hoursLeft: 11,
        description: 'Reactive digital printing on 100% viscose georgette across 8 festive prints with zero-defect roll inspection and 100m export-ready roll packing.',
        competingBids: [
            { bidder: 'Tapi Digital Prints', city: 'Surat', amount: 2620000, leadDays: 18, submittedAt: '2h ago' },
            { bidder: 'Udhna Weaves MSME', city: 'Surat', amount: 2685000, leadDays: 20, submittedAt: '4h ago' }
        ]
    },
    {
        id: 'RFQ-2026-GJ-3054',
        title: 'Forged Alloy Steel Tractor Axle Shafts & Gears',
        buyer: 'EuroAgri Export Sourcing GmbH',
        orderType: 'Export Order',
        category: 'Casting & Forging',
        state: 'Gujarat',
        city: 'Rajkot',
        hub: 'Shapar-Veraval GIDC',
        deliveryPlace: 'Mundra Port CFS, Gujarat (GJ)',
        quantity: 3200,
        unit: 'pcs',
        targetBudget: 3520000,
        material: 'EN24 / 42CrMo4 Drop Forged + Induction Hardened',
        tolerance: '55-60 HRC Case Depth · MPI Crack Tested',
        certifications: ['ISO 9001:2015', 'ZED Silver'],
        maxLeadDays: 35,
        hoursLeft: 27,
        description: 'Closed-die drop forged and CNC spline-cut tractor rear axle shafts for European agricultural OEM. Requires spectro lab certificate and VCI seaworthy pallet packing.',
        competingBids: [
            { bidder: 'Kathiawar ForgeTech', city: 'Rajkot', amount: 3340000, leadDays: 32, submittedAt: '3h ago' },
            { bidder: 'Gujarat Precision Forge', city: 'Ahmedabad', amount: 3420000, leadDays: 34, submittedAt: '10h ago' }
        ]
    },
    {
        id: 'RFQ-2026-GJ-3088',
        title: '5-Ply Heavy Duty Corrugated Export Master Cartons',
        buyer: 'ONDC Buyer — Pharma & FMCG Distributors',
        orderType: 'ONDC Network',
        category: 'Industrial Packaging',
        state: 'Gujarat',
        city: 'Ahmedabad',
        hub: 'Changodar GIDC',
        deliveryPlace: 'Sanand & Changodar Warehouses (GJ)',
        quantity: 40000,
        unit: 'boxes',
        targetBudget: 960000,
        material: '180 GSM Kraft 5-Ply · 28 BF Burst Strength',
        tolerance: '2-Color Flexo Print · Moisture Barrier',
        certifications: ['ISO 9001:2015'],
        maxLeadDays: 12,
        hoursLeft: 7,
        description: 'Heavy-duty RSC 5-ply corrugated master cartons with 2-color flexographic branding, barcode print, and verified 28 BF burst strength for pharmaceutical logistics.',
        competingBids: [
            { bidder: 'Sabarmati PackWell', city: 'Ahmedabad', amount: 912000, leadDays: 10, submittedAt: '1h ago' },
            { bidder: 'Ankleshwar BoxCraft', city: 'Bharuch', amount: 938000, leadDays: 12, submittedAt: '5h ago' }
        ]
    },
    {
        id: 'RFQ-2026-KA-4019',
        title: '4-Layer SMT PCB Assembly for Smart Energy Meters',
        buyer: 'BESCOM Smart Grid Consortium',
        orderType: 'PSU / Govt Tender',
        category: 'PCB & Electronics',
        state: 'Karnataka',
        city: 'Bengaluru',
        hub: 'Peenya Industrial Area',
        deliveryPlace: 'Electronic City Phase 1, Bengaluru (KA)',
        quantity: 10000,
        unit: 'boards',
        targetBudget: 4200000,
        material: 'FR4 TG170 · ENIG Finish · Lead-Free RoHS',
        tolerance: 'IPC-A-610 Class 2 · AOI + Functional Test',
        certifications: ['ISO 9001:2015', 'ESD Certified'],
        maxLeadDays: 24,
        hoursLeft: 16,
        description: 'Turnkey SMT + THT PCB assembly with conformal coating, automated optical inspection (AOI), and firmware flashing fixture validation for smart prepaid meters.',
        competingBids: [
            { bidder: 'Peenya EMS Circuits', city: 'Bengaluru', amount: 3990000, leadDays: 21, submittedAt: '2h ago' },
            { bidder: 'Deccan MicroElectronics', city: 'Mysuru', amount: 4080000, leadDays: 24, submittedAt: '8h ago' }
        ]
    },
    {
        id: 'RFQ-2026-KA-4062',
        title: 'Aerospace-Grade SS316L Hydraulic Manifold Blocks',
        buyer: 'HAL Tier-2 Precision Partner',
        orderType: 'Enterprise RFQ',
        category: 'CNC Machining',
        state: 'Karnataka',
        city: 'Bengaluru',
        hub: 'Bommasandra Industrial Area',
        deliveryPlace: 'Whitefield Aerospace Park, Bengaluru (KA)',
        quantity: 350,
        unit: 'pcs',
        targetBudget: 1925000,
        material: 'SS316L Ultrasonic Tested Bar Stock',
        tolerance: '±0.01 mm · 350 Bar Hydrostatic Pressure Test',
        certifications: ['ISO 9001:2015', 'AS9100'],
        maxLeadDays: 26,
        hoursLeft: 62,
        description: 'Deep-hole drilled and 5-axis machined hydraulic manifold blocks with deburred internal cross-ports, passivation, and 100% CMM inspection report.',
        competingBids: [
            { bidder: 'AeroPrecise MSME', city: 'Bengaluru', amount: 1840000, leadDays: 24, submittedAt: '7h ago' }
        ]
    },
    {
        id: 'RFQ-2026-DL-5011',
        title: 'IoT Asset Tracker ABS Enclosures + PCB Integration',
        buyer: 'ONDC Buyer — FleetPulse Telematics',
        orderType: 'ONDC Network',
        category: 'PCB & Electronics',
        state: 'Delhi NCR / UP',
        city: 'Noida',
        hub: 'Noida Sector 63 Electronics Hub',
        deliveryPlace: 'Noida Sector 62 Fulfillment Center (UP)',
        quantity: 6000,
        unit: 'units',
        targetBudget: 2100000,
        material: 'UV-Stabilized ABS + 2-Layer GPS/GSM PCBA',
        tolerance: 'IP67 Ultrasonic Welded · Burn-In Tested',
        certifications: ['ISO 9001:2015', 'BIS Ready'],
        maxLeadDays: 20,
        hoursLeft: 22,
        description: 'Box-build assembly combining injection-molded IP67 enclosures, Li-Po battery pack integration, and pre-tested GPS/4G PCB modules.',
        competingBids: [
            { bidder: 'Yamuna Electronics MSME', city: 'Noida', amount: 1980000, leadDays: 18, submittedAt: '3h ago' },
            { bidder: 'NCR BoxBuild Works', city: 'Gurugram', amount: 2035000, leadDays: 19, submittedAt: '6h ago' }
        ]
    },
    {
        id: 'RFQ-2026-DL-5047',
        title: 'Laser-Cut Stainless Steel Commercial Kitchen Worktables',
        buyer: 'CloudKitchen India Franchise Network',
        orderType: 'Enterprise RFQ',
        category: 'Sheet Metal',
        state: 'Delhi NCR / UP',
        city: 'Faridabad',
        hub: 'IMT Faridabad Sector 68',
        deliveryPlace: 'Gurugram Central Depot (HR)',
        quantity: 450,
        unit: 'tables',
        targetBudget: 1575000,
        material: 'SS 304 Food-Grade 16G Sheet & Tubular Legs',
        tolerance: 'TIG Welded · Matte Hairline Finish',
        certifications: ['ISO 9001:2015'],
        maxLeadDays: 16,
        hoursLeft: 38,
        description: 'Food-grade SS 304 commercial kitchen prep tables with undershelf, adjustable bullet feet, and rounded backsplash edge.',
        competingBids: [
            { bidder: 'Aravalli SteelCraft', city: 'Faridabad', amount: 1495000, leadDays: 15, submittedAt: '4h ago' }
        ]
    },
    {
        id: 'RFQ-2026-PB-6018',
        title: 'Winter Fleece Hoodies & Joggers Export Lot (EU Sizing)',
        buyer: 'Nordic Streetwear Retail AB',
        orderType: 'Export Order',
        category: 'Garment Manufacturing',
        state: 'Punjab',
        city: 'Ludhiana',
        hub: 'Focal Point Phase V Knitwear Hub',
        deliveryPlace: 'ICD Sahnewal, Ludhiana (PB)',
        quantity: 12000,
        unit: 'sets',
        targetBudget: 4560000,
        material: '360 GSM 80/20 Cotton-Poly Brushed Fleece',
        tolerance: 'AQL 1.5 · Embroidery + Metal Aglet Drawcords',
        certifications: ['SEDEX', 'OEKO-TEX'],
        maxLeadDays: 35,
        hoursLeft: 29,
        description: 'Heavyweight brushed fleece hoodie and jogger co-ord sets for European winter collection. Requires needle detection, azo-free dyes, and FSC-certified carton packing.',
        competingBids: [
            { bidder: 'Sutlej Winter Knits', city: 'Ludhiana', amount: 4320000, leadDays: 32, submittedAt: '2h ago' },
            { bidder: 'Malwa Apparel Exports', city: 'Ludhiana', amount: 4410000, leadDays: 35, submittedAt: '9h ago' }
        ]
    },
    {
        id: 'RFQ-2026-PB-6044',
        title: 'Precision Turned Brass & SS Bicycle Hub Axles',
        buyer: 'Hero / Ludhiana Mobility OEM',
        orderType: 'Enterprise RFQ',
        category: 'CNC Machining',
        state: 'Punjab',
        city: 'Ludhiana',
        hub: 'Gill Road Industrial Area',
        deliveryPlace: 'Ludhiana Assembly Plant (PB)',
        quantity: 25000,
        unit: 'pcs',
        targetBudget: 1375000,
        material: 'EN8D High-Tensile Steel · Zinc Trivalent Plated',
        tolerance: '±0.015 mm · Rolled Threads',
        certifications: ['ISO 9001:2015'],
        maxLeadDays: 18,
        hoursLeft: 13,
        description: 'CNC Swiss-turned bicycle hub axles with thread rolling, heat treatment, and 72-hour salt-spray resistant zinc plating.',
        competingBids: [
            { bidder: 'Doaba AutoTurn MSME', city: 'Ludhiana', amount: 1295000, leadDays: 16, submittedAt: '4h ago' },
            { bidder: 'Jalandhar Precision', city: 'Jalandhar', amount: 1330000, leadDays: 18, submittedAt: '10h ago' }
        ]
    },
    {
        id: 'RFQ-2026-TS-7023',
        title: 'Cleanroom HDPE Pharma Bottle Caps & Induction Liners',
        buyer: 'Genome Valley LifeSciences',
        orderType: 'Enterprise RFQ',
        category: 'Injection Molding',
        state: 'Telangana',
        city: 'Hyderabad',
        hub: 'Balanagar / Jeedimetla IDA',
        deliveryPlace: 'Genome Valley, Hyderabad (TS)',
        quantity: 250000,
        unit: 'pcs',
        targetBudget: 1125000,
        material: 'USFDA Food/Pharma-Grade Virgin HDPE',
        tolerance: 'Class 100K Cleanroom · Child-Resistant Cap',
        certifications: ['ISO 9001:2015', 'ISO 15378'],
        maxLeadDays: 14,
        hoursLeft: 21,
        description: '38mm child-resistant tamper-evident HDPE closures with pre-inserted induction heat-seal liners manufactured in ISO Class 8 cleanroom.',
        competingBids: [
            { bidder: 'Deccan MedPlast', city: 'Hyderabad', amount: 1065000, leadDays: 13, submittedAt: '2h ago' }
        ]
    },
    // Real Publicly Sourced Indian Government & PSU Manufacturing Tenders (GeM, CSIR-NAL, BHEL, Ministry of Railways, MHA, MSME)
    {
        id: 'GEM/2026/B/8435405',
        title: 'Supply of Central Fuselage Assembly Jig Structure (CSIR-NAL)',
        buyer: 'CSIR - National Aerospace Laboratories (Govt. of India)',
        orderType: 'PSU / Govt Tender',
        category: 'Sheet Metal',
        state: 'Karnataka',
        city: 'Bengaluru',
        hub: 'Kodihalli Aerospace Corridor',
        deliveryPlace: 'CSIR-NAL Kodihalli, Bengaluru - 560017 (KA)',
        quantity: 1,
        unit: 'set',
        targetBudget: 4800000,
        material: 'Aerospace Tooling Steel & Stress-Relieved Structural Frame',
        tolerance: 'Laser Tracker Certified · NAL/PUR/APMF/162/26',
        certifications: ['ISO 9001:2015', 'AS9100D', 'MSE Preference (PPP-2012)'],
        maxLeadDays: 60,
        hoursLeft: 288,
        closingDate: '2027-01-14T13:00:00+05:30',
        sourcePortal: 'GeM · CSIR-NAL',
        sourceUrl: 'https://nal.res.in/en/tenders',
        description: 'Official GeM tender (NAL/PUR/APMF/162/26) for fabrication, precision machining, and dimensional certification of a Central Fuselage Assembly Jig Structure for CSIR-NAL Bengaluru. Bid closes 14-01-2027.',
        competingBids: [
            { bidder: 'AeroJig Precision MSME', city: 'Bengaluru', amount: 4590000, leadDays: 55, submittedAt: '4h ago' }
        ]
    },
    {
        id: 'GEM/2026/B/8428359',
        title: 'Fabrication & Supply of Flap Nose Ribs, Nose Skins & Clip Metallic Tools',
        buyer: 'CSIR - National Aerospace Laboratories (Govt. of India)',
        orderType: 'PSU / Govt Tender',
        category: 'CNC Machining',
        state: 'Karnataka',
        city: 'Bengaluru',
        hub: 'Peenya / Kodihalli Aerospace Hub',
        deliveryPlace: 'CSIR-NAL ACD, Bengaluru (KA)',
        quantity: 45,
        unit: 'sets',
        targetBudget: 2650000,
        material: 'Aerospace-Grade Aluminum Alloy & Tooling Steel',
        tolerance: '±0.025 mm · NAL/PUR/ACD/221/26',
        certifications: ['ISO 9001:2015', 'AS9100D', 'MSE Preference (PPP-2012)'],
        maxLeadDays: 45,
        hoursLeft: 286,
        closingDate: '2027-01-14T11:00:00+05:30',
        sourcePortal: 'GeM · CSIR-NAL',
        sourceUrl: 'https://nal.res.in/en/tenders',
        description: 'Official GeM tender (NAL/PUR/ACD/221/26) for CNC machining and sheet-forming of aerospace flap nose ribs, nose skins, and metallic clip tooling for CSIR-NAL. Bid closes 14-01-2027.',
        competingBids: [
            { bidder: 'Peenya AeroTool Works', city: 'Bengaluru', amount: 2510000, leadDays: 42, submittedAt: '6h ago' }
        ]
    },
    {
        id: 'GEM/2026/B/8413991',
        title: 'Development, Fabrication & Supply of Smart Heater Controller Board',
        buyer: 'CSIR - National Aerospace Laboratories (Govt. of India)',
        orderType: 'PSU / Govt Tender',
        category: 'PCB Assembly',
        state: 'Karnataka',
        city: 'Bengaluru',
        hub: 'Electronic City / Kodihalli',
        deliveryPlace: 'CSIR-NAL ALD, Bengaluru (KA)',
        quantity: 50,
        unit: 'boards',
        targetBudget: 1350000,
        material: 'Multi-Layer FR4 / High-Tg PCB + Industrial SMT BOM',
        tolerance: 'IPC-A-610 Class 3 · NAL/PUR/ALD/231/26',
        certifications: ['ISO 9001:2015', 'AS9100D', 'MSE Preference (PPP-2012)'],
        maxLeadDays: 30,
        hoursLeft: 120,
        closingDate: '2027-01-07T11:00:00+05:30',
        sourcePortal: 'GeM · CSIR-NAL',
        sourceUrl: 'https://nal.res.in/en/tenders',
        description: 'Official GeM tender (NAL/PUR/ALD/231/26) for PCB fabrication, SMT assembly, firmware integration, and environmental burn-in of Smart Heater Controller Boards. Bid closes 07-01-2027.',
        competingBids: [
            { bidder: 'Deccan Avionics EMS', city: 'Bengaluru', amount: 1285000, leadDays: 28, submittedAt: '3h ago' }
        ]
    },
    {
        id: 'GEM/2026/B/8428116',
        title: 'Metal Tools & FRP Moulds (Resin Infusion) for Saras Mk-II Nacelle Panels',
        buyer: 'CSIR - National Aerospace Laboratories (Govt. of India)',
        orderType: 'PSU / Govt Tender',
        category: 'Injection Molding',
        state: 'Karnataka',
        city: 'Bengaluru',
        hub: 'Jigani / Peenya Tooling Cluster',
        deliveryPlace: 'CSIR-NAL, Bengaluru (KA)',
        quantity: 12,
        unit: 'moulds',
        targetBudget: 3400000,
        material: 'CNC-Machined Metal Master Tools & Resin-Infusion FRP Moulds',
        tolerance: 'Vacuum Tight · NAL/PUR/ACD/212/26',
        certifications: ['ISO 9001:2015', 'AS9100D', 'MSE Preference (PPP-2012)'],
        maxLeadDays: 50,
        hoursLeft: 286,
        closingDate: '2027-01-14T11:00:00+05:30',
        sourcePortal: 'GeM · CSIR-NAL',
        sourceUrl: 'https://nal.res.in/en/tenders',
        description: 'Official GeM tender (NAL/PUR/ACD/212/26) for manufacturing metal master tools and fiber-reinforced plastic moulds using resin infusion for Saras Mk-II nacelle panels. Bid closes 14-01-2027.',
        competingBids: [
            { bidder: 'Karnataka Tooling MSME', city: 'Bengaluru', amount: 3240000, leadDays: 48, submittedAt: '5h ago' }
        ]
    },
    {
        id: 'BHEL-HPEP-FR9E-2027',
        title: 'Machining of Stage 3 Nozzle FR9E & HP Moving Blades (BHEL RC Puram)',
        buyer: 'Bharat Heavy Electricals Limited (BHEL HPEP — PSU)',
        orderType: 'PSU / Govt Tender',
        category: 'CNC Machining',
        state: 'Telangana',
        city: 'Hyderabad',
        hub: 'RC Puram / Patancheru Industrial Area',
        deliveryPlace: 'BHEL HPEP, Ramachandrapuram, Sangareddy (TS)',
        quantity: 180,
        unit: 'pcs',
        targetBudget: 3150000,
        material: 'BHEL Free-Issue Alloy Steel / Forged Blanks',
        tolerance: '5-Axis Chord Length Machining · Class A',
        certifications: ['ISO 9001:2015', 'BHEL MSE Registered'],
        maxLeadDays: 60,
        hoursLeft: 44,
        closingDate: '2027-01-04T11:00:00+05:30',
        sourcePortal: 'BHEL e-Procurement (GePNIC)',
        sourceUrl: 'https://eprocurebhel.co.in/',
        description: 'Two-cover open subcontracting tender at BHEL HPEP Hyderabad for chord-length precision CNC machining of Stage 3 FR9E gas turbine nozzles and HP moving blades.',
        competingBids: [
            { bidder: 'Telangana TurboMach MSME', city: 'Hyderabad', amount: 2990000, leadDays: 56, submittedAt: '2h ago' }
        ]
    },
    {
        id: 'BHEL-BPL-22510228715',
        title: 'Complete Machining of Stator Sole Plate Assembly (Dibang Project)',
        buyer: 'Bharat Heavy Electricals Limited (BHEL Bhopal — PSU)',
        orderType: 'PSU / Govt Tender',
        category: 'Casting & Forging',
        state: 'Madhya Pradesh',
        city: 'Bhopal',
        hub: 'Govindpura / BHEL Ancillary Estate',
        deliveryPlace: 'BHEL Piplani Plant, Bhopal (MP)',
        quantity: 16,
        unit: 'units',
        targetBudget: 2950000,
        material: 'Heavy Cast / Fabricated Steel (~860 kg/unit)',
        tolerance: 'Drawing 22510228715 REV-00 · 96 kg scrap/unit',
        certifications: ['ISO 9001:2015', 'BHEL Ancillary Class A'],
        maxLeadDays: 28,
        hoursLeft: 26,
        closingDate: '2027-01-02T18:00:00+05:30',
        sourcePortal: 'BHEL e-Procurement (GePNIC)',
        sourceUrl: 'https://eprocurebhel.co.in/',
        description: 'Heavy-duty plano-milling and boring of Stator Sole Plate assemblies (~860 kg per unit) to BHEL drawing 22510228715 REV-00 for the Dibang Hydroelectric Project.',
        competingBids: [
            { bidder: 'Malwa Heavy Machining', city: 'Bhopal', amount: 2810000, leadDays: 26, submittedAt: '3h ago' }
        ]
    },
    {
        id: 'GEM/2026/B/8198173',
        title: 'Precision Tooling & CNC Component Batch — Indo German Tool Room',
        buyer: 'Ministry of MSME — Development Commissioner (IGTR Aurangabad)',
        orderType: 'PSU / Govt Tender',
        category: 'CNC Machining',
        state: 'Maharashtra',
        city: 'Aurangabad',
        hub: 'Waluj / Chikalthana MIDC',
        deliveryPlace: 'Indo German Tool Room, Aurangabad (MH)',
        quantity: 300,
        unit: 'pcs',
        targetBudget: 1680000,
        material: 'EN24 / H13 Tool Steel, Heat-Treated & Ground',
        tolerance: '±0.01 mm · Udyam MSE Purchase Preference',
        certifications: ['ISO 9001:2015', 'Udyam MSE Eligible'],
        maxLeadDays: 35,
        hoursLeft: 78,
        sourcePortal: 'GeM · Ministry of MSME',
        sourceUrl: 'https://bidplus.gem.gov.in/showbidDocument/10078178',
        description: 'Official GeM bid (GEM/2026/B/8198173) published by Indo German Tool Room (Ministry of MSME), Aurangabad with Public Procurement Policy MSE Purchase Preference.',
        competingBids: [
            { bidder: 'Marathwada ToolCraft', city: 'Aurangabad', amount: 1595000, leadDays: 32, submittedAt: '5h ago' }
        ]
    },
    {
        id: 'GEM/2026/B/SSB-10027015',
        title: 'Twill Weave Cotton Drill Fabrics (IS 177:1989 Q2) — 14,905 Metres',
        buyer: 'Sashastra Seema Bal (SSB) — Ministry of Home Affairs',
        orderType: 'PSU / Govt Tender',
        category: 'Textile Production',
        state: 'Delhi NCR',
        city: 'New Delhi',
        hub: 'FHQ SSB New Delhi / NCR Textile Hub',
        deliveryPlace: 'FHQ Sashastra Seema Bal, New Delhi',
        quantity: 14905,
        unit: 'metres',
        targetBudget: 2385000,
        material: '100% Cotton Twill Weave Drill Cloth (IS 177:1989 Q2)',
        tolerance: 'BIS IS 177:1989 · MSE OEM Purchase Preference',
        certifications: ['ISO 9001:2015', 'Udyam MSE OEM'],
        maxLeadDays: 40,
        hoursLeft: 96,
        sourcePortal: 'GeM · Ministry of Home Affairs',
        sourceUrl: 'https://bidplus.gem.gov.in/showbidDocument/10027015',
        description: 'Official GeM tender for 14,905 metres of Twill Weave Cotton Drill cloth per IS 177:1989 (Q2) for Sashastra Seema Bal (CAPF). Purchase preference strictly for Udyam-verified MSE manufacturers.',
        competingBids: [
            { bidder: 'Panipat Defence Textiles', city: 'Noida', amount: 2260000, leadDays: 36, submittedAt: '4h ago' }
        ]
    }
];

const ONDC_SYNCED_ORDERS_KEY = 'makrbazar_ondc_synced_orders_v1';

// Merge any live ONDC B2B RFQs synced from ondc.html into SEED_ORDERS
(function loadOndcSyncedOrders() {
    try {
        const raw = localStorage.getItem(ONDC_SYNCED_ORDERS_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return;
        const existingIds = new Set(SEED_ORDERS.map(o => o.id));
        parsed.forEach(order => {
            if (!order || !order.id || existingIds.has(order.id)) return;
            SEED_ORDERS.unshift(order);
            existingIds.add(order.id);
        });
    } catch {
        // ignore storage errors
    }
})();

// Helpers
function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function formatINR(amount) {
    return '₹' + Math.round(amount).toLocaleString('en-IN');
}

function computeUnitPriceValue(total, quantity) {
    const raw = total / quantity;
    return Number(raw.toFixed(4));
}

function formatINRUnit(total, quantity) {
    const unit = computeUnitPriceValue(total, quantity);
    return '₹' + unit.toLocaleString('en-IN', { maximumFractionDigits: 4 });
}

function formatCroresLakhs(amount) {
    if (amount >= 10000000) {
        return '₹' + (amount / 10000000).toFixed(2) + ' Cr';
    }
    return '₹' + (amount / 100000).toFixed(1) + ' L';
}

const MSME_DEADLINES_STORAGE_KEY = 'makrbazar_order_deadlines_v1';

function initOrderDeadlines() {
    let stored = {};
    try {
        const raw = localStorage.getItem(MSME_DEADLINES_STORAGE_KEY);
        if (raw) stored = JSON.parse(raw) || {};
    } catch {
        stored = {};
    }
    const now = Date.now();
    const dynamicOrders = SEED_ORDERS.filter(o => !o.closingDate);
    const allDynamicExpired = dynamicOrders.length > 0 && dynamicOrders.every(
        order => typeof stored[order.id] === 'number' && Number.isFinite(stored[order.id]) && stored[order.id] <= now
    );
    let changed = false;
    SEED_ORDERS.forEach(order => {
        if (order.closingDate) {
            const fixedTs = Date.parse(order.closingDate);
            if (Number.isFinite(fixedTs)) {
                order.expiresAt = fixedTs;
                return;
            }
        }
        if (!allDynamicExpired && typeof stored[order.id] === 'number' && Number.isFinite(stored[order.id])) {
            order.expiresAt = stored[order.id];
        } else {
            order.expiresAt = now + order.hoursLeft * 60 * 60 * 1000;
            stored[order.id] = order.expiresAt;
            changed = true;
        }
    });
    if (changed) {
        try {
            localStorage.setItem(MSME_DEADLINES_STORAGE_KEY, JSON.stringify(stored));
        } catch {
            // ignore storage quota errors
        }
    }
}
initOrderDeadlines();

function getOrderRemainingMs(order) {
    return Math.max(0, order.expiresAt - Date.now());
}

function isOrderClosed(order) {
    return getOrderRemainingMs(order) <= 0;
}

function formatTimeLeft(order) {
    const ms = getOrderRemainingMs(order);
    if (ms <= 0) return 'Closed';
    const totalMins = Math.ceil(ms / 60000);
    if (totalMins < 60) return `${totalMins}m left`;
    const totalHours = Math.floor(totalMins / 60);
    if (totalHours < 24) {
        const mins = totalMins % 60;
        return `${totalHours}h ${mins}m left`;
    }
    const d = Math.floor(totalHours / 24);
    const h = totalHours % 24;
    return `${d}d ${h}h left`;
}

function getStoredBids() {
    try {
        const raw = localStorage.getItem(MSME_BIDS_STORAGE_KEY);
        return raw ? JSON.parse(raw) : {};
    } catch {
        return {};
    }
}

function saveStoredBids(bidsMap) {
    localStorage.setItem(MSME_BIDS_STORAGE_KEY, JSON.stringify(bidsMap));
}

// Portal Application
(function initMsmeOrdersPortal() {
    const ordersGrid = document.getElementById('ordersGrid');
    if (!ordersGrid) return;

    // Auth check: redirect to login if no MSME session
    const session = getMsmeSession();
    if (!session) {
        window.location.href = 'msme-login.html?redirect=msme-orders.html';
        return;
    }

    // State
    let activeView = 'orders'; // 'orders' | 'places' | 'mybids'
    let filters = {
        search: '',
        state: 'all',
        city: 'all',
        category: 'all',
        orderType: 'all',
        sort: 'closing',
        urgentOnly: false,
        matchedCapsOnly: false
    };
    let activeModalOrderId = null;

    // Populate user profile in header & banner
    const initials = session.companyName
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map(w => w[0].toUpperCase())
        .join('');

    document.getElementById('msmeAvatar').textContent = initials || 'MS';
    document.getElementById('headerCompanyName').textContent = session.companyName;
    document.getElementById('headerCompanyLoc').textContent = `${session.city}, ${session.state}`;
    document.getElementById('portalWelcomeTitle').textContent = `${session.companyName} — Order Marketplace`;
    document.getElementById('bannerUdyamBadge').textContent = `✓ ${session.udyamNo} (${session.tier} MSME)`;
    const bannerOndcBadge = document.getElementById('bannerOndcBadge');
    if (bannerOndcBadge && session.ondc && session.ondc.linked) {
        bannerOndcBadge.textContent = `● ONDC Connected · ${session.ondc.providerId} · ${session.ondc.domain} (${session.ondc.stdCode}) ↗`;
    }
    document.getElementById('bannerProfileMeta').textContent = `${session.hub || session.city}, ${session.state} · Capabilities: ${(session.capabilities || []).join(', ')}`;
    document.getElementById('kpiUserState').textContent = session.state;
    document.getElementById('nearFactoryBtn').textContent = `Near My Factory (${session.state})`;

    // Logout & Switch MSME
    document.getElementById('logoutBtn').addEventListener('click', () => {
        clearMsmeSession();
        window.location.href = 'msme-login.html';
    });
    document.getElementById('switchAccountBtn').addEventListener('click', () => {
        window.location.href = 'msme-login.html?redirect=msme-orders.html';
    });

    // Get my bids for current logged-in MSME
    function getMyBidsMap() {
        const all = getStoredBids();
        return all[session.id] || {};
    }

    function setMyBid(orderId, bidObj) {
        const all = getStoredBids();
        if (!all[session.id]) all[session.id] = {};
        all[session.id][orderId] = bidObj;
        saveStoredBids(all);
    }

    function removeMyBid(orderId) {
        const all = getStoredBids();
        if (all[session.id]) {
            delete all[session.id][orderId];
            saveStoredBids(all);
        }
    }

    // Combined bid ladder for an order (sorted ascending by amount -> index 0 is L1)
    function getOrderBidLadder(order) {
        const allStoredBids = getStoredBids();
        const ladder = order.competingBids.map(b => ({
            ...b,
            isMe: false
        }));

        let anonCounter = 0;
        Object.entries(allStoredBids).forEach(([msmeId, ordersMap]) => {
            const bid = ordersMap && ordersMap[order.id];
            if (!bid) return;
            const isMe = msmeId === session.id;
            if (!isMe) anonCounter += 1;
            ladder.push({
                bidder: isMe ? `${session.companyName} (You)` : `Verified MSME #${anonCounter}`,
                city: isMe ? (bid.dispatchFrom || session.city) : (bid.bidderState || 'India'),
                amount: bid.amount,
                leadDays: bid.leadDays,
                submittedAt: bid.submittedAtLabel || 'Just now',
                paymentTerms: bid.paymentTerms,
                notes: bid.notes,
                isMe
            });
        });

        ladder.sort((a, b) => a.amount - b.amount || a.leadDays - b.leadDays);
        return ladder;
    }

    function getLowestCompetingBid(order) {
        const competing = getOrderBidLadder(order).filter(b => !b.isMe);
        return competing.reduce((min, b) => Math.min(min, b.amount), Infinity);
    }

    function getOrderL1(order) {
        const ladder = getOrderBidLadder(order);
        return ladder.length > 0 ? ladder[0] : null;
    }

    function getMyRank(order) {
        const ladder = getOrderBidLadder(order);
        const idx = ladder.findIndex(b => b.isMe);
        return idx === -1 ? null : idx + 1;
    }

    // Populate state & city dropdowns
    const uniqueStates = [...new Set(SEED_ORDERS.map(o => o.state))];
    const stateFilterEl = document.getElementById('stateFilter');
    const cityFilterEl = document.getElementById('cityFilter');

    uniqueStates.forEach(st => {
        const opt = document.createElement('option');
        opt.value = st;
        opt.textContent = st;
        stateFilterEl.appendChild(opt);
    });

    function refreshCityDropdown() {
        const currentCity = filters.city;
        const matchingOrders = filters.state === 'all'
            ? SEED_ORDERS
            : SEED_ORDERS.filter(o => o.state === filters.state);
        const cities = [...new Set(matchingOrders.map(o => o.city))];

        cityFilterEl.innerHTML = '<option value="all">All Cities / Hubs</option>';
        cities.forEach(city => {
            const opt = document.createElement('option');
            opt.value = city;
            opt.textContent = city;
            cityFilterEl.appendChild(opt);
        });

        if (cities.includes(currentCity)) {
            cityFilterEl.value = currentCity;
        } else {
            filters.city = 'all';
            cityFilterEl.value = 'all';
        }
    }

    // Render Place-Wise Explorer Strip
    function renderPlaceStrip() {
        const container = document.getElementById('placeCardsRow');
        const totalValue = SEED_ORDERS.reduce((sum, o) => sum + o.targetBudget, 0);

        const cards = [
            {
                state: 'all',
                label: 'All India',
                count: SEED_ORDERS.length,
                hubs: '7 States · 14 Hubs',
                value: totalValue
            },
            ...uniqueStates.map(st => {
                const stOrders = SEED_ORDERS.filter(o => o.state === st);
                const cities = [...new Set(stOrders.map(o => o.city))];
                return {
                    state: st,
                    label: st,
                    count: stOrders.length,
                    hubs: cities.join(', '),
                    value: stOrders.reduce((s, o) => s + o.targetBudget, 0)
                };
            })
        ];

        container.innerHTML = cards.map(c => `
            <button type="button" class="place-pill-card ${filters.state === c.state ? 'active' : ''}" data-state="${escapeHtml(c.state)}">
                <div class="place-pill-name">
                    <span>${escapeHtml(c.label)}${c.state === session.state ? ' ★' : ''}</span>
                    <span class="place-pill-count">${c.count}</span>
                </div>
                <div class="place-pill-hubs">${escapeHtml(c.hubs)}</div>
                <div class="place-pill-value">${formatCroresLakhs(c.value)} open</div>
            </button>
        `).join('');

        container.querySelectorAll('.place-pill-card').forEach(card => {
            card.addEventListener('click', () => {
                filters.state = card.dataset.state;
                filters.city = 'all';
                stateFilterEl.value = filters.state;
                refreshCityDropdown();
                renderAll();
            });
        });
    }

    // Update KPI Strip
    function updateKpis() {
        const myBids = getMyBidsMap();
        const myBidIds = Object.keys(myBids);
        let leadingCount = 0;
        myBidIds.forEach(oid => {
            const ord = SEED_ORDERS.find(o => o.id === oid);
            if (ord && getMyRank(ord) === 1) leadingCount++;
        });

        const localOrdersCount = SEED_ORDERS.filter(o => o.state === session.state).length;
        const totalBudget = SEED_ORDERS.reduce((s, o) => s + o.targetBudget, 0);

        document.getElementById('kpiOpenOrders').textContent = SEED_ORDERS.length;
        document.getElementById('kpiLocalOrders').textContent = localOrdersCount;
        document.getElementById('kpiMyBids').textContent = myBidIds.length;
        document.getElementById('kpiMyBidsSub').textContent = `${leadingCount} leading (L1) · ${myBidIds.length - leadingCount} outbid`;
        document.getElementById('kpiTotalValue').textContent = formatCroresLakhs(totalBudget);
        document.getElementById('ordersCountBadge').textContent = SEED_ORDERS.length;
        document.getElementById('myBidsCountBadge').textContent = myBidIds.length;
    }

    // Filter & Sort Orders
    function getFilteredOrders() {
        const q = filters.search.trim().toLowerCase();
        const userCaps = session.capabilities || [];

        let list = SEED_ORDERS.filter(o => {
            if (filters.state !== 'all' && o.state !== filters.state) return false;
            if (filters.city !== 'all' && o.city !== filters.city) return false;
            if (filters.category !== 'all' && o.category !== filters.category) return false;
            if (filters.orderType !== 'all' && o.orderType !== filters.orderType) return false;
            if (filters.urgentOnly) {
                const remMs = getOrderRemainingMs(o);
                if (remMs <= 0 || remMs >= 24 * 60 * 60 * 1000) return false;
            }
            if (filters.matchedCapsOnly && userCaps.length > 0 && !userCaps.includes(o.category)) return false;

            if (q) {
                const hay = `${o.id} ${o.title} ${o.buyer} ${o.state} ${o.city} ${o.hub} ${o.category} ${o.material} ${o.sourcePortal || ''}`.toLowerCase();
                if (!hay.includes(q)) return false;
            }
            return true;
        });

        list.sort((a, b) => {
            if (filters.sort === 'closing') {
                const ra = getOrderRemainingMs(a);
                const rb = getOrderRemainingMs(b);
                if (ra === 0 && rb > 0) return 1;
                if (rb === 0 && ra > 0) return -1;
                return ra - rb;
            }
            if (filters.sort === 'value_desc') return b.targetBudget - a.targetBudget;
            if (filters.sort === 'bids_asc') return getOrderBidLadder(a).length - getOrderBidLadder(b).length;
            if (filters.sort === 'l1_asc') {
                const la = getOrderL1(a)?.amount ?? a.targetBudget;
                const lb = getOrderL1(b)?.amount ?? b.targetBudget;
                return la - lb;
            }
            return 0;
        });

        return list;
    }

    // Render Single Order Card HTML
    function renderOrderCardHtml(order) {
        const ladder = getOrderBidLadder(order);
        const l1 = ladder[0];
        const myRank = getMyRank(order);
        const myBid = getMyBidsMap()[order.id];
        const isLocal = order.state === session.state;
        const closed = isOrderClosed(order);
        const remainingHours = getOrderRemainingMs(order) / 3600000;
        const isUrgent = !closed && remainingHours < 16;

        let cardClass = 'order-card';
        if (myRank === 1) cardClass += ' is-leading';
        else if (myRank) cardClass += ' has-my-bid';

        let myBidBadge = '';
        if (myRank === 1) {
            myBidBadge = `<span class="badge badge-green">Your Bid: L1 Leading (${formatINR(myBid.amount)})</span>`;
        } else if (myRank) {
            myBidBadge = `<span class="badge badge-amber">Your Bid: L${myRank} Outbid (${formatINR(myBid.amount)})</span>`;
        }

        const orderTypeBadgeClass =
            order.orderType === 'ONDC Network' ? 'badge-green' :
            order.orderType === 'Export Order' ? 'badge-amber' :
            order.orderType === 'PSU / Govt Tender' ? 'badge-slate' : 'badge-blue';

        const safeSourceUrl = order.sourceUrl && /^https?:\/\//i.test(order.sourceUrl) ? order.sourceUrl : '';
        const sourceLinkHtml = safeSourceUrl
            ? `<a href="${escapeHtml(safeSourceUrl)}" target="_blank" rel="noopener noreferrer" class="badge badge-blue" style="text-decoration:none;">↗ ${escapeHtml(order.sourcePortal || 'Official Portal')}</a>`
            : (order.orderType === 'ONDC Network'
                ? `<a href="ondc.html#workbench" class="badge badge-green" style="text-decoration:none;">ONDC Beckn Node ↗</a>`
                : '');

        return `
            <article class="${cardClass}" data-order-id="${escapeHtml(order.id)}">
                <div class="order-card-top">
                    <div>
                        <div class="order-rfq-row">
                            <span class="rfq-code">${escapeHtml(order.id)}</span>
                            <span class="badge ${orderTypeBadgeClass}">${escapeHtml(order.orderType)}</span>
                            <span class="badge badge-slate">${escapeHtml(order.category)}</span>
                            ${sourceLinkHtml}
                            ${isLocal ? '<span class="badge badge-blue">In Your State</span>' : ''}
                            ${myBidBadge}
                        </div>
                        <h3 class="order-title">${escapeHtml(order.title)}</h3>
                        <div class="order-buyer">Buyer: <strong>${escapeHtml(order.buyer)}</strong></div>
                    </div>
                    <span class="countdown-pill ${isUrgent || closed ? 'urgent' : ''}">${formatTimeLeft(order)}</span>
                </div>

                <div class="order-place-box">
                    <div class="place-main">
                        <span>📍</span>
                        <span>${escapeHtml(order.hub)}, ${escapeHtml(order.city)}, ${escapeHtml(order.state)}</span>
                    </div>
                    <div class="place-delivery">Delivery: ${escapeHtml(order.deliveryPlace)}</div>
                </div>

                <div class="order-specs-grid">
                    <div class="spec-box">
                        <div class="spec-label">Quantity</div>
                        <div class="spec-val">${Number(order.quantity).toLocaleString('en-IN')} ${escapeHtml(order.unit)}</div>
                    </div>
                    <div class="spec-box">
                        <div class="spec-label">Target Budget</div>
                        <div class="spec-val">${formatINR(order.targetBudget)}</div>
                    </div>
                    <div class="spec-box">
                        <div class="spec-label">Max Lead Time</div>
                        <div class="spec-val">${Number(order.maxLeadDays)} days</div>
                    </div>
                </div>

                <div class="order-tags">
                    <span class="spec-tag">${escapeHtml(order.material)}</span>
                    ${(order.certifications || []).map(c => `<span class="spec-tag">✓ ${escapeHtml(c)}</span>`).join('')}
                </div>

                <div class="order-bid-footer">
                    <div class="bid-summary-stats">
                        <div>
                            <div class="l1-label">Current L1 Lowest Bid</div>
                            <div class="l1-price">${l1 ? formatINR(l1.amount) : 'No bids yet'}</div>
                        </div>
                        <div>
                            <div class="l1-label">Total Bids</div>
                            <div style="font-size: 14px; font-weight: 700; color: var(--gray-800);">${ladder.length} MSME${ladder.length === 1 ? '' : 's'}</div>
                        </div>
                    </div>
                    <button type="button" class="btn ${closed ? 'btn-outline' : (myBid ? 'btn-outline' : 'btn-primary')} open-bid-btn" data-order-id="${order.id}">
                        ${closed ? 'View Closed Auction' : (myBid ? 'Revise Bid' : 'View & Place Bid →')}
                    </button>
                </div>
            </article>
        `;
    }

    // Render View 1: Orders Grid
    function renderOrdersGrid(filtered) {
        document.getElementById('resultsCountText').textContent = `Showing ${filtered.length} of ${SEED_ORDERS.length} open orders`;

        if (filtered.length === 0) {
            ordersGrid.innerHTML = `
                <div class="empty-state" style="grid-column: 1 / -1;">
                    <h3>No orders match your current filters</h3>
                    <p>Try expanding your state/city selection or clearing search filters to explore more industrial clusters.</p>
                    <button type="button" class="btn btn-primary" id="emptyResetBtn">Show All Open Orders</button>
                </div>
            `;
            document.getElementById('emptyResetBtn').addEventListener('click', resetAllFilters);
            return;
        }

        ordersGrid.innerHTML = filtered.map(renderOrderCardHtml).join('');
        bindBidButtons(ordersGrid);
    }

    // Render View 2: Place-Wise Grouped Hub View
    function renderPlaceWiseHubs(filtered) {
        const container = document.getElementById('hubGroupsContainer');
        document.getElementById('resultsCountText').textContent = `Grouped ${filtered.length} orders place-wise`;

        if (filtered.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <h3>No places match your current filters</h3>
                    <p>Reset your filters to view all 7 manufacturing states and 14 industrial hubs.</p>
                    <button type="button" class="btn btn-primary" id="emptyHubResetBtn">Reset Filters</button>
                </div>
            `;
            document.getElementById('emptyHubResetBtn').addEventListener('click', resetAllFilters);
            return;
        }

        // Group by State
        const byState = {};
        filtered.forEach(o => {
            if (!byState[o.state]) byState[o.state] = [];
            byState[o.state].push(o);
        });

        // Sort user's home state first
        const stateNames = Object.keys(byState).sort((a, b) => {
            if (a === session.state) return -1;
            if (b === session.state) return 1;
            return byState[b].length - byState[a].length;
        });

        container.innerHTML = stateNames.map(st => {
            const stOrders = byState[st];
            const cities = [...new Set(stOrders.map(o => o.city))];
            const totalVal = stOrders.reduce((s, o) => s + o.targetBudget, 0);

            return `
                <section class="hub-group-card">
                    <div class="hub-group-header">
                        <div>
                            <div class="hub-group-title">
                                <span>📍 ${st}</span>
                                ${st === session.state ? '<span class="badge badge-blue">Your Factory State</span>' : ''}
                            </div>
                            <div style="font-size: 13px; color: var(--gray-500); margin-top: 3px;">
                                Industrial Hubs: ${cities.join(' · ')}
                            </div>
                        </div>
                        <div class="hub-group-stats">
                            <div><strong>${stOrders.length}</strong> Open Order${stOrders.length === 1 ? '' : 's'}</div>
                            <div><strong>${formatCroresLakhs(totalVal)}</strong> Cluster Value</div>
                        </div>
                    </div>
                    <div class="hub-group-orders">
                        ${stOrders.map(renderOrderCardHtml).join('')}
                    </div>
                </section>
            `;
        }).join('');

        bindBidButtons(container);
    }

    // Render View 3: My Bids
    function renderMyBids() {
        const container = document.getElementById('myBidsList');
        const myBids = getMyBidsMap();
        const entries = Object.entries(myBids);

        if (entries.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <h3>You haven't placed any bids yet</h3>
                    <p>Browse place-wise manufacturing orders and submit your first competitive quote to start winning RFQs.</p>
                    <button type="button" class="btn btn-primary" id="goBrowseOrdersBtn">Explore Place-Wise Orders</button>
                </div>
            `;
            document.getElementById('goBrowseOrdersBtn').addEventListener('click', () => switchView('orders'));
            return;
        }

        container.innerHTML = entries.map(([orderId, bid]) => {
            const order = SEED_ORDERS.find(o => o.id === orderId);
            if (!order) return '';
            const l1 = getOrderL1(order);
            const rank = getMyRank(order);
            const diffFromL1 = l1 ? bid.amount - l1.amount : 0;

            return `
                <div class="my-bid-row">
                    <div>
                        <div class="order-rfq-row">
                            <span class="rfq-code">${order.id}</span>
                            <span class="badge ${rank === 1 ? 'badge-green' : 'badge-amber'}">
                                ${rank === 1 ? 'L1 Leading Bid' : `Rank L${rank} · Outbid by ${formatINR(diffFromL1)}`}
                            </span>
                            <span class="countdown-pill ${isOrderClosed(order) ? 'urgent' : ''}">${formatTimeLeft(order)}</span>
                        </div>
                        <div style="font-size: 16px; font-weight: 700; color: var(--gray-900);">${order.title}</div>
                        <div style="font-size: 12.5px; color: var(--gray-500); margin-top: 3px;">
                            📍 ${order.city}, ${order.state} · Buyer: ${order.buyer}
                        </div>
                    </div>

                    <div>
                        <div class="spec-label">Your Bid</div>
                        <div style="font-size: 16px; font-weight: 700; color: var(--primary);">${formatINR(bid.amount)}</div>
                        <div style="font-size: 11.5px; color: var(--gray-500);">${formatINRUnit(bid.amount, order.quantity)} / ${order.unit}</div>
                    </div>

                    <div>
                        <div class="spec-label">Current L1</div>
                        <div style="font-size: 15px; font-weight: 700; color: var(--success-text);">${l1 ? formatINR(l1.amount) : '-'}</div>
                        <div style="font-size: 11.5px; color: var(--gray-500);">Target: ${formatINR(order.targetBudget)}</div>
                    </div>

                    <div>
                        <div class="spec-label">Lead Time &amp; Terms</div>
                        <div style="font-size: 13.5px; font-weight: 600; color: var(--gray-800);">${bid.leadDays} days</div>
                        <div style="font-size: 11.5px; color: var(--gray-500);">${escapeHtml(bid.paymentTerms)}</div>
                    </div>

                    <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                        <button type="button" class="btn btn-primary btn-sm open-bid-btn" data-order-id="${order.id}">Revise Bid</button>
                        <button type="button" class="btn btn-danger-ghost btn-sm quick-withdraw-btn" data-order-id="${order.id}">Withdraw</button>
                    </div>
                </div>
            `;
        }).join('');

        bindBidButtons(container);
        container.querySelectorAll('.quick-withdraw-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const oid = btn.dataset.orderId;
                const ord = SEED_ORDERS.find(o => o.id === oid);
                if (ord && isOrderClosed(ord)) {
                    showToast(`Auction ${oid} has closed; bids can no longer be withdrawn.`);
                    return;
                }
                removeMyBid(oid);
                showToast(`Withdrew your bid on ${oid}.`);
                renderAll();
            });
        });
    }

    function bindBidButtons(root) {
        root.querySelectorAll('.open-bid-btn').forEach(btn => {
            btn.addEventListener('click', () => openBidModal(btn.dataset.orderId));
        });
    }

    // ==================== BIDDING MODAL ====================
    const modalBackdrop = document.getElementById('bidModalBackdrop');
    const bidUnitPriceEl = document.getElementById('bidUnitPrice');
    const bidTotalAmountEl = document.getElementById('bidTotalAmount');
    const bidLeadTimeEl = document.getElementById('bidLeadTime');
    const bidPaymentTermsEl = document.getElementById('bidPaymentTerms');
    const bidDispatchFromEl = document.getElementById('bidDispatchFrom');
    const bidNotesEl = document.getElementById('bidNotes');
    const bidLiveFeedbackEl = document.getElementById('bidLiveFeedback');
    const withdrawBidBtn = document.getElementById('withdrawBidBtn');

    function openBidModal(orderId) {
        const order = SEED_ORDERS.find(o => o.id === orderId);
        if (!order) return;
        activeModalOrderId = orderId;

        const existingMyBid = getMyBidsMap()[orderId];
        const ladder = getOrderBidLadder(order);
        const lowestCompeting = getLowestCompetingBid(order);

        // Header
        const modalSourceBadge = order.sourceUrl && /^https?:\/\//i.test(order.sourceUrl)
            ? `<a href="${escapeHtml(order.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="badge badge-blue" style="text-decoration:none;">↗ ${escapeHtml(order.sourcePortal || 'Official Tender Portal')}</a>`
            : '';
        document.getElementById('modalBadgesRow').innerHTML = `
            <span class="rfq-code">${escapeHtml(order.id)}</span>
            <span class="badge badge-blue">${escapeHtml(order.orderType)}</span>
            <span class="badge badge-slate">${escapeHtml(order.category)}</span>
            ${modalSourceBadge}
            <span class="countdown-pill ${isOrderClosed(order) || getOrderRemainingMs(order) < 16 * 3600000 ? 'urgent' : ''}">${formatTimeLeft(order)}</span>
        `;
        document.getElementById('modalOrderTitle').textContent = order.title;
        document.getElementById('modalOrderBuyer').textContent = `Verified Buyer: ${order.buyer}`;

        // Place specs
        document.getElementById('modalPlaceSpecs').innerHTML = `
            <div class="spec-detail-item"><div class="k">Order Industrial Cluster</div><div class="v">${escapeHtml(order.hub)}, ${escapeHtml(order.city)}</div></div>
            <div class="spec-detail-item"><div class="k">State</div><div class="v">${escapeHtml(order.state)}</div></div>
            <div class="spec-detail-item"><div class="k">Delivery Location</div><div class="v">${escapeHtml(order.deliveryPlace)}</div></div>
            <div class="spec-detail-item"><div class="k">Max Delivery Timeline</div><div class="v">${Number(order.maxLeadDays)} Days</div></div>
        `;

        // Technical specs
        document.getElementById('modalOrderDesc').textContent = order.description;
        document.getElementById('modalTechSpecs').innerHTML = `
            <div class="spec-detail-item"><div class="k">Order Quantity</div><div class="v">${Number(order.quantity).toLocaleString('en-IN')} ${escapeHtml(order.unit)}</div></div>
            <div class="spec-detail-item"><div class="k">Buyer Target Budget</div><div class="v">${formatINR(order.targetBudget)}</div></div>
            <div class="spec-detail-item"><div class="k">Material</div><div class="v">${escapeHtml(order.material)}</div></div>
            <div class="spec-detail-item"><div class="k">Quality &amp; Tolerance</div><div class="v">${escapeHtml(order.tolerance)}</div></div>
        `;

        // Bid ladder
        document.getElementById('modalBidLadder').innerHTML = ladder.map((b, i) => `
            <div class="bid-ladder-row ${i === 0 ? 'is-l1' : ''} ${b.isMe ? 'is-me' : ''}">
                <div>
                    <strong>L${i + 1} · ${escapeHtml(b.bidder)}</strong>
                    <div style="font-size: 11.5px; color: var(--gray-500);">📍 ${escapeHtml(b.city)} · ${b.leadDays} days · ${escapeHtml(b.submittedAt)}</div>
                </div>
                <div style="text-align: right;">
                    <div style="font-weight: 700; color: var(--gray-900);">${formatINR(b.amount)}</div>
                    <div style="font-size: 11px; color: var(--gray-500);">${formatINRUnit(b.amount, order.quantity)}/${escapeHtml(order.unit)}</div>
                </div>
            </div>
        `).join('');

        // Form pre-fill
        const closed = isOrderClosed(order);
        const isExternalGovTender = order.orderType === 'PSU / Govt Tender' && order.sourceUrl && /^https?:\/\//i.test(order.sourceUrl);
        document.getElementById('bidUnitLabel').textContent = order.unit;
        document.getElementById('bidFormHeading').textContent = closed
            ? 'Auction Closed'
            : (isExternalGovTender
                ? 'Prepare Local Bid Estimate (Official Filing on Govt Portal)'
                : (existingMyBid ? 'Revise Your Active Bid' : 'Place Your Competitive Bid'));
        const submitBtn = document.getElementById('submitBidBtn');
        submitBtn.textContent = closed
            ? 'Bidding Closed'
            : (isExternalGovTender
                ? (existingMyBid ? 'Update Local Draft' : 'Save Local Bid Draft')
                : (existingMyBid ? 'Update Bid' : 'Submit Competitive Bid'));
        submitBtn.disabled = closed;

        let govNotice = document.getElementById('govTenderBidNotice');
        if (isExternalGovTender) {
            if (!govNotice) {
                govNotice = document.createElement('div');
                govNotice.id = 'govTenderBidNotice';
                govNotice.style.cssText = 'margin:10px 0 14px;padding:12px 14px;background:#FEF3C7;border:1px solid #F59E0B;border-radius:10px;font-size:13px;color:#92400E;line-height:1.5;';
                document.getElementById('bidFormHeading').after(govNotice);
            }
            govNotice.innerHTML = `<strong>Official Government Tender:</strong> Bids saved here are local pricing drafts on Makrbazar and are <strong>not transmitted</strong> to the procurement authority. Submit your official bid on <a href="${escapeHtml(order.sourceUrl)}" target="_blank" rel="noopener noreferrer" style="color:#1D4ED8;font-weight:600;text-decoration:underline;">${escapeHtml(order.sourcePortal || 'the official government portal')} ↗</a>.`;
            govNotice.style.display = 'block';
        } else if (govNotice) {
            govNotice.style.display = 'none';
        }
        withdrawBidBtn.style.display = (!closed && existingMyBid) ? 'inline-flex' : 'none';

        const suggestedTotal = existingMyBid
            ? existingMyBid.amount
            : Math.round((Math.min(lowestCompeting, order.targetBudget) * 0.98) / 1000) * 1000;

        bidTotalAmountEl.value = suggestedTotal;
        bidUnitPriceEl.value = computeUnitPriceValue(suggestedTotal, order.quantity);
        bidLeadTimeEl.max = order.maxLeadDays;
        bidLeadTimeEl.value = existingMyBid ? Math.min(existingMyBid.leadDays, order.maxLeadDays) : Math.max(1, Math.min(order.maxLeadDays, order.maxLeadDays - 3));
        bidPaymentTermsEl.value = existingMyBid ? existingMyBid.paymentTerms : '30% Advance, 70% on QC';
        bidDispatchFromEl.value = existingMyBid ? existingMyBid.dispatchFrom : `${session.hub || session.city}, ${session.city}, ${session.state}`;
        bidNotesEl.value = existingMyBid ? (existingMyBid.notes || '') : '';

        updateLiveBidFeedback(order);

        modalBackdrop.classList.add('open');
        modalBackdrop.setAttribute('aria-hidden', 'false');
    }

    function closeBidModal() {
        modalBackdrop.classList.remove('open');
        modalBackdrop.setAttribute('aria-hidden', 'true');
        activeModalOrderId = null;
    }

    function updateLiveBidFeedback(order) {
        const total = parseFloat(bidTotalAmountEl.value) || 0;
        if (total <= 0) {
            bidLiveFeedbackEl.className = 'bid-feedback-box';
            bidLiveFeedbackEl.textContent = 'Enter a valid bid amount to preview your live ranking.';
            return;
        }

        const lowestCompeting = getLowestCompetingBid(order);
        const pctVsTarget = (((order.targetBudget - total) / order.targetBudget) * 100).toFixed(1);

        if (total < lowestCompeting) {
            const diff = lowestCompeting - total;
            bidLiveFeedbackEl.className = 'bid-feedback-box leading';
            bidLiveFeedbackEl.textContent = `✓ Projected Rank: L1 (Lowest Bid) — ${formatINR(diff)} below best competing quote (${pctVsTarget}% vs target budget).`;
        } else {
            const diff = total - lowestCompeting;
            bidLiveFeedbackEl.className = 'bid-feedback-box competitive';
            bidLiveFeedbackEl.textContent = `Competing Bid — ${formatINR(diff)} above current competing L1 (${formatINR(lowestCompeting)}). Lower by ${formatINR(diff + 1000)} to take L1.`;
        }
    }

    // Sync Unit Price <-> Total Amount
    bidUnitPriceEl.addEventListener('input', () => {
        const order = SEED_ORDERS.find(o => o.id === activeModalOrderId);
        if (!order) return;
        const unit = parseFloat(bidUnitPriceEl.value) || 0;
        bidTotalAmountEl.value = Math.round(unit * order.quantity);
        updateLiveBidFeedback(order);
    });

    bidTotalAmountEl.addEventListener('input', () => {
        const order = SEED_ORDERS.find(o => o.id === activeModalOrderId);
        if (!order) return;
        const total = parseFloat(bidTotalAmountEl.value) || 0;
        bidUnitPriceEl.value = computeUnitPriceValue(total, order.quantity);
        updateLiveBidFeedback(order);
    });

    document.getElementById('placeBidForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const order = SEED_ORDERS.find(o => o.id === activeModalOrderId);
        if (!order) return;

        if (isOrderClosed(order)) {
            showToast(`Auction ${order.id} has closed and no longer accepts bids.`);
            closeBidModal();
            renderAll();
            return;
        }

        const amount = Math.round(parseFloat(bidTotalAmountEl.value));
        const leadDays = parseInt(bidLeadTimeEl.value, 10);
        const paymentTerms = bidPaymentTermsEl.value;
        const dispatchFrom = bidDispatchFromEl.value.trim();
        const notes = bidNotesEl.value.trim();

        if (!amount || amount <= 0) return;
        if (!leadDays || leadDays < 1 || leadDays > order.maxLeadDays) {
            bidLiveFeedbackEl.className = 'bid-feedback-box competitive';
            bidLiveFeedbackEl.textContent = `Delivery lead time must be between 1 and ${order.maxLeadDays} days for this RFQ.`;
            return;
        }

        setMyBid(order.id, {
            orderId: order.id,
            bidderState: session.state,
            amount,
            leadDays,
            paymentTerms,
            dispatchFrom,
            notes,
            submittedAt: new Date().toISOString(),
            submittedAtLabel: 'Just now'
        });

        const newRank = getMyRank(order);
        closeBidModal();
        renderAll();
        showToast(
            newRank === 1
                ? `Bid submitted on ${order.id} for ${formatINR(amount)} — You are now L1 Leading!`
                : `Bid submitted on ${order.id} for ${formatINR(amount)} (Current Rank: L${newRank}).`
        );
    });

    withdrawBidBtn.addEventListener('click', () => {
        if (!activeModalOrderId) return;
        const oid = activeModalOrderId;
        const order = SEED_ORDERS.find(o => o.id === oid);
        if (order && isOrderClosed(order)) {
            showToast(`Auction ${oid} has closed; bids can no longer be withdrawn.`);
            closeBidModal();
            renderAll();
            return;
        }
        removeMyBid(oid);
        closeBidModal();
        renderAll();
        showToast(`Withdrew your bid on ${oid}.`);
    });

    document.getElementById('closeModalBtn').addEventListener('click', closeBidModal);
    modalBackdrop.addEventListener('click', (e) => {
        if (e.target === modalBackdrop) closeBidModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalBackdrop.classList.contains('open')) closeBidModal();
    });

    // View Switching
    function switchView(view) {
        activeView = view;
        document.querySelectorAll('.portal-tab-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.view === view);
        });

        const showFilters = view !== 'mybids';
        document.getElementById('filterToolbar').style.display = showFilters ? 'flex' : 'none';
        document.getElementById('placeStripSection').style.display = showFilters ? 'block' : 'none';
        document.getElementById('ordersViewContainer').style.display = view === 'orders' ? 'block' : 'none';
        document.getElementById('placesViewContainer').style.display = view === 'places' ? 'block' : 'none';
        document.getElementById('myBidsViewContainer').style.display = view === 'mybids' ? 'block' : 'none';

        renderAll();
    }

    document.querySelectorAll('.portal-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    // Filter Controls
    document.getElementById('orderSearchInput').addEventListener('input', (e) => {
        filters.search = e.target.value;
        renderAll();
    });

    stateFilterEl.addEventListener('change', (e) => {
        filters.state = e.target.value;
        filters.city = 'all';
        refreshCityDropdown();
        renderAll();
    });

    cityFilterEl.addEventListener('change', (e) => {
        filters.city = e.target.value;
        renderAll();
    });

    document.getElementById('categoryFilter').addEventListener('change', (e) => {
        filters.category = e.target.value;
        renderAll();
    });

    document.getElementById('sortFilter').addEventListener('change', (e) => {
        filters.sort = e.target.value;
        renderAll();
    });

    document.querySelectorAll('.filter-chip-btn[data-type]').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-chip-btn[data-type]').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filters.orderType = btn.dataset.type;
            renderAll();
        });
    });

    document.getElementById('urgentOnlyBtn').addEventListener('click', function() {
        filters.urgentOnly = !filters.urgentOnly;
        this.classList.toggle('active', filters.urgentOnly);
        renderAll();
    });

    document.getElementById('matchedCapsBtn').addEventListener('click', function() {
        filters.matchedCapsOnly = !filters.matchedCapsOnly;
        this.classList.toggle('active', filters.matchedCapsOnly);
        renderAll();
    });

    document.getElementById('nearFactoryBtn').addEventListener('click', () => {
        filters.state = filters.state === session.state ? 'all' : session.state;
        filters.city = 'all';
        stateFilterEl.value = filters.state;
        refreshCityDropdown();
        renderAll();
    });

    function resetAllFilters() {
        filters = {
            search: '',
            state: 'all',
            city: 'all',
            category: 'all',
            orderType: 'all',
            sort: 'closing',
            urgentOnly: false,
            matchedCapsOnly: false
        };
        document.getElementById('orderSearchInput').value = '';
        stateFilterEl.value = 'all';
        refreshCityDropdown();
        document.getElementById('categoryFilter').value = 'all';
        document.getElementById('sortFilter').value = 'closing';
        document.querySelectorAll('.filter-chip-btn[data-type]').forEach(b => {
            b.classList.toggle('active', b.dataset.type === 'all');
        });
        document.getElementById('urgentOnlyBtn').classList.remove('active');
        document.getElementById('matchedCapsBtn').classList.remove('active');
        renderAll();
    }

    document.getElementById('resetFiltersBtn').addEventListener('click', resetAllFilters);

    // Toast
    let toastTimer = null;
    function showToast(msg) {
        const el = document.getElementById('toastBanner');
        el.textContent = msg;
        el.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => el.classList.remove('show'), 4200);
    }

    // Master Render
    function renderAll() {
        updateKpis();
        renderPlaceStrip();
        const filtered = getFilteredOrders();
        if (activeView === 'orders') renderOrdersGrid(filtered);
        else if (activeView === 'places') renderPlaceWiseHubs(filtered);
        else if (activeView === 'mybids') renderMyBids();
    }

    // Initial boot
    refreshCityDropdown();
    renderAll();
    setInterval(() => {
        if (!modalBackdrop.classList.contains('open')) renderAll();
    }, 60000);
})();
