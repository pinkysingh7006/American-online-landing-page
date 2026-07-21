export default function VideoBlock() {
  return (
    <div className="bg-blue text-white text-center px-5 py-3">
      
      <h2 className="text-2xl md:text-3xl font-bold mb-2">
        Graduation Ceremony 2025 - Dubai
      </h2>

      <p className="max-w-3xl mx-auto text-xs md:text-sm leading-relaxed mb-2">
        International Schooling hosted its first Graduation Ceremony in 2025
        at Atlantis, The Palm, Dubai, reflecting our global community and
        commitment to a premium school experience beyond the classroom.
      </p>

      <div className="max-w-3xl mx-auto rounded-xl overflow-hidden shadow-xl border border-white/10">
        <iframe
          className="w-full aspect-video"
          src="https://www.youtube.com/embed/mRtaizbaR44"
          title="Graduation Ceremony"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>

    </div>
  );
}