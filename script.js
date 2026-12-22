const year = new Date().getFullYear();
document.querySelector('#year').innerHTML = year;

function showProjects(){

    const pages = [
        ["Project 1 - Character Description", "project1/page1.html","Challenge: Buat Description akan suatu karakter."],
        ["Project 2 - News Page", "project2/page1.html","Challenge: Buat Page Berita Anda sendiri."],
        ["Project 3 - Table Exercise", "project3/page1.html","Challenge: Buat Tabel."],
        ["Project 4 - Forms", "project4/page1.html","Challenge: Buat Form beserta komponen-komponennya."],
        ["Project 5 - Flexbox", "project5/page1.html","Challenge: Buat Halaman Wiki tentang karakter."],
        ["Project 6 - Image Grid", "project6/page1.html","Challenge: Buat Kolase berisikan gambar."],
        ["Project 7 - Free Project I", "project7/page1.html","Challenge: Buat Website dengan inspirasi sendiri."],
        ["Project 8 - Responsive Website", "project8/page1.html","Challenge: Buat Website yang layout berubah sesuai ukuran layar device."],
        ["Project 9 - Free Project II", "project9/page1.html","Challenge: Buat Website menggunakan semua konsep yang sudah dipelajari."],
        ["Project 10 - JavaScript Form", "project10/page1.html","Challenge: Buat Form yang bekerja menggunakan javaScript."],
    ];
    
    const container = document.querySelector('.container');
    for (let page of pages) {
        const div = document.createElement('div');
        
        let anchor = document.createElement('a');
        anchor.href = page[1];
        
        let heading = document.createElement('h2');
        heading.className = "pageTitle";
        heading.innerHTML = page[0];
        anchor.appendChild(heading);

        let text = document.createElement('p');
        text.innerHTML = page[2];
        anchor.appendChild(text);
        
        div.appendChild(anchor);
        
        container.appendChild(div);
    }
    
}