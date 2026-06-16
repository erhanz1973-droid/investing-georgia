"use client";

interface ProjectVideoPlayerProps {
  videos: { label: string; url: string; poster?: string }[];
}

export function ProjectVideoPlayer({ videos }: ProjectVideoPlayerProps) {
  if (!videos.length) return null;

  return (
    <div className="space-y-6">
      {videos.map((video) => (
        <div key={video.url}>
          <p className="mb-2 text-sm font-semibold text-navy">{video.label}</p>
          <video
            controls
            preload="metadata"
            poster={video.poster}
            className="w-full rounded-sm border border-gray-200 bg-black"
          >
            <source src={video.url} type="video/mp4" />
            Tarayiciniz video oynatmayi desteklemiyor.
          </video>
        </div>
      ))}
    </div>
  );
}
