import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import {
	ArrowRight,
	Lock,
	Server,
	Cloud,
	FileText,
	BarChart3,
	Blocks,
	CheckCircle2,
	ShieldCheck,
	Zap,
	Activity,
	Database
} from "lucide-react";

import before from "@assets/images/before.jpg";
import erp3Image from "@assets/images/erp3.png";
import after from "@assets/images/connect.png";
import hero from "@assets/images/Hero.jpg";
import doc from "@assets/images/Feature Document.jpg";
import brain from "@assets/images/Brain Feature.jpg";
import integ from "@assets/images/Integration.jpg";
import agent from "@assets/images/agent.jpg";
import audit from "@assets/images/audit.jpg";
import team from "@assets/images/Team.jpg";
const steps = [
	{
		num: "01",
		tag: "Zero setup friction",
		title: "Connect your systems",
		body: "Qosh securely connects to your existing softwares like Tally, Whatsapp and data sources — no migration, no disruption.",
	},
	{
		num: "02",
		tag: "Local or cloud",
		title: "Deploy AI Agents",
		body: "AI Agents handle purchase vouchers, payment entries, bank reconciliation — you only review what they've done before confirming.",
	},
	{
		num: "03",
		tag: "Minutes, not days",
		title: "Close your books",
		body: "Posting entries that used to take your team 3–5 days, Qosh brings it under a day.",
	},
];

const features = [
	{
		img: doc,
		tag: "Document Processing",
		title: "Any document, instantly understood",
		body: "Invoices, receipts, bank statements, UPI screenshots — Qosh reads and extracts data from any format automatically.",
	},
	{
		img: brain,
		tag: "Self Learning",
		title: "Gets smarter with every entry",
		body: "Qosh learns your ledgers, vendors, and patterns over time — so the more you use it, the less you have to do.",
	},
	{
		img: integ,
		tag: "Integrations",
		title: "Works with what you already use",
		body: "Tally, WhatsApp, email, and more. Qosh plugs into your existing workflow — no switching tools required.",
	},
	{
		img: agent,
		tag: "AI Agents",
		title: "Agents that handle the hard work",
		body: "Purchase vouchers, journal entries, contra, receipts, payments, bill-wise settlements — and custom agents built for your specific workflow.",
	},
	{
		img: audit,
		tag: "Audit Trail",
		title: "Every action, fully traceable",
		body: "A complete, tamper-proof log of every entry, approval, and change — so you're always audit-ready.",
	},
	{
		img: team,
		tag: "Team Collaboration",
		title: "Invite your team, work together",
		body: "Add accountants, associates, or clients as collaborators. Assign tasks, share access, and close books as a team — all in one place.",
	},
];


export default async function Home({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	setRequestLocale(locale);

	return (
		<main className="flex flex-col min-h-screen bg-background text-foreground">
			{/* Hero Section */}
			<section id="top" className="px-6 md:px-16 pt-16 md:pt-24 pb-24">
				<div className="grid md:grid-cols-2 gap-12 items-center max-w-7xl">
					<div>
						<h1 className="text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.05]">
							AI Agents for{" "}
							<span className="text-primary">Accounting &amp; Finance</span>
						</h1>
						<p className="mt-8 text-lg text-muted-foreground max-w-md leading-relaxed">
							Eliminate manual data entry. Deploy AI agents for bookkeeping,
							reconciliation, and compliance{" "}
							<span className="font-semibold text-foreground">
								locally or on cloud.
							</span>
						</p>
						<div className="mt-10 flex flex-wrap gap-3">
							<button
								// onClick={() =>
								// 	document
								// 		.getElementById("how")
								// 		?.scrollIntoView({ behavior: "smooth" })
								// }
								className="rounded-md border border-border px-6 py-3 text-sm font-medium hover:bg-muted transition-colors"
							>
								How it works
							</button>
							<button className="rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity">
								Start for free
							</button>
						</div>
					</div>
					<div className="relative">
						<img
							src={hero.src}
							alt="Qosh — AI agents for accounting and finance"
							width={1280}
							height={1024}
							className="w-full h-auto"
						/>
					</div>
				</div>
			</section>

			{/* Before / After */}
			<section className="px-6 md:px-16 py-24 border-t border-hairline">
				<div className="max-w-4xl">
					<h2 className="text-4xl md:text-5xl font-medium leading-tight">
						From manual chaos
						<br />
						<span className="text-muted-foreground">to quiet automation.</span>
					</h2>
					<p className="mt-6 text-lg text-muted-foreground max-w-2xl">
						Qosh sits between your documents and Tally Prime. It reads invoices,
						creates vouchers, reconciles bank statements, and pushes entries —
						without replacing anything you already use.
					</p>
				</div>

				<div className="mt-16 grid md:grid-cols-2 gap-px bg-hairline border border-hairline rounded-lg overflow-hidden">
					{[
						{
							label: "Before Qosh",
							sub: "Manual chaos — You do the work",
							img: before,
							alt: "Before Qosh — manual accounting workflow",
						},
						{
							label: "After Qosh",
							sub: "Quiet automation — Qosh does the work",
							img: after,
							alt: "After Qosh — automated accounting workflow",
						},
					].map((c) => (
						<div key={c.label} className="bg-background p-8">
							<div className="text-xs uppercase tracking-widest text-muted-foreground">
								{c.label}
							</div>
							<div className="mt-2 text-lg font-medium">{c.sub}</div>
							<img
								src={c.img.src}
								alt={c.alt}
								loading="lazy"
								width={1024}
								height={768}
								className="mt-6 w-full h-auto"
							/>
						</div>
					))}
				</div>
			</section>

			<section id="how" className="px-6 md:px-16 py-24 border-t border-hairline">
				<div className="text-xs uppercase tracking-widest text-muted-foreground">
					How it works
				</div>
				<h2 className="mt-4 text-4xl md:text-5xl font-medium leading-tight max-w-3xl">
					Three steps to{" "}
					<span className="text-muted-foreground">quiet automation.</span>
				</h2>
				<a
					href="#features"
					className="inline-block mt-6 text-sm text-primary hover:underline"
				>
					See how it works →
				</a>

				<div className="mt-16 grid md:grid-cols-3 gap-8">
					{steps.map((s) => (
						<div
							key={s.num}
							className="border-t border-foreground pt-6 group"
						>
							<div className="flex items-baseline gap-3 text-sm text-muted-foreground">
								<span className="font-semibold text-foreground">{s.num}</span>
								<span>{s.tag}</span>
							</div>
							<h3 className="mt-8 text-2xl font-medium">{s.title}</h3>
							<p className="mt-4 text-muted-foreground leading-relaxed">
								{s.body}
							</p>
						</div>
					))}
				</div>
			</section>

			<section
				id="features"
				className="px-6 md:px-16 py-24 border-t border-hairline"
			>
				<div className="text-xs uppercase tracking-widest text-muted-foreground">
					Features
				</div>
				<h2 className="mt-4 text-4xl md:text-5xl font-medium leading-tight max-w-3xl">
					Everything your accounting
					<br />
					<span className="text-muted-foreground">
						&amp; finance team needs.
					</span>
				</h2>
				<p className="mt-6 text-lg text-muted-foreground">
					Powerful enough for CAs. Simple enough for everyone else.
				</p>

				<div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-hairline border border-hairline rounded-lg overflow-hidden">
					{features.map((f) => (
						<div
							key={f.tag}
							className="bg-background p-8 flex flex-col hover:bg-muted/30 transition-colors"
						>
							<img
								src={f.img.src}
								alt={f.tag}
								loading="lazy"
								width={512}
								height={512}
								className="w-24 h-24 object-contain -ml-2"
							/>
							<div className="mt-4 text-xs uppercase tracking-widest text-primary">
								{f.tag}
							</div>
							<h3 className="mt-3 text-xl font-medium leading-snug">{f.title}</h3>
							<p className="mt-3 text-sm text-muted-foreground leading-relaxed">
								{f.body}
							</p>
						</div>
					))}
				</div>
			</section>

			{/* Data Extraction & Accuracy Benchmarks */}
			<section className="py-24 bg-muted/30 border-y border-border">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="grid lg:grid-cols-2 gap-16 items-center">
						<div>
							<h2 className="text-3xl md:text-5xl font-bold mb-6">Unmatched Extraction & Accuracy.</h2>
							<p className="text-lg text-muted-foreground mb-8">
								Invoices, receipts, bank statements, UPI screenshots — Qosh reads and extracts data from any format automatically. Built on state-of-the-art vision and language models.
							</p>
							<div className="space-y-6">
								{[
									{ icon: FileText, title: "Any document format", desc: "PDFs, JPEGs, Scans, and even messy handwritten receipts." },
									{ icon: Activity, title: "99.9% Data Accuracy", desc: "Enterprise-grade precision with built-in validation checks." },
									{ icon: Zap, title: "Real-time processing", desc: "Under 2 seconds per document on average." }
								].map((item, i) => (
									<div key={i} className="flex gap-4">
										<div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
											<item.icon className="w-6 h-6 text-primary" />
										</div>
										<div>
											<h4 className="text-xl font-semibold mb-1">{item.title}</h4>
											<p className="text-muted-foreground">{item.desc}</p>
										</div>
									</div>
								))}
							</div>
						</div>
						<div className="grid grid-cols-2 gap-4">
							<div className="p-6 bg-card border border-border rounded-2xl shadow-sm text-center">
								<BarChart3 className="w-10 h-10 mx-auto text-primary mb-4" />
								<h4 className="text-4xl font-bold mb-2">99.9%</h4>
								<p className="text-sm text-muted-foreground">Accuracy on structured documents</p>
							</div>
							<div className="p-6 bg-card border border-border rounded-2xl shadow-sm text-center">
								<CheckCircle2 className="w-10 h-10 mx-auto text-green-500 mb-4" />
								<h4 className="text-4xl font-bold mb-2">&lt;2s</h4>
								<p className="text-sm text-muted-foreground">Average extraction time</p>
							</div>
							<div className="col-span-2 p-6 bg-card border border-border rounded-2xl shadow-sm text-center">
								<Database className="w-10 h-10 mx-auto text-blue-500 mb-4" />
								<h4 className="text-4xl font-bold mb-2">1M+</h4>
								<p className="text-sm text-muted-foreground">Documents processed and learned from</p>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Multiple Integrations */}
			<section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
				<h2 className="text-3xl md:text-5xl font-bold mb-6">Works with what you already use.</h2>
				<p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-16">
					Tally, Odoo, Quickbooks, WhatsApp, email, and more. Qosh plugs into your existing workflow — no switching tools required.
				</p>
				<div className="flex flex-wrap justify-center gap-6 items-center">
					<div className="px-8 py-4 bg-card border border-border rounded-xl shadow-sm text-xl font-bold text-foreground">Tally Prime</div>
					<div className="px-8 py-4 bg-card border border-border rounded-xl shadow-sm text-xl font-bold text-foreground">Odoo</div>
					<div className="px-8 py-4 bg-card border border-border rounded-xl shadow-sm text-xl font-bold text-foreground">QuickBooks</div>
					<div className="px-8 py-4 bg-card border border-border rounded-xl shadow-sm text-xl font-bold text-foreground">Zoho Books</div>
					<div className="px-8 py-4 bg-card border border-border rounded-xl shadow-sm text-xl font-bold text-foreground">WhatsApp</div>
				</div>
			</section>

			{/* Deployment Options */}
			<section className="py-24 bg-card border-y border-border">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="text-center mb-16">
						<h2 className="text-3xl md:text-5xl font-bold mb-4">Flexible Deployment: On-Prem or Cloud</h2>
						<p className="text-lg text-muted-foreground">Run locally or on the cloud — you decide.</p>
					</div>
					<div className="grid md:grid-cols-2 gap-8 items-stretch">
						<div className="p-10 rounded-3xl border border-border bg-background shadow-md flex flex-col items-center text-center">
							<Server className="w-16 h-16 text-primary mb-6" />
							<h3 className="text-2xl font-bold mb-4">On-Premise Deployment</h3>
							<p className="text-muted-foreground mb-8">
								Run Qosh directly on your device or local server. High security, completely offline capable, and your data stays physically on your infrastructure. Ideal for strict enterprise compliance.
							</p>
							<div className="mt-auto">
								<span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold">100% Data Sovereignty</span>
							</div>
						</div>
						<div className="p-10 rounded-3xl border border-border bg-background shadow-md flex flex-col items-center text-center">
							<Cloud className="w-16 h-16 text-blue-500 mb-6" />
							<h3 className="text-2xl font-bold mb-4">Cloud Deployment</h3>
							<p className="text-muted-foreground mb-8">
								Fully managed cloud infrastructure with enterprise-grade security. Easy setup, accessible from anywhere, and seamless automatic updates.
							</p>
							<div className="mt-auto">
								<span className="inline-block px-4 py-2 bg-blue-500/10 text-blue-600 rounded-full text-sm font-semibold">Zero Maintenance</span>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Data Security and Privacy Compliance */}
			<section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="grid md:grid-cols-2 gap-16 items-center">
					<div className="order-2 md:order-1 relative rounded-xl border border-border bg-card overflow-hidden shadow-xl p-4">
						<Image src={erp3Image} alt="Security and Privacy" className="w-full h-auto rounded-lg" />
					</div>
					<div className="order-1 md:order-2">
						<h2 className="text-3xl md:text-5xl font-bold mb-6">Enterprise-Grade Privacy.</h2>
						<p className="text-lg text-muted-foreground mb-8">
							Your data is sensitive. We treat it that way. Built for compliance from day one.
						</p>
						<ul className="space-y-6">
							<li className="flex items-start gap-4">
								<Lock className="w-6 h-6 text-primary mt-1" />
								<div>
									<h4 className="font-semibold text-lg">Encryption at Rest & Transit</h4>
									<p className="text-muted-foreground">All data is secured using military-grade encryption standards.</p>
								</div>
							</li>
							<li className="flex items-start gap-4">
								<ShieldCheck className="w-6 h-6 text-green-500 mt-1" />
								<div>
									<h4 className="font-semibold text-lg">Built for Compliance</h4>
									<p className="text-muted-foreground">SOC2 and GDPR ready architecture ensuring complete data privacy.</p>
								</div>
							</li>
							<li className="flex items-start gap-4">
								<Blocks className="w-6 h-6 text-blue-500 mt-1" />
								<div>
									<h4 className="font-semibold text-lg">Role-based Access Control</h4>
									<p className="text-muted-foreground">Granular permissions ensuring your team only sees what they need to see.</p>
								</div>
							</li>
						</ul>
					</div>
				</div>
			</section>

			{/* FAQ Section */}
			<section className="py-24 bg-muted/30 border-t border-border">
				<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
					<h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">Questions we get asked a lot.</h2>
					<div className="space-y-6">
						{[
							{ q: "What exactly does Qosh do?", a: "Qosh is an AI layer that sits on top of your existing accounting software. You send it documents, it automatically reads them, creates the right entries, and pushes them into your system." },
							{ q: "What if the AI makes a mistake?", a: "Every entry Qosh creates goes through a human review before it touches your books. You see exactly what the AI has done, make any corrections, and approve before anything is posted." },
							{ q: "Does my data leave my device?", a: "Only if you choose. Qosh can run entirely on your local device — your data never leaves your system. A cloud option is also available." }
						].map((faq, i) => (
							<div key={i} className="bg-card p-6 rounded-2xl border border-border shadow-sm">
								<h4 className="text-lg font-bold mb-2">{faq.q}</h4>
								<p className="text-muted-foreground">{faq.a}</p>
							</div>
						))}
					</div>
				</div>
			</section>
		</main>
	);
}
