export interface ProjectEpisode {
	/** เลขตอน เช่น "1", "2", "3" */
	number: string;
	/** ชื่อตอน */
	title: string;
	/** คำอธิบายสั้นๆ ของตอน */
	description: string;
	/** ภาษาที่ใช้ เช่น "C#" */
	language?: string;
	/** เทคโนโลยีที่ใช้ */
	tech?: string;
	/** แท็กสำรอง (กรณีไม่ได้แยก language / tech) */
	tags?: string[];
	/** ลิงก์ไปหน้าตอน (ใส่ทีหลังได้) */
	url?: string;
}

export interface Project {
	/** เลขลำดับโปรเจกต์ เช่น "01", "02" */
	number: string;
	/** ชื่อโปรเจกต์ */
	title: string;
	/** ปีที่ทำ (ไม่ใส่ก็ได้) */
	year?: string;
	/** คำอธิบายสั้นๆ (ขึ้นบรรทัดใหม่ด้วย \n ได้) */
	summary: string;
	/** ข้อความเสริมด้านล่างคำอธิบาย เช่น "✦ 3 episodes" (ไม่ใส่ก็ได้) */
	note?: string;
	/** รายการตอนย่อย (ไม่ใส่ก็ได้) */
	episodes?: ProjectEpisode[];
	/** ลิงก์หน้ารวมโปรเจกต์ (ไม่ใส่ก็ได้) */
	url?: string;
	/** ภาษาที่ใช้ เช่น "C#, TypeScript" (ไม่ใส่ก็ได้) */
	language?: string;
	/** เทคโนโลยีที่ใช้ (ไม่ใส่ก็ได้) */
	tech?: string;
	/** เครื่องมือ / เทคโนโลยีที่ใช้ (ไม่ใส่ก็ได้) */
	tags?: string[];
}

/**
 * แก้ไขหรือเพิ่มโปรเจกต์ของคุณที่นี่ได้เลย
 * แค่เพิ่ม object ใหม่ใน array นี้ หน้าเว็บจะแสดงให้อัตโนมัติ
 */
export const projects: Project[] = [
	{
		number: "01",
		title: "Factory Stories: Offline Edition",
		url: "/stories",
		summary:
			"Three tales from the shop floor. No internet required. Inspired by real factory work. All data is fictional.",
		note: "✦ 3 episodes",
		episodes: [
			{
				number: "1",
				title: "Goodbye, Saturday Routine",
				description:
					"Automated the collection and summarization of inspection CSV files from 58 computers across 10 belts (2 product models) on NAS into per-belt/master files and SQL Server, eliminating repetitive Saturday work.",
				language: "C#",
				tech: ".NET 8 (Console App), MSSQL, File I/O (CSV/TXT), Network Share (NAS)",
				url: "/stories/goodbye-saturday-routine",
			},
			{
				number: "2",
				title: "No More 2 PM Rush",
				description:
					"Factory intranet room booking web app built in ASP.NET Core (.NET 10) with Microsoft Entra ID SSO, subnet guard, real-time 2-day booking, transaction-locked seats, and 30-minute walk-in check-in.",
				language: "C#",
				tech: "ASP.NET Core (.NET 10), EF Core, Microsoft Entra ID SSO, SQLite / MSSQL",
				url: "/stories/no-more-2pm-rush",
			},
			{
				number: "3",
				title: "Scan It, Stock It",
				description:
					"PHP-based inventory management system for tracking parts, with handheld QR scanning for stock receiving, Kanban-based production issuance, and inventory adjustments to maintain accurate stock balances.",
				language: "PHP",
				tech: "HTML · CSS · Bootstrap · MySQL · XAMPP",
			},
		],
	},
	{
		number: "02",
		title: "TruckTalk",
		summary:
			"Real-time route chat and live GPS incident map for long-haul truck drivers, built around 1-tap safety reporting, expiring road pins, and route-based rooms instead of noisy group chats.",
		note: "✧ coming soon · MVP in planning",
		tags: ["C#", "ASP.NET Core", "SignalR", "Leaflet Map", "PWA"],
	},
	{
		number: "03",
		title: "PawsHome",
		url: "/projects/pawshome",
		summary:
			"Full-stack pet adoption and shelter management platform supporting 5 user roles (Adopter, Shelter, Foster, Rehoming, Admin) with Email OTP verification, multi-stage Docker deployment, and a read-only portfolio demo mode.",
		note: "✧ work in progress · Phase 1 MVP",
		tags: ["C#", ".NET 10 Web API", "React 19", "TypeScript", "PostgreSQL", "Docker"],
	},
	{
		number: "04",
		title: "No More PDFs in SQL: CDN Vault",
		url: "/projects/media-cdn",
		summary:
			"Integrated an existing internal edge CDN so the database keeps tiny pointers instead of heavy files. Includes default-private access, XSS block-lists, HTTP streaming proxy, short-lived HMAC-SHA256 signed URLs, audit logs, and a read-only storage-check CLI.",
		language: "C#, TypeScript",
		tech: ".NET 10, React, SQL Server, HMAC-SHA256, Docker",
	},
	{
		number: "05",
		title: "JWT In, Zero Pages Touched",
		url: "/projects/adfs-to-jwt",
		summary:
			"Migrated a 2013 ASP.NET WebForms app from retiring ADFS login to a central JWT-based auth service without rewriting business pages. Decodes Base64 payloads, verifies signatures via /v1/access, validates 3 claims fail-closed, maps Email[0] into Session, and logs every login (200 / 401).",
		language: "C#",
		tech: "ASP.NET WebForms, JWT, Base64, Session, Audit Log",
	},
];
