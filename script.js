

const categoryContainer = document.getElementById("categoryContainer");
const flowerByCategoryContainer = document.getElementById("flowerByCategoryContainer");
const cartContainer = document.getElementById("cartContainer")
const totalPriceEl = document.getElementById("totalPrice");
const plantDetailsModal = document.getElementById("plant-details-modal")
const modalContainer = document.getElementById("modalContainer");

const loadPlantDetail = (id) => {
   fetch(`https://openapi.programming-hero.com/api/plant/${id}`)
   .then(res => res.json() )
   .then(data => {
    displayPlantDetails(data.plants)
   })
   .catch(err => {
    console.log(err)
})
}

const displayPlantDetails = (plant) => {
   
    const detailsBox = document.getElementById("details-container");
     detailsBox.innerHTML = `
        <div class="bg-white rounded-lg space-y-3">
        <h1 class="text-[20px] font-bold">${plant.name}</h1>
        <img class="rounded-lg w-full h-[250px] object-cover" src="${plant.image}" alt="">
        <h2 class="text-[16px] font-semibold">Catagory: <span class="font-normal">${plant.category}</span></h2>
        <h2 class="text-[16px] font-semibold">Price: <span class="font-normal">৳${plant.price}</span> </h2>
        <h2 class="text-[16px] font-semibold">Description: <span class="font-normal">${plant.description}</span></h2>

      </div> 
     
     
     `
    document.getElementById("plant_Modal").showModal();
}

let nameAndPriceArray = [];

// load category function

const loadCatagories = () => {
    fetch("https://openapi.programming-hero.com/api/categories")
.then(res => res.json())
.then(data => {
    const allCategories = data.categories;
    // console.log(allCategories)
    showCategory(allCategories);   // call showCategory function
})
.catch(err => {
    console.log(err)
})
};

// show category function

const showCategory = (allCategories) => {
      allCategories.forEach(allcategory => {
        categoryContainer.innerHTML += `<li id="${allcategory.id}" class="py-1 px-2 hover:bg-[#15803d] hover:text-white text-[16px] font-medium cursor-pointer duration-100 rounded-[4px]"> ${allcategory.category_name} </li>`
    });

   
}  

// every list e addEventListener add korechi

 categoryContainer.addEventListener('click', (e) => {
      loadingSpinner();
    const allLi = document.querySelectorAll("li")
    // console.log(e.target.id)
    
    allLi.forEach(li => {
        li.classList.remove("bg-[#15803d]", "text-white")
    })

        e.target.classList.add("bg-[#15803d]", "text-white")
        loadFlowersByCategory(e.target.id);
    });

// load flowers by category function

const loadFlowersByCategory = (categoryID) => {
    
     fetch(`https://openapi.programming-hero.com/api/category/${categoryID}`)
    .then(res => res.json())
    .then(data => {
        // console.log(data.plants);
        const getPlants = data.plants;
        
        showFlowerByCategory(getPlants);
        
    })
    .catch(err => {
        console.log(err);
    })

};

// load all flowers by category initially

const loadAllFlowersByCategory = (categoryID) => {
    
     fetch(`https://openapi.programming-hero.com/api/plants`)
    .then(res => res.json())
    .then(data => {
        
        const getPlants = data.plants;
        
        showFlowerByCategory(getPlants);
        
    })
    .catch(err => {
        console.log(err);
    })

}

// show flower by catagory function

const showFlowerByCategory = (getPlants) => {
        flowerByCategoryContainer.innerHTML = "";
       getPlants.forEach(plant => {
        
        flowerByCategoryContainer.innerHTML += `
       
          <div id="${plant.id}" class="bg-white p-4 rounded-lg space-y-2 shadow-lg">
                <div>
                    <img class="rounded-lg w-full h-[250px] object-cover" src="${plant.image}">
                </div>

                <div class="space-y-2 flex-grow">
                    
                        <h1 onclick="loadPlantDetail(${plant.id})" id="plantName" class="text-[16px] font-semibold cursor-pointer">${plant.name}</h1>
                  
                
                    <p class="text-[14px] text-[#71717A] line-clamp-4">${plant.description}</p>

                    <div class="flex justify-between items-center">
                        <p class="text-[#15803D] text-[14px] font-semibold py-1 px-3 rounded-2xl bg-[#dcfce7]">${plant.category}</p>
                        <p class="text-[14px] font-semibold">৳${plant.price}</p>
                    </div>
                </div>

                <div>
                    <button class="bg-[#15803D] text-white w-full font-medium py-2 px-3 rounded-3xl cursor-pointer hover:bg-green-900 duration-150 mt-2">Add to Cart</button>
                </div>
            </div>
        
        `
     })
}
  

//plant details event listener

flowerByCategoryContainer.addEventListener('click', (e) => {
  
    handleCart(e);
   
})

// loading spinner function
const loadingSpinner = () => {
   flowerByCategoryContainer.innerHTML = `
       <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <span class="loading loading-dots loading-xl"></span>
        </div>

   
   `
}


const handleCart = (e) => {
  if (e.target.innerText === "Add to Cart") {
    const name = e.target.parentNode.parentNode.children[1].children[0].innerText;
    const priceText = e.target.parentNode.parentNode.children[1].children[2].children[1].innerText;
    const price = parseInt(priceText.replace("৳", "")); 
    const id = e.target.parentNode.parentNode.id;

    // duplicate check
    const alreadyExist = nameAndPriceArray.some(cart => cart.id === id);
    if (alreadyExist) {
      alert("You already added this item in cart");
      return;
    }

    nameAndPriceArray.push({ name, price, id });
    showCart(nameAndPriceArray);
  }
};

// show cart
const showCart = (nameAndPriceArray) => {
  cartContainer.innerHTML = "";
  let total = 0;

  nameAndPriceArray.forEach(cart => {
    total += cart.price;

    cartContainer.innerHTML += `
      <div class="bg-[#f0fdf4] p-3 rounded-lg">
        <div class="flex justify-between items-center">
          <div class="space-y-1">
            <h1 class="text-[16px] font-semibold">${cart.name}</h1>
            <p class="text-[14px] text-[#1F2937]">৳${cart.price}</p>
          </div>
          <button onclick="handleDeleteCart('${cart.id}')" class="cursor-pointer">❌</button>
        </div>
      </div>
    `;
  });

  // update total
  totalPriceEl.innerText = `Total: ৳${total}`;
};

// delete cart item
const handleDeleteCart = (cartId) => {
  nameAndPriceArray = nameAndPriceArray.filter(cart => cart.id !== cartId);
  showCart(nameAndPriceArray);
};

// initial load
loadCatagories();
loadAllFlowersByCategory();




