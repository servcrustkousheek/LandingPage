"use client";

import {motion} from "framer-motion";
import {stylingConfig} from "@/data/stylingConfig";
import {fadeUp} from "@/lib/animations";

export default function Footer() {
	return (
		<motion.footer variants={fadeUp} initial="hidden" whileInView="show" viewport={{once: false, amount: 0.2}} className={`${stylingConfig.colors.bg.dark} text-white`}>
			{/* Top Section */}
			<div className="mx-auto max-w-7xl px-6 py-16">
				<div className="grid gap-12 md:grid-cols-3">
					{/* Brand */}
					<div>
						<h3 className={`${stylingConfig.fonts.heading} mb-4`}>Novetum</h3>
						<p className="text-sm text-gray-300 leading-relaxed">We build modern, scalable web experiences using the latest technologies and best practices.</p>
					</div>

					{/* Links */}
					<div className="md:text-center">
						<h4 className="text-lg font-medium mb-4">Links</h4>
						<ul className="space-y-3 text-sm">
							<li>
								<a href="#home" className="text-gray-300 hover:text-white transition-colors">
									Home
								</a>
							</li>
							<li>
								<a href="#about" className="text-gray-300 hover:text-white transition-colors">
									About
								</a>
							</li>
							<li>
								<a href="#services" className="text-gray-300 hover:text-white transition-colors">
									Services
								</a>
							</li>
						</ul>
					</div>

					{/* Contact */}
					<div className="md:text-right">
						<h4 className="text-lg font-medium mb-4">Contact</h4>
						<ul className="space-y-3 text-sm text-gray-300">
							<li>Email: contact@novetum.com</li>
							<li>Phone: +1 234 567 890</li>
							<li>Location: Remote</li>
						</ul>
					</div>
				</div>
			</div>

			{/* Bottom Bar */}
			<div className="border-t border-white/10">
				<div className="mx-auto max-w-7xl px-6 py-6 flex flex-col items-center gap-4 md:flex-row md:justify-between text-sm text-gray-400">
					<p>© {new Date().getFullYear()} Novetum. All rights reserved.</p>

					<div className="flex gap-6">
						<button className="hover:text-white transition-colors">Terms & Conditions</button>
						<button className="hover:text-white transition-colors">Privacy Policy</button>
						<button className="hover:text-white transition-colors">Support</button>
					</div>
				</div>
			</div>
		</motion.footer>
	);
}
