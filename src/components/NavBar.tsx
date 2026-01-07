"use client";

import {stylingConfig} from "@/data/stylingConfig";

import Link from "next/link";
import {motion} from "framer-motion";
import {Menu} from "lucide-react";

import {Button} from "@/components/ui/button";
import {Sheet, SheetContent, SheetTrigger, SheetTitle} from "@/components/ui/sheet";

import {VisuallyHidden} from "@radix-ui/react-visually-hidden";

import {fadeDown} from "@/lib/animations";

export default function Navbar() {
	return (
		<motion.header variants={fadeDown} initial="hidden" animate="show" className="fixed top-0 z-50 w-full border-b bg-white">
			<div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
				{/* Logo */}
				{/* <Link href="/" className={`flex items-center gap-2 ${stylingConfig.fonts.heading} ${stylingConfig.colors.primary}`}>
					{stylingConfig.logo && <img src={stylingConfig.logo} alt="Novetum" className="h-6 inline-block" />}
				</Link> */}
				{/* <Link href="/" className={`flex items-center gap-2 ${stylingConfig.fonts.heading} ${stylingConfig.colors.primary}`}>
					{stylingConfig.logo ? <img src={stylingConfig.logo} alt="Novetum" className="h-6 inline-block" /> : <span>Novetum</span>}
				</Link> */}
				<Link href="/" className={`flex items-center gap-2 ${stylingConfig.fonts.heading} ${stylingConfig.colors.primary}`}>
					Novetum
				</Link>

				{/* Desktop Nav */}
				<nav className="hidden md:flex items-center gap-6">
					<a href="#home" className="text-sm font-medium">
						Home
					</a>
					<a href="#about" className="text-sm font-medium">
						About
					</a>
					<a href="#services" className="text-sm font-medium">
						Services
					</a>
					<a href="#team" className="text-sm font-medium">
						Team
					</a>
				</nav>

				{/* Desktop CTA */}
				<div className="hidden md:block">
					<Button className={`${stylingConfig.buttons.primary} ${stylingConfig.buttons.rounded}`}>Contact</Button>
				</div>

				{/* Mobile Menu */}
				<Sheet>
					<SheetTrigger className="md:hidden">
						<Menu className="h-6 w-6" />
					</SheetTrigger>
					<SheetContent side="right">
						<VisuallyHidden>
							<SheetTitle>Mobile Navigation</SheetTitle>
						</VisuallyHidden>

						<nav className="mt-16 flex flex-col items-center gap-6 text-lg font-medium">
							<a href="#home" className="transition-colors hover:text-primary">
								Home
							</a>
							<a href="#about" className="transition-colors hover:text-primary">
								About
							</a>
							<a href="#services" className="transition-colors hover:text-primary">
								Services
							</a>
							<a href="#team" className="transition-colors hover:text-primary">
								Team
							</a>
						</nav>
					</SheetContent>
				</Sheet>
			</div>
		</motion.header>
	);
}
