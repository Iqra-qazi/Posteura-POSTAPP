function clickHere() {

    window.location.href = "login.html"
}
function loginanother() {
    var email = document.getElementById("email2").value

    var password = document.getElementById("password2").value
    if (email == "" || password == "") {
        alert("Please fill all field")
    } else (

        window.location.href = "home.html")
}
function login() {
    var email = document.getElementById("email").value
    var username = document.getElementById("fname").value
    var password = document.getElementById("password").value
    if (email == "" || password == "" || username == "") {
        alert("Please fill all field")
    } else (
        window.location.href = "home.html"
    )

}
function signanother() {
    window.location.href = "signup.html"
}
var cardBg = "";

function select(src, element) {
    cardBg = src;

    var images = document.getElementsByClassName("cardimg");

    for (var i = 0; i < images.length; i++) {
        images[i].classList.remove("select");
    }

    element.classList.add("select");
}

function post() {
    console.log("Post function called");

    var title = document.getElementById("title").value;
    var description = document.getElementById("description").value;

    console.log(title, description, cardBg);

    var postContainer = document.getElementById("posts");

    if (title.trim() && description.trim() && cardBg !== "") {

        console.log("Condition passed");

        postContainer.innerHTML += `
        <div class="card m-3">
            <div class="card-header">~Post</div>
            <div class="card-body" style="background-image:url(${cardBg}); background-size:cover; color:black;">
                <h5>${title}</h5>
                <p>${description}</p>
            </div>
            <div class="ms-auto m-3">
             <button class=" btn-success"  onclick="editedPost()">Edit</button>
             <button class=" btn-danger" onclick="deletePost()">Delete</button>
        </div>
        </div>
       
        `;
        document.getElementById("title").value = "";
        document.getElementById("description").value = "";

    } else {
        console.log("Condition failed");
        alert("Please fill all fields and select image");
    }
}
function deletePost() {
    var card = event.target.parentNode.parentNode;
    card.remove()
}
function editedPost() {
    var card = event.target.parentNode.parentNode
    var title = card.children


    var title = card.children[1].children[0].children[0].children[0].innerText
    var description = card.children[1].children[0].children[1].innerText
    document.getElementById("title").value = title
    document.getElementById("description").value = description
    card.remove()

}