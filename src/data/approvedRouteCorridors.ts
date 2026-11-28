/**
 * Approved Interprovincial Route Corridors Allowlist
 * 
 * OWNER CONFIRMATION REQUIRED:
 * Corridors listed below reflect high-demand operational pairs currently supported
 * by WMS TRANSPORT fleet capacity. Full expansion to all 64 provincial permutations
 * requires documented pricing matrix and local operational proof from the business owner.
 */

export interface RouteCorridor {
  from: string;
  to: string;
  label?: string;
  status: 'approved_pending_owner_audit';
}

export const approvedRouteCorridors: RouteCorridor[] = [
  { from: "bangkok", to: "phuket", label: "กรุงเทพฯ ⇄ ภูเก็ต", status: "approved_pending_owner_audit" },
  { from: "phuket", to: "bangkok", label: "ภูเก็ต ⇄ กรุงเทพฯ", status: "approved_pending_owner_audit" },
  { from: "bangkok", to: "chiang-mai", label: "กรุงเทพฯ ⇄ เชียงใหม่", status: "approved_pending_owner_audit" },
  { from: "chiang-mai", to: "bangkok", label: "เชียงใหม่ ⇄ กรุงเทพฯ", status: "approved_pending_owner_audit" },
  { from: "bangkok", to: "samutsakhon", label: "กรุงเทพฯ ⇄ สมุทรสาคร", status: "approved_pending_owner_audit" },
  { from: "samutsakhon", to: "bangkok", label: "สมุทรสาคร ⇄ กรุงเทพฯ", status: "approved_pending_owner_audit" },
  { from: "bangkok", to: "chonburi", label: "กรุงเทพฯ ⇄ ชลบุรี", status: "approved_pending_owner_audit" },
  { from: "chonburi", to: "bangkok", label: "ชลบุรี ⇄ กรุงเทพฯ", status: "approved_pending_owner_audit" },
  { from: "samutsakhon", to: "samut-songkhram", label: "สมุทรสาคร ⇄ สมุทรสงคราม", status: "approved_pending_owner_audit" },
  { from: "samut-songkhram", to: "samutsakhon", label: "สมุทรสงคราม ⇄ สมุทรสาคร", status: "approved_pending_owner_audit" },
];

/**
 * Validates whether a given from/to pair is an approved route corridor
 */
export function isApprovedRouteCorridor(from: string, to: string): boolean {
  if (!from || !to || from === to) return false;
  return approvedRouteCorridors.some(
    (c) => c.from.toLowerCase() === from.toLowerCase() && c.to.toLowerCase() === to.toLowerCase()
  );
}

/**
 * Local cross-area corridors (Samut Sakhon ⇄ Thonburi).
 * These are operational route blocks rendered on origin/destination pages.
 * They intentionally do NOT create new URLs: the canonical origin/destination
 * hubs already exist, so route detail is embedded where it belongs.
 */
export interface LocalCrossAreaCorridor {
  origin: string;
  destination: string;
  originPage: string;
  destinationPage: string;
  route: string;
  distanceLabel: string;
  useCases: string;
  keyword: string;
}

export const localCrossAreaCorridors: LocalCrossAreaCorridor[] = [
  {
    origin: "อ้อมน้อย",
    destination: "บางแค",
    originPage: "/areas/krathumbaen-omnoi/om-noi",
    destinationPage: "/areas/bkk-thonburi/bang-khae",
    route: "ถนนเพชรเกษม → ถนนกาญจนาภิเษก",
    distanceLabel: "ประมาณ 18–25 กม.",
    useCases: "ย้ายหอพักพนักงาน ย้ายบ้านทาวน์โฮม และขนส่งสินค้าร้านค้า",
    keyword: "รถรับจ้างย้ายบ้านอ้อมน้อยไปบางแค",
  },
  {
    origin: "อ้อมน้อย",
    destination: "หนองแขม",
    originPage: "/areas/krathumbaen-omnoi/om-noi",
    destinationPage: "/areas/bkk-thonburi/nong-khaem",
    route: "ถนนเพชรเกษม → เพชรเกษม 81 → ถนนมาเจริญ",
    distanceLabel: "ประมาณ 10–15 กม.",
    useCases: "ขนของย้ายหอพัก ย้ายบ้านจัดสรร และส่งของชิ้นใหญ่",
    keyword: "รถรับจ้างขนของอ้อมน้อยไปหนองแขม",
  },
  {
    origin: "มหาชัย",
    destination: "ฝั่งธนบุรี",
    originPage: "/areas/maha-chai",
    destinationPage: "/service/bkk-thonburi",
    route: "ถนนพระราม 2 → ถนนกาญจนาภิเษก → ถนนเพชรเกษม",
    distanceLabel: "ประมาณ 30–40 กม.",
    useCases: "ย้ายบ้านทั้งหลัง ขนส่งสินค้าโรงงาน และส่งมอเตอร์ไซค์",
    keyword: "รถรับจ้างย้ายบ้านมหาชัยไปฝั่งธน",
  },
  {
    origin: "พันท้ายนรสิงห์",
    destination: "บางขุนเทียน",
    originPage: "/areas/maha-chai/phanthai-norasing",
    destinationPage: "/areas/bkk-thonburi/bang-khun-thian",
    route: "ถนนพระราม 2 → ถนนบางขุนเทียน-ชายทะเล",
    distanceLabel: "ประมาณ 25–32 กม.",
    useCases: "ขนย้ายสินค้าโรงงาน โกดัง และบ้านจัดสรรริมพระราม 2",
    keyword: "รถรับจ้างย้ายบ้านพันท้ายนรสิงห์ไปบางขุนเทียน",
  },
  {
    origin: "บางแค",
    destination: "ภาษีเจริญ",
    originPage: "/areas/bkk-thonburi/bang-khae",
    destinationPage: "/areas/bkk-thonburi/phasi-charoen",
    route: "ถนนเพชรเกษม → ถนนราชพฤกษ์ → BTS บางหว้า",
    distanceLabel: "ประมาณ 6–12 กม.",
    useCases: "ย้ายคอนโดแนว BTS บางหว้า ย้ายหอพัก และขนของขึ้นอาคารสูง",
    keyword: "รถรับจ้างย้ายคอนโดบางหว้า",
  },
];

export function getCrossAreaCorridorsForPage(href: string): LocalCrossAreaCorridor[] {
  return localCrossAreaCorridors.filter(
    (corridor) => corridor.originPage === href || corridor.destinationPage === href
  );
}

export function getCrossAreaCorridorsForProvince(province: string): LocalCrossAreaCorridor[] {
  if (province === "samutsakhon") {
    return localCrossAreaCorridors.filter(
      (corridor) =>
        corridor.originPage.startsWith("/areas/maha-chai") ||
        corridor.originPage.startsWith("/areas/krathumbaen-omnoi")
    );
  }
  if (province === "bkk-thonburi") {
    return localCrossAreaCorridors.filter(
      (corridor) =>
        corridor.destinationPage.startsWith("/areas/bkk-thonburi") ||
        corridor.destinationPage === "/service/bkk-thonburi" ||
        corridor.originPage.startsWith("/areas/bkk-thonburi")
    );
  }
  return [];
}
