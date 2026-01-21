// const allImages = document.getElementsByTagName('img');

// for(let img of allImages){
//     img.src = 'https://i.pinimg.com/736x/4c/cf/da/4ccfdaf6092dc341376e6fdb8130d09d.jpg'
// }


// const links =document.querySelectorAll('p a');

// for(let link of links){
//     console.log(link.href)
// }



// const p = document.querySelector('p').innerText = 'lololololololol'

// const p = document.querySelector('p').textContent = 'lololololololol' //if the display is set to none for somnething it will be showen here thats the only differnce

// const allLinks = document.querySelectorAll('a');

// for(let link of allLinks){
//     link.innerText = 'I AM A LINK !!!!!!'
// }


const h1 = document.querySelector('h1').innerHTML = '<i>Some Sort of chicken</i>' //returns full content withh html tags and what not 

const allLinks = document.querySelectorAll("a");

for(let link of allLinks){
    link.style.color = 'red'
}

const h2 = document.querySelector("h2");

h2.classList.add('purple')
h2.classList.add('border')
h2.classList.remove('border')

h2.classList.toggle("purple")
h2.classList.toggle("purple")
h2.classList.toggle("purple")
h2.classList.toggle("purple")
h2.classList.toggle("purple")


const newImage = document.createElement("img");
newImage.src='https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Partridge_Silkie_hen.jpg/900px-Partridge_Silkie_hen.jpg'
document.body.appendChild(newImage);



newImage.classList.add('square')
newImage.classList.add('border')


const newH3 = document.createElement('h3');

newH3.innerText = 'I am new'
document.body.appendChild(newH3);

newH3.innerText = 'I AM A NEW H3!';

const p = document.querySelector('p');

p.append('i am a new text yayyyy!!!!!!!!!!', 'let me know ifd you think this is cool')



// const newB = document.querySelector('b');

// newB.innerText= 'Hi i am new text '
//these two are different
// newB.prepend('hi my brother ')


// const firtsImage = document.querySelector('img');

// firtsImage.remove() //just call remove to remove anything that you want