// let options = {
//     "method": "GET"
// }
// fetch("http://localhost:3000/students", options)
//     .then(res => res.json()
//         .then(data => {
//             for (let i = 0; i < data.length; i++) {
//                 console.log(data[i].name);

//             }
//         }))


// let options = {
//     "method": "PATCH",
//     "headers": {
//         "content-type": "application/json"
//     },
//     "body": JSON.stringify({
//         name: "chaithanya"
//     })
// };
// fetch("http://localhost:3000/students/2", options)
//     .then(res => res.json()
//         .then(data => {
//             console.log(data);

//         })
//     )


let options4 = {
    "method": "PUT",
    "headers": {
        "content-type": "application/json"
    },
    "body": JSON.stringify({
        id: 3,
        name: "sai_varsha"
    })
};
fetch("http://localhost:3000/students/3", options4)
    .then(res => res.json()
        .then(data => {
            console.log(data);

        })
    )

let data = [{
    "id": "4",
    "name": "divya"
}, {
    "id": "5",
    "name": "varam"
}, {
    "id": "6",
    "name": "yashu"
}];
for (let i = 0; i < data.length; i++) {
    obj = data[i];

    fetch("http://localhost:3000/students", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(obj)
        })
        .then(res => {
            if (res.ok) {
                console.log(`Posted: ${obj.name}`);
            } else {
                console.log(`Failed to post: ${obj.name}`);
            }
        })
}



let options = {
    "method": "DELETE"
};
fetch("http://localhost:3000/students/4", options)
    .then(res => {
        if (res.ok) {
            console.log("data delete sucessfully");

        } else {
            console.log("not deleted");

        }
    })