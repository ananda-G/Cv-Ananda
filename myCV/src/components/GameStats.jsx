export default function GameStats({ statistics }) {
    return (
        <section className="bg-white rounded-xl border shadow-sm p-6 mt-10">
            <h2 className="text-xl font-semibold mb-4">Profile Stats</h2>

            <div className="flex gap-10">
                <div>
                    <p className="text-4xl font-bold text-blue-600">
                        {statistics.views_count}
                    </p>
                    <p className="text-gray-500">Profile Views</p>
                </div>

                <div>
                    <p className="text-4xl font-bold text-blue-600">
                        {statistics.profile_complete_percent}%
                    </p>
                    <p className="text-gray-500">Profile Completion</p>
                </div>
            </div>
        </section>
    );
}
