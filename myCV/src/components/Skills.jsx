export default function Skills({ skills }) {
    return (
        <section className="mt-10">
            <h2 className="text-xl font-semibold mb-4">Skills & Expertise</h2>

            <div className="grid md:grid-cols-2 gap-4">
                {skills.map((skill) => (
                    <div
                        key={skill.id}
                        className="bg-white rounded-xl border p-5 shadow-sm flex flex-col gap-2"
                    >
                        <div className="flex items-center gap-3">
                            <img
                                src={skill.icon_url}
                                className="w-10 h-10 rounded"
                            />

                            <div>
                                <h3 className="font-semibold text-lg flex items-center gap-2">
                                    {skill.name}
                                    {skill.is_main && (
                                        <span className="bg-blue-600 text-white px-2 py-0.5 text-xs rounded-full">
                                            Main
                                        </span>
                                    )}
                                </h3>

                                <p className="text-gray-500 text-sm">
                                    {skill.years_of_experience} years experience
                                </p>
                            </div>
                        </div>

                        <p className="text-sm text-gray-600">{skill.level}</p>

                        <div className="w-full bg-gray-200 h-2 rounded-full">
                            <div
                                className="h-2 rounded-full bg-blue-500"
                                style={{ width: `${skill.level_percent}%` }}
                            ></div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
