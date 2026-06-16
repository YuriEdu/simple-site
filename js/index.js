const nav = document.querySelector('.menu');
const links = document.querySelector('#links');
const anchors = document.querySelectorAll('.anchor');
const content = document.querySelector('.content');
const stories = document.querySelector('#stories');
const profiles = document.querySelector('#profiles');

const postElement = (source, user) => { 
    return `
        <div class="post">
            <div class="post-content">
                <div class="post-header">
                    <div class="profile-post">
                        <i class="fa-solid fa-user profile-mini"></i>
                    </div>
                    <div class="user-info">
                        <h4>user_${user + 1}</h4>
                        <h6>San Francisco, California</h6>
                    </div>
                    <i class="fa-solid fa-ellipsis-h more"></i>
                </div>
                <img class="post-image" src=${source} alt="">
                <div class="buttons">
                    <i class="fa-regular fa-heart fa-2x icon" onclick="toggleHeart(this)"></i>
                    <i class="fa-regular fa-comment fa-2x icon"></i>
                    <i class="fa fa-refresh fa-2x icon"></i>
                    <i class="fa-regular fa-paper-plane fa-2x icon"></i>
                    <i class="fa-regular fa-bookmark fa-2x icon bookmark" onclick="toggleBookmark(this)"></i>
                </div>
                <h5>0 likes</h5>
                <h5>Comments</h5>
            </div>
        </div>
    `;
}

const storieElement = (user) => {
    return `       
        <div class="profile-picture">
            <i class="fa-solid fa-user fa-2x profile"></i>
            <h5>user_${user}</h5>
        </div>
    `;
}

const profileElement = (user) => {
    return `
        <div class="post-header">
            <div class="profile-post">
                <i class="fa-solid fa-user fa profile-mini"></i>
            </div>
            <div class="user-info">
                <h4>user_${user}</h4>
                <h6>Suggested for you</h6>
            </div>
            <a href="#" class="more">Follow</a>
        </div>
    `;
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

var posts = [
    'images/postImageExamples/overwall.jpg', 
    'images/postImageExamples/carrot-cake.avif', 
    'images/postImageExamples/supebats.jpg',
    'images/postImageExamples/dog-communism.jpg',
    'images/postImageExamples/mononoke.jpg', 
    'images/postImageExamples/heron.jpg', 
    'images/postImageExamples/snoopy.jpg',
    'images/postImageExamples/batramen.jpg',
    'images/postImageExamples/battea.jpg',
    'images/postImageExamples/kafkaesque.jpg'];

posts = shuffle(posts);
console.log(posts);

function toggleHeart(icon) {
    icon.classList.toggle('fa-solid');
    icon.classList.toggle('fa-regular');

    if (icon.classList.contains('fa-solid')) {
        icon.classList.add('like');
        return;
    } else {
        icon.classList.remove('like');
        return;
    }
}

function toggleBookmark(icon) {
    icon.classList.toggle('fa-solid');
    icon.classList.toggle('fa-regular');
}

nav.addEventListener("mouseenter", () => {
    links.classList.add('is-hovered');
    anchors.forEach((anchor, index) => {
        anchor.style.display = 'inline';
        anchor.offsetHeight;
        anchor.classList.add('fade-in');
    })
});

nav.addEventListener("mouseleave", () => {
    links.classList.remove('is-hovered');
    anchors.forEach((anchor, index) => {
        anchor.style.display = 'none';
        anchor.classList.remove('fade-in');
    })
});

for(let i = 1; i <= 6; i++){
    stories.insertAdjacentHTML('beforeend', storieElement(i));
}

for(let i = 1; i <= 5; i++){
    profiles.insertAdjacentHTML('beforeend', profileElement(i));
}

posts.forEach((post, index) => {
    content.insertAdjacentHTML('beforeend', postElement(posts[index], index));
});