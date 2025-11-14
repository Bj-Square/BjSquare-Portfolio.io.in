//------------- HEADER SECTION - NAV
const NavLinks = document.querySelectorAll('header nav a');
const LogoLinks = document.querySelector('.logo');
const Section = document.querySelectorAll('section');
const MenuIcon = document.querySelector('#menu-icon');
const NavBar = document.querySelector('header nav');

MenuIcon.addEventListener('click', () => {
    MenuIcon.classList.toggle('bx-x');
    NavBar.classList.toggle('active');
});

const ActivePage = () => {

    const Header = document.querySelector('header');
    const BarsBox = document.querySelector('.bars-box');

    Header.classList.remove('active');
    setTimeout(() => {
        Header.classList.add('active');
    }, 1100);

    NavLinks.forEach(link => {
        link.classList.remove('active');
    });

    BarsBox.classList.remove('active');
    setTimeout(() => {
        BarsBox.classList.add('active');
    }, 1100);

    Section.forEach(section => {
        section.classList.remove('active');
    });

    MenuIcon.classList.remove('bx-x');
    NavBar.classList.remove('active');
}

NavLinks.forEach((link, idx) => {
    link.addEventListener('click', () => {
        if(!link.classList.contains('active')){
            ActivePage();

            link.classList.add('active');

            setTimeout(() => {
                Section[idx].classList.add('active');
            }, 1100);
        }
    });
});

LogoLinks.addEventListener('click', () => {
    if(!NavLinks[0].classList.contains('active')){
        ActivePage();

        NavLinks[0].classList.add('active');

        setTimeout(() => {
            Section[0].classList.add('active');
        }, 1100);
    }
});

//------------- RESUME SECTION - BUTTON
const ResumeBtn = document.querySelectorAll('.resume-btn');

ResumeBtn.forEach((btn, idx) => {
    btn.addEventListener('click', () => {

        const ResumeDetail = document.querySelectorAll('.resume-detail');

        ResumeBtn.forEach(btn => {
            btn.classList.remove('active');
        });
        btn.classList.add('active');

        ResumeDetail.forEach(detail => {
            detail.classList.remove('active');
        });
        ResumeDetail[idx].classList.add('active');
    });
});

//------------- MARKSHEET SECTION

let MarksheetMove = document.getElementById('marksheet-move');
let LeftScroll = document.getElementById('left-scroll');
let RightScroll = document.getElementById('right-scroll');

LeftScroll.addEventListener('click', () => {
    MarksheetMove.scrollLeft -= 525;
})

RightScroll.addEventListener('click', () => {
    MarksheetMove.scrollLeft += 525;
})

//------------- MARKSHEET SECTION - SHOW
let MarkSheet = document.getElementById('marksheet');
let MarkBox = document.querySelector('.marksheet-section');

MarkSheet.addEventListener('click', () => {
    MarkBox.style.display == flex;
})


//------------- PORTFOLIO SECTION - BUTTON

const ArrowRight = document.querySelector('.portfolio-box .navigation .arrow-right');
const ArrowLeft = document.querySelector('.portfolio-box .navigation .arrow-left');

let index = 0;

const activePortfolio = () => {
    const imgSlide = document.querySelector('.portfolio-carousel .img-slide');
    const PortFolioDetails = document.querySelectorAll('.portfolio-detail');

    imgSlide.style.transform = `translateX(calc(${index * -100}% - ${index * 2}rem))`;

    PortFolioDetails.forEach(detail => {
        detail.classList.remove('active');
    });
    PortFolioDetails[index].classList.add('active');

}

ArrowRight.addEventListener('click', () => {
    if(index < 4) {
        index++;
        ArrowLeft.classList.remove('disabled')
    }
    else{
        index = 5;
        ArrowRight.classList.add('disabled')
    }

    activePortfolio();
});

ArrowLeft.addEventListener('click', () => {
    if(index > 1) {
        index--;
        ArrowRight.classList.remove('disabled')
    }
    else{
        index = 0;
        ArrowLeft.classList.add('disabled')
    }

    activePortfolio();
});