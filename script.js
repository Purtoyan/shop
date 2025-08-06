const header = document.querySelector(".header")

 window.addEventListener("scroll" , function(){
       if(scrollY > 500){
        header.classList.add("fixed")
    }else{
        header.classList.remove("fixed")
    }


    if(scrollY  > 1000){
        scrollToToBtn.classList.add("active")
    }else{
        scrollToToBtn.classList.remove("active")
    }

    if(scrollY  > 500){
        scrollToToBtn.classList.add("active")
    }else{
        scrollToToBtn.classList.remove("active")
    }
 })

 const scrollToToBtn = document.querySelector(".scrollToTo")
 scrollToToBtn.onclick = () => {
    window.scrollTo({
        top: 0,
        behavior :"smooth"
    })
 }



const productsList = {

    phones: {
        images: [
            "img1.png",
            "img2.png",
            "img3.png",
            "img4.png",
            "img5.png",
            "img6.png",
            "img7.png",
            "img8.png",
            "img9.png"
        ],
        name: [
            "Apple iPhone 14 Pro 512GB Gold ",
            "Apple iPhone 11 128GB White ",
            "Apple iPhone 11 128GB White",
            "Apple iPhone 14 Pro 1TB White",
            "Apple iPhone 14 Pro 1TB Gold",
            "Apple iPhone 14 Pro 128GB Deep Purple",
            "Apple iPhone 13 mini 128GB Pink",
            "Apple iPhone 14 Pro 256GB Space Black",
            "Apple iPhone 14 Pro 256GB Silver",
        ],
        price: ["$1300", "$510", "$550", "$1499", "$1437", "$1600", "$850", "$1399", "$1399"]
    },
    "new arrival": {
        images: [
            "img1.png",
            "img2.png",
            "img3.png",
            "img4.png",
            "img5.png",
            "img6.png",
            "img7.png",
            "img8.png",
        ],
        name: [
            "Apple iPhone 14 Pro Max 128GB Deep Purple ",
            "Blackmagic Pocket Cinema Camera 6k",
            "Apple Watch Series 9 GPS 41mm Starlight Aluminium ",
            "AirPods Max SilverStarlight Aluminium ",
            "Samsung Galaxy Watch6 Classic 47mm Black",
            "Galaxy Z Fold5 Unlocked  256GB  Phantom Black",
            "Galaxy Buds FEGraphite",
            "Apple iPad 9 10.2 64GB Silver "
        ],
        price: ["$900", "$2535", "$399", "$549", "$369", "$1799", "$100", "$398"]
    },
    "smart watches": {
        images: [

            "smart1.png",
            "smart2.png",
            "smart3.png",
            "smart4.png",
            "smart5.png",
            "smart6.png",
            "smart7.png",
            "smart8.png",
            "smart.png"
        ],
        name: [

            "Apple Watch S10 42mm With Sport Band",
            "Apple Watch SE 44mm SB M/L",
            "Apple Watch SE 40mm SB S/M",
            "Apple Watch Ultra 2 2024",
            "Apple Watch S10 46mm With Sport Loop",
            "Apple Watch S10 46mm With Sport Band",
            "Apple Watch S10 42mm With Sport Loop",
            "Samsung Galaxy Watch Fit 3",
            "Xiaomi Redmi Watch 5 Lite (M2352W1)"
        ],
        price: ["$65", "$60", "$400", "$350", "$1100", "$600", "$600", "$560", "$560"],
    },
    cameras: {
        images: [
            "cam1.jpg",
            "cam2.jpg",
            "cam3.jpg",
            "cam4.jpg",
            "cam5.jpg",
            "cam6.jpg",
            "cam7.jpg",
            "cam8.jpg",
            "cam9.jpg",
        ],
        name: [
            "FUJIFILM GFX100RF Digital Camera (Black)",
            "FUJIFILM GFX100RF Digital Camera (Silver)",
            "Canon EOS R5 Mark II Mirrorless Camera",
            "Canon EOS R6 Mark II Mirrorless Camera",
            "Canon PowerShot V1 Digital Camera",
            "Leica D-Lux 8 Digital Camera",
            "Sony RX100 VII Digital Camera Accessory Kit",
            "Nikon Z8 Mirrorless Camera with Basic Bundle",
            "FUJIFILM X-M5 Mirrorless Camera with XC 15-45mm f/3.5-5.6 Lens (Silver)",
        ],
        price: ["$4899", "$4899", "$3899", "$1999", "$899", "$1595", "$1498", "$3696 ", "$899"]
    },
    headphones: {
        images: [
            "head1.webp",
            "head2.webp",
            "head3.webp",
            "head4.webp",
            "head5.webp",
            "head6.webp",
            "head7.webp",
            "head8.webp",
            "head9.webp",
        ],
        name: [
            "Apple Airpods with USB-C Charging Case (4th Generation)",
            "JLab JBuds Air Pro In-Ear True Wireless Earbuds - Black",
            "Sony WH-CH520 On-Ear Wireless Bluetooth Headphones - Blue",
            "Beats Solo 4 On-Ear True Wireless Headphones - Black & Gold",
            "Beats Powerbeats Pro 2 True Wireless Earbuds - Jet Black",
            "Bose QuietComfort True Wireless Earbuds - White Smoke",


            "Bose QuietComfort SC Over-Ear Wireless Headphones - Black",
            "Apple AirPods Pro with USB-C MagSafe Case (2nd Generation)",
            "Sony WH-CH520 On-Ear Wireless Bluetooth Headphones - Black",
        ],
        price: ["$129", "$70", "$40", "$199", "$249", "$179", "$289", "$229", "$39"],
    },
    computers: {
        images: [
            "comp1.webp",
            "comp2.webp",
            "comp3.webp",
            "comp4.webp",
            "comp5.webp",
            "comp6.webp",
            "comp7.webp",
            "comp8.webp",
            "comp9.webp",
        ],
        name: [
            "Acer XC-1710 i3 8GB 256GB Desktop PC & 23.8in Monitor Bundle",
            "Stormforce Onyx R5 16GB 1TB Gaming PC 23.8in Monitor Bundle",
            "ASUS A3402 23.8in i3 8GB 512GB All-in-One PC",
            "Lenovo IdeaCentre AIO 3 27in Ryzen 5 16GB 1TB All-in-One PC",
            "CyberPowerPC Ryzen 5 16GB 1TB RTX4060 Gaming PC",
            "Stormforce 7290-6815 i5 32GB 1TB RTX 4060Ti Gaming PC",
            "CyberPowerPC Ryzen 5 16GB 500GB RTX3050 Gaming PC",
            "Acer Orion 3000 i7 16GB 1TB RTX4070 Super Gaming PC",
            "CyberPowerPC i5 16GB 1TB RTX4060 Gaming PC",
        ],
        price: ["$299", "$629", "$479", "$699", "$829", "$999", "$679", "$1599", "$879"]
    },
    gaming: {
        images: [
            "Gaming1.png",
            "Gaming2.png",
            "Gaming3.png",
            "Gaming4.png",
            "Gaming5.png",
            "Gaming6.png",
            "Gaming7.png",
            "Gaming8.png",
        ],
        name: [
            "Sony PlayStation 5 pro",
            "PS4 Playstation 4 Pro 1TB ",
            "PlayStation 5 Parental Controls",
            "Microsoft Xbox Series S",
            "Microsoft Xbox Series X 1TB игровая консоль",
            "Xbox Series X – 1TB Digital Edition (White)",
            "Microsoft Xbox One S",
            "Playstation 4 Slim Gold 1TB ",
        ],
        price: ["$500", "$850", "$900", "$400", "$800", "$1000", "$300", "$2000"]
    },

}


const shopContainer = document.querySelector(".shop_container")
const allCategoryes = [...document.querySelectorAll(".category")]

allCategoryes.forEach(category => {
    category.addEventListener("click", function () {

        let cayegoryName = category.textContent.trim().toLocaleLowerCase()

        creteProducts(cayegoryName)

    })
})



function creteProducts(obj) {
    shopContainer.innerHTML = ""

    if (obj !== "all products") {
        const { images, name, price } = productsList[obj]
        shopContainer.innerHTML = images.map((item, index) => {
            return `
     <div class="product" data-aos="zoom-in" data-aos-delay="500">
        <img src="images/${obj}/${images[index]}" alt="" class="product_img">
        <h4 class="product_name">${name[index]}</h4>
        <span class="product_price">${price[index]}</span>
        <button class="product_btn">Buy Now</button>
    </div>
    `
        }).join("")

    } else {
        for (let i in productsList) {
            const { images, name, price } = productsList[i]
            shopContainer.innerHTML += images.map((item, index) => {
                return `
     <div class="product" data-aos="zoom-in" data-aos-delay="500">
        <img src="images/${i}/${images[index]}" alt="" class="product_img">
        <h4 class="product_name">${name[index]}</h4>
        <span class="product_price">${price[index]}</span>
        <button class="product_btn">Buy Now</button>
    </div>
    `
            }).join("")
        }
    }

    const allBuyBtns = [...document.querySelectorAll(".product_btn")]
    allBuyBtns.forEach(btn => {
        btn.onclick = () => {
            const parent = btn.closest(".product")
            creteCartItem(parent)
            updatePrice()

        }
    })


}

creteProducts("new arrival")

// burger menu
const burgerMenu = document.querySelector(".burger_menu")
const burgerLIns = [...document.querySelectorAll(".burger_line")]
const menu = document.querySelector(".nav")

burgerMenu.addEventListener("click", function () {

    menu.classList.toggle("show")

    burgerLIns.forEach(item => item.classList.toggle("active"))
})



// CART

const shopIcon = document.querySelector(".shop_icon")
const cart = document.querySelector(".cart")
const totalPrice = document.querySelector(".total_price")


shopIcon.onclick = () => {
    cart.classList.toggle("show")
    if (document.body.style.overflow === "hidden") {
        document.body.style.overflow = "auto"
    } else {
        document.body.style.overflow = "hidden"
    }
}


const cartList = document.querySelector(".cart_list")
function creteCartItem(parent) {
    const cartItemName = parent.querySelector(".product_name").textContent
    const cartItemPrice = parent.querySelector(".product_price").textContent
    const cartItemImage = parent.querySelector(".product_img").src
    cartList.innerHTML += `
    <div class="cart_item">
         <div class="product_info">
            <img src="${cartItemImage}" alt="" class="cart_item_img">
            <h3 class="cart_item_name">${cartItemName}</h3>
        </div>
        <div class="cart_item_quantity">
            <div class="quantity_box">
            <span class="quantity_minus"><i class="fa fa-minus"aria-hidden="true"></i></span>
            <span class="quantity_value">1</span>
            <span class="quantity_plus"><i class="fa fa-plus" aria-hidden="true"></i></span>
        </div>
        <p class="cart_item_price">${cartItemPrice}</p>
        <span class="cart_item_delete">

        <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
        xmlns="http://www.w3.org/2000/svg">
        <path d="M18 6L6 18" stroke="black" stroke-linecap="round"stroke-linejoin="round" />
        <path d="M6 6L18 18" stroke="black" stroke-linecap="round"stroke-linejoin="round" />
        </svg>
        </span>
            </div>
    </div>
    `
    const quantityMinus = [...document.querySelectorAll(".quantity_minus")]
    const quantityPlyus = [...document.querySelectorAll(".quantity_plus")]
    const deleteBtn = [...document.querySelectorAll(".cart_item_delete")]

    quantityPlyus.forEach(element => {
        element.addEventListener("click", function (event) {
            updateCount(event.target)
        })
    })

    quantityMinus.forEach(element => {
        element.addEventListener("click", function (event) {
            updateCount(event.target)
        })
    })
    deleteBtn.forEach(btn => {

        btn.onclick = () => {
            const parent = btn.closest(".cart_item")
            parent.remove()
            updatePrice()
        }

    })

}

function updatePrice() {
    const cartItems = [...cartList.querySelectorAll(".cart_item")]
    const allPracies = cartItems.map(item => {
        const itemCount = +item.querySelector(".quantity_value").textContent
        const itemPrice = item.querySelector(".cart_item_price").textContent.replace("$", "")
        return itemCount * itemPrice
    })
    totalPrice.textContent = "$" + allPracies.reduce((acc, element) => {
        return acc + element
    },0)
}




function updateCount(element) {
    const parent = element.closest(".cart_item")
    const elementCount = parent.querySelector(".quantity_value")
    let count = +elementCount.textContent
    if (element.classList.contains("quantity_plus") || element.classList.contains("fa-plus")) {
        count++
        elementCount.textContent = count
    } else if (element.classList.contains("quantityMinus") || element.classList.contains("fa-minus")) {
        if (count > 1) {
            count--
            elementCount.textContent = count
        }
    }

    updatePrice()
}

