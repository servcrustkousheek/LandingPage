"use client";

import Image from "next/image";
import {motion, useScroll, useTransform} from "framer-motion";

export default function HomeSection() {
	const {scrollY} = useScroll();

	// GLOBAL scroll-based parallax (safe for hero image)
	const y = useTransform(scrollY, [0, 600], [0, 120]);

	return (
		<section id="home" className="min-h-screen bg-white flex items-center overflow-hidden pt-28 md:pt-0">
			<div className="max-w-7xl mx-auto px-6 w-full">
				<div className="grid lg:grid-cols-2 gap-12 items-center">
					{/* TEXT */}
					<div>
						<h1 className="text-5xl font-bold leading-tight">
							Technology that works.
							<br />
							Support you can trust.
						</h1>
					</div>

					{/* IMAGE (PARALLAX) */}
					<motion.div style={{y}} className="relative h-[520px]">
						<Image src="/2.png" alt="Hero" fill className="object-contain" priority />
					</motion.div>
				</div>
			</div>
		</section>
	);
}
