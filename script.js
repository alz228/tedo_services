console.log("start")

const servicesData = {
    cardsColor: "f0f0f0"
}

const myServicesCards = [...document.querySelectorAll('.myservices__card-link')]
  const myServiceCardsArrow = document.querySelector('.myservices__card-button');

myServicesCards.forEach(el => {
    el.addEventListener("mouseenter", () =>{
        console.log('hover');
        el.classList.add('myservices__card-link_hovered')

    const arrow = el.querySelector('.myservices__card-button');
    if (arrow) {
      arrow.style.transition = 'transform 0.3s ease';
      arrow.style.transform = 'translateX(10px)';
    }
    })

      el.addEventListener("mouseleave", () => {
        console.log('hover');
        el.classList.remove('myservices__card-link_hovered')
     const arrow = el.querySelector('.myservices__card-button');
    if (arrow) {
      arrow.style.transform = 'translateX(0)';
    }
    })
})