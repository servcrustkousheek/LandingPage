export default function AboutSection() {
	return (
		<section id="about" className="py-28 bg-gradient-to-b from-indigo-950 to-indigo-900">
			<div className="max-w-6xl mx-auto px-6">
				<div className="bg-white rounded-2xl shadow-xl p-10 md:p-14">
					{/* Heading */}
					<p className="text-sm font-medium text-indigo-600 mb-3">About us</p>

					<h2 className="text-4xl font-bold mb-6 text-gray-900">
						Building reliable technology
						<br />
						for modern businesses
					</h2>

					{/* Content */}
					<div className="space-y-6 text-gray-700 leading-relaxed">
						<p>
							We are a technology-driven team focused on building, managing, and supporting modern digital systems for businesses of all sizes. Our work revolves around creating
							reliable, scalable, and secure technology solutions that help organizations operate efficiently in an increasingly connected world.
						</p>

						<p>
							From infrastructure management and cloud services to application development and system optimization, we approach every project with a strong emphasis on performance,
							security, and long-term sustainability. Our team combines deep technical expertise with a practical understanding of real-world business challenges.
						</p>

						<p>
							We believe technology should simplify operations, improve productivity, and enable growth—not introduce unnecessary complexity. That’s why we design systems that are easy
							to maintain, adaptable to change, and capable of evolving alongside our clients’ needs.
						</p>

						<p>
							By proactively monitoring systems and addressing potential issues before they become critical, we help businesses minimize downtime and maintain operational stability.
							Ultimately, our goal is to become a trusted technology partner—one that empowers organizations to innovate, scale, and succeed with confidence.
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}
