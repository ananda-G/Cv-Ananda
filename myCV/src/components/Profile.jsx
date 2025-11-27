export default function Profile({ data }) {
    return (
        <section className="p-6 bg-white/10 backdrop-blur-md rounded-2xl shadow-lg border border-white/20">
            <div className="flex flex-col items-center text-center gap-4">
                <img src={data.photo_url} alt={data.name} className="w-32 h-32 rounded-full ring-4 ring-purple-400 shadow-md" />
                <h1 className="text-3xl font-bold text-purple-200">{data.name}</h1>
                <p className="text-purple-300 text-lg">{data.major}</p>
                <p className="text-purple-400">NIM: {data.nim}</p>
            </div>
        </section>
);
}