import {stylingConfig} from "@/data/stylingConfig";

export default function ServicesSection() {
	return (
		<section id="services" className={`min-h-screen flex items-center bg-white`}>
			<div className="max-w-7xl mx-auto px-6 w-full">
				<div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
					{/* LEFT: IMAGE */}
					<div className="flex justify-center">
						<img src="/3.png" alt="Services" className="max-h-[450px] w-auto" />
					</div>

					{/* RIGHT: CONTENT */}
					<div>
						<p className="text-sm font-medium text-indigo-600 mb-3">Our Services</p>

						<h2 className="text-4xl lg:text-5xl font-bold mb-6">
							Technology services
							<br />
							built for reliability
						</h2>

						<p className="text-gray-600 mb-8 max-w-xl">
							We provide end-to-end IT services including infrastructure management, cloud solutions, application development, security, and ongoing technical support to ensure your
							business operates efficiently and securely.
						</p>

						<button className="bg-indigo-600 text-white px-6 py-3 rounded-full hover:bg-indigo-700">Explore Services</button>
					</div>
				</div>
			</div>
		</section>
	);
}
