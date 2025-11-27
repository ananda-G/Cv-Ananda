export function About({ data }) {
    return (
        <section className="p-6 bg-white/10 backdrop-blur-md rounded-2xl shadow-lg border border-white/20 mt-6">
            <h2 className="text-2xl font-semibold text-purple-200 mb-3">About Me</h2>
            <p className="text-purple-100 leading-relaxed">{data.about}</p>
        </section>
    );
}