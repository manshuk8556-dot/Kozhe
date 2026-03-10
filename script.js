const draggables = document.querySelectorAll('.item');
const kazan = document.getElementById('kazan-img');
const checkMark = document.getElementById('check-mark');
let score = 0;
const totalNeeded = 7;

draggables.forEach(item => {
    item.addEventListener('mousedown', startDragging);
    item.addEventListener('touchstart', startDragging, { passive: false });
});

function startDragging(e) {
    if (e.type === 'touchstart') e.preventDefault();
    const el = e.currentTarget;
    const touch = e.type.includes('touch') ? e.touches[0] : e;
    
    const rect = el.getBoundingClientRect();
    const offsetX = touch.clientX - rect.left;
    const offsetY = touch.clientY - rect.top;

    el.style.zIndex = 1000;

    function onMove(ev) {
        const moveTouch = ev.type.includes('touch') ? ev.touches[0] : ev;
        el.style.left = (moveTouch.clientX - offsetX) + 'px';
        el.style.top = (moveTouch.clientY - offsetY) + 'px';
    }

    document.addEventListener('mousemove', onMove);
    document.addEventListener('touchmove', onMove, { passive: false });

    const endDragging = () => {
        document.removeEventListener('mousemove', onMove);
        document.removeEventListener('touchmove', onMove);
        checkTarget(el);
    };

    document.onmouseup = endDragging;
    document.ontouchend = endDragging;
}

function checkTarget(el) {
    const elRect = el.getBoundingClientRect();
    const kazanRect = kazan.getBoundingClientRect();

    const isColliding = !(
        elRect.right < kazanRect.left || 
        elRect.left > kazanRect.right || 
        elRect.bottom < kazanRect.top || 
        elRect.top > kazanRect.bottom
    );

    if (isColliding && el.classList.contains('correct')) {
        el.style.display = "none";
        score++;
        
        kazan.style.transform = "scale(1.1)";
        setTimeout(() => kazan.style.transform = "scale(1)", 200);

        if (score === totalNeeded) {
            kazan.src = "kozhe.png"; // Қазан суреті көжеге ауысады
            setTimeout(() => {
                checkMark.style.display = "block";
            }, 600);
        }
    } else if (isColliding && el.classList.contains('wrong')) {
        el.style.transition = "top 0.5s ease";
        el.style.top = "10%";
        setTimeout(() => el.style.transition = "none", 500);
    }
}
