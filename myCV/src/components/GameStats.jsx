export function GameStats({ stats }) {
    return (
        <section className="p-6 bg-white/10 backdrop-blur-md rounded-2xl shadow-lg border border-white/20 mt-6">
            <h2 className="text-2xl font-semibold text-purple-200 mb-4">Game Stats</h2>
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-purple-600/20 p-4 rounded-xl text-center border border-purple-500/40">
                    <p className="text-purple-300 text-sm">Profile Views</p>
                    <h3 className="text-3xl font-bold text-purple-100">{stats.views_count}</h3>
                </div>
                <div className="bg-purple-600/20 p-4 rounded-xl text-center border border-purple-500/40">
                    <p className="text-purple-300 text-sm">Completion</p>
                    <h3 className="text-3xl font-bold text-purple-100">{stats.profile_complete_percent}%</h3>
                </div>
            </div>
        </section>
    );
}