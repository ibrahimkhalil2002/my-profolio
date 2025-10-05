export default function Header() {
return (
<header className="bg-white shadow-sm">
<div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-600 to-emerald-400 flex items-center justify-center text-white font-bold">
P
</div>
<div>
<h1 className="text-lg font-semibold">ProjectName</h1>
<p className="text-xs text-slate-500">A short descriptive tagline</p>
</div>
</div>
<nav className="hidden md:flex items-center gap-6 text-sm">
<a href="#features" className="hover:text-indigo-600">Features</a>
<a href="#pricing" className="hover:text-indigo-600">Pricing</a>
<a href="#contact" className="hover:text-indigo-600">Contact</a>
</nav>
<div className="flex items-center gap-3">
<button className="hidden md:inline-block px-4 py-2 rounded-md border border-slate-200 text-sm">Log in</button>
<button className="px-4 py-2 rounded-md bg-indigo-600 text-white text-sm shadow-md">Get Started</button>
<button className="md:hidden p-2 rounded-md bg-slate-100">☰</button>
</div>
</div>
</header>
);
}