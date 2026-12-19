import { AcademicCapIcon } from "@heroicons/react/24/outline";

const EducationSection = () => {
	return (
		<section id="education" className="p-8 md:p-20">
			<h1 className="text-center text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-500 to-sky-500 animate-gradient-x mb-16">
				Education
			</h1>
			<div className="max-w-6xl mx-auto group relative bg-gradient-to-br from-gray-800/50 via-gray-900/50 to-black/50 backdrop-blur-lg rounded-2xl p-8 border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/20">
				<div className="flex items-center gap-6">
					<AcademicCapIcon className="w-10 h-10 text-blue-500 flex-shrink-0" />
					<div className="space-y-1">
						<span className="text-sm font-semibold text-blue-400 tracking-wider uppercase">
							Jun 2022
						</span>
						<h3 className="text-2xl font-bold text-white">
							B.Tech in Electronics and Communications
						</h3>
						<p className="text-gray-300">
							National Institute of Technology, Kurukshetra · GPA: 8.796
						</p>
					</div>
				</div>
			</div>
		</section>
	);
};

export default EducationSection;
