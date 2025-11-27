export function Experiences({ experiences }) {
    return (
        <section className="p-6 bg-white/10 backdrop-blur-md rounded-2xl shadow-lg border border-white/20 mt-6">
            <h2 className="text-2xl font-semibold text-purple-200 mb-4">Experiences</h2>
            <div className="space-y-4">
                {experiences.map((exp) => (
                    <div key={exp.id} className="p-4 bg-purple-600/20 rounded-xl border border-purple-500/40 flex gap-4 hover:bg-purple-600/30 transition">
                        <img src={exp.image_url} alt={exp.title} className="w-16 h-16 rounded-lg shadow" />
                        <div>
                            <h3 className="font-bold text-purple-200">{exp.title}</h3>
                            <p className="text-purple-300 text-sm">{exp.organization}</p>
                            <p className="text-purple-400 text-sm">{exp.start_date} - {exp.is_current ? "Present" : exp.end_date}</p>
                            <p className="mt-1 text-purple-100 text-sm">{exp.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}