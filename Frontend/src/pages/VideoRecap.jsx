import React from 'react';
import './VideoRecap.css';

const VideoRecap = () => {
    const videos = [
        {
            id: 1,
            title: "The Inside Story of ChatGPT",
            speaker: "Greg Brockman (OpenAI)",
            url: "https://www.youtube.com/embed/C_78DM8fG6E", // TED: Greg Brockman
            views: "2M+"
        },
        {
            id: 2,
            title: "The Mind Behind Linux",
            speaker: "Linus Torvalds",
            url: "https://www.youtube.com/embed/o8NPllzkFhE", // TED: Linus Torvalds
            views: "5M+"
        },
        {
            id: 3,
            title: "The First Secret of Design",
            speaker: "Tony Fadell (iPod Creator)",
            url: "https://www.youtube.com/embed/9uOMectkCCs", // TED: Tony Fadell
            views: "3M+"
        },
        {
            id: 4,
            title: "Fighting Viruses & Organized Crime",
            speaker: "Mikko Hypponen",
            url: "https://www.youtube.com/embed/AaZ_RSt0KP8", // TED: Security Expert
            views: "1.5M"
        },
        {
            id: 5,
            title: "A Magna Carta for the Web",
            speaker: "Tim Berners-Lee",
            url: "https://www.youtube.com/embed/OM6XIICm_qo", // TED: Inventor of WWW
            views: "3M+"
        },
        {
            id: 6,
            title: "How We Need to Remake the Internet",
            speaker: "Jaron Lanier",
            url: "https://www.youtube.com/embed/qQ-PUXPVlos", // TED: Jaron Lanier
            views: "4M+"
        }
    ];

    return (
        <div className="video-recap-page">
            <header className="page-header">
                <h1>Video Recaps</h1>
                <p>Catch up on sessions you missed or re-watch your favorites.</p>
            </header>

            <div className="video-grid">
                {videos.map(video => (
                    <div key={video.id} className="video-card">
                        <div className="video-embed-container">
                            <iframe
                                src={video.url}
                                title={video.title}
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        </div>
                        <div className="video-info">
                            <h3 className="video-title">{video.title}</h3>
                            <p className="video-speaker">{video.speaker}</p>
                            <div className="video-meta">
                                <span className="video-views">{video.views} views</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default VideoRecap;

