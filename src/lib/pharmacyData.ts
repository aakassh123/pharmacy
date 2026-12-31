export const PHARMACY = {
  name: "CityCare Pharmacy",
  tagline: "Trusted Health Partner • Gorakhpur",
  domain: "citycarepharmacy.example",
  licenseNumber: "UP-GKP-20-2024-004821",
  licenseHolder: "Rajesh Verma",
  licenseType: "Retail Drug Licence — Form 20 (Rule 61(1))",
  issuingAuthority:
    "Assistant Commissioner (Drug), Food Safety & Drug Administration, Gorakhpur Division, Uttar Pradesh – 273001, India",
  issueDate: "01 Apr 2024",
  validUntil: "31 Mar 2029",
  status: "Valid & Active",
  lastUpdated: "31 Dec 2026",
  address:
    "Shop No. 8, Ground Floor, Taramandal Road, Near Nauka Vihar Crossing, Taramandal, Gorakhpur, Uttar Pradesh – 273016",
  phone: "+91 98765 43210",
  phoneHref: "+919876543210",
  email: "info@citycarepharmacy.example",
  hours: "Mon – Sat : 9:00 AM – 8:30 PM",
  sundayHours: "Sunday : 10:00 AM – 2:00 PM",
  licenses: [
    {
      label: "Form 20 — Retail Drug Licence",
      licenseNumber: "UP-GKP-20-2024-004821",
      licenseHolder: "Rajesh Verma",
      licenseType: "Retail Drug Licence — Form 20 (Rule 61(1))",
      issuingAuthority:
        "Assistant Commissioner (Drug), Food Safety & Drug Administration, Gorakhpur Division, Uttar Pradesh – 273001, India",
      issueDate: "01 Apr 2024",
      validUntil: "31 Mar 2029",
      lastUpdated: "31 Dec 2026",
      address:
        "Shop No. 8, Ground Floor, Taramandal Road, Near Nauka Vihar Crossing, Taramandal, Gorakhpur, Uttar Pradesh – 273016",
    },
    {
      label: "Form 21 — Biological Drugs Licence",
      licenseNumber: "UP-GKP-21-2024-004822",
      licenseHolder: "Rajesh Verma",
      licenseType: "Retail Drug Licence — Form 21 (Rule 61(2))",
      issuingAuthority:
        "Assistant Commissioner (Drug), Food Safety & Drug Administration, Gorakhpur Division, Uttar Pradesh – 273001, India",
      issueDate: "01 Apr 2024",
      validUntil: "31 Mar 2029",
      lastUpdated: "31 Dec 2026",
      address:
        "Shop No. 8, Ground Floor, Taramandal Road, Near Nauka Vihar Crossing, Taramandal, Gorakhpur, Uttar Pradesh – 273016",
    },
  ],
  pharmacists: [
    {
      name: "Ankit Mishra",
      qualification: "B.Pharm (Registered Pharmacist)",
      college: "Buddha Institute of Pharmacy, GIDA, Gorakhpur",
      status: "Currently Appointed",
      registrationNo: "UPPC/2021/10482",
      authority: "Uttar Pradesh Pharmacy Council",
      updated: "31 Dec 2026",
      photo: "/images/pharmacist-1.jpg",
    },
    {
      name: "Saurabh Pandey",
      qualification: "D.Pharm (Registered Pharmacist)",
      college: "Kailash Institute of Pharmacy & Management, GIDA, Gorakhpur",
      status: "Currently Appointed",
      registrationNo: "UPPC/2022/11934",
      authority: "Uttar Pradesh Pharmacy Council",
      updated: "31 Dec 2026",
      photo: "/images/pharmacist-2.jpg",
    },
  ],
} as const;
