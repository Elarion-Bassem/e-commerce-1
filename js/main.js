fetch('https://fakestoreapi.com/products')
  .then(response => response.json())
  .then(data => {
    var store = "";
    for (var i = 0; i < data.length; i++) {
        store += `

        <div class="col-lg-4 col-md-6 col-sm-12 mb-4">
            <div class="card h-100 p-4 text-center">
                <h1>${data[i].category}</h1> 
                <div>
                    <img src=${data[i].image} class="img-fluid mx-auto d-block" alt=${data[i].slug} style="width: 250px; height: 250px; margin: 20px 0px;">
                </div>
                <div>
                    <h1 class="card-title fs-5">${data[i].title}</h1>
                    <p class="card-text fs-7" style="margin: 20px 0px;">${data[i].description}</p>
                    <p class="fw-bold fs-2" style="margin-top: 20px;">${data[i].price}</p>
                </div>
            
            </div>
        </div>

        `
    
    }

    document.querySelector(".row").innerHTML = store

  });
