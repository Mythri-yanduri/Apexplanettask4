// ==========================================
// TO-DO LIST WITH LOCAL STORAGE
// ==========================================

const taskInput =
    document.getElementById("taskInput");

const addTaskButton =
    document.getElementById("addTask");

const taskList =
    document.getElementById("taskList");


// Get previously saved tasks

let tasks =
    JSON.parse(
        localStorage.getItem("portfolioTasks")
    ) || [];


// Save tasks to localStorage

function saveTasks() {

    localStorage.setItem(
        "portfolioTasks",
        JSON.stringify(tasks)
    );

}


// Display tasks

function renderTasks() {

    if (!taskList) {
        return;
    }

    taskList.innerHTML = "";


    tasks.forEach(function(task, index) {

        const li =
            document.createElement("li");


        const taskText =
            document.createElement("span");

        taskText.textContent = task;


        const deleteButton =
            document.createElement("button");

        deleteButton.textContent =
            "Delete";

        deleteButton.className =
            "delete";


        deleteButton.addEventListener(
            "click",
            function() {

                tasks.splice(index, 1);

                saveTasks();

                renderTasks();

            }
        );


        li.appendChild(taskText);

        li.appendChild(deleteButton);

        taskList.appendChild(li);

    });

}


// Add Task

if (addTaskButton) {

    addTaskButton.addEventListener(
        "click",
        function() {

            const task =
                taskInput.value.trim();


            if (task === "") {

                alert(
                    "Please enter a task."
                );

                return;

            }


            tasks.push(task);

            saveTasks();

            taskInput.value = "";

            renderTasks();

        }
    );

}


// Press Enter to add task

if (taskInput) {

    taskInput.addEventListener(
        "keydown",
        function(event) {

            if (event.key === "Enter") {

                addTaskButton.click();

            }

        }
    );

}


// Display saved tasks when page loads

renderTasks();


// ==========================================
// PRODUCT LISTING
// ==========================================


const products = [

    {
        name: "Smartphone",
        category: "electronics",
        price: 30000,
        rating: 4.8
    },

    {
        name: "Laptop",
        category: "electronics",
        price: 65000,
        rating: 4.9
    },

    {
        name: "Wireless Headphones",
        category: "electronics",
        price: 4500,
        rating: 4.4
    },

    {
        name: "Running Shoes",
        category: "fashion",
        price: 3500,
        rating: 4.5
    },

    {
        name: "Denim Jacket",
        category: "fashion",
        price: 2800,
        rating: 4.2
    },

    {
        name: "Smart Watch",
        category: "accessories",
        price: 7000,
        rating: 4.6
    },

    {
        name: "Leather Wallet",
        category: "accessories",
        price: 1500,
        rating: 4.1
    },

    {
        name: "Tablet",
        category: "electronics",
        price: 22000,
        rating: 4.7
    }

];


const categoryFilter =
    document.getElementById(
        "categoryFilter"
    );


const priceFilter =
    document.getElementById(
        "priceFilter"
    );


const sortOption =
    document.getElementById(
        "sortOption"
    );


const productList =
    document.getElementById(
        "productList"
    );


// Display products

function displayProducts() {

    if (!productList) {

        return;

    }


    let filteredProducts =
        [...products];


    // Category filter

    const category =
        categoryFilter.value;


    if (category !== "all") {

        filteredProducts =
            filteredProducts.filter(
                function(product) {

                    return (
                        product.category ===
                        category
                    );

                }
            );

    }


    // Price filter

    const price =
        priceFilter.value;


    if (price === "low") {

        filteredProducts =
            filteredProducts.filter(
                function(product) {

                    return product.price < 5000;

                }
            );

    }


    if (price === "medium") {

        filteredProducts =
            filteredProducts.filter(
                function(product) {

                    return (
                        product.price >= 5000 &&
                        product.price <= 30000
                    );

                }
            );

    }


    if (price === "high") {

        filteredProducts =
            filteredProducts.filter(
                function(product) {

                    return product.price > 30000;

                }
            );

    }


    // Sorting

    const sort =
        sortOption.value;


    if (sort === "priceLow") {

        filteredProducts.sort(
            function(a, b) {

                return a.price - b.price;

            }
        );

    }


    if (sort === "priceHigh") {

        filteredProducts.sort(
            function(a, b) {

                return b.price - a.price;

            }
        );

    }


    if (sort === "rating") {

        filteredProducts.sort(
            function(a, b) {

                return b.rating - a.rating;

            }
        );

    }


    // Clear old products

    productList.innerHTML = "";


    // No results

    if (filteredProducts.length === 0) {

        productList.innerHTML =
            "<p>No products found.</p>";

        return;

    }


    // Create product cards

    filteredProducts.forEach(
        function(product) {


            const card =
                document.createElement(
                    "article"
                );


            card.className =
                "product-card";


            card.innerHTML = `

                <h3>
                    ${product.name}
                </h3>

                <p>
                    Category:
                    ${product.category}
                </p>

                <p class="price">

                    ₹${product.price.toLocaleString("en-IN")}

                </p>

                <p class="rating">

                    ★ ${product.rating}

                </p>

            `;


            productList.appendChild(card);

        }
    );

}


// Add filter events

if (categoryFilter) {

    categoryFilter.addEventListener(
        "change",
        displayProducts
    );

}


if (priceFilter) {

    priceFilter.addEventListener(
        "change",
        displayProducts
    );

}


if (sortOption) {

    sortOption.addEventListener(
        "change",
        displayProducts
    );

}


// Display products initially

displayProducts();


// ==========================================
// CONTACT FORM
// ==========================================

const contactForm =
    document.getElementById(
        "contactForm"
    );


if (contactForm) {

    contactForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const name =
                document.getElementById(
                    "name"
                ).value.trim();


            const email =
                document.getElementById(
                    "email"
                ).value.trim();


            const subject =
                document.getElementById(
                    "subject"
                ).value.trim();


            const message =
                document.getElementById(
                    "message"
                ).value.trim();


            const formMessage =
                document.getElementById(
                    "formMessage"
                );


            if (
                name === "" ||
                email === "" ||
                subject === "" ||
                message === ""
            ) {

                formMessage.textContent =
                    "Please fill in all fields.";

                formMessage.className = "";

                return;

            }


            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


            if (
                !emailPattern.test(email)
            ) {

                formMessage.textContent =
                    "Please enter a valid email address.";

                formMessage.className = "";

                return;

            }


            formMessage.textContent =
                "Thank you! Your message has been submitted successfully.";

            formMessage.className =
                "success";


            contactForm.reset();

        }
    );

}