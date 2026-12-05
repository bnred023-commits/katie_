export interface Project {
	/** เลขลำดับโปรเจกต์ เช่น "01", "02" */
	number: string;
	/** ชื่อโปรเจกต์ */
	title: string;
	/** ปีที่ทำ */
	year: string;
	/** คำอธิบายสั้นๆ 1–2 บรรทัด */
	summary: string;
	/** เครื่องมือ / เทคโนโลยีที่ใช้ */
	tags: string[];
	/** ลิงก์เว็บจริง (ไม่ใส่ก็ได้) */
	liveUrl?: string;
	/** ลิงก์ GitHub (ไม่ใส่ก็ได้) */
	repoUrl?: string;
}

/**
 * แก้ไขหรือเพิ่มโปรเจกต์ของคุณที่นี่ได้เลย
 * แค่เพิ่ม object ใหม่ใน array นี้ หน้าเว็บจะแสดงให้อัตโนมัติ
 */
export const projects: Project[] = [
	{
		number: "01",
		title: "Project Title One",
		year: "2026",
		summary:
			"A brief 1–2 sentence description of what this project does, the problem it solves, and what makes it interesting.",
		tags: ["Astro", "TypeScript", "CSS"],
		liveUrl: "https://example.com",
		repoUrl: "https://github.com/bnred023-commits",
	},
	{
		number: "02",
		title: "Project Title Two",
		year: "2025",
		summary:
			"Short overview of your second project — highlight your role, key features, or the outcome you achieved.",
		tags: ["Python", "Data", "UI"],
		repoUrl: "https://github.com/bnred023-commits",
	},
	{
		number: "03",
		title: "Project Title Three",
		year: "2025",
		summary:
			"Another favorite piece of work, side experiment, or learning project you'd love visitors to check out.",
		tags: ["JavaScript", "Web", "Design"],
		liveUrl: "https://example.com",
	},
];
