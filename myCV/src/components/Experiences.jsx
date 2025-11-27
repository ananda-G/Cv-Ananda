export default function Experiences({ experiences }) {
    return (
        <section className="mt-10">
            <h2 className="text-xl font-semibold mb-4">Experience</h2>

            <div className="flex flex-col gap-4">
                {experiences.map((exp) => (
                    <div
                        key={exp.id}
                        className="bg-white p-6 rounded-xl border shadow-sm flex gap-4"
                    >
                        <div className="min-w-[40px]">
                            <img src={exp.image_url} className="w-10 h-10" />
                        </div>

                        <div className="flex-1">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="font-semibold text-lg">{exp.title}</h3>
                                    <p className="text-gray-600">{exp.organization}</p>

                                    <p className="text-sm text-gray-500 mt-1">
                                        {exp.start_date} —{" "}
                                        {exp.is_current ? "Present" : exp.end_date}
                                    </p>
                                </div>

                                {exp.type && (
                                    <span className="px-3 py-1 text-xs rounded-full bg-blue-100 text-blue-600 capitalize">
                                        {exp.type}
                                    </span>
                                )}
                            </div>

                            <p className="text-gray-700 mt-3">{exp.description}</p>

                            {exp.technologies && (
                                <div className="flex flex-wrap gap-2 mt-3">
                                    {exp.technologies.map((tech, i) => (
                                        <span
                                            key={i}
                                            className="px-3 py-1 bg-gray-200 text-gray-700 text-xs rounded-full"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
