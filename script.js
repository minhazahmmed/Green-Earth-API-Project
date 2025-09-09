

const categoryContainer = document.getElementById("categoryContainer");
const flowerByCategoryContainer = document.getElementById("flowerByCategoryContainer");
const cartContainer = document.getElementById("cartContainer")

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
                    <h1 class="text-[16px] font-semibold cursor-pointer">${plant.name}</h1>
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
const nameAndPriceArray = [];
//plant details event listener

flowerByCategoryContainer.addEventListener('click', (e) => {
    handleCart(e);
   
})

const handleCart = (e) => {
 if(e.target.innerText === "Add to Cart"){
       const name = e.target.parentNode.parentNode.children[1].children[0].innerText
        const price = e.target.parentNode.parentNode.children[1].children[2].children[1].innerText
        // console.log(e.target.parentNode.parentNode.id)
        nameAndPriceArray.push({
            name: name,
            price:price,
        })
        showCart(nameAndPriceArray)
    }
}

// show cart funtion
const showCart = (nameAndPriceArray) => {
    cartContainer.innerHTML = "";
 nameAndPriceArray.forEach(cart => {
    
    cartContainer.innerHTML += `
     
            <div class="flex justify-between items-center bg-[#f0fdf4] p-3 rounded-lg">
                
            <div>
                <h1 class="text-[16px] font-semibold">${cart.name}</h1>
                <p class="text-[14px] text-[#1F2937]">${cart.price}</p>
            </div>

            <div>
                <h1 class="cursor-pointer">❌</h1>
            </div>
           

            </div>

          
        
    
    
    `
 })
}





loadCatagories();