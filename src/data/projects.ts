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
		summary:
			"Three tales from the shop floor. No internet required. Inspired by real factory work. All data is fictional.",
		note: "✦ 3 episodes",
		episodes: [
			{
				number: "1",
				title: "Goodbye, Saturday Routine",
				description:
					"Automated the collection of inspection CSV files from 30 computers into a central computer, eliminating repetitive manual work and giving weekends back.",
				language: "C#",
				tech: ".NET (Console App), MSSQL, File I/O (CSV/TXT), Network Share (NAS)",
				url: "/stories/goodbye-saturday-routine",
			},
			{
				number: "2",
				title: "Dock to Line",
				description:
					"Records incoming stock and deducts it when issued to production.",
				language: "C#",
				tech: "ASP.NET Web Forms, LINQ, MSSQL",
				url: "/stories/dock-to-line",
			},
			{
				number: "3",
				title: "When Parts Go Wrong",
				description:
					"Deducts stock automatically when defects are found during production.",
				language: "C#",
				tech: ".NET / .NET Core, LINQ, MSSQL",
				url: "/stories/when-parts-go-wrong",
			},
		],
	},
	{
		number: "02",
		title: "Project Title Two",
		year: "2025",
		summary:
			"Short overview of your second project — highlight your role, key features, or the outcome you achieved.",
		tags: ["Python", "Data", "UI"],
	},
	{
		number: "03",
		title: "Project Title Three",
		year: "2025",
		summary:
			"Another favorite piece of work, side experiment, or learning project you'd love visitors to check out.",
		tags: ["JavaScript", "Web", "Design"],
	},
];
