export default function Experiences({ experiences }) {
    return (
        <section>
        <h2 className="text-2xl font-bold mb-4">🎯 Experiences</h2>

        <div className="space-y-6">
            {experiences.map((exp) => (
        <div
            key={exp.id}
            className="bg-white/10 p-6 rounded-xl shadow-lg backdrop-blur-md hover:bg-white/20 transition"
        >
            <div className="flex gap-4 items-start">
                <img src={exp.image_url} className="w-14 h-14" />

            <div>
                <h3 className="text-xl font-bold">{exp.title}</h3>
                    <p className="text-purple-200">{exp.organization}</p>

                <p className="text-sm mt-1 text-white/70">
                    {exp.start_date} — {exp.is_current ? "Sekarang" : exp.end_date}
                </p>

                <p className="mt-3 text-white/80">{exp.description}</p>

                {exp.technologies && (
                    <div className="mt-3 flex flex-wrap gap-2">
                    {exp.technologies.map((tech, i) => (
                        <span
                            key={i}
                            className="px-3 py-1 text-xs bg-purple-500/40 rounded-full"
                        >
                        {tech}
                    </span>
                    ))}
                </div>
                )}
            </div>
            </div>
        </div>
        ))}
    </div>
    </section>
);
}
