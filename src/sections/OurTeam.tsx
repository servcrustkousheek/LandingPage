"use client";

import {Smartphone, Code, Cloud, Shield} from "lucide-react";

export default function OurTeam() {
	const roles = [
		{title: "Mobile Developer", icon: Smartphone},
		{title: "Frontend Developer", icon: Code},
		{title: "Backend Developer", icon: Code},
		{title: "Cloud Engineer", icon: Cloud},
		{title: "DevOps Engineer", icon: Cloud},
		{title: "Security Specialist", icon: Shield},
	];

	return (
		<section id="team" className="py-28 bg-gradient-to-b from-gray-50 to-white">
			<div className="max-w-7xl mx-auto px-6">
				<div className="grid gap-14 lg:grid-cols-12 items-start">
					{/* LEFT */}
					<div className="lg:col-span-4">
						<p className="text-sm font-medium text-indigo-600 mb-3">Meet our team</p>

						<h2 className="text-4xl font-bold mb-4 text-gray-900">
							The team behind
							<br />
							Novetum
						</h2>

						<p className="text-gray-600 mb-8">We work to create the most attractive and meaningful solutions for growing businesses.</p>

						<button className="bg-indigo-600 text-white px-6 py-3 rounded-full hover:bg-indigo-700">View All Members</button>
					</div>

					{/* RIGHT */}
					<div className="lg:col-span-8">
						<div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
							{roles.map((role) => {
								const Icon = role.icon;

								return (
									<div
										key={role.title}
										className="
											bg-white rounded-2xl p-8 text-center
											border border-gray-100
											shadow-sm hover:shadow-lg transition
										"
									>
										<div
											className="
												mx-auto mb-4 flex h-14 w-14 items-center justify-center
												rounded-full bg-indigo-600/10 text-indigo-600
											"
										>
											<Icon size={26} />
										</div>

										<h3 className="text-base font-semibold text-gray-900">{role.title}</h3>
									</div>
								);
							})}
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
