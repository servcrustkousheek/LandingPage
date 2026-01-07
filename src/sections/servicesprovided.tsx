"use client";

import {motion} from "framer-motion";
import {fadeUp} from "@/lib/animations";
import {stylingConfig} from "@/data/stylingConfig";

const services = [
	{title: "IT Management", icon: "🧠"},
	{title: "Web Solutions", icon: "🖥️"},
	{title: "Security System", icon: "🔐"},
	{title: "Development", icon: "⚙️"},
	{title: "UI/UX Design", icon: "🎨"},
	{title: "Cloud Services", icon: "☁️"},
	{title: "Database", icon: "🗄️"},
	{title: "Product Service", icon: "💡"},
];

export default function ServicesProvided() {
	return (
		<section id="services" className={`py-32 ${stylingConfig.colors.bg.test}`}>
			<div className="max-w-7xl mx-auto px-6">
				{/* HEADER */}
				<motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{once: true}} className="text-center max-w-3xl mx-auto mb-20">
					<p className="text-sm font-medium text-white/80 mb-3">Our latest services</p>

					<h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
						Professional IT services
						<br />
						built for modern businesses
					</h2>
				</motion.div>

				{/* GRID */}
				<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
					{services.map((service, index) => (
						<motion.div
							key={service.title}
							variants={fadeUp}
							initial="hidden"
							whileInView="show"
							viewport={{once: true}}
							transition={{delay: index * 0.05}}
							className="
								group rounded-2xl p-8 text-center
								bg-white/95 backdrop-blur
								border border-white/40
								shadow-lg hover:shadow-2xl
								hover:-translate-y-1 transition
							"
						>
							<div
								className="
									mx-auto mb-5 flex h-14 w-14 items-center justify-center
									rounded-full text-2xl
									bg-indigo-600/10 text-indigo-600
									group-hover:bg-indigo-600
									group-hover:text-white
									transition
								"
							>
								{service.icon}
							</div>

							<h3 className="text-sm font-semibold text-gray-900">{service.title}</h3>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
