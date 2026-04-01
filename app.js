function clickHere() {

    window.location.href = "login.html"
}
function loginanother() {
    var email = document.getElementById("email2").value

    var password = document.getElementById("password2").value
    if (email == "" || password == "") {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Firstly fill all fields!",
        });
    } else (

        window.location.href = "home.html")
}
function login() {
    var email = document.getElementById("email").value
    var username = document.getElementById("fname").value
    var password = document.getElementById("password").value
    if (email == "" || password == "" || username == "") {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Firstly fill all fields!",
        });
    } else (
        window.location.href = "home.html"
    )

}
function signanother() {
    window.location.href = "signup.html"
}

function clickHere() {
    window.location.href = "login.html";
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


    var title = document.getElementById("title").value;
    var description = document.getElementById("description").value;

    console.log(title, description, cardBg);

    var postContainer = document.getElementById("posts");

    if (title.trim() && description.trim() && cardBg !== "") {

        console.log("Condition passed");

        postContainer.innerHTML += `
        <div class="card m-3">
            <div class="card-header">Post</div>
            <div class="card-body" style="background-image:url(${cardBg}); background-size:cover; color:black;">
                <h5>${title}</h5>
                <p>${description}</p>
            </div>
            <div class="ms-auto m-3">
             <button class=" btn-success "  onclick="editedPost(event)">Edit</button>
             <button class=" btn-danger" onclick="deletePost(event)">Delete</button>
        </div>
        </div>
       
        `;
        document.getElementById("title").value = "";
        document.getElementById("description").value = "";

    } else {
Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "Please fill all fields and select an image!",
  
})}
    }

    function deletePost(event) {

        Swal.fire({
            title: 'Are you sure?',
            text: "This post will be deleted!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Yes, delete it!',
            cancelButtonText: 'Cancel'
        }).then((result) => {
            if (result.isConfirmed) {
                // Delete the card
                var card = event.target.closest('.card'); // parent card div
                card.remove();

                // Success alert
                Swal.fire(
                    'Deleted!',
                    'Your post has been deleted.',
                    'success'
                );
            }
        });
    }
    function editedPost(event) {
        var card = event.target.parentNode.parentNode;

        var title = card.children[1].children[0].children[0].children[0].innerText;
        var description = card.children[1].children[0].children[1].innerText;
        console.log(title);

        document.getElementById("title").value = title;
        document.getElementById("description").value = description;

        card.remove();
    }