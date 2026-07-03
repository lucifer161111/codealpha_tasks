const datas=[{
      id:['All','Nature','Maountain'],
      Image:'images/Nature/pexels-beigh-yabaar-865585625-32584961.jpg',
},
{
      id:['All','Nature'],
      Image:'images/Nature/pexels-muhammet-tug-57406053-12249545.jpg',
},

{
      id:['All','Animal'],
      Image:'images/Animal/pexels-alex-ning-523843601-33650529.jpg',
},

{
      id:['All','Nature','Maountain'],
      Image:'images/Nature/pexels-fromsalih-9955452.jpg',
},
{
      id:['All','Nature'],
      Image:'images/Nature/pexels-bilal-andirin-297236016-14781563.jpg',
},

{
      id:['All','Animal'],
      Image:'images/Animal/pexels-emilio-sanchez-hernandez-285921208-28656564.jpg',
},
{
      id:['All','City'],
      Image:'images/City/pexels-suki-lee-110686949-18684947.jpg',
          
},

{
      id:['All','City'],
      Image:'images/City/pexels-tkirkgoz-19830159.jpg',
          
},

{
      id:['All','Nature'],
      Image:'images/Nature/pexels-beigh-yabaar-865585625-32584961.jpg',
},
{
      id:['All','Nature','Maountain'],
      Image:'images/Mountain/pexels-anuj-yadav-34803963-8735483.jpg',
},
{
      id:['All','City'],
      Image:'images/City/pexels-karlsolano-16963652.jpg',
          
},

{
      id:['All','Animal'],
      Image:'images/Animal/pexels-emilio-sanchez-hernandez-285921208-36635671.jpg',
},

{
      id:['All','Nature','Maountain'],
      Image:'images/Mountain/pexels-eberhardgross-1366909.jpg',
},
{
      id:['All','Nature','Maountain'],
      Image:'images/Mountain/pexels-brian-de-karma-806590-1677344.jpg',
},

{
      id:['All','Animal'],
      Image:'images/Animal/pexels-singlar-zsuzsa-413077990-20548749.jpg',
},

{
      id:['All','Animal'],
      Image:'images/Animal/pexels-taryn-elliott-5146792.jpg',
},

{
      id:['All','City'],
      Image:'images/City/pexels-beyza-betul-yazici-517650585-21295033.jpg',
          
},
];

 let index=0;


 const buttons = document.querySelectorAll('.btn');

buttons.forEach(button => {
  button.addEventListener('click', function () {
    filterimage(this.dataset.id);
  });
});

function filterimage(category) {

  currentImages = datas.filter(data =>
    data.id.includes(category)
  );

  let html = '';

  currentImages.forEach((data, i) => {
    html += `
      <div class="photos">
        <img class="imge" data-index="${i}" src="${data.Image}">
      </div>
    `;
  });

  document.querySelector(".Images").innerHTML = html;
}


function displayImage() {
  currentImages = datas;

  let html = '';

  currentImages.forEach((data, i) => {
    html += `
      <div class="photos">
        <img class="imge" data-index="${i}" src="${data.Image}">
      </div>
    `;
  });

  document.querySelector(".Images").innerHTML = html;
}

displayImage();


function lightbox(index) {

    document.querySelector(".light").style.display = "flex";

    let currentIndex = Number(index);

    function render() {

        document.querySelector(".light").innerHTML = `
            <div><button class="cross">&#x2717;</button></div>

            <div><button class="prev">&lt;</button></div>

            <div class="light-box">
                <img class="light-box-img" src="${currentImages[currentIndex].Image}">
            </div>

            <div><button class="next">&gt;</button></div>
        `;

        document.querySelector(".cross").addEventListener("click", () => {
            document.querySelector(".light").style.display = "none";
        });

        document.querySelector(".prev").addEventListener("click", () => {
            if (currentIndex > 0) {
                currentIndex--;
                render();
            }
        });

        document.querySelector(".next").addEventListener("click", () => {
            if (currentIndex < currentImages.length - 1) {
                currentIndex++;
                render();
            }
        });
    }

    render();
}


document.querySelector(".Images").addEventListener("click", (e) => {
    if (e.target.classList.contains("imge")) {
        lightbox(Number(e.target.dataset.index));
    }
});