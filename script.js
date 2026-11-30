
const hero = document.querySelector(".hero-container");

if (hero) {

    hero.addEventListener("mouseenter", function () {
        hero.style.setProperty("--hero-scale", "1.08");
    });

    hero.addEventListener("mouseleave", function () {
        hero.style.setProperty("--hero-scale", "1");
    });

    hero.addEventListener("wheel", function (event) {
        const currentScale = Number(
            getComputedStyle(hero).getPropertyValue("--hero-scale") || 1
        );
        const direction = event.deltaY < 0 ? 0.012 : -0.012;
        const nextScale = Math.min(1.12, Math.max(1, currentScale + direction));

        hero.style.setProperty("--hero-scale", nextScale.toFixed(3));
    }, { passive: true });

}




const buttons = document.querySelectorAll(".hero-btn");

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        button.style.transform = "scale(0.95)";

        setTimeout(function() {

            button.style.transform = "";

        }, 150);

    });

});


const aboutSection = document.querySelector(".about-section");

if (aboutSection) {

    if ("IntersectionObserver" in window) {

        const aboutObserver = new IntersectionObserver((entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                }

            });

        }, {
            threshold: 0.2
        });

        aboutObserver.observe(aboutSection);

    } else {

        aboutSection.classList.add("show");

    }

}


const tasteSection = document.querySelector(".taste-section");

if (tasteSection) {

    if ("IntersectionObserver" in window) {

        const tasteObserver = new IntersectionObserver((entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                }

            });

        }, {
            threshold: 0.2
        });

        tasteObserver.observe(tasteSection);

    } else {

        tasteSection.classList.add("show");

    }

}




const burgerItems = [
    {
        name: "Classic Veg Burger",
        desc: "A seasoned veg patty with fresh veggies and special sauce.",
        price: 129,
        image: " main_burger2.jpg"
    },
    {
        name: "Paneer Supreme Burger",
        desc: "Grilled paneer, crispy veggies and a creamy signature sauce.",
        price: 169,
        image: "main_burger2.jpg"
    },
    {
        name: "Mushroom Melt Burger",
        desc: "Sautéed mushrooms, melted cheese and herb mayo.",
        price: 179,
        image: "main_burger2.jpg"
    },
    {
        name: "Spicy Mex Burger",
        desc: "A spicy veg patty with jalapeños, cheese and chipotle sauce.",
        price: 149,
        image: "main_burger2.jpg"
    },
    {
        name: "Double Patty Burger",
        desc: "Two hearty patties, cheese and our special burger sauce.",
        price: 199,
        image: "main_burger2.jpg"
    },
    {
        name: "BBQ Crunch Burger",
        desc: "Crispy patty, tangy BBQ sauce and fresh crunchy slaw.",
        price: 169,
        image: "main_burger2.jpg"
    },
    {
        name: "Cheese Blast Burger",
        desc: "Loaded with gooey cheese, lettuce and a rich, creamy sauce.",
        price: 159,
        image: "main_burger2.jpg"
    },
    {
        name: "Owl Special Burger",
        desc: "Our café special with paneer, cheese, fresh veggies and secret sauce.",
        price: 199,
        image: "main_burger2.jpg"
    },
    {
        name: "Grilled Veg Burger",
        desc: "A wholesome grilled patty with fresh greens and herbed mayo.",
        price: 149,
        image: "main_burger2.jpg"
    }
];


const pizzaItems = [
    {
        name: "Classic Veg Pizza",
        desc: "A colourful medley of fresh veggies on a cheesy crust.",
        price: 199,
        image: "main_pizza.jpeg"
    },
    {
        name: "Margherita Pizza",
        desc: "A classic Italian favourite with fresh tomato, mozzarella and basil.",
        price: 219,
        image: "main_pizza.jpeg"
    },
    {
        name: "Farmhouse Pizza",
        desc: "Loaded with bell peppers, onions, olives and mushrooms.",
        price: 249,
        image: "main_pizza.jpeg"
    },
    {
        name: "Paneer Tikka Pizza",
        desc: "Spiced paneer, onions and capsicum with a flavourful sauce.",
        price: 269,
        image: "main_pizza.jpeg"

    },
    {
        name: "Owl Special Pizza",
        desc: "Our café special with paneer, veggies and a rich, cheesy blend.",
        price: 249,
        image: "main_pizza.jpeg"
    },
    {
        name: "Mexican Fiesta Pizza",
        desc: "Jalapeños, beans, corn, peppers and a spicy extra kick.",
        price: 259,
        image: "main_pizza.jpeg"
    },
    {
        name: "Cheese Burst Pizza",
        desc: "A loaded pizza with a molten cheese burst in every bite.",
        price: 299,
        image: "main_pizza.jpeg"
    },
    {
        name: "Chicken Supreme Pizza",
        desc: "Tender chicken, cheese and signature herbs for a bold taste.",
        price: 299,
        image: "main_pizza.jpeg"
    },
    {
        name: "Peri Peri Chicken Pizza",
        desc: "Spicy peri peri chicken with onions, peppers and melted cheese.",
        price: 319,
        image: "main_pizza.jpeg"
    }
];


const drinkItems = [
    {
        name: "Cold Coffee",
        desc: "A rich and chilled coffee blend topped with whipped cream.",
        price: 139,
        image: "main_coffe.jpeg"
    },
    {
        name: "Iced Latte",
        desc: "Smooth espresso with chilled milk and a light foam.",
        price: 159,
        image: "main_coffe.jpeg"
    },
    {
        name: "Virgin Mojito",
        desc: "A refreshing blend of mint, lime and soda.",
        price: 129,
        image: "vjm.jpeg"
    },
    {
        name: "Berry Blast Shake",
        desc: "A creamy shake with mixed berry goodness.",
        price: 169,
        image: "berryblast.jpeg"
    },
    {
        name: "Oreo Shake",
        desc: "Rich chocolate shake blended with Oreo cookies.",
        price: 179,
        image: "oreo.jpeg"
    },
    {
        name: "Mango Shake",
        desc: "A thick and creamy mango shake, full of real flavour.",
        price: 159,
        image: "mango.jpeg"
    },
    {
        name: "Choco Waffle",
        desc: "Crispy, warm waffle drizzled with rich chocolate and cream.",
        price: 179,
        image: "waffle.jpeg"
    },
    {
        name: "Choco Lava Cake",
        desc: "A warm chocolate cake with a molten, gooey centre.",
        price: 199,
        image: "cake.jpeg"
    },
    {
        name: "Classic Brownie",
        desc: "Rich, fudgy brownie topped with chocolate sauce.",
        price: 169,
        image: "brown.jpeg"
    }
];



function createMenuCards(items, containerId) {

    const container = document.getElementById(containerId);

    if (!container) return;

    container.innerHTML = items.map((item) => {

        const photo = item.image
            ? `<img src="${item.image}" alt="${item.name}" loading="lazy">`
            : `<div class="menu-photo-placeholder">Add Image</div>`;

        return `
            <div class="col-lg-4 col-sm-6 col-12 menu-item-column">

                <article class="menu-card">

                    <div class="menu-card-photo">
                        ${photo}
                    </div>

                    <div class="menu-card-info">

                        <h3>${item.name}</h3>

                        <p>${item.desc}</p>

                        <span class="menu-price">
                            ₹${item.price}
                        </span>

                    </div>

                </article>

            </div>
        `;

    }).join("");

}



createMenuCards(burgerItems, "burger-menu");

createMenuCards(pizzaItems, "pizza-menu");

createMenuCards(drinkItems, "drinks-menu");



const menuObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("is-visible");

            menuObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});


function observeMenuElements() {

    document.querySelectorAll(
        "#owl-menu-page .menu-heading, " +
        "#owl-menu-page .category-intro, " +
        "#owl-menu-page .menu-card"
    ).forEach((element, index) => {

        element.style.transitionDelay =
            `${(index % 6) * 80}ms`;

        menuObserver.observe(element);

    });

}



observeMenuElements();
