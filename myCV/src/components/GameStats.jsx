export default function GameStats({ statistics }) {
    return (
        <section className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-xl">
            <h2 className="text-2xl font-bold mb-4">📊 Profile Stats</h2>

            <div className="flex gap-10">
                <div>
                    <p className="text-4xl font-bold">{statistics.views_count}</p>
                    <p className="text-purple-200 text-sm">Profile Views</p>
                </div>

            <div>
                <p className="text-4xl font-bold">{statistics.profile_complete_percent}%</p>
                <p className="text-purple-200 text-sm">Profile Completion</p>
            </div>
        </div>
    </section>
);
}
