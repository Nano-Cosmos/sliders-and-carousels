const track = document.querySelector('.slider-track');
const cards = document.querySelectorAll('.card');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
const dots = document.querySelectorAll('.dot');

let currentIndex = 0;
const cardWidth = cards[0].getBoundingClientRect().width;
// const cardWidth = cards[0].offsetWidth;

function smoothScrollTo(element,target,duration = 500){
    const start = element.scrollLeft;
    const distance = target - start;
    const startTime = performance.now();

    function scroll(){
        const now = performance.now();
        const timeElapsed = now - startTime;
        const progress = Math.min(timeElapsed/ duration,1);
        element.scrollLeft = start + distance * escape(progress);

        if(progress < 1){
            requestAnimationFrame(scroll);
        }
    }

    function ease(t){ // basic ease in out 
        return t < 0.5 
        ? 2 * t * t 
        : -1 + (4 - 2 * t)* t;
    }

    scroll();
} 
function scrollToCard(index){
    track.scrollTo({
        left:cardWidth * index,
        'behavior': 'smooth'
    });
    currentIndex = index;
    updateDots();

    // const cardWidth = cards[0].getBoundingClientRect().width;
    // const target = cardWidth * index;
    // smoothScrollTo(track, target);
    // currentIndex = index;
    // updateDots();
}

function updateDots(){
    dots.forEach(dot => {
        dot.classList.remove('active');
    });
    dots[currentIndex].classList.add('active');
}


prevBtn.addEventListener('click',()=>{
    if(currentIndex > 0){
        scrollToCard(currentIndex - 1);
    }
});

nextBtn.addEventListener('click', ()=>{
    if(currentIndex < cards.length-1){
        scrollToCard(currentIndex + 1);
    }
});

dots.forEach(dot =>{
    dot.addEventListener('click', ()=>{
        const index = parseInt(dot.dataset.index);
        scrollToCard(index);
    });
});

track.addEventListener('scroll', ()=>{
    const index = Math.round(track.scrollLeft/cardWidth);
    if(index!== currentIndex){
        currentIndex = index;
        updateDots();
    }
});

updateDots();