let characters = [
    ["Sonic", "images/sonic.jpg"],
    ["Tails", "images/tails.webp"],
    ["Amy", "images/amy.webp"]
]

// STEP 1: SELECT CONTAINER
let container = document.querySelector('.container')

// STEP 2: LOOP ARRAY
for(let character of characters){

    // STEP 3: BUAT DIV
    let div = document.createElement('div')

    // STEP 4: BUAT ELEMEN DI DALAM DIV
    let image = document.createElement('img')
    let name = document.createElement('p')

    // STEP 5: BERIKAN NILAI
    image.src = character[1] // src untuk gambar
    name.innerHTML = character[0] // innerHTML atau textContent untuk teks

    // STEP 6: MASUKKAN KE DIV
    div.appendChild(image)
    div.appendChild(name)

    // STEP 7: MASUKKAN DIV KE CONTAINER
    container.appendChild(div)

}