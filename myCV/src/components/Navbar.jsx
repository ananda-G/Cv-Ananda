export default function Navbar({ name }) {
    return (
        <nav className="w-full bg-black/20 backdrop-blur-md shadow-lg py-4 px-6">
            <h1 className="text-xl font-bold tracking-wide">{name} • CV</h1>
        </nav>
    );
}
