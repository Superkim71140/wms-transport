export interface DimensionSpec {
  widthInternalMeters: number;
  lengthInternalMeters: number;
  heightInternalMeters: number;
  totalVolumeCbm: number;
  payloadCapacityKg: number;
  verificationStatus: 'approved_by_wms' | 'pending_field_validation' | 'verified_by_manufacturer';
  verifiedBy?: string;
  verifiedDate?: string;
  notes?: string;
}

export interface VehicleCapacityRecord {
  vehicleId: string;
  vehicleName: string;
  thaiName: string;
  dimensions: DimensionSpec;
  maxFittedItems: { itemName: string; qty: number; volumeCbm: number }[];
  limitations: string[];
}

export const vehicleCapacityData: Record<string, VehicleCapacityRecord> = {
  "standard-pickup-box-210": {
    vehicleId: "standard-pickup-box-210",
    vehicleName: "Standard Single-Cab Closed Box Pickup (2.1m)",
    thaiName: "รถกระบะตอนเดียวตู้ทึบ (ความสูงตู้ 2.1 เมตร)",
    dimensions: {
      widthInternalMeters: 1.65,
      lengthInternalMeters: 2.20,
      heightInternalMeters: 2.10,
      totalVolumeCbm: 7.62,
      payloadCapacityKg: 1200,
      verificationStatus: "approved_by_wms",
      verifiedBy: "WMS Logistical Safety Committee",
      verifiedDate: "2026-06-25",
      notes: "วัดพื้นที่ตู้ภายในจริง กว้าง 1.65 ม. × ยาว 2.20 ม. × สูง 2.10 ม. (7.62 ลบ.ม.) ความสูงรวมภายนอกรถประมาณ 2.75–2.85 ม. (ต้องใช้ทางเข้าสูง ≥3.00 ม.) น้ำหนักบรรทุกปลอดภัยตามกฎหมาย 1,000–1,200 กก."
    },
    maxFittedItems: [
      { itemName: "ที่นอน 6 ฟุต (พับหรือตั้งเอียง)", qty: 1, volumeCbm: 1.2 },
      { itemName: "ตู้เย็นขนาดใหญ่ 12 คิว (แนวตั้ง)", qty: 1, volumeCbm: 0.9 },
      { itemName: "เครื่องซักผ้าฝาหน้า", qty: 1, volumeCbm: 0.4 },
      { itemName: "โซฟา 2 ที่นั่ง", qty: 1, volumeCbm: 0.8 },
      { itemName: "กล่องกระดาษลูกฟูก Size L (50x50x50ซม.)", qty: 15, volumeCbm: 1.875 },
      { itemName: "พัดลมตั้งพื้น/เครื่องดูดฝุ่น/ของจิปาถะ", qty: 5, volumeCbm: 0.5 }
    ],
    limitations: [
      { text: "ความสูงรวมภายนอกตัวรถจากพื้นถึงหลังคาตู้ประมาณ 2.75–2.85 เมตร (ความสูงทางเข้าขั้นต่ำที่ปลอดภัย ≥3.00 เมตร) ไม่สามารถเข้าลานจอดรถชั้นใต้ดินเพดานต่ำได้ แนะนำเทียบจอดจุด Loading Bay หรือพื้นที่โล่งชั้นล่าง", isApproved: true },
      { text: "น้ำหนักบรรทุกปลอดภัยตามเกณฑ์กฎหมายรถกระบะ 4 ล้ออยู่ที่ 1,000–1,200 กิโลกรัม", isApproved: true },
      { text: "ไม่สามารถบรรทุกตู้เสื้อผ้าขนาดใหญ่กว้างเกิน 1.60 เมตรแบบชิ้นเดียวโดยไม่ถอดประกอบ", isApproved: true }
    ].map(l => l.text)
  }
};
