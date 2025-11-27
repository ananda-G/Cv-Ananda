export function Skills({ skills }) {
    return (
        <section className="p-6 bg-white/10 backdrop-blur-md rounded-2xl shadow-lg border border-white/20 mt-6">
            <h2 className="text-2xl font-semibold text-purple-200 mb-4">Skills</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {skills.map((skill) => (
                <div key={skill.id} className="flex items-center gap-4 p-3 bg-purple-600/20 rounded-xl border border-purple-500/40 hover:bg-purple-600/30 transition">
                    <img src={skill.icon_url} alt={skill.name} className="w-10 h-10" />
                    <div>
                        <p className="text-lg font-medium text-purple-200">{skill.name}</p>
                        <p className="text-sm text-purple-300 capitalize">{skill.level}</p>
                    </div>
                </div>
            ))}
        </div>
        </section>
    );
}