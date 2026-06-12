/* ==========================================================================
   Kamol Sittipornphan Portfolio - Dynamic JavaScript Features
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* --- Project Data Store --- */
    const projectsData = {
        'card-video-1': {
            title: 'Cinematic Brand Reel',
            category: 'VIDEO',
            tag: 'Brand Film',
            desc: 'A high-impact cinematic promotional brand film created for a luxury electric automobile. Featuring rapid rhythmic pacing, precise color match-grading, and immersive layered sound design that emphasizes speed and sustainable elegance.',
            mediaType: 'video',
            mockSrc: 'work_video.png',
            videoSrc: 'Video/AT_01.mp4',
            duration: '02:15'
        },
        'card-photo-1': {
            title: 'Tokyo Rain',
            category: 'PHOTO',
            tag: 'Street Photography',
            desc: 'A cinematic street capture taken during a midnight downpour in Shinjuku, Tokyo. The grading emphasizes striking cool teal undertones contrasted with vibrant orange and red neon sign reflections on wet pavement.',
            mediaType: 'image',
            mockSrc: 'Photo/DSC04618.jpg'
        },
        'card-photo-2': {
            title: 'Obsidian Structure',
            category: 'PHOTO',
            tag: 'Minimalist Arch',
            desc: 'An architectural study exploring the clean minimalist lines and bold geometry of modern urban obsidian-faced buildings. Shot in dramatic high-contrast lighting to highlight surface textures and dark shadows.',
            mediaType: 'image',
            mockSrc: 'Photo/DSC04639.jpg'
        },
        'card-video-5': {
            title: 'Creative Reels Draft',
            category: 'VIDEO',
            tag: 'Reels Edit',
            desc: 'A fast-paced creative reel featuring dynamic cuts, synchronized audio transitions, and stylized color grading designed specifically for high-engagement social media platforms.',
            mediaType: 'video',
            mockSrc: 'work_video.png',
            videoSrc: 'Video/reels_shot_Draft03.mp4',
            duration: '00:45'
        },
        'card-photo-3': {
            title: 'Neon Noir Portrait',
            category: 'PHOTO',
            tag: 'Portrait Noir',
            desc: 'A moody convenience-store low-key portrait, relying exclusively on ambient neon lights to sculpt the subject\'s face. Shot with prime lenses for a rich cinematic depth of field and soft bokeh.',
            mediaType: 'image',
            mockSrc: 'Photo/DSC04650.jpg'
        },
        'card-photo-4': {
            title: 'Neon Streets',
            category: 'PHOTO',
            tag: 'Street Photography',
            desc: 'Cinematic street photography highlighting modern urban aesthetics, vivid neon signage, and local textures.',
            mediaType: 'image',
            mockSrc: 'Photo/DSC04661.jpg'
        },
        'card-photo-5': {
            title: 'City Lights',
            category: 'PHOTO',
            tag: 'Urban Landscape',
            desc: 'High-contrast nocturnal composition exploring late-night architectural patterns and glowing artificial light sources.',
            mediaType: 'image',
            mockSrc: 'Photo/DSC04671.jpg'
        },
        'card-photo-6': {
            title: 'Visual Horizon',
            category: 'PHOTO',
            tag: 'Cinematic Frame',
            desc: 'A conceptual perspective study focusing on geometric lines, lighting depth, and deep shadow contrast.',
            mediaType: 'image',
            mockSrc: 'Photo/DSC04674.jpg'
        },
        'card-photo-7': {
            title: 'Nocturnal Moods',
            category: 'PHOTO',
            tag: 'Midnight Portrait',
            desc: 'Low-light artistic frame capturing moody convenience store signage reflections on local architectural concrete.',
            mediaType: 'image',
            mockSrc: 'Photo/DSC04676.jpg'
        },
        'card-photo-8': {
            title: 'Shibuya Neon Portrait',
            category: 'PHOTO',
            tag: 'Street Portrait',
            desc: 'A striking low-light portrait captured in a bustling Tokyo street. The color grade enhances moody golden tones with deep contrast, blending seamlessly into the city\'s high-tech noir atmosphere.',
            mediaType: 'image',
            mockSrc: 'Photo/DSC04680.jpg'
        },
        'card-photo-9': {
            title: 'Cyberpunk Alleyway',
            category: 'PHOTO',
            tag: 'Cyberpunk Aesthetic',
            desc: 'A vivid neon-infused capture of a narrow alleyway in Tokyo. Rich cobalt blues and electric magentas saturate the scene, projecting a futuristic cyberpunk visual aesthetic.',
            mediaType: 'image',
            mockSrc: 'https://lh3.googleusercontent.com/d/1_D2cl7h8UuSPg6mqGVJ4BhnjfY7R_e4a'
        },
        'card-video-6': {
            title: 'Cinematic Travel Vlog',
            category: 'VIDEO',
            tag: 'Travel Video',
            desc: 'A gorgeous fast-cut travel story filmed across multiple scenic destinations. Highlighting smooth custom speed-ramping, hyper-lapse flows, and crisp cinematic audio landscape synchronization.',
            mediaType: 'video',
            mockSrc: 'work_video.png',
            videoSrc: 'https://lh3.googleusercontent.com/d/1sXLWm6phqkhASB7Bm26pEye23PHrkJT8',
            duration: '01:30'
        }
    };

    /* --- Shrink Header & Sticky Navigation --- */
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /* --- Mobile Menu Navigation --- */
    const menuToggle = document.getElementById('menu-toggle');
    const navbar = document.getElementById('main-navbar');
    
    menuToggle.addEventListener('click', () => {
        navbar.classList.toggle('active');
        menuToggle.classList.toggle('active');
        
        // Animate hamburger lines
        const bars = menuToggle.querySelectorAll('.bar');
        if (menuToggle.classList.contains('active')) {
            bars[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
            bars[1].style.opacity = '0';
            bars[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
        } else {
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        }
    });

    // Close menu when clicking nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navbar.classList.remove('active');
            menuToggle.classList.remove('active');
            const bars = menuToggle.querySelectorAll('.bar');
            bars.forEach(bar => bar.style.transform = 'none');
            bars[1].style.opacity = '1';
        });
    });

    /* --- Scroll Reveal Animations --- */
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, { threshold: 0.15 });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // Trigger home section immediately in case scroll listener hasn't loaded
    setTimeout(() => {
        const homeSection = document.getElementById('home');
        if (homeSection) homeSection.classList.add('revealed');
    }, 150);

    /* --- Portfolio Category Filter Logic --- */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioCards = document.querySelectorAll('.portfolio-card');
    const groupVideo = document.getElementById('group-video');
    const groupPhoto = document.getElementById('group-photo');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active to current button
            button.classList.add('active');

            const filter = button.getAttribute('data-filter');
            const groupVideoTitle = groupVideo ? groupVideo.querySelector('.portfolio-group-title') : null;
            const groupPhotoTitle = groupPhoto ? groupPhoto.querySelector('.portfolio-group-title') : null;

            // Toggle group sections and group titles based on selected filter
            if (groupVideo && groupPhoto) {
                if (filter === 'all') {
                    groupVideo.classList.remove('hide');
                    groupPhoto.classList.remove('hide');
                    if (groupVideoTitle) groupVideoTitle.style.display = '';
                    if (groupPhotoTitle) groupPhotoTitle.style.display = '';
                } else if (filter === 'video') {
                    groupVideo.classList.remove('hide');
                    groupPhoto.classList.add('hide');
                    if (groupVideoTitle) groupVideoTitle.style.display = 'none';
                } else if (filter === 'photo') {
                    groupVideo.classList.add('hide');
                    groupPhoto.classList.remove('hide');
                    if (groupPhotoTitle) groupPhotoTitle.style.display = 'none';
                }
            }

            portfolioCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                // Add tiny scale animation when changing filter
                card.style.transform = 'scale(0.95)';
                card.style.opacity = '0';
                
                setTimeout(() => {
                    let shouldShow = false;
                    if (filter === 'all') {
                        if (category === 'video') {
                            shouldShow = true; // Show all 3 videos
                        } else if (category === 'photo') {
                            // Only show first 3 photos
                            const photoCards = Array.from(groupPhoto ? groupPhoto.querySelectorAll('.photo-card') : []);
                            shouldShow = photoCards.indexOf(card) < 3;
                        }
                    } else {
                        shouldShow = (category === filter);
                    }

                    if (shouldShow) {
                        card.classList.remove('hide');
                        setTimeout(() => {
                            card.style.transform = 'scale(1)';
                            card.style.opacity = '1';
                        }, 50);
                    } else {
                        card.classList.add('hide');
                    }
                }, 300);
            });
        });
    });

    /* --- Media Lightbox / Modal Management --- */
    const modal = document.getElementById('media-modal');
    const modalClose = document.getElementById('modal-close');
    const modalContent = document.getElementById('modal-content-wrapper');
    const modalTag = document.getElementById('modal-media-tag');
    const modalTitle = document.getElementById('modal-media-title');
    const modalDesc = document.getElementById('modal-media-desc');
    const modalCaption = document.querySelector('.modal-caption-wrapper');
    let videoPlaybackInterval = null;

    portfolioCards.forEach(card => {
        card.addEventListener('click', () => {
            const cardId = card.id;
            const data = projectsData[cardId];
            if (!data) return;

            // Clear previous modal content
            modalContent.innerHTML = '';
            clearInterval(videoPlaybackInterval);

            // Populate Metadata
            modalTag.textContent = data.category;
            modalTitle.textContent = data.title;
            modalDesc.textContent = data.desc;

            // Load Content based on media type
            if (data.mediaType === 'image') {
                if (modalCaption) modalCaption.style.display = ''; // Show caption for photos
                const img = document.createElement('img');
                img.src = data.mockSrc;
                img.alt = data.title;
                img.className = 'modal-media-image';
                modalContent.appendChild(img);
            } else if (data.mediaType === 'video') {
                if (modalCaption) modalCaption.style.display = 'none'; // Hide caption for videos
                
                // Check if the source is a Google Drive video link
                const isGoogleDrive = data.videoSrc.includes('drive.google.com') || data.videoSrc.includes('googleusercontent.com');
                
                if (isGoogleDrive) {
                    // Extract file ID from Google Drive URL (various formats)
                    let fileId = '';
                    if (data.videoSrc.includes('googleusercontent.com/d/')) {
                        fileId = data.videoSrc.split('/d/')[1].split(/[?#]/)[0];
                    } else if (data.videoSrc.includes('/file/d/')) {
                        fileId = data.videoSrc.split('/file/d/')[1].split('/')[0];
                    } else if (data.videoSrc.includes('id=')) {
                        fileId = data.videoSrc.split('id=')[1].split('&')[0];
                    }
                    
                    if (fileId) {
                        // Create an iframe to stream using official Google Drive Preview Player
                        const iframeEl = document.createElement('iframe');
                        iframeEl.src = `https://drive.google.com/file/d/${fileId}/preview`;
                        iframeEl.style.width = '100%';
                        iframeEl.style.height = '100%';
                        iframeEl.style.border = 'none';
                        iframeEl.allow = 'autoplay';
                        iframeEl.allowFullscreen = true;
                        modalContent.appendChild(iframeEl);
                        
                        // Open Modal
                        modal.classList.add('open');
                        document.body.style.overflow = 'hidden'; // Lock body scroll
                        return;
                    }
                }
                
                // Otherwise play as a normal HTML5 video element
                const videoEl = document.createElement('video');
                videoEl.src = data.videoSrc;
                videoEl.controls = true;
                videoEl.autoplay = false; // Disable autoplay
                videoEl.style.width = '100%';
                videoEl.style.height = '100%';
                videoEl.style.objectFit = 'contain';
                modalContent.appendChild(videoEl);
            }

            // Open Modal
            modal.classList.add('open');
            document.body.style.overflow = 'hidden'; // Lock body scroll
        });
    });

    const closeModalFunc = () => {
        modal.classList.remove('open');
        document.body.style.overflow = ''; // Restore scroll
        
        // Pause video immediately if it exists
        const video = modalContent.querySelector('video');
        if (video) {
            video.pause();
        }

        clearInterval(videoPlaybackInterval);
        setTimeout(() => {
            modalContent.innerHTML = '';
        }, 300);
    };

    modalClose.addEventListener('click', closeModalFunc);
    
    // Close on clicking backdrop
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModalFunc();
        }
    });

    // Close on Escape key press
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) {
            closeModalFunc();
        }
    });

    /* --- Form Submission & Custom Toast System --- */
    const contactForm = document.getElementById('contact-form');
    const toast = document.getElementById('toast-notification');
    const submitBtn = document.getElementById('form-submit');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Set sending button state
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';

            // Simulate server network delay
            setTimeout(() => {
                // Restore button
                submitBtn.textContent = 'Send Message';
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';

                // Reset form inputs
                contactForm.reset();

                // Fire custom minimal notification toast
                toast.classList.add('show');
                
                // Keep visible for 4.5 seconds
                setTimeout(() => {
                    toast.classList.remove('show');
                }, 4500);

            }, 1400);
        });
    }

    /* --- Smooth Navigation Link Active Observer --- */
    const sections = document.querySelectorAll('section');
    const navObserverOptions = {
        root: null,
        threshold: 0.35,
    };

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    const href = link.getAttribute('href').substring(1);
                    if (href === id) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, navObserverOptions);

    sections.forEach(sec => navObserver.observe(sec));

});
