const media = document.getElementById("media");
const publishBtn = document.getElementById("publishBtn");

publishBtn.addEventListener("click", async () => {

    if (media.files.length === 0) {
        alert("Please select a file");
        return;
    }

    const formData = new FormData();

    for (let i = 0; i < media.files.length; i++) {
        formData.append("media", media.files[i]);
    }

    try {

        const response = await fetch("http://localhost:5000/upload", {

            method: "POST",

            body: formData

        });

        const data = await response.json();

        alert(data.message);

        console.log(data);

    } catch (error) {

        console.error(error);

        alert("Upload Failed");

    }

});