function dynamicCard(title, cName, views, monthsOld, duration, thumbnail) {
    let container = document.querySelector('.container');
    // card div
    let cardDiv = document.createElement('div');
    cardDiv.classList.add('card');
    container.append(cardDiv);
    // image div
    let imgDiv = document.createElement('div');
    imgDiv.classList.add('thumbnail');
    imgDiv.innerHTML = ` <img src="${thumbnail}" alt="thumnail">`
    // video length 
    let vlength = document.createElement('p');
    vlength.innerHTML = `${duration}`
    if (vlength.innerText.length === 2) {
        vlength.innerHTML = `${duration}:00`
    }

    imgDiv.append(vlength);
    cardDiv.append(imgDiv);
    // content div
    let contentDiv = document.createElement('div');
    contentDiv.classList.add('card-content');
    contentDiv.innerHTML = `<h2> ${title} </h2>`
    cardDiv.append(contentDiv);
    // content bottom div
    let contentBottomDiv = document.createElement('div');
    contentBottomDiv.classList.add('content-bottom');
    // channel name
    let chName = document.createElement('p');
    chName.innerHTML = `${cName}`;
    contentBottomDiv.append(chName);
    let ul = document.createElement('ul');
    if (views / 1000000 >= 1) {
        views = (views / 1000000).toFixed(1);
        views = `${views}M`
    }
    else if (views / 1000 >= 1) {
        views = views / 1000;
        views = `${views}k`
    }
    ul.innerHTML = `
   <li> ${views} views</li>
   <li> ${monthsOld}</li>
   `
    contentBottomDiv.append(ul)
    contentDiv.append(contentBottomDiv);
}
let title = "Installing VS Code & How Website Word | Sigma Web Development Course - Tutorial #1";
let cName = " CodeWithHarry";
let views = 732000;
let monthsOld = "7 months ago";
let duration = '31:30';
let thumbnail = "./thumbnail.avif";
dynamicCard(title, cName, views, monthsOld, duration, thumbnail)
// console.log('hello')

// dynamicCard("introduction of javaScript | Sigma Web Development Course - Tutorial #2", " CoderHarry", 4500000, '4 months ago', '25:30', "./thumbnail.avif")
// console.log('hello2')

let cardAddButton = document.getElementById('btn');
cardAddButton.addEventListener('click', function () {
    let title = prompt('Video Title:');
    if (title.length <= 15 || title == null) {
        let alt = alert('You Have To Put Video Title Must (atlist 15 charecter ))');
        console.log(alt)
        
    } 
    else {
        let cName = "CodeWithHarry";
        let views = Math.floor((Math.random() * 10000000) + 1);
        console.log(views)
        let monthsOld = `${Math.floor(Math.random() * 12 + 1)} months ago`;
        let duration = '31:30';
        let thumbnail = "./thumbnail.avif";
        dynamicCard(title, cName, views, monthsOld, duration, thumbnail);
    }
});