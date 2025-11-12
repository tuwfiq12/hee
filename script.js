// script.js - التحكم في التسلسل والنمو والانتشار

document.addEventListener('DOMContentLoaded', function() {

    // بيانات الوردات الأربعة:
    const roseData = [
        { delay: 0, x_end: '15%', rotation: -15, leaf_y: '45vh' }, // الوردة 1
        { delay: 1800, x_end: '38%', rotation: 5, leaf_y: '35vh' },   // الوردة 2
        { delay: 3600, x_end: '62%', rotation: -5, leaf_y: '40vh' }, // الوردة 3
        { delay: 5400, x_end: '85%', rotation: 15, leaf_y: '50vh' }   // الوردة 4
    ];

    const container = document.getElementById('garden-container');

    if (!container) return; 

    roseData.forEach(data => {
        const rose = document.createElement('div');
        rose.className = 'rose';
        
        rose.style.setProperty('--x-offset', data.x_end);
        rose.style.setProperty('--rotation', `${data.rotation}deg`);

        rose.innerHTML = `
            <div class="stem" style="
                animation: growStem 2.5s cubic-bezier(0.4, 0.0, 0.2, 1) ${data.delay / 1000}s forwards;
            "></div>

            <div class="leaf leaf-left" style="
                bottom: ${data.leaf_y}; left: -2vw; 
                animation: fadeIn 0.5s ease-out ${data.delay / 1000 + 1.5}s forwards; opacity: 0;
            "></div>
            <div class="leaf leaf-right" style="
                bottom: ${data.leaf_y}; left: 0.5vw; 
                animation: fadeIn 0.5s ease-out ${data.delay / 1000 + 1.5}s forwards; opacity: 0;
            "></div>

            <div class="bud-container" style="
                animation: budGrowth 1.5s ease-out ${data.delay / 1000 + 2.3}s forwards;
                opacity: 0;
            ">
                <div class="bud"></div>
            </div>
        `;
        
        // أنميشن الانتقال والالتفاف
        rose.style.animation = `spreadRose 3.5s ease-in-out ${data.delay / 1000 + 2.8}s forwards`;
        
        container.appendChild(rose);
    });

    // إضافة Keyframes لنمو الساق وظهور الأوراق
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes growStem {
            0% { transform: scaleY(0); }
            100% { transform: scaleY(1); }
        }
        @keyframes fadeIn {
            to { opacity: 1; }
        }
    `;
    document.head.appendChild(style);
});