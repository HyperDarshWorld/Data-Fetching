const ol = document.getElementById("ol");

const fetchUsers = async () => {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");
        const data = await response.json();

        // Mapping it on the Html Page
        data.map((item) => {
            const li = document.createElement("li");
            li.textContent = item.title;
            ol.append(li);
        });
    } catch (err) {
        console.log(err.message);
    }   
}

fetchUsers();