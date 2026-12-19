

import { BriefcaseIcon } from "@heroicons/react/24/outline";

const experiences = [
	{
		period: "Mar 2026 - Present",
		company: "RDash",
		location: "Gurugram, India",
		position: "Senior Backend Developer",
		details: [
			"Database Performance Optimization: Optimized production PostgreSQL queries and indexes, cutting p95 latency on key endpoints from 13ms to 2.2ms.",
			"Authorization Architecture (ReBAC): Designed a scalable, reusable ReBAC framework for fine-grained permission management across organization, section, and file levels.",
			"Element Orchestrator: Leading architecture and implementation of a reusable orchestration engine designed to provide a common backend foundation for core product modules.",
			"Security & Compliance: Implemented field-level encryption at rest for sensitive PostgreSQL data, supporting SOC 2 Type II compliance controls and secure key management.",
			"Technical Leadership: Leading a team of 3 engineers, driving implementation decisions, code quality, and architectural direction.",
		],
		technologies: ["Python", "Django", "PostgreSQL", "ReBAC", "Encryption at Rest", "SOC 2"],
	},
	{
		period: "Nov 2025 - Mar 2026",
		company: "Thotnr Technologies",
		location: "Gurugram, India",
		position: "Senior Backend Developer",
		details: [
			"Engineered a real-time call campaign dashboard processing ~250K daily status events across 50K calls via Server-Sent Events (SSE) for monitoring and failure detection.",
			"Voicebot Infrastructure: Built FastAPI, WebSocket, and Pipecat streaming pipelines with frame-and-processor runtimes for sub-second turn-taking and interruption handling.",
		],
		technologies: ["Python", "FastAPI", "Pipecat", "WebSockets", "SSE"],
	},
	{
		period: "Apr 2025 - Aug 2025",
		company: "Prashant Adwait Foundation",
		location: "Greater Noida, India",
		position: "Senior Backend Developer",
		details: [
			"Integrated Razorpay APIs to automate refunds following subscription cancellations, reducing manual work for the finance team.",
			"Developed an OpenAI API-powered post-tagging system to categorize content and improve search precision across thousands of posts.",
		],
		technologies: ["Go", "Couchbase", "Razorpay", "OpenAI API"],
	},
	{
		period: "Sep 2022 - Mar 2025",
		company: "RDash",
		location: "Gurugram, India",
		position: "Backend Developer",
		details: [
			"Notification System: Built an event-driven notification engine delivering 5,000+ daily WhatsApp, email, and push messages using Celery and Redis with automated retries and fault tolerance.",
			"Approval Requests Module: Architected and implemented an enterprise approval request module to streamline expense authorizations, invoice acceptances, and related core workflow processes.",
		],
		technologies: ["Python", "Django", "Celery", "Redis", "PostgreSQL"],
	},
];

const ExperienceSection = () => {
	return (
		<section id="experience" className="min-h-screen p-8 md:p-20">
			<h1 className="text-center text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-500 to-sky-500 animate-gradient-x mb-16">
				Professional Experience
			</h1>

			<div className="max-w-6xl mx-auto space-y-8">
				{experiences.map((exp) => (
					<div
						key={`${exp.company}-${exp.period}`}
						className="group relative bg-gradient-to-br from-gray-800/50 via-gray-900/50 to-black/50 backdrop-blur-lg rounded-2xl p-8 border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/20"
					>
						{/* Glassmorphism overlay */}
						<div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-sky-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

						<div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
							{/* Left Section - Time, Company, Position */}
							<div className="md:col-span-1 space-y-4 border-b md:border-b-0 md:border-r border-gray-700/50 pb-6 md:pb-0 md:pr-8 flex flex-col justify-center">
								{/* Period */}
								<div className="flex items-center gap-3">
									<BriefcaseIcon className="w-6 h-6 text-blue-500" />
									<span className="text-sm font-semibold text-blue-400 tracking-wider uppercase">
										{exp.period}
									</span>
								</div>

								{/* Company */}
								<h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors duration-300">
									{exp.company}
								</h3>

								{/* Position */}
								<div className="inline-block">
									<p className="text-lg font-medium bg-gradient-to-r from-blue-400 to-sky-400 bg-clip-text text-transparent">
										{exp.position}
									</p>
									<div className="h-0.5 bg-gradient-to-r from-blue-500 to-sky-500 mt-1 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
								</div>

								{/* Technologies */}
								<div className="pt-4">
									<div className="flex flex-wrap gap-2">
										{exp.technologies.map((tech) => (
											<span
												key={tech}
												className="px-3 py-1 text-xs font-medium text-blue-300 bg-blue-500/10 rounded-full border border-blue-500/20 hover:bg-blue-500/20 transition-colors"
											>
												{tech}
											</span>
										))}
									</div>
								</div>
							</div>

							{/* Right Section - Details in Bullet Points */}
							<div className="md:col-span-2 flex flex-col justify-center">
								<ul className="space-y-3">
									{exp.details.map((detail, idx) => (
										<li
											key={idx}
											className="flex items-start gap-3 text-gray-300 group/item hover:text-white transition-colors duration-200"
										>
											<span className="text-blue-500 mt-1.5 flex-shrink-0">
												<svg
													className="w-2 h-2"
													fill="currentColor"
													viewBox="0 0 8 8"
												>
													<circle cx="4" cy="4" r="4" />
												</svg>
											</span>
											<span className="leading-relaxed">{detail}</span>
										</li>
									))}
								</ul>
							</div>
						</div>
					</div>
				))}
			</div>
		</section>
	);
};

export default ExperienceSection;
