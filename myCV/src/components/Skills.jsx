export default function Skills({ skills }) {
    return (
        <section>
            <h2 className="text-2xl font-bold mb-4">⚡ Skills</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill) => (
                <div
                    key={skill.id}
                    className="bg-white/10 p-6 rounded-xl backdrop-blur-md shadow-lg hover:bg-white/20 transition"
            >
                    <img src={skill.icon_url} className="w-12 h-12 mb-3" />

                    <h3 className="text-xl font-bold">{skill.name}</h3>
                    <p className="text-purple-200 text-sm">{skill.category}</p>

                    <p className="mt-2 text-white/80 text-sm">
                        Level: {skill.level}
                    </p>

                    <p className="text-white/70 text-sm">
                        Pengalaman: {skill.years_of_experience} tahun
                    </p>
                </div>
            ))}
        </div>
    </section>
);
}
