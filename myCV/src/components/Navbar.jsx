export function Navbar() {
    return (
        <nav className="w-full p-4 bg-purple-700/40 backdrop-blur-md border-b border-purple-400/30 shadow-lg flex justify-between items-center">
            <h1 className="text-2xl font-bold text-purple-100">My CV</h1>
            <div className="flex gap-6 text-purple-200">
                <a href="#profile" className="hover:text-white transition">Profile</a>
                <a href="#skills" className="hover:text-white transition">Skills</a>
                <a href="#experiences" className="hover:text-white transition">Experiences</a>
                <a href="#stats" className="hover:text-white transition">Stats</a>
            </div>
        </nav>
    );
}