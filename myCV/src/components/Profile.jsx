export default function Profile({ profile }) {
    return (
        <section className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-xl">
            <div className="flex items-center gap-8">
                <img
                    src={profile.photo_url}
                    className="w-28 h-28 rounded-full border-4 border-purple-300 shadow-lg"
                />

        <div>
            <h2 className="text-3xl font-bold">{profile.full_name}</h2>
            <p className="text-purple-200">{profile.headline}</p>

            <p className="mt-3 text-white/80">
                {profile.short_bio}
            </p>

            <div className="mt-4 text-sm text-purple-200 space-y-1">
                <p>NIM: {profile.nim}</p>
                <p>Prodi: {profile.prodi}</p>
                <p>Angkatan: {profile.angkatan}</p>
                <p>Lokasi: {profile.location}</p>
            </div>
        </div>
    </div>
    </section>
);
}
